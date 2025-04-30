"use server"

import { createServerActionClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { randomUUID } from "crypto"
import sgMail from "@sendgrid/mail"
import type { AssessmentResult } from "@/types/assessment"

// Define the user info type
type UserInfo = {
  name: string
  email: string
}

// Configure SendGrid
if (!process.env.SENDGRID_API_KEY) {
  console.error("SENDGRID_API_KEY is not configured")
}

if (!process.env.EMAIL_FROM) {
  console.error("EMAIL_FROM is not configured")
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY || "")

export async function saveUserInfo(userInfo: UserInfo) {
  try {
    const supabase = createServerActionClient({ cookies })

    // First check if user already exists
    const { data: existingUser, error: fetchError } = await supabase
      .from("users")
      .select("id")
      .eq("email", userInfo.email)
      .single()

    if (fetchError && fetchError.code !== "PGRST116") { // PGRST116 is "no rows returned" error
      throw fetchError
    }

    let userId: string

    if (existingUser) {
      // Use existing user's ID
      userId = existingUser.id
    } else {
      // Generate a new ID for new users
      userId = randomUUID()

      // Insert new user data into the users table
      const { error: insertError } = await supabase
        .from("users")
        .insert({
          id: userId,
          name: userInfo.name,
          email: userInfo.email,
          created_at: new Date().toISOString(),
        })

      if (insertError) throw insertError
    }

    return { success: true, userId }
  } catch (error) {
    console.error("Error saving user info:", error)
    return { success: false, error: "Failed to save user information" }
  }
}

export async function saveAssessmentResult(userId: string, result: AssessmentResult) {
  try {
    const supabase = createServerActionClient({ cookies })

    // Insert assessment result into the assessment_results table
    const { data, error } = await supabase
      .from("assessment_results")
      .insert({
        user_id: userId,
        result_data: result,
        created_at: new Date().toISOString(),
      })
      .select()

    if (error) throw error

    return { success: true, resultId: data[0].id }
  } catch (error) {
    console.error("Error saving assessment result:", error)
    return { success: false, error: "Failed to save assessment result" }
  }
}

export async function sendResultEmail(email: string, name: string, resultId: string) {
  console.log("Sending email to:", email)
  try {
    if (!process.env.SENDGRID_API_KEY) {
      throw new Error("SendGrid API key is not configured")
    }

    if (!process.env.EMAIL_FROM) {
      throw new Error("Email FROM address is not configured")
    }

    const resultUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://mygem.com"}/assessment/report/${resultId}`

    // Email content
    const msg = {
      to: email,
      from: process.env.EMAIL_FROM,
      subject: "Your GEM Assessment Results",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #0062ff;">Your GEM Assessment Results</h1>
          <p>Hello ${name},</p>
          <p>Thank you for completing the GEM Assessment. Your personalized results are ready to view.</p>
          <p>You can access your full report anytime using the link below:</p>
          <p style="margin: 20px 0;">
            <a href="${resultUrl}" style="background-color: #0062ff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
              View Your Full Report
            </a>
          </p>
          <p>This link is unique to you and will allow you to revisit your results whenever you need.</p>
          <p>If you have any questions about your results, please don't hesitate to contact us.</p>
          <p>Best regards,<br>The GEM Team</p>
        </div>
      `,
    }

    // Send the email using SendGrid
    const response = await sgMail.send(msg)
    console.log("SendGrid response:", response)

    return { success: true }
  } catch (error) {
    console.error("Error sending email:", error)
    // Log more detailed error information
    if (error instanceof Error) {
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name
      })
    }
    return { success: false, error: "Failed to send email. Please check server logs for details." }
  }
}
