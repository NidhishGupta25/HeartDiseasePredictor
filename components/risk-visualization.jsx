"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts"
import { predictWithML } from "@/lib/ml-prediction-model"

export function RiskVisualization({ patient }) {
  const prediction = predictWithML(patient)

  const parseValue = (val) => {
    const parsed = Number.parseFloat(val)
    return isNaN(parsed) ? 0 : parsed
  }

  // Prepare data for radar chart
  const radarData = [
    { category: "Age", value: Math.min((parseValue(patient.age) / 80) * 100, 100) },
    {
      category: "Blood Pressure",
      value: Math.min((parseValue(patient.bloodPressure?.split("/")[0]) / 180) * 100, 100),
    },
    { category: "Cholesterol", value: Math.min((parseValue(patient.cholesterol) / 300) * 100, 100) },
    { category: "BMI", value: Math.min((parseValue(patient.bmi) / 40) * 100, 100) },
    { category: "Blood Sugar", value: Math.min((parseValue(patient.bloodSugar) / 200) * 100, 100) },
  ]

  return (
    <Card className="border-slate-700 bg-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Risk Profile Analysis (ML Model)</CardTitle>
        <CardDescription className="text-slate-400">Visual representation of health metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#475569" />
            <PolarAngleAxis dataKey="category" stroke="#94a3b8" />
            <PolarRadiusAxis stroke="#64748b" />
            <Radar name="Risk Level" dataKey="value" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #475569",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#e2e8f0" }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
