"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, User, Calendar, CheckCircle } from "lucide-react"

interface Registration {
  id: string
  studentName: string
  eventName: string
  eventId: string
  registrationDate: string
  paymentStatus: string
  transactionId: string
}

export default function StudentProfile() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [registrations, setRegistrations] = useState<Registration[]>([])

  useEffect(() => {
    const userType = localStorage.getItem("userType")
    const storedUsername = localStorage.getItem("username")

    if (userType !== "student") {
      router.push("/")
      return
    }

    setUsername(storedUsername || "")

    // Load user's registrations
    const savedRegistrations = localStorage.getItem("registrations")
    if (savedRegistrations) {
      const allRegistrations = JSON.parse(savedRegistrations)
      const userRegistrations = allRegistrations.filter((reg: Registration) => reg.studentName === storedUsername)
      setRegistrations(userRegistrations)
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" onClick={() => router.push("/student/dashboard")} className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
              <p className="text-gray-600">View your registered events</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Username</p>
                <p className="font-semibold">{username}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Registrations</p>
                <p className="font-semibold">{registrations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* My Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              My Registered Events
            </CardTitle>
            <CardDescription>Events you have registered for</CardDescription>
          </CardHeader>
          <CardContent>
            {registrations.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No registrations yet</p>
                <p className="text-sm text-gray-400 mb-4">Start exploring events to register</p>
                <Button onClick={() => router.push("/student/dashboard")}>Browse Events</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {registrations.map((registration) => (
                  <div key={registration.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-semibold">{registration.eventName}</h3>
                      <p className="text-sm text-gray-600">
                        Registered on {new Date(registration.registrationDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-500">Transaction ID: {registration.transactionId}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Paid
                      </Badge>
                    </div>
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

