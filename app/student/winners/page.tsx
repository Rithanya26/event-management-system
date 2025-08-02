"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Trophy, Medal, Award } from "lucide-react"

interface Winner {
  id: string
  eventName: string
  studentName: string
  position: number
  year: string
  prize?: string
}

export default function PastWinners() {
  const router = useRouter()
  const [winners, setWinners] = useState<Winner[]>([])

  useEffect(() => {
    const userType = localStorage.getItem("userType")
    if (userType !== "student") {
      router.push("/")
      return
    }

    // Load sample winners data (in real app, this would come from backend)
    const sampleWinners: Winner[] = [
      {
        id: "1",
        eventName: "Annual Tech Fest",
        studentName: "Rahul Sharma",
        position: 1,
        year: "2023",
        prize: "₹10,000",
      },
      {
        id: "2",
        eventName: "Annual Tech Fest",
        studentName: "Priya Patel",
        position: 2,
        year: "2023",
        prize: "₹5,000",
      },
      {
        id: "3",
        eventName: "Cultural Night",
        studentName: "Amit Kumar",
        position: 1,
        year: "2023",
        prize: "₹7,500",
      },
      {
        id: "4",
        eventName: "Sports Championship",
        studentName: "Sneha Reddy",
        position: 1,
        year: "2022",
        prize: "₹8,000",
      },
      {
        id: "5",
        eventName: "Coding Competition",
        studentName: "Vikash Singh",
        position: 1,
        year: "2022",
        prize: "₹12,000",
      },
    ]

    setWinners(sampleWinners)
  }, [router])

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-600" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-500" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return <Award className="w-5 h-5 text-blue-600" />
    }
  }

  const getPositionBadge = (position: number) => {
    const colors = {
      1: "bg-yellow-100 text-yellow-800",
      2: "bg-gray-100 text-gray-800",
      3: "bg-amber-100 text-amber-800",
    }

    return (
      <Badge className={colors[position as keyof typeof colors] || "bg-blue-100 text-blue-800"}>
        {position === 1
          ? "1st Place"
          : position === 2
            ? "2nd Place"
            : position === 3
              ? "3rd Place"
              : `${position}th Place`}
      </Badge>
    )
  }

  const groupedWinners = winners.reduce(
    (acc, winner) => {
      if (!acc[winner.year]) {
        acc[winner.year] = []
      }
      acc[winner.year].push(winner)
      return acc
    },
    {} as Record<string, Winner[]>,
  )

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
              <h1 className="text-2xl font-bold text-gray-900">Past Winners</h1>
              <p className="text-gray-600">Celebrating our event champions</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {Object.keys(groupedWinners)
          .sort()
          .reverse()
          .map((year) => (
            <div key={year} className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
                {year} Winners
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedWinners[year].map((winner) => (
                  <Card key={winner.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                        {getPositionIcon(winner.position)}
                      </div>
                      <CardTitle className="text-lg">{winner.eventName}</CardTitle>
                      <CardDescription>{winner.year}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-lg">{winner.studentName}</p>
                          {getPositionBadge(winner.position)}
                        </div>

                        {winner.prize && (
                          <div className="pt-2 border-t">
                            <p className="text-sm text-gray-600">Prize Money</p>
                            <p className="font-semibold text-green-600">{winner.prize}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}

        {winners.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No winners announced yet</p>
              <p className="text-sm text-gray-400">Check back after events are completed!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

