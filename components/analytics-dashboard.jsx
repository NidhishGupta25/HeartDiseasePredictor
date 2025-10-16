"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { predictWithML } from "@/lib/ml-prediction-model"
import { Users, AlertTriangle, TrendingUp, Heart } from "lucide-react"

export function AnalyticsDashboard({ patients }) {
  // Calculate statistics using ML predictions
  const stats = {
    totalPatients: patients.length,
    highRisk: patients.filter((p) => predictWithML(p).riskScore >= 60).length,
    moderateRisk: patients.filter((p) => {
      const score = predictWithML(p).riskScore
      return score >= 30 && score < 60
    }).length,
    lowRisk: patients.filter((p) => predictWithML(p).riskScore < 30).length,
    averageRisk:
      patients.length > 0
        ? (patients.reduce((sum, p) => sum + predictWithML(p).riskScore, 0) / patients.length).toFixed(1)
        : 0,
  }

  // Risk distribution data
  const riskDistribution = [
    { name: "Low Risk", value: stats.lowRisk, color: "#22c55e" },
    { name: "Moderate Risk", value: stats.moderateRisk, color: "#eab308" },
    { name: "High Risk", value: stats.highRisk, color: "#ef4444" },
  ]

  // Age distribution data
  const ageGroups = {
    "20-30": 0,
    "31-40": 0,
    "41-50": 0,
    "51-60": 0,
    "61+": 0,
  }

  patients.forEach((p) => {
    const age = Number.parseInt(p.age)
    if (age <= 30) ageGroups["20-30"]++
    else if (age <= 40) ageGroups["31-40"]++
    else if (age <= 50) ageGroups["41-50"]++
    else if (age <= 60) ageGroups["51-60"]++
    else ageGroups["61+"]++
  })

  const ageData = Object.entries(ageGroups).map(([group, count]) => ({
    group,
    count,
  }))

  // Risk trend data (simulated based on patient order)
  const riskTrendData = patients.slice(-10).map((p, idx) => ({
    patient: `P${idx + 1}`,
    risk: predictWithML(p).riskScore,
  }))

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Users className="h-4 w-4 text-blue-400" />
              Total Patients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{stats.totalPatients}</div>
          </CardContent>
        </Card>

        <Card className="border-slate-700 bg-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              High Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-400">{stats.highRisk}</div>
          </CardContent>
        </Card>

        <Card className="border-slate-700 bg-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <TrendingUp className="h-4 w-4 text-yellow-400" />
              Avg Risk Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-400">{stats.averageRisk}%</div>
          </CardContent>
        </Card>

        <Card className="border-slate-700 bg-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Heart className="h-4 w-4 text-green-400" />
              Low Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-400">{stats.lowRisk}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Risk Distribution Pie Chart */}
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Risk Distribution</CardTitle>
            <CardDescription className="text-slate-400">Patient risk level breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            {patients.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-slate-400">No data available</div>
            )}
          </CardContent>
        </Card>

        {/* Age Distribution Bar Chart */}
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Age Distribution</CardTitle>
            <CardDescription className="text-slate-400">Patient count by age group</CardDescription>
          </CardHeader>
          <CardContent>
            {patients.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="group" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                  <Bar dataKey="count" fill="#ef4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-slate-400">No data available</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Risk Trend Chart */}
      {patients.length > 0 && (
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Recent Risk Scores (ML Predictions)</CardTitle>
            <CardDescription className="text-slate-400">Last 10 patients analyzed</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="patient" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="risk"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: "#ef4444", r: 4 }}
                  name="Risk Score (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
