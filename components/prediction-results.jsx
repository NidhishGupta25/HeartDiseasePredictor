"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { predictWithML } from "@/lib/ml-prediction-model"

export function PredictionResults({ patient }) {
  const prediction = predictWithML(patient)
  const { riskScore, probability, factors, recommendations, modelType } = prediction

  const getRiskLevel = (score) => {
    if (score >= 70) return { level: "CRITICAL", color: "bg-red-600", textColor: "text-red-600" }
    if (score >= 50) return { level: "HIGH", color: "bg-orange-600", textColor: "text-orange-600" }
    if (score >= 30) return { level: "MODERATE", color: "bg-yellow-600", textColor: "text-yellow-600" }
    return { level: "LOW", color: "bg-green-600", textColor: "text-green-600" }
  }

  const riskLevel = getRiskLevel(riskScore)

  return (
    <Card className="border-slate-700 bg-slate-800">
      <CardHeader>
        <CardTitle className="text-white">ML Prediction Results</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Patient Info */}
        <div className="border-b border-slate-700 pb-4">
          <p className="text-sm text-slate-400">
            Patient: <span className="text-white font-semibold">{patient.name || "Unknown"}</span>
          </p>
          <p className="text-sm text-slate-400">
            Model: <span className="text-blue-400 font-semibold">{modelType || "N/A"}</span>
          </p>
        </div>

        {/* Risk Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-slate-300">Heart Disease Risk Score</p>
            <Badge className={`${riskLevel.color} text-white text-lg px-3 py-1`}>
              {isNaN(riskScore) ? "0" : riskScore}%
            </Badge>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div
              className={`${riskLevel.color} h-3 rounded-full transition-all`}
              style={{ width: `${isNaN(riskScore) ? 0 : riskScore}%` }}
            />
          </div>
          <p className="text-sm text-slate-400">
            Risk Level: <span className={`font-semibold ${riskLevel.textColor}`}>{riskLevel.level}</span>
          </p>
          <p className="text-sm text-slate-400">
            Probability:{" "}
            <span className="font-semibold text-white">
              {isNaN(probability) ? "0.0" : (probability * 100).toFixed(1)}%
            </span>
          </p>
        </div>

        {/* Top Risk Factors */}
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-200">Top Contributing Factors</h4>
          <div className="space-y-2">
            {factors && factors.length > 0 ? (
              factors.slice(0, 5).map((factor, idx) => (
                <div key={idx} className="flex items-center justify-between bg-slate-700 p-3 rounded">
                  <span className="text-slate-300">{factor.name || "Unknown"}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-600 rounded h-2">
                      <div
                        className="bg-red-500 h-2 rounded"
                        style={{ width: `${isNaN(factor.impact) ? 0 : Math.min(factor.impact, 100)}%` }}
                      />
                    </div>
                    <span className="text-slate-400 text-sm w-8 text-right">
                      {isNaN(factor.impact) ? "0" : factor.impact}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-sm">No factors available</p>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-200">Clinical Recommendations</h4>
          <ul className="space-y-2">
            {recommendations && recommendations.length > 0 ? (
              recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-2 text-slate-300 text-sm">
                  <span className="text-red-400 font-bold">•</span>
                  <span>{rec || "No recommendation"}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-400 text-sm">No recommendations available</li>
            )}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
