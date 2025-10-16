"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { predictWithML } from "@/lib/ml-prediction-model"
import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react"

export function RiskAssessmentVisualization({ patient }) {
  const prediction = predictWithML(patient)
  const riskScore = prediction.riskScore

  // Risk gauge data
  const getRiskLevel = (score) => {
    if (score < 30) return { label: "Low Risk", color: "#22c55e", icon: CheckCircle }
    if (score < 60) return { label: "Moderate Risk", color: "#eab308", icon: AlertTriangle }
    return { label: "High Risk", color: "#ef4444", icon: AlertCircle }
  }

  const riskLevel = getRiskLevel(riskScore)
  const RiskIcon = riskLevel.icon

  const factorData = (prediction.factors || []).map((factor) => ({
    name: factor.name || "Unknown",
    impact: isNaN(factor.impact) ? 0 : Math.abs(factor.impact),
    isNegative: factor.impact < 0,
  }))

  // Risk score gauge visualization
  const gaugeSegments = [
    { range: "0-30", label: "Low", color: "#22c55e", start: 0, end: 30 },
    { range: "30-60", label: "Moderate", color: "#eab308", start: 30, end: 60 },
    { range: "60-100", label: "High", color: "#ef4444", start: 60, end: 100 },
  ]

  const priorityRecommendations = (prediction.recommendations || []).map((rec, idx) => ({
    id: idx,
    text: rec || "No recommendation",
    priority: idx < 2 ? "high" : "medium",
  }))

  return (
    <div className="space-y-6">
      {/* Risk Score Gauge */}
      <Card className="border-slate-700 bg-slate-800">
        <CardHeader>
          <CardTitle className="text-white">ML Risk Assessment Score</CardTitle>
          <CardDescription className="text-slate-400">
            Logistic Regression based heart disease risk evaluation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Large Gauge Display */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative h-40 w-40">
              {/* Gauge background */}
              <svg className="h-full w-full" viewBox="0 0 200 120">
                {/* Gauge segments */}
                {gaugeSegments.map((segment, idx) => (
                  <path
                    key={idx}
                    d={`M ${30 + idx * 50} 100 A 70 70 0 0 1 ${80 + idx * 50} 100`}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="12"
                    opacity="0.3"
                  />
                ))}
                {/* Needle */}
                <g transform={`rotate(${(isNaN(riskScore) ? 0 : riskScore / 100) * 180 - 90} 100 100)`}>
                  <line x1="100" y1="100" x2="100" y2="30" stroke="#e2e8f0" strokeWidth="3" />
                  <circle cx="100" cy="100" r="6" fill="#e2e8f0" />
                </g>
              </svg>
              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl font-bold text-white">{isNaN(riskScore) ? "0" : riskScore.toFixed(1)}%</div>
                <div className="text-sm text-slate-400">Risk Score</div>
              </div>
            </div>

            {/* Risk Level Badge */}
            <div
              className="flex items-center gap-2 rounded-lg px-4 py-2"
              style={{ backgroundColor: `${riskLevel.color}20`, borderColor: riskLevel.color, borderWidth: 1 }}
            >
              <RiskIcon className="h-5 w-5" style={{ color: riskLevel.color }} />
              <span style={{ color: riskLevel.color }} className="font-semibold">
                {riskLevel.label}
              </span>
            </div>
          </div>

          {/* Risk Score Interpretation */}
          <div className="rounded-lg bg-slate-700/50 p-4">
            <p className="text-sm text-slate-300">
              {riskScore < 30
                ? "This patient has a low risk of developing heart disease. Continue with regular health check-ups and maintain a healthy lifestyle."
                : riskScore < 60
                  ? "This patient has a moderate risk of developing heart disease. Regular monitoring and lifestyle modifications are recommended."
                  : "This patient has a high risk of developing heart disease. Immediate medical consultation and intervention are strongly recommended."}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factors Breakdown */}
      <Card className="border-slate-700 bg-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Risk Factors Breakdown (ML Model)</CardTitle>
          <CardDescription className="text-slate-400">Individual contribution to overall risk</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={factorData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" width={120} />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Bar dataKey="impact" fill="#ef4444" radius={[0, 8, 8, 0]}>
                {factorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.isNegative ? "#22c55e" : "#ef4444"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Recommendations */}
      <Card className="border-slate-700 bg-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Clinical Recommendations</CardTitle>
          <CardDescription className="text-slate-400">Prioritized action items for patient care</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {priorityRecommendations.map((rec) => (
              <div
                key={rec.id}
                className={`flex gap-3 rounded-lg p-3 ${
                  rec.priority === "high"
                    ? "border-l-4 border-red-500 bg-red-500/10"
                    : "border-l-4 border-yellow-500 bg-yellow-500/10"
                }`}
              >
                <div className="flex-shrink-0 pt-0.5">
                  {rec.priority === "high" ? (
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-yellow-400" />
                  )}
                </div>
                <p className="text-sm text-slate-300">{rec.text}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Metrics Summary */}
      <Card className="border-slate-700 bg-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Key Metrics Summary</CardTitle>
          <CardDescription className="text-slate-400">Patient health indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Blood Pressure</p>
              <p className="mt-2 text-lg font-bold text-white">{patient.bloodPressure || "N/A"}</p>
              <p className="text-xs text-slate-400">mmHg</p>
            </div>
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Cholesterol</p>
              <p className="mt-2 text-lg font-bold text-white">{patient.cholesterol || "N/A"}</p>
              <p className="text-xs text-slate-400">mg/dL</p>
            </div>
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">BMI</p>
              <p className="mt-2 text-lg font-bold text-white">{patient.bmi || "N/A"}</p>
              <p className="text-xs text-slate-400">kg/m²</p>
            </div>
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Heart Rate</p>
              <p className="mt-2 text-lg font-bold text-white">{patient.heartRate || "N/A"}</p>
              <p className="text-xs text-slate-400">bpm</p>
            </div>
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Blood Sugar</p>
              <p className="mt-2 text-lg font-bold text-white">{patient.bloodSugar || "N/A"}</p>
              <p className="text-xs text-slate-400">mg/dL</p>
            </div>
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Exercise</p>
              <p className="mt-2 text-lg font-bold text-white">{patient.exercise || "N/A"}</p>
              <p className="text-xs text-slate-400">min/week</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
