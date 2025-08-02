"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, DollarSign, LogOut, User, Trophy } from "lucide-react"

interface Event {
  id: string
  name: string
  description: string
  date: string
  time: string
  location: string
  fee: number
}

export default function StudentDashboard() {
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [username, setUsername] = useState("")

  useEffect(() => {
    const userType = localStorage.getItem("userType")
    const storedUsername = localStorage.getItem("username")

    if (userType !== "student") {
      router.push("/")
      return
    }

    setUsername(storedUsername || "")

    // Load events from localStorage
    const savedEvents = localStorage.getItem("events")
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userType")
    localStorage.removeItem("username")
    router.push("/")
  }

  const handleEventClick = (eventId: string) => {
    router.push(`/student/event/${eventId}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome, {username}!</h1>
              <p className="text-gray-600">Discover and register for exciting events</p>
            </div>
            <div className="flex space-x-2">
              <Button onClick={() => router.push("/student/profile")} variant="outline">
                <User className="w-4 h-4 mr-2" />
                My Profile
              </Button>
              <Button onClick={() => router.push("/student/winners")} variant="outline">
                <Trophy className="w-4 h-4 mr-2" />
                Past Winners
              </Button>
              <Button onClick={handleLogout} variant="outline">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>

          {events.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No events available at the moment</p>
                <p className="text-sm text-gray-400">Check back later for new events!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <Card
                  key={event.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleEventClick(event.id)}
                >
                  <CardHeader>
                    <CardTitle className="text-lg">{event.name}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {event.description || "Join us for this exciting event!"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(event.date).toLocaleDateString()} at {event.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <Badge variant="secondary" className="flex items-center">
                          <DollarSign className="w-3 h-3 mr-1" />₹{event.fee}
                        </Badge>
                        <Button size="sm">View Details</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

