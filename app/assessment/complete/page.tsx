"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { toast } from "sonner"
import type { AssessmentResult } from "@/types/assessment"

// Key for storing responses in localStorage
const STORAGE_KEY = "gem_assessment_responses"

export default function CompletePage() {
  const router = useRouter()
  const supabase = createClientComponentClient()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  })
  const [errors, setErrors] = useState({
    name: "",
    email: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
    setErrors({
      ...errors,
      [name]: "",
    })
  }

  const validateForm = () => {
    let valid = true
    const newErrors = { ...errors }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
      valid = false
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
      valid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
      valid = false
    }

    setErrors(newErrors)
    return valid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      // Get assessment result from localStorage
      const savedResult = localStorage.getItem("gem_assessment_result")
      let assessmentResult: AssessmentResult | null = null

      if (savedResult) {
        assessmentResult = JSON.parse(savedResult)
      }

      // Store user info in localStorage
      const userInfo = {
        name: formData.name,
        email: formData.email,
        timestamp: new Date().toISOString(),
      }

      localStorage.setItem("gem_user_info", JSON.stringify(userInfo))

      // Save user to Supabase users table
      const { data: userData, error: userError } = await supabase
        .from("users")
        .upsert(
          {
            email: formData.email,
            name: formData.name,
            created_at: new Date().toISOString(),
          },
          { onConflict: "email" },
        )
        .select()

      if (userError) {
        console.error("Error saving user:", userError)
        toast.error("Error saving user information")
        throw userError
      }

      // Save assessment result to Supabase assessments table
      if (assessmentResult) {
        const { error: assessmentError } = await supabase.from("assessments").insert({
          user_email: formData.email,
          domain_scores: assessmentResult.domainScores,
          virtue_scores: assessmentResult.virtueScores,
          created_at: new Date().toISOString(),
        })

        if (assessmentError) {
          console.error("Error saving assessment:", assessmentError)
          toast.error("Error saving assessment results")
          throw assessmentError
        }
      }

      // Redirect to results page
      router.push("/assessment/results")
    } catch (error) {
      console.error("Submission error:", error)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="py-4 px-4 md:px-8 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={140}
              height={50}
              className="h-8 md:h-10 w-auto"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          className="w-full max-w-md bg-white rounded-xl shadow-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Assessment Complete!</h1>
            <p className="text-gray-600">Enter your email to unlock your full Growth Map and insights.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Processing...
                </span>
              ) : (
                "View My Results"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>We respect your privacy. Your information will only be used to deliver your assessment results.</p>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
