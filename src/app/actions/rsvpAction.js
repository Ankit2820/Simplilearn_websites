// app/actions/rsvpAction.js
"use server"; 
import Airtable from "airtable";

export async function rsvpAction(formData) {
  const email = formData.get("email");

  if (!email) {
    return { success: false, message: "Email is required" };
  }

  const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
    process.env.AIRTABLE_BASE_ID
  );

  try {
    await base(process.env.AIRTABLE_TABLE_NAME).create([
      { fields: { Email: email } },
    ]);
    return { success: true, message: "RSVP submitted successfully!" };
  } catch (error) {
    console.error("Airtable Error:", error);
    return { success: false, message: error.message };
  }
}
