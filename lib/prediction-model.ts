// Heart Disease Risk Prediction Model
// Based on Framingham Heart Study and clinical guidelines

export function calculateRiskScore(patient: any) {
  let riskScore = 0
  const factors: any[] = []

  // Age factor (increases with age)
  const age = Number.parseInt(patient.age)
  const ageFactor = Math.min(((age - 30) / 50) * 30, 30)
  riskScore += ageFactor
  factors.push({ name: "Age", impact: ageFactor })

  // Blood Pressure factor
  const [systolic, diastolic] = patient.bloodPressure.split("/").map(Number)
  let bpFactor = 0
  if (systolic >= 140 || diastolic >= 90) {
    bpFactor = 20
  } else if (systolic >= 130 || diastolic >= 80) {
    bpFactor = 10
  }
  riskScore += bpFactor
  factors.push({ name: "Blood Pressure", impact: bpFactor })

  // Cholesterol factor
  const cholesterol = Number.parseInt(patient.cholesterol)
  let cholFactor = 0
  if (cholesterol >= 240) {
    cholFactor = 15
  } else if (cholesterol >= 200) {
    cholFactor = 8
  }
  riskScore += cholFactor
  factors.push({ name: "Cholesterol", impact: cholFactor })

  // BMI factor
  const bmi = Number.parseFloat(patient.bmi)
  let bmiFactor = 0
  if (bmi >= 30) {
    bmiFactor = 12
  } else if (bmi >= 25) {
    bmiFactor = 6
  }
  riskScore += bmiFactor
  factors.push({ name: "BMI", impact: bmiFactor })

  // Blood Sugar factor
  const bloodSugar = Number.parseInt(patient.bloodSugar)
  let sugarFactor = 0
  if (bloodSugar >= 126) {
    sugarFactor = 15
  } else if (bloodSugar >= 100) {
    sugarFactor = 8
  }
  riskScore += sugarFactor
  factors.push({ name: "Blood Sugar", impact: sugarFactor })

  // Heart Rate factor
  const heartRate = Number.parseInt(patient.heartRate)
  let hrFactor = 0
  if (heartRate > 80) {
    hrFactor = 8
  }
  riskScore += hrFactor
  factors.push({ name: "Heart Rate", impact: hrFactor })

  // Smoking factor
  if (patient.smoking === "yes") {
    riskScore += 15
    factors.push({ name: "Smoking", impact: 15 })
  } else if (patient.smoking === "former") {
    riskScore += 5
    factors.push({ name: "Former Smoking", impact: 5 })
  }

  // Family History factor
  if (patient.familyHistory === "yes") {
    riskScore += 10
    factors.push({ name: "Family History", impact: 10 })
  }

  // Exercise factor (reduces risk)
  const exercise = Number.parseInt(patient.exercise)
  let exerciseFactor = 0
  if (exercise >= 150) {
    exerciseFactor = -8
  } else if (exercise >= 75) {
    exerciseFactor = -4
  }
  riskScore += exerciseFactor
  if (exerciseFactor !== 0) {
    factors.push({ name: "Regular Exercise", impact: exerciseFactor })
  }

  // Cap the score between 0 and 100
  riskScore = Math.max(0, Math.min(100, riskScore))

  // Generate recommendations based on risk factors
  const recommendations = generateRecommendations(patient, riskScore)

  return {
    riskScore,
    factors: factors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact)),
    recommendations,
  }
}

function generateRecommendations(patient: any, riskScore: number): string[] {
  const recommendations: string[] = []

  if (riskScore >= 60) {
    recommendations.push("Schedule an immediate consultation with a cardiologist")
    recommendations.push("Consider advanced cardiac testing (ECG, stress test)")
  } else if (riskScore >= 30) {
    recommendations.push("Schedule a regular check-up with your physician")
    recommendations.push("Consider cardiac screening tests")
  }

  const [systolic] = patient.bloodPressure.split("/").map(Number)
  if (systolic >= 140) {
    recommendations.push("Monitor blood pressure regularly and consider medication")
  }

  if (Number.parseInt(patient.cholesterol) >= 240) {
    recommendations.push("Reduce dietary cholesterol and saturated fats")
    recommendations.push("Consider cholesterol-lowering medication")
  }

  if (Number.parseFloat(patient.bmi) >= 30) {
    recommendations.push("Implement a weight loss program with diet and exercise")
  }

  if (Number.parseInt(patient.bloodSugar) >= 126) {
    recommendations.push("Get tested for diabetes and manage blood sugar levels")
  }

  if (patient.smoking === "yes") {
    recommendations.push("Quit smoking immediately - consult smoking cessation programs")
  }

  if (Number.parseInt(patient.exercise) < 150) {
    recommendations.push("Aim for at least 150 minutes of moderate exercise per week")
  }

  if (recommendations.length === 0) {
    recommendations.push("Maintain current healthy lifestyle habits")
    recommendations.push("Continue regular health check-ups annually")
  }

  return recommendations
}
