import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "./emailTemplate.js";

export const sendEmailToClient = async (email, name, clientURL) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "welcome to chat App!",
    html: createWelcomeEmailTemplate(name, clientURL),
  });
  if (error) {
    console.log("Error to send wellcome email", error);
    throw new Error("Filed to send welcome email");
  }
  console.log("Welcome email send successfully", data);
};
