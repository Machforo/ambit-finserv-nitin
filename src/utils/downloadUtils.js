import JSZip from "jszip";
import { saveAs } from "file-saver";

/**
 * Downloads a file using frontend-only methods with better CORS handling
 */
const downloadFileBlob = async (url, filename) => {
  // Method 1: Try using the server proxy first
  try {
    const proxyUrl = `/api/proxy-download?url=${encodeURIComponent(url)}`;
    console.log(`Trying proxy download for ${filename}...`);
    
    const response = await fetch(proxyUrl, {
      method: 'GET',
      headers: {
        'Accept': '*/*',
      },
    });
    
    if (response.ok) {
      const blob = await response.blob();
      if (blob.size > 0) {
        console.log(`✅ Proxy download successful for ${filename} (${blob.size} bytes)`);
        return blob;
      }
    } else {
      console.log(`Proxy download failed for ${filename}: HTTP ${response.status}`);
    }
  } catch (error) {
    console.log(`Proxy download failed for ${filename}:`, error.message);
  }

  // Method 2: Try direct CORS fetch
  try {
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      headers: {
        'Accept': '*/*',
      },
    });
    
    if (response.ok) {
      const blob = await response.blob();
      if (blob.size > 0 && blob.type !== 'text/html') {
        console.log(`✅ CORS download successful for ${filename} (${blob.size} bytes)`);
        return blob;
      }
    }
  } catch (error) {
    console.log(`CORS fetch failed for ${filename}:`, error.message);
  }

  // Method 3: Try XMLHttpRequest with different configurations
  try {
    const blob = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.responseType = 'blob';
      xhr.timeout = 30000;
      
      // Try to set headers that might help with CORS
      xhr.setRequestHeader('Cache-Control', 'no-cache');
      
      xhr.onload = function() {
        if (xhr.status === 200) {
          const blob = xhr.response;
          if (blob && blob.size > 0) {
            console.log(`✅ XHR download successful for ${filename} (${blob.size} bytes)`);
            resolve(blob);
          } else {
            reject(new Error('Empty file received'));
          }
        } else {
          reject(new Error(`HTTP ${xhr.status}: ${xhr.statusText}`));
        }
      };
      
      xhr.onerror = () => reject(new Error('Network error or CORS restriction'));
      xhr.ontimeout = () => reject(new Error('Request timeout'));
      
      try {
        xhr.send();
      } catch (sendError) {
        reject(new Error(`Failed to send request: ${sendError.message}`));
      }
    });
    
    return blob;
  } catch (error) {
    console.log(`XHR failed for ${filename}:`, error.message);
  }

  throw new Error(`All download methods failed for ${filename} - likely due to CORS restrictions`);
};

/**
 * Downloads multiple files from URLs and packages them into a ZIP file
 * @param {Array} fileUrls - Array of objects with {url: string, filename: string}
 * @param {string} zipFilename - Name for the ZIP file
 */
export const downloadFilesAsZip = async (fileUrls, zipFilename = 'documents.zip') => {
  const zip = new JSZip();
  let successCount = 0;
  let failCount = 0;
  const failedFiles = [];

  console.log(`Starting download of ${fileUrls.length} files...`);

  // Process files sequentially to avoid overwhelming the server
  for (const { url, filename } of fileUrls) {
    if (!url || url.trim() === '') {
      console.log(`Skipping empty URL for ${filename}`);
      continue;
    }

    try {
      console.log(`Downloading: ${filename} from ${url}`);
      const blob = await downloadFileBlob(url, filename);
      
      // Get proper file extension from URL or content type
      let finalFilename = filename;
      if (blob.type) {
        const extension = blob.type.split('/')[1];
        if (extension && !filename.includes('.')) {
          finalFilename = `${filename}.${extension}`;
        }
      }
      
      zip.file(finalFilename, blob);
      successCount++;
      console.log(`✅ Downloaded: ${finalFilename}`);
      
    } catch (error) {
      console.error(`❌ Failed to download ${filename}:`, error.message);
      failCount++;
      failedFiles.push({ filename, url, error: error.message });
    }
  }

  // If no files were downloaded successfully due to CORS, provide better fallback
  if (successCount === 0) {
    alert(
      `❌ Could not download files automatically due to security restrictions.\n\n` +
      `This happens because AWS S3 has CORS (Cross-Origin Resource Sharing) restrictions.\n\n` +
      `📋 SOLUTION: Files will open in new tabs for manual download.\n` +
      `Please save each file manually when the tabs open.`
    );
    
    // Open all files in new tabs with staggered timing
    fileUrls.forEach(({ url, filename }, index) => {
      if (url && url.trim() !== '') {
        setTimeout(() => {
          const newTab = window.open(url, '_blank');
          if (!newTab) {
            console.log(`Popup blocked for ${filename}. Please allow popups and try again.`);
          }
        }, index * 800); // 800ms delay between each tab
      }
    });
    
    throw new Error('Files opened in new tabs for manual download due to CORS restrictions');
  }

  // If some files failed, still create ZIP with successful ones
  try {
    console.log(`Creating ZIP with ${successCount} files...`);
    
    // Add a README file explaining any failures
    if (failCount > 0) {
      const readmeContent = 
        `DOWNLOAD REPORT\n` +
        `===============\n\n` +
        `✅ Successfully downloaded: ${successCount} files\n` +
        `❌ Failed to download: ${failCount} files\n\n` +
        `FAILED FILES (due to CORS restrictions):\n` +
        `${failedFiles.map(f => `• ${f.filename}: ${f.url}`).join('\n')}\n\n` +
        `To download the failed files:\n` +
        `1. Copy the URLs above\n` +
        `2. Paste each URL in a new browser tab\n` +
        `3. The file should download automatically\n\n` +
        `Note: This issue occurs because AWS S3 has security restrictions\n` +
        `that prevent direct downloads from web applications.\n\n` +
        `Generated on: ${new Date().toLocaleString()}`;
      
      zip.file('README_DOWNLOAD_REPORT.txt', readmeContent);
    }
    
    const zipContent = await zip.generateAsync({ 
      type: "blob",
      compression: "DEFLATE",
      compressionOptions: { level: 6 }
    });
    
    saveAs(zipContent, zipFilename);
    
    // Show appropriate success message
    if (failCount > 0) {
      const openFailed = confirm(
        `✅ Partial Success!\n\n` +
        `Downloaded: ${successCount} files\n` +
        `Failed: ${failCount} files (CORS restrictions)\n\n` +
        `The ZIP contains successfully downloaded files and a README with failed file URLs.\n\n` +
        `Would you like to open the failed files in new tabs for manual download?`
      );
      
      if (openFailed) {
        failedFiles.forEach(({ url }, index) => {
          setTimeout(() => {
            window.open(url, '_blank');
          }, index * 800);
        });
      }
    } else {
      alert(`🎉 Success! All ${successCount} files downloaded successfully!`);
    }
    
    return { success: true, downloaded: successCount, failed: failCount };
  } catch (error) {
    console.error('Error creating ZIP file:', error);
    throw error;
  }
};

/**
 * Creates a proxy URL through the server to bypass CORS
 */
const createProxyUrl = (originalUrl) => {
  // Create a simple proxy by using the same domain but a different endpoint
  // This works if your server has a proxy endpoint
  return originalUrl; // For now, return original URL
};

/**
 * Opens files in new tabs for manual download (CORS fallback)
 */
const openFilesInTabs = (fileUrls, leadId) => {
  const totalFiles = fileUrls.length;
  
  // Show user what's happening
  const modalContent = `
    <div style="
      position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
      background: rgba(0,0,0,0.8); z-index: 10000; display: flex; 
      align-items: center; justify-content: center; font-family: Arial, sans-serif;
    ">
      <div style="
        background: white; padding: 30px; border-radius: 10px; 
        max-width: 500px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      ">
        <h2 style="color: #d32f2f; margin-bottom: 20px;">📁 Files Opening in New Tabs</h2>
        <p style="margin-bottom: 20px; color: #333;">
          Lead ID: <strong>${leadId}</strong><br>
          Opening ${totalFiles} files for download
        </p>
        <div style="
          background: #f5f5f5; padding: 15px; border-radius: 5px; 
          margin-bottom: 20px; text-align: left; font-size: 14px;
        ">
          <strong>📝 Instructions:</strong><br>
          1. Allow popups when prompted<br>
          2. Each file will open in a new tab<br>
          3. Save files manually (Ctrl+S or right-click → Save)<br>
          4. Close this dialog when done
        </div>
        <button onclick="this.parentElement.parentElement.remove()" style="
          background: #1976d2; color: white; border: none; 
          padding: 10px 20px; border-radius: 5px; cursor: pointer;
          font-size: 16px;
        ">Got it! Close</button>
      </div>
    </div>
  `;
  
  // Create modal
  const modalDiv = document.createElement('div');
  modalDiv.innerHTML = modalContent;
  document.body.appendChild(modalDiv);
  
  // Open files with delays
  fileUrls.forEach(({ url, filename }, index) => {
    if (url && url.trim() !== '') {
      setTimeout(() => {
        console.log(`Opening file ${index + 1}/${totalFiles}: ${filename}`);
        const newTab = window.open(url, '_blank');
        if (!newTab) {
          console.error(`Popup blocked for ${filename}. Please allow popups and try again.`);
          alert(`Popup was blocked for ${filename}. Please allow popups and try again.`);
        }
      }, index * 1000); // 1 second delay between each tab
    }
  });
};

/**
 * Creates a downloadable text file with all the URLs
 */
const createUrlListFile = (fileUrls, leadId) => {
  const urlListContent = 
    `AFFILIATE MARKETING FILES - Lead ID: ${leadId}\n` +
    `Generated on: ${new Date().toLocaleString()}\n` +
    `Total Files: ${fileUrls.length}\n` +
    `\n` +
    `DOWNLOAD INSTRUCTIONS:\n` +
    `======================\n` +
    `1. Copy each URL below\n` +
    `2. Paste it in a new browser tab\n` +
    `3. The file should download automatically\n` +
    `4. If it opens in browser, right-click and choose "Save As"\n` +
    `\n` +
    `FILE URLS:\n` +
    `==========\n` +
    fileUrls.map((file, index) => 
      `${index + 1}. ${file.filename}\n   ${file.url}\n`
    ).join('\n');

  const blob = new Blob([urlListContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Lead_${leadId}_File_URLs.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Downloads all document files for an affiliate marketing lead as ZIP
 * @param {Object} rowData - The row data containing file URLs
 */
export const downloadAffiliateMarketingFiles = async (rowData) => {
  const leadId = rowData.uniqueID || rowData.id || 'lead';
  
  console.log('Processing download for Lead ID:', leadId);
  console.log('Row data:', rowData);
  
  // Define all possible file fields and their display names
  const fileFields = {
    'Applicant_Aadhar_Card': 'Applicant_Aadhar_Card',
    'CoApplicant_Aadhar_Card': 'CoApplicant_Aadhar_Card',
    'Applicant_PAN_Card': 'Applicant_PAN_Card',
    'CoApplicant_PAN_Card': 'CoApplicant_PAN_Card',
    'oneYear_Bank_Statement': '12_Month_Bank_Statement',
    'GST_Returns': 'GST_Returns', 
    'Business_Registration_Document': 'Business_Registration_Document',
    'Electricity_Bill_Home': 'Electricity_Bill_Home',
    'Electricity_Bill_Office': 'Electricity_Bill_Office'
  };

  // Prepare file URLs array
  const fileUrls = [];
  const availableFiles = [];
  const unavailableFiles = [];
  
  Object.entries(fileFields).forEach(([fieldKey, displayName]) => {
    const fileUrl = rowData[fieldKey];
    
    if (fileUrl && fileUrl.trim() !== '' && fileUrl.toLowerCase() !== 'null' && fileUrl.toLowerCase() !== 'undefined') {
      // Get file extension from URL
      let extension = 'pdf'; // default
      try {
        const urlParts = fileUrl.split('.');
        if (urlParts.length > 1) {
          extension = urlParts[urlParts.length - 1].split('?')[0].toLowerCase();
        }
        
        // If it's an image URL, try to detect the type
        if (fileUrl.includes('.jpeg') || fileUrl.includes('.jpg')) extension = 'jpg';
        else if (fileUrl.includes('.png')) extension = 'png';
        else if (fileUrl.includes('.pdf')) extension = 'pdf';
      } catch (e) {
        console.log('Error parsing URL extension:', e);
      }
      
      const filename = `${displayName}.${extension}`;
      
      fileUrls.push({
        url: fileUrl,
        filename: filename
      });
      availableFiles.push(displayName);
    } else {
      unavailableFiles.push(displayName);
    }
  });

  console.log(`Available files (${availableFiles.length}):`, availableFiles);
  console.log(`Unavailable files (${unavailableFiles.length}):`, unavailableFiles);

  if (fileUrls.length === 0) {
    throw new Error(`No files available for download for Lead ID: ${leadId}\n\nAll document fields appear to be empty or contain invalid URLs.`);
  }

  const zipFilename = `Lead_${leadId}_Documents.zip`;
  
  try {
    // First attempt: Try to download as ZIP
    console.log(`Attempting ZIP download for ${fileUrls.length} files...`);
    return await downloadFilesAsZip(fileUrls, zipFilename);
    
  } catch (error) {
    console.log('ZIP download failed, providing alternative options:', error.message);
    
    // Show user options when ZIP download fails
    const choice = confirm(
      `❌ ZIP Download Failed Due to CORS Restrictions\n\n` +
      `Lead ID: ${leadId}\n` +
      `Available Files: ${fileUrls.length}\n\n` +
      `🔧 SOLUTION OPTIONS:\n\n` +
      `✅ YES = Open all files in new tabs for manual download\n` +
      `❌ NO = Download a text file with all URLs\n\n` +
      `Choose your preferred method:`
    );
    
    if (choice) {
      // Option 1: Open files in new tabs
      openFilesInTabs(fileUrls, leadId);
      throw new Error('Files are being opened in new tabs for manual download');
    } else {
      // Option 2: Download URL list as text file
      createUrlListFile(fileUrls, leadId);
      throw new Error('Downloaded URL list file. Use the URLs to download files manually.');
    }
  }
};
