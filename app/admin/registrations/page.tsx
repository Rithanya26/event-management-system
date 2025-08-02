"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, CheckCircle, XCircle } from "lucide-react"

interface Registration {
  id: string
  studentName: string
  eventName: string
  eventId: string
  registrationDate: string
  paymentStatus: "paid" | "pending"
  transactionId?: string
}

export default function ManageRegistrations() {
  const router = useRouter()
  const [registrations, setRegistrations] = useState<Registration[]>([])

  useEffect(() => {
    const userType = localStorage.getItem("userType")
    if (userType !== "admin") {
      router.push("/")
      return
    }

    // Load registrations from localStorage
    const savedRegistrations = localStorage.getItem("registrations")
    if (savedRegistrations) {
      setRegistrations(JSON.parse(savedRegistrations))
    }
  }, [router])

  const getStatusBadge = (status: string) => {
    if (status === "paid") {
      return (
        <Badge className="bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Paid
        </Badge>
      )
    }
    return (
      <Badge variant="destructive">
        <XCircle className="w-3 h-3 mr-1" />
        Pending
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" onClick={() => router.push("/admin/dashboard")} className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Manage Registrations</h1>
              <p className="text-gray-600">View and manage student event registrations</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Student Registrations
            </CardTitle>
            <CardDescription>All student registrations across events</CardDescription>
          </CardHeader>
          <CardContent>
            {registrations.length === 0 ? (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No registrations yet</p>
                <p className="text-sm text-gray-400">Students will appear here once they register for events</p>
              </div>
            ) : (
              <div className="space-y-4">
                {registrations.map((registration) => (
                  <div key={registration.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-semibold">{registration.studentName}</h3>
                      <p className="text-sm text-gray-600">{registration.eventName}</p>
                      <p className="text-xs text-gray-500">
                        Registered on {new Date(registration.registrationDate).toLocaleDateString()}
                      </p>
                      {registration.transactionId && (
                        <p className="text-xs text-gray-500">Transaction ID: {registration.transactionId}</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">{getStatusBadge(registration.paymentStatus)}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
