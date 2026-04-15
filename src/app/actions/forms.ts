"use server";

type FormState = {
  success: boolean;
  message: string;
};

export async function submitInquiry(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, message: "Please fill in all required fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  // TODO: Integrate with email service (SendGrid, Resend, etc.)
  console.log("Contact inquiry:", { name, email, message });

  return {
    success: true,
    message: "Thank you! We'll get back to you within 24 hours.",
  };
}

export async function submitTailorMade(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const destination = formData.get("destination") as string;

  if (!name || !email || !destination) {
    return { success: false, message: "Please fill in all required fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  // TODO: Integrate with email service
  console.log("Tailor-made request:", Object.fromEntries(formData));

  return {
    success: true,
    message:
      "Thank you! Our travel expert will contact you within 24 hours to start designing your dream trip.",
  };
}

export async function submitPartner(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const companyName = formData.get("companyName") as string;
  const contactName = formData.get("contactName") as string;
  const email = formData.get("email") as string;

  if (!companyName || !contactName || !email) {
    return { success: false, message: "Please fill in all required fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  // TODO: Integrate with email service
  console.log("Partner application:", Object.fromEntries(formData));

  return {
    success: true,
    message:
      "Thank you for your interest! Our B2B team will review your application and respond within 48 hours.",
  };
}
