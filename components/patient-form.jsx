"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PatientForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    bloodPressure: "",
    cholesterol: "",
    heartRate: "",
    bloodSugar: "",
    bmi: "",
    smoking: "no",
    familyHistory: "no",
    exercise: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      name: "",
      age: "",
      gender: "",
      bloodPressure: "",
      cholesterol: "",
      heartRate: "",
      bloodSugar: "",
      bmi: "",
      smoking: "no",
      familyHistory: "no",
      exercise: "",
    })
  }

  return (
    <Card className="border-slate-700 bg-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Patient Health Record</CardTitle>
        <CardDescription className="text-slate-400">
          Enter patient information for ML-based risk assessment
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-200">Personal Information</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-300">
                  Patient Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age" className="text-slate-300">
                  Age
                </Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="45"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-slate-300">
                  Gender
                </Label>
                <Select value={formData.gender} onValueChange={(value) => handleSelectChange("gender", value)}>
                  <SelectTrigger className="border-slate-600 bg-slate-700 text-white">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className="border-slate-600 bg-slate-700">
                    <SelectItem value="male" className="text-white">
                      Male
                    </SelectItem>
                    <SelectItem value="female" className="text-white">
                      Female
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bmi" className="text-slate-300">
                  BMI
                </Label>
                <Input
                  id="bmi"
                  name="bmi"
                  type="number"
                  step="0.1"
                  value={formData.bmi}
                  onChange={handleChange}
                  placeholder="24.5"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          {/* Vital Signs */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-200">Vital Signs</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="bloodPressure" className="text-slate-300">
                  Blood Pressure (mmHg)
                </Label>
                <Input
                  id="bloodPressure"
                  name="bloodPressure"
                  value={formData.bloodPressure}
                  onChange={handleChange}
                  placeholder="120/80"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heartRate" className="text-slate-300">
                  Heart Rate (bpm)
                </Label>
                <Input
                  id="heartRate"
                  name="heartRate"
                  type="number"
                  value={formData.heartRate}
                  onChange={handleChange}
                  placeholder="72"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cholesterol" className="text-slate-300">
                  Cholesterol (mg/dL)
                </Label>
                <Input
                  id="cholesterol"
                  name="cholesterol"
                  type="number"
                  value={formData.cholesterol}
                  onChange={handleChange}
                  placeholder="200"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodSugar" className="text-slate-300">
                  Blood Sugar (mg/dL)
                </Label>
                <Input
                  id="bloodSugar"
                  name="bloodSugar"
                  type="number"
                  value={formData.bloodSugar}
                  onChange={handleChange}
                  placeholder="100"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exercise" className="text-slate-300">
                  Exercise (min/week)
                </Label>
                <Input
                  id="exercise"
                  name="exercise"
                  type="number"
                  value={formData.exercise}
                  onChange={handleChange}
                  placeholder="150"
                  required
                  className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          {/* Risk Factors */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-200">Risk Factors</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="smoking" className="text-slate-300">
                  Smoking Status
                </Label>
                <Select value={formData.smoking} onValueChange={(value) => handleSelectChange("smoking", value)}>
                  <SelectTrigger className="border-slate-600 bg-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-slate-600 bg-slate-700">
                    <SelectItem value="no" className="text-white">
                      No
                    </SelectItem>
                    <SelectItem value="yes" className="text-white">
                      Yes
                    </SelectItem>
                    <SelectItem value="former" className="text-white">
                      Former
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="familyHistory" className="text-slate-300">
                  Family History of Heart Disease
                </Label>
                <Select
                  value={formData.familyHistory}
                  onValueChange={(value) => handleSelectChange("familyHistory", value)}
                >
                  <SelectTrigger className="border-slate-600 bg-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-slate-600 bg-slate-700">
                    <SelectItem value="no" className="text-white">
                      No
                    </SelectItem>
                    <SelectItem value="yes" className="text-white">
                      Yes
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700"
          >
            Analyze Patient with ML Model
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
