"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, CreditCard, CheckCircle } from "lucide-react"

interface Event {
  id: string
  name: string
  fee: number
}

export default function PaymentPage() {
  const router = useRouter()
  const params = useParams()
  const [event, setEvent] = useState<Event | null>(null)
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    transactionId: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  useEffect(() => {
    const userType = localStorage.getItem("userType")
    if (userType !== "student") {
      router.push("/")
      return
    }

    // Load event details
    const savedEvents = localStorage.getItem("events")
    if (savedEvents) {
      const events = JSON.parse(savedEvents)
      const foundEvent = events.find((e: Event) => e.id === params.id)
      setEvent(foundEvent || null)
    }

    // Generate random transaction ID
    setPaymentData((prev) => ({
      ...prev,
      transactionId: "TXN" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    }))
  }, [params.id, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      // Create registration record
      const username = localStorage.getItem("username")
      const newRegistration = {
        id: Date.now().toString(),
        studentName: username,
        eventName: event?.name,
        eventId: params.id,
        registrationDate: new Date().toISOString(),
        paymentStatus: "paid",
        transactionId: paymentData.transactionId,
      }

      // Save registration
      const existingRegistrations = JSON.parse(localStorage.getItem("registrations") || "[]")
      const updatedRegistrations = [...existingRegistrations, newRegistration]
      localStorage.setItem("registrations", JSON.stringify(updatedRegistrations))

      setIsProcessing(false)
      setPaymentSuccess(true)
    }, 2000)
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">You have successfully registered for {event?.name}</p>
            <p className="text-sm text-gray-500 mb-6">Transaction ID: {paymentData.transactionId}</p>
            <div className="space-y-2">
              <Button onClick={() => router.push("/student/profile")} className="w-full">
                View My Registrations
              </Button>
              <Button onClick={() => router.push("/student/dashboard")} variant="outline" className="w-full">
                Back to Events
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Event not found</h2>
          <Button onClick={() => router.push("/student/dashboard")}>Back to Dashboard</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" onClick={() => router.push(`/student/event/${params.id}`)} className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Event
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Payment</h1>
              <p className="text-gray-600">Complete your registration payment</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Event:</span>
                  <span className="font-semibold">{event.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Registration Fee:</span>
                  <span>₹{event.fee}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total:</span>
                  <span>₹{event.fee}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Payment Details
              </CardTitle>
              <CardDescription>This is a demo payment form</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <Label htmlFor="cardholderName">Cardholder Name</Label>
                  <Input
                    id="cardholderName"
                    name="cardholderName"
                    placeholder="John Doe"
                    value={paymentData.cardholderName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      name="expiryDate"
                      placeholder="MM/YY"
                      value={paymentData.expiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      name="cvv"
                      placeholder="123"
                      value={paymentData.cvv}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="transactionId">Transaction ID (Auto-generated)</Label>
                  <Input
                    id="transactionId"
                    name="transactionId"
                    value={paymentData.transactionId}
                    readOnly
                    className="bg-gray-50"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isProcessing}>
                  {isProcessing ? "Processing Payment..." : `Pay ₹${event.fee}`}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

