const ALPHANUMERIC_ID_REGEX = /\b([a-zA-Z]+\d+|\d+[a-zA-Z]+)[a-zA-Z0-9]*\b/g;
const EMAIL_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;

export const checkSensitivity = (text: string): string | null => {
  // Check for suspicious standalone alphanumeric IDs
  if (ALPHANUMERIC_ID_REGEX.test(text)) {
    ALPHANUMERIC_ID_REGEX.lastIndex = 0;
    return "Sensitive information included, please remove!";
  }

  // Check for email addresses
  if (EMAIL_REGEX.test(text)) {
    EMAIL_REGEX.lastIndex = 0;
    return "Sensitive information included, please remove!";
  }

  return null;
};

export const getSensitiveMatches = (text: string): string[] => {
  const matches = new Set<string>();
  
  // Alphanumeric ID detection
  const idMatches = text.match(ALPHANUMERIC_ID_REGEX);
  if (idMatches) {
    idMatches.forEach(m => matches.add(m));
  }

  // Email format detection
  const emailMatches = text.match(EMAIL_REGEX);
  if (emailMatches) {
    emailMatches.forEach(m => matches.add(m));
  }

  return Array.from(matches);
};
