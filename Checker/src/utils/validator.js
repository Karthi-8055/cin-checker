const STATE_CODES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UT: "Uttarakhand",
  WB: "West Bengal"
};

const COMPANY_TYPES = {
  GOI: "Union Government Company",
  SGC: "State Government Company",
  PLC: "Public Limited Indian Company",
  PTC: "Private Limited Indian Company",
  FLC: "Foreign Public Limited Company",
  FTC: "Foreign Private Limited Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company",
  NPL: "Section 25 / Non-Profit Company"
};

export function identifyNumber(value) {
  const number = value.trim().toUpperCase().replace(/\s/g, "");

  if (/^[A-Z]{3}[0-9]{4}$/.test(number)) {
    return "LLPIN";
  }

  if (/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(number)) {
    return "CIN";
  }

  return "Invalid";
}

export function validateNumber(value) {
  const number = value.trim().toUpperCase().replace(/\s/g, "");

  if (!number) {
    return {
      valid: false,
      type: "Invalid",
      reason: "Please enter a number."
    };
  }

  // LLPIN validation
  if (/^[A-Z]{3}[0-9]{4}$/.test(number)) {
    return {
      valid: true,
      type: "LLP",
      reason: "Valid LLPIN format.",
      details: {
        companyType: "Limited Liability Partnership"
      }
    };
  }

  // CIN basic structure validation
  if (!/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(number)) {
    return {
      valid: false,
      type: "Invalid",
      reason: "Incorrect format. CIN must contain 21 characters."
    };
  }

  const listingCode = number[0];
  const industryCode = number.substring(1, 6);
  const stateCode = number.substring(6, 8);
  const year = Number(number.substring(8, 12));
  const companyCode = number.substring(12, 15);
  const registrationNumber = number.substring(15, 21);

  if (!STATE_CODES[stateCode]) {
    return {
      valid: false,
      type: "CIN",
      reason: "Invalid state code."
    };
  }

  if (year < 1900 || year > new Date().getFullYear()) {
    return {
      valid: false,
      type: "CIN",
      reason: "Invalid incorporation year."
    };
  }

  if (!COMPANY_TYPES[companyCode]) {
    return {
      valid: false,
      type: "CIN",
      reason: "Unknown company type code."
    };
  }

  if (industryCode === "00000" || registrationNumber === "000000") {
    return {
      valid: false,
      type: "CIN",
      reason: "Industry code or registration number is invalid."
    };
  }

  return {
    valid: true,
    type: "Company",
    reason: "Valid CIN format.",
    details: {
      listingStatus: listingCode === "L" ? "Listed" : "Unlisted",
      industryCode,
      state: STATE_CODES[stateCode],
      year,
      companyType: COMPANY_TYPES[companyCode],
      registrationNumber
    }
  };
}