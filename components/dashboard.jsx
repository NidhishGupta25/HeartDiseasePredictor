"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PatientForm } from "./patient-form"
import { PredictionResults } from "./prediction-results"
import { RiskVisualization } from "./risk-visualization"
import { PatientRecords } from "./patient-records"
import { Heart } from "lucide-react"
import { AnalyticsDashboard } from "./analytics-dashboard"
import { RiskAssessmentVisualization } from "./risk-assessment-visualization"
import { initializeModel } from "@/lib/ml-prediction-model"

export function Dashboard() {
  const [patients, setPatients] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [modelInitialized, setModelInitialized] = useState(false)

  if (!modelInitialized) {
    initializeModel()
    setModelInitialized(true)
  }

  const handleAddPatient = (patientData) => {
    const newPatient = {
      id: Date.now(),
      ...patientData,
      timestamp: new Date().toISOString(),
    }
    setPatients([newPatient, ...patients])
    setSelectedPatient(newPatient)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-lg bg-gradient-to-br from-red-500 to-red-600 p-3">
            <Heart className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">CardioPredict</h1>
            <p className="text-slate-400">ML-Powered Early Detection of Heart Disease Risk</p>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="input" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-5 bg-slate-800">
            <TabsTrigger value="input" className="text-slate-300 data-[state=active]:text-white">
              Patient Input
            </TabsTrigger>
            <TabsTrigger value="results" className="text-slate-300 data-[state=active]:text-white">
              Predictions
            </TabsTrigger>
            <TabsTrigger value="assessment" className="text-slate-300 data-[state=active]:text-white">
              Assessment
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-slate-300 data-[state=active]:text-white">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="records" className="text-slate-300 data-[state=active]:text-white">
              Records
            </TabsTrigger>
          </TabsList>

          {/* Patient Input Tab */}
          <TabsContent value="input" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <PatientForm onSubmit={handleAddPatient} />
              </div>
              <div>
                <Card className="border-slate-700 bg-slate-800">
                  <CardHeader>
                    <CardTitle className="text-white">Quick Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-slate-300">
                    <div>
                      <p className="font-semibold text-slate-200">Total Patients</p>
                      <p className="text-2xl font-bold text-red-400">{patients.length}</p>
                    </div>
                    <div className="border-t border-slate-700 pt-3">
                      <p className="font-semibold text-slate-200">ML Model Status</p>
                      <p className="text-xs text-green-400">Logistic Regression Ready</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Predictions Tab */}
          <TabsContent value="results" className="space-y-6">
            {selectedPatient ? (
              <div className="grid gap-6 lg:grid-cols-2">
                <PredictionResults patient={selectedPatient} />
                <RiskVisualization patient={selectedPatient} />
              </div>
            ) : (
              <Card className="border-slate-700 bg-slate-800">
                <CardContent className="flex h-64 items-center justify-center">
                  <p className="text-slate-400">Select a patient to view predictions</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Assessment Tab */}
          <TabsContent value="assessment" className="space-y-6">
            {selectedPatient ? (
              <RiskAssessmentVisualization patient={selectedPatient} />
            ) : (
              <Card className="border-slate-700 bg-slate-800">
                <CardContent className="flex h-64 items-center justify-center">
                  <p className="text-slate-400">Select a patient to view risk assessment</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsDashboard patients={patients} />
          </TabsContent>

          {/* Records Tab */}
          <TabsContent value="records">
            <PatientRecords
              patients={patients}
              onSelectPatient={setSelectedPatient}
              selectedPatient={selectedPatient}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
