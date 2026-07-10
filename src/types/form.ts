export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface EmailApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}
