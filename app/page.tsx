"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GraduationCap, Shield } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [adminCredentials, setAdminCredentials] = useState({ username: "", password: "" })
  const [studentCredentials, setStudentCredentials] = useState({ username: "", password: "" })

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock authentication - in real app, validate against backend
    if (adminCredentials.username === "admin" && adminCredentials.password === "admin123") {
      localStorage.setItem("userType", "admin")
      localStorage.setItem("username", adminCredentials.username)
      router.push("/admin/dashboard")
    } else {
      alert("Invalid admin credentials")
    }
  }

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock authentication - in real app, validate against backend
    if (studentCredentials.username && studentCredentials.password) {
      localStorage.setItem("userType", "student")
      localStorage.setItem("username", studentCredentials.username)
      router.push("/student/dashboard")
    } else {
      alert("Please enter valid credentials")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">College Event Management System</h1>
          <p className="text-gray-600">Choose your login type to continue</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Admin Login */}
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <CardTitle className="text-2xl text-red-600">Admin Login</CardTitle>
              <CardDescription>Access administrative features</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <Label htmlFor="admin-username">Username</Label>
                  <Input
                    id="admin-username"
                    type="text"
                    placeholder="Enter admin username"
                    value={adminCredentials.username}
                    onChange={(e) => setAdminCredentials({ ...adminCredentials, username: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="Enter admin password"
                    value={adminCredentials.password}
                    onChange={(e) => setAdminCredentials({ ...adminCredentials, password: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                  Login as Admin
                </Button>
              </form>
              <p className="text-sm text-gray-500 mt-4 text-center">Demo: username: admin, password: admin123</p>
            </CardContent>
          </Card>

          {/* Student Login */}
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-blue-600">Student Login</CardTitle>
              <CardDescription>Access student features</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleStudentLogin} className="space-y-4">
                <div>
                  <Label htmlFor="student-username">Username</Label>
                  <Input
                    id="student-username"
                    type="text"
                    placeholder="Enter student username"
                    value={studentCredentials.username}
                    onChange={(e) => setStudentCredentials({ ...studentCredentials, username: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="student-password">Password</Label>
                  <Input
                    id="student-password"
                    type="password"
                    placeholder="Enter student password"
                    value={studentCredentials.password}
                    onChange={(e) => setStudentCredentials({ ...studentCredentials, password: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Login as Student
                </Button>
              </form>
              <p className="text-sm text-gray-500 mt-4 text-center">Demo: Use any username and password</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}