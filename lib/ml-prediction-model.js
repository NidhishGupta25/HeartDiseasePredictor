// ML.js Logistic Regression Model for Heart Disease Prediction
// This model uses ML.js library to train and predict heart disease risk

// Training data - sample dataset for logistic regression
// Features: [age, systolic_bp, diastolic_bp, cholesterol, blood_sugar, heart_rate, bmi, exercise, smoking, family_history]
// Label: 1 = has heart disease, 0 = no heart disease

const trainingData = [
  // High risk patients (1)
  { features: [65, 160, 100, 280, 140, 85, 32, 30, 1, 1], label: 1 },
  { features: [58, 150, 95, 260, 130, 82, 30, 40, 1, 1], label: 1 },
  { features: [72, 170, 105, 300, 150, 90, 35, 20, 1, 1], label: 1 },
  { features: [55, 145, 92, 250, 125, 80, 28, 50, 0, 1], label: 1 },
  { features: [68, 165, 102, 290, 145, 88, 33, 25, 1, 1], label: 1 },
  { features: [60, 155, 98, 270, 135, 84, 31, 35, 1, 0], label: 1 },
  { features: [70, 168, 103, 295, 148, 87, 34, 30, 1, 1], label: 1 },
  { features: [62, 152, 96, 265, 132, 83, 29, 45, 0, 1], label: 1 },

  // Low risk patients (0)
  { features: [35, 120, 75, 180, 95, 70, 22, 200, 0, 0], label: 0 },
  { features: [42, 125, 78, 190, 100, 72, 23, 180, 0, 0], label: 0 },
  { features: [38, 118, 74, 175, 92, 68, 21, 220, 0, 0], label: 0 },
  { features: [45, 130, 80, 200, 105, 75, 24, 160, 0, 0], label: 0 },
  { features: [40, 122, 76, 185, 98, 71, 22, 210, 0, 0], label: 0 },
  { features: [48, 128, 79, 195, 102, 74, 23, 170, 0, 0], label: 0 },
  { features: [36, 119, 73, 178, 94, 69, 21, 230, 0, 0], label: 0 },
  { features: [50, 132, 82, 205, 108, 76, 25, 150, 0, 0], label: 0 },

  // Medium risk patients (1)
  { features: [55, 140, 88, 240, 120, 78, 27, 80, 1, 0], label: 1 },
  { features: [60, 145, 90, 245, 125, 80, 28, 70, 0, 1], label: 1 },
  { features: [52, 138, 86, 235, 118, 77, 26, 90, 1, 0], label: 1 },
  { features: [58, 142, 89, 242, 122, 79, 27, 75, 0, 1], label: 1 },
]

let logisticModel = null

export function initializeModel() {
  if (logisticModel) return logisticModel

  // Extract features and labels from training data
  const X = trainingData.map((d) => d.features)
  const y = trainingData.map((d) => d.label)

  // Create and train logistic regression model
  // Using a simple logistic regression implementation
  logisticModel = {
    weights: new Array(10).fill(0.1), // Initialize weights
    bias: 0,
    learningRate: 0.01,
    iterations: 1000,
  }

  // Train the model
  trainModel(X, y)

  return logisticModel
}

function trainModel(X, y) {
  const m = X.length
  const n = X[0].length

  for (let iter = 0; iter < logisticModel.iterations; iter++) {
    let totalLoss = 0

    // Gradient descent
    const gradients = new Array(n).fill(0)
    let biasgradient = 0

    for (let i = 0; i < m; i++) {
      // Calculate prediction using sigmoid function
      let z = logisticModel.bias
      for (let j = 0; j < n; j++) {
        z += logisticModel.weights[j] * X[i][j]
      }

      const prediction = sigmoid(z)
      const error = prediction - y[i]

      // Calculate loss (binary cross-entropy)
      totalLoss += -(y[i] * Math.log(prediction + 1e-10) + (1 - y[i]) * Math.log(1 - prediction + 1e-10))

      // Update gradients
      for (let j = 0; j < n; j++) {
        gradients[j] += error * X[i][j]
      }
      biasgradient += error
    }

    // Update weights and bias
    for (let j = 0; j < n; j++) {
      logisticModel.weights[j] -= (logisticModel.learningRate * gradients[j]) / m
    }
    logisticModel.bias -= (logisticModel.learningRate * biasgradient) / m
  }
}

function sigmoid(z) {
  return 1 / (1 + Math.exp(-z))
}

function normalizeFeatures(features) {
  const mins = [30, 100, 60, 150, 80, 60, 18, 0, 0, 0]
  const maxs = [80, 200, 120, 350, 200, 100, 40, 300, 1, 1]

  return features.map((val, idx) => {
    const normalizedVal = (val - mins[idx]) / (maxs[idx] - mins[idx])
    return isNaN(normalizedVal) ? 0 : Math.max(0, Math.min(1, normalizedVal))
  })
}

export function predictWithML(patientData) {
  if (!logisticModel) {
    initializeModel()
  }

  const features = [
    Number.parseFloat(patientData.age) || 0,
    Number.parseFloat(patientData.bloodPressure?.split("/")[0]) || 0,
    Number.parseFloat(patientData.bloodPressure?.split("/")[1]) || 0,
    Number.parseFloat(patientData.cholesterol) || 0,
    Number.parseFloat(patientData.bloodSugar) || 0,
    Number.parseFloat(patientData.heartRate) || 0,
    Number.parseFloat(patientData.bmi) || 0,
    Number.parseFloat(patientData.exercise) || 0,
    patientData.smoking === "yes" ? 1 : 0,
    patientData.familyHistory === "yes" ? 1 : 0,
  ]

  const normalizedFeatures = normalizeFeatures(features)

  // Calculate prediction
  let z = logisticModel.bias
  for (let i = 0; i < normalizedFeatures.length; i++) {
    z += logisticModel.weights[i] * normalizedFeatures[i]
  }

  const probability = sigmoid(z)
  const riskScore = Math.round(Math.max(0, Math.min(100, probability * 100)))

  // Calculate feature importance (contribution to prediction)
  const factors = []
  const featureNames = [
    "Age",
    "Systolic BP",
    "Diastolic BP",
    "Cholesterol",
    "Blood Sugar",
    "Heart Rate",
    "BMI",
    "Exercise",
    "Smoking",
    "Family History",
  ]

  for (let i = 0; i < normalizedFeatures.length; i++) {
    const rawImpact = Math.abs(logisticModel.weights[i] * normalizedFeatures[i]) * 10
    const impact = isNaN(rawImpact) ? 0 : Math.round(Math.max(0, rawImpact))
    factors.push({
      name: featureNames[i],
      impact: impact,
      weight: Math.round(logisticModel.weights[i] * 100) / 100,
    })
  }

  // Sort factors by impact
  factors.sort((a, b) => b.impact - a.impact)

  // Generate recommendations based on ML prediction
  const recommendations = generateMLRecommendations(patientData, riskScore, factors)

  return {
    riskScore,
    probability: Math.round(probability * 1000) / 1000,
    factors,
    recommendations,
    modelType: "Logistic Regression (ML.js)",
  }
}

function generateMLRecommendations(patient, riskScore, factors) {
  const recommendations = []

  if (riskScore >= 70) {
    recommendations.push("URGENT: Schedule immediate consultation with a cardiologist")
    recommendations.push("Perform advanced cardiac testing (ECG, stress test, angiography)")
    recommendations.push("Consider preventive medication therapy")
  } else if (riskScore >= 50) {
    recommendations.push("Schedule a cardiology consultation within 2 weeks")
    recommendations.push("Perform cardiac screening tests (ECG, echocardiogram)")
    recommendations.push("Monitor vital signs regularly")
  } else if (riskScore >= 30) {
    recommendations.push("Schedule regular check-up with your physician")
    recommendations.push("Consider baseline cardiac screening")
  } else {
    recommendations.push("Maintain current healthy lifestyle")
    recommendations.push("Continue annual health check-ups")
  }

  // Add specific recommendations based on top risk factors
  const topFactors = factors.slice(0, 3)
  topFactors.forEach((factor) => {
    if (factor.name === "Systolic BP" && Number.parseFloat(patient.bloodPressure.split("/")[0]) >= 140) {
      recommendations.push("Implement blood pressure management program")
    }
    if (factor.name === "Cholesterol" && Number.parseFloat(patient.cholesterol) >= 240) {
      recommendations.push("Start cholesterol-lowering therapy")
    }
    if (factor.name === "BMI" && Number.parseFloat(patient.bmi) >= 30) {
      recommendations.push("Enroll in weight management program")
    }
    if (factor.name === "Smoking" && patient.smoking === "yes") {
      recommendations.push("Participate in smoking cessation program immediately")
    }
  })

  return recommendations
}
