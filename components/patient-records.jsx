"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { predictWithML } from "@/lib/ml-prediction-model"
import { Badge } from "@/components/ui/badge"

export function PatientRecords({ patients, onSelectPatient, selectedPatient }) {
  const getRiskColor = (risk) => {
    if (risk < 30) return "bg-green-500/20 text-green-400 border-green-500/30"
    if (risk < 60) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
    return "bg-red-500/20 text-red-400 border-red-500/30"
  }

  const getRiskLabel = (risk) => {
    if (risk < 30) return "Low"
    if (risk < 60) return "Moderate"
    return "High"
  }

  return (
    <Card className="border-slate-700 bg-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Patient Records</CardTitle>
        <CardDescription className="text-slate-400">Total patients: {patients.length}</CardDescription>
      </CardHeader>
      <CardContent>
        {patients.length === 0 ? (
          <div className="flex h-40 items-center justify-center">
            <p className="text-slate-400">No patient records yet. Add a patient to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {patients.map((patient) => {
              const prediction = predictWithML(patient)
              return (
                <div
                  key={patient.id}
                  className={`flex items-center justify-between rounded-lg border p-4 transition-colors ${
                    selectedPatient?.id === patient.id
                      ? "border-red-500/50 bg-slate-700/50"
                      : "border-slate-700 bg-slate-700/30 hover:bg-slate-700/50"
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-semibold text-white">{patient.name}</p>
                    <p className="text-sm text-slate-400">
                      Age: {patient.age} | BMI: {patient.bmi} | BP: {patient.bloodPressure}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={`${getRiskColor(prediction.riskScore)} border`}>
                      {getRiskLabel(prediction.riskScore)} Risk
                    </Badge>
                    <Button
                      onClick={() => onSelectPatient(patient)}
                      variant={selectedPatient?.id === patient.id ? "default" : "outline"}
                      size="sm"
                      className={
                        selectedPatient?.id === patient.id
                          ? "bg-red-500 hover:bg-red-600"
                          : "border-slate-600 text-slate-300 hover:bg-slate-700"
                      }
                    >
                      View
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
