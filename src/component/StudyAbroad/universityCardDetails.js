const currencyByCountry = new Map([
  ["australia", "Australian dollar"],
  ["new zealand", "New Zealand dollar"],
  ["canada", "Canadian dollar"],
  ["usa", "US dollar"],
  ["united states", "US dollar"],
  ["uk", "Pound"],
  ["united kingdom", "Pound"],
]);

export function formatUniversityCountry(country) {
  const currency = currencyByCountry.get(country?.trim().toLowerCase());
  return currency ? country.trim() + " (" + currency + ")" : country;
}

export function formatUniversityFees(fees) {
  if (typeof fees !== "string") return fees;
  return fees
    .replaceAll("â€“", "–")
    .replaceAll("Â£", "£");
}
