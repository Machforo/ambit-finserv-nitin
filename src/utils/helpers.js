import * as pdfjsLib from "pdfjs-dist";
import { PasswordResponses } from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.js`;

import { PDFDocument } from "@cantoo/pdf-lib";

// export async function removePdfPasswordAndGetFile(
//   arrayBuffer,
//   password,
//   originalFileName = "unlocked.pdf"
// ) {
//   // Step 1: Use pdf.js to unlock with password
//   const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer, password });
//   const pdf = await loadingTask.promise;

//   // Step 2: Create new unlocked PDF using pdf-lib
//   const newPdfDoc = await PDFDocument.create();
//   const copiedPages = await newPdfDoc.copyPages(
//     pdf,
//     Array.from({ length: pdf.numPages }, (_, i) => i)
//   );
//   copiedPages.forEach((page) => newPdfDoc.addPage(page));

//   // Step 3: Save as Uint8Array
//   const unlockedPdfBytes = await newPdfDoc.save();

//   // Step 4: Convert to Blob
//   const blob = new Blob([unlockedPdfBytes], { type: "application/pdf" });

//   // Step 5: Convert Blob to File
//   const file = new File([blob], originalFileName, { type: "application/pdf" });

//   return file;
// }

export async function removePdfPasswordAndGetFile(
  data,
  password,
  originalFileName = "unlocked.pdf"
) {
  console.log(data, "password");

  const pdfDoc = await PDFDocument.load(data, { password });

  // No need to copy pages — just save it again
  const unlockedPdfBytes = await pdfDoc.save();

  return new File([unlockedPdfBytes], originalFileName, {
    type: "application/pdf",
  });
}

export function cloneArrayBuffer(buffer) {
  return buffer.slice(0); // simple and fast
}

export async function loadPdfWithPasswordHandling(
  originalBuffer,
  getPasswordFn
) {
  let password = "";

  while (true) {
    try {
      const clonedBuffer = cloneArrayBuffer(originalBuffer); // ✅ clone each time

      const loadingTask = pdfjsLib.getDocument({
        data: clonedBuffer,
        password,
      });

      const pdf = await loadingTask.promise;
      return { success: true, pdf, password };
    } catch (error) {
      if (error.name === "PasswordException") {
        if (
          error.code === PasswordResponses.NEED_PASSWORD ||
          error.code === PasswordResponses.INCORRECT_PASSWORD
        ) {
          password = await getPasswordFn(
            error.code === PasswordResponses.INCORRECT_PASSWORD
          );
          if (!password) {
            return { success: false, error: error.code };
          }
        } else {
          return { success: false, error: error.code };
        }
      } else {
        throw error;
      }
    }
  }
}
