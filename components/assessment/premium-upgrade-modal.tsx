"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CheckCircle, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

interface PremiumUpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  onUpgrade: () => void
}

export default function PremiumUpgradeModal({ isOpen, onClose, onUpgrade }: PremiumUpgradeModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handleUpgrade = () => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      onUpgrade()
      onClose()
    }, 1500)
  }

  const features = [
    "Detailed analysis of each virtue",
    "Personalized growth recommendations",
    "Track your progress over time",
    "Access to premium content and exercises",
    "Priority support from our experts",
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-2xl border-0 shadow-xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-purple-500"></div>

        <DialogHeader className="pt-6">
          <div className="mx-auto bg-gradient-to-br from-pink-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Sparkles className="h-8 w-8 text-pink-500" />
          </div>
          <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            Upgrade to GEM Premium
          </DialogTitle>
          <DialogDescription className="text-center">
            Unlock detailed insights and personalized guidance
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-xl mb-6">
            <h3 className="font-bold text-lg mb-3 text-gray-800">Premium Features</h3>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            className="text-center mb-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
              $19.99
            </div>
            <div className="text-sm text-gray-500">One-time payment</div>
          </motion.div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row sm:justify-center gap-2">
          <Button variant="outline" onClick={onClose} className="sm:w-auto w-full border-gray-200 text-gray-700 rounded-full">
            Maybe Later
          </Button>
          <Button
            onClick={handleUpgrade}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 sm:w-auto w-full rounded-full"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <span className="flex items-center">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                Processing...
              </span>
            ) : (
              "Upgrade Now"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
