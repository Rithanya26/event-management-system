"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Trophy, Plus } from "lucide-react"

interface Event {
  id: string
  name: string
}

interface Winner {
  id: string
  eventId: string
  eventName: string
  studentName: string
  position: number
  prize: string
  year: string
}

export default function ManageWinners() {
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [winners, setWinners] = useState<Winner[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    eventId: "",
    studentName: "",
    position: "",
    prize: "",
  })

  useEffect(() => {
    const userType = localStorage.getItem("userType")
    if (userType !== "admin") {
      router.push("/")
      return
    }

    // Load events
    const savedEvents = localStorage.getItem("events")
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents))
    }

    // Load winners
    const savedWinners = localStorage.getItem("winners")
    if (savedWinners) {
      setWinners(JSON.parse(savedWinners))
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const selectedEvent = events.find((event) => event.id === formData.eventId)
    if (!selectedEvent) return

    const newWinner: Winner = {
      id: Date.now().toString(),
      eventId: formData.eventId,
      eventName: selectedEvent.name,
      studentName: formData.studentName,
      position: Number.parseInt(formData.position),
      prize: formData.prize,
      year: new Date().getFullYear().toString(),
    }

    const updatedWinners = [...winners, newWinner]
    setWinners(updatedWinners)
    localStorage.setItem("winners", JSON.stringify(updatedWinners))

    // Reset form
    setFormData({
      eventId: "",
      studentName: "",
      position: "",
      prize: "",
    })
    setShowAddForm(false)
    alert("Winner added successfully!")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => router.push("/admin/dashboard")} className="mr-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Manage Winners</h1>
                <p className="text-gray-600">Add and manage event winners</p>
              </div>
            </div>
            <Button onClick={() => setShowAddForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Winner
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Winner Form */}
        {showAddForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Add New Winner</CardTitle>
              <CardDescription>Add a winner for an event</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="eventId">Event</Label>
                    <Select
                      value={formData.eventId}
                      onValueChange={(value) => setFormData({ ...formData, eventId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an event" />
                      </SelectTrigger>
                      <SelectContent>
                        {events.map((event) => (
                          <SelectItem key={event.id} value={event.id}>
                            {event.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="studentName">Student Name</Label>
                    <Input
                      id="studentName"
                      name="studentName"
                      placeholder="Enter student name"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="position">Position</Label>
                    <Select
                      value={formData.position}
                      onValueChange={(value) => setFormData({ ...formData, position: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st Place</SelectItem>
                        <SelectItem value="2">2nd Place</SelectItem>
                        <SelectItem value="3">3rd Place</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="prize">Prize Money</Label>
                    <Input
                      id="prize"
                      name="prize"
                      placeholder="e.g., ₹10,000"
                      value={formData.prize}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button type="submit">Add Winner</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Winners List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Trophy className="w-5 h-5 mr-2" />
              Current Winners
            </CardTitle>
            <CardDescription>All announced winners</CardDescription>
          </CardHeader>
          <CardContent>
            {winners.length === 0 ? (
              <div className="text-center py-8">
                <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No winners announced yet</p>
                <p className="text-sm text-gray-400">Add winners to display them to students</p>
              </div>
            ) : (
              <div className="space-y-4">
                {winners.map((winner) => (
                  <div key={winner.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">{winner.studentName}</h3>
                      <p className="text-sm text-gray-600">
                        {winner.eventName} - {winner.position === 1 ? "1st" : winner.position === 2 ? "2nd" : "3rd"}{" "}
                        Place
                      </p>
                      <p className="text-xs text-gray-500">Year: {winner.year}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">{winner.prize}</p>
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
