/**
 * FLOODWATCH - Cloud Risk Analytics & Intelligence Engine
 * Configurable multi-variable flood risk formula & dynamic trend detector
 */

export const DEFAULT_RISK_WEIGHTS = {
  waterLevel: 40, // 40%
  rainfall: 30,   // 30%
  riverFlow: 20,  // 20%
  trend: 10       // 10%
};

/**
 * Calculates Flood Risk Score (0 - 100) using configurable weight matrix
 */
export function calculateFloodRiskScore({
  waterLevel,
  warningLevel = 5.0,
  criticalLevel = 6.5,
  rainfall,
  riverFlow,
  previousWaterLevel = waterLevel,
  weights = DEFAULT_RISK_WEIGHTS
}) {
  // 1. Water Level Score (Ratio against critical limit)
  const waterRatio = Math.min(1.2, waterLevel / criticalLevel);
  const waterScore = Math.min(100, Math.round(waterRatio * 100));

  // 2. Rainfall Score (Normalized against 100mm extreme max)
  const rainfallScore = Math.min(100, Math.round((rainfall / 90) * 100));

  // 3. River Flow Score (Normalized against 1000 m³/s limit)
  const flowScore = Math.min(100, Math.round((riverFlow / 1000) * 100));

  // 4. Trend Detector (Rate of Change delta)
  const delta = parseFloat((waterLevel - previousWaterLevel).toFixed(2));
  let trend = 'STABLE';
  let trendScore = 50;

  if (delta > 0.05) {
    trend = 'RISING';
    trendScore = Math.min(100, 50 + Math.round(delta * 200));
  } else if (delta < -0.05) {
    trend = 'FALLING';
    trendScore = Math.max(0, 50 - Math.round(Math.abs(delta) * 200));
  }

  // Composite Weighted Score Formula
  const totalWeight = weights.waterLevel + weights.rainfall + weights.riverFlow + weights.trend;
  const weightedSum = 
    (waterScore * weights.waterLevel) + 
    (rainfallScore * weights.rainfall) + 
    (flowScore * weights.riverFlow) + 
    (trendScore * weights.trend);

  const riskScore = Math.min(100, Math.max(0, Math.round(weightedSum / totalWeight)));

  // Risk Status Categorization
  let status = 'SAFE';
  let color = '#10B981';
  let alertBadge = '🟢 SAFE';

  if (riskScore >= 75 || waterLevel >= criticalLevel) {
    status = 'CRITICAL';
    color = '#EF4444';
    alertBadge = '🔴 CRITICAL';
  } else if (riskScore >= 50 || waterLevel >= warningLevel) {
    status = 'WARNING';
    color = '#F59E0B';
    alertBadge = '🟠 WARNING';
  } else if (riskScore >= 30) {
    status = 'WATCH';
    color = '#EAB308';
    alertBadge = '🟡 WATCH';
  }

  // Early Warning Trajectory Prediction Message
  let trajectoryText = 'Risk levels remain nominal across monitored basin.';
  if (status === 'CRITICAL' || (trend === 'RISING' && riskScore > 65)) {
    trajectoryText = '⚠️ ALERT: High water volume and rising rate-of-climb suggest imminent overflow within 1–3 hours.';
  } else if (trend === 'RISING') {
    trajectoryText = '📈 Trajectory Warning: Risk score accelerating upward due to continuous precipitation.';
  } else if (trend === 'FALLING') {
    trajectoryText = '📉 Receding Trend: Water level and flow rate showing steady decline.';
  }

  return {
    riskScore,
    status,
    color,
    alertBadge,
    trend,
    delta,
    waterScore,
    rainfallScore,
    flowScore,
    trendScore,
    trajectoryText
  };
}
