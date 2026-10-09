"use server";

import twilio from "twilio";

export async function sendSMS(messageData) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
  const myPhone = process.env.MY_PHONE_NUMBER;

  if (!accountSid || !authToken || !twilioPhone || !myPhone) {
    console.error("Twilio environment variables are missing");
    return { success: false, error: "Configuration missing" };
  }

  const client = twilio(accountSid, authToken);

  try {
    const message = await client.messages.create({
      body: `New Portfolio Message!\nFrom: ${messageData.name}\nSubject: ${messageData.subject}\nMessage: ${messageData.message}`,
      from: twilioPhone,
      to: myPhone,
    });

    console.log("SMS sent successfully:", message.sid);
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error("Error sending SMS:", error);
    return { success: false, error: error.message };
  }
}
