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
sgMail.setApiKey(process.env.SENDGRID_API_KEY || "")

export async function saveUserInfo(userInfo: UserInfo) {
  try {
    const cookieStore = cookies()
    const supabase = createServerActionClient({ cookies: () => cookieStore })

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
    const cookieStore = cookies()
    const supabase = createServerActionClient({ cookies: () => cookieStore })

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
  // Validate input parameters
  if (!email || !name || !resultId) {
    console.error("Missing required parameters for email sending")
    return { success: false, error: "Missing required parameters" }
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    console.error("Invalid email format:", email)
    return { success: false, error: "Invalid email format" }
  }

  // Validate SendGrid API key
  if (!process.env.SENDGRID_API_KEY) {
    console.error("SendGrid API key is not configured")
    return { success: false, error: "Email service is not properly configured" }
  }

  console.log("Sending email to:", email)
  try {
    const resultUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://mygem.com"}/assessment/report/${resultId}`

    // Email content
    const msg = {
      to: email,
      from: process.env.EMAIL_FROM || "noreply@mygem.com",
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
    
    if (response[0].statusCode >= 200 && response[0].statusCode < 300) {
      console.log("Email sent successfully to:", email)
      return { success: true }
    } else {
      console.error("SendGrid returned non-success status code:", response[0].statusCode)
      return { success: false, error: "Failed to send email" }
    }
  } catch (error) {
    // Handle specific SendGrid errors
    if (error.response) {
      console.error("SendGrid API error:", {
        statusCode: error.response.statusCode,
        body: error.response.body,
        headers: error.response.headers
      })
      return { 
        success: false, 
        error: `Email service error: ${error.response.body?.errors?.[0]?.message || 'Unknown error'}`
      }
    }
    
    console.error("Error sending email:", error)
    return { success: false, error: "Failed to send email" }
  }
}
