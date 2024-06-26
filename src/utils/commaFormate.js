export function numberToIndianFormat(number) {
  const [integerPart, decimalPart] = number.toString().split(".");
  let lastThreeDigits = integerPart.slice(-3);
  const otherDigits = integerPart.slice(0, -3);

  if (otherDigits !== "") {
    lastThreeDigits = "," + lastThreeDigits;
  }

  const formattedIntegerPart =
    otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThreeDigits;
  return decimalPart
    ? formattedIntegerPart + "." + decimalPart
    : formattedIntegerPart;
}
