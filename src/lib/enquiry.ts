export const enquiryFields = [
  "name",
  "company",
  "email",
  "phone",
  "project",
  "message",
] as const;

export type EnquiryField = (typeof enquiryFields)[number];
export type EnquiryValues = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: EnquiryErrors;
  values?: EnquiryValues;
};

export const initialEnquiryState: EnquiryState = { status: "idle" };

const maxLength: Record<EnquiryField, number> = {
  name: 100,
  company: 120,
  email: 254,
  phone: 30,
  project: 150,
  message: 3000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^\+?[\d\s().-]{6,30}$/;

export function readEnquiry(formData: FormData): EnquiryValues {
  const read = (field: EnquiryField) => String(formData.get(field) ?? "").trim();

  return {
    name: read("name"),
    company: read("company"),
    email: read("email"),
    phone: read("phone"),
    project: read("project"),
    message: read("message"),
  };
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (values.name.length < 2) errors.name = "Please enter your full name.";
  if (!emailPattern.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (values.message.length < 10)
    errors.message = "Please tell us a little more (10 characters or more).";
  if (values.phone && !phonePattern.test(values.phone))
    errors.phone = "Please enter a valid phone number.";

  for (const field of enquiryFields) {
    if (errors[field]) continue;

    if (values[field].length > maxLength[field]) {
      errors[field] = `Please keep this under ${maxLength[field]} characters.`;
    } else if (field !== "message" && /[\r\n]/.test(values[field])) {
      errors[field] = "Line breaks are not allowed here.";
    }
  }

  return errors;
}
