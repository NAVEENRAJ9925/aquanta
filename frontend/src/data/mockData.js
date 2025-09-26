// Mock data for the India Groundwater Monitoring System
export const dwlrStations = [
  {
    id: 1,
    name: "Delhi DWLR Station 1",
    state: "Delhi",
    district: "New Delhi",
    latitude: 28.6139,
    longitude: 77.2090,
    waterLevel: 15.2,
    lastUpdated: "2024-01-07T10:30:00Z",
    status: "good",
    depth: 45.0,
    rechargeRate: 3.2,
    quality: "excellent",
    temperature: 28.5,
    ph: 7.2,
    tds: 520
  },
  {
    id: 2,
    name: "Mumbai DWLR Station 1",
    state: "Maharashtra",
    district: "Mumbai",
    latitude: 19.0760,
    longitude: 72.8777,
    waterLevel: 8.5,
    lastUpdated: "2024-01-07T10:25:00Z",
    status: "warning",
    depth: 38.2,
    rechargeRate: 1.8,
    quality: "moderate",
    temperature: 31.2,
    ph: 6.8,
    tds: 680
  },
  {
    id: 3,
    name: "Bangalore DWLR Station 1",
    state: "Karnataka",
    district: "Bangalore",
    latitude: 12.9716,
    longitude: 77.5946,
    waterLevel: 12.8,
    lastUpdated: "2024-01-07T10:20:00Z",
    status: "good",
    depth: 42.5,
    rechargeRate: 2.8,
    quality: "excellent",
    temperature: 26.8,
    ph: 7.4,
    tds: 450
  },
  {
    id: 4,
    name: "Chennai DWLR Station 1",
    state: "Tamil Nadu",
    district: "Chennai",
    latitude: 13.0827,
    longitude: 80.2707,
    waterLevel: 6.2,
    lastUpdated: "2024-01-07T10:15:00Z",
    status: "critical",
    depth: 35.8,
    rechargeRate: 1.2,
    quality: "poor",
    temperature: 32.4,
    ph: 6.5,
    tds: 890
  }
];

export const historicalData = [
  {
    date: "2024-01-01",
    averageLevel: 11.8,
    rainfall: 2.3,
    temperature: 28.5,
    stationsReporting: 15247
  },
  {
    date: "2024-01-02", 
    averageLevel: 11.6,
    rainfall: 0.5,
    temperature: 29.2,
    stationsReporting: 15251
  },
  {
    date: "2024-01-03",
    averageLevel: 12.1,
    rainfall: 15.2,
    temperature: 26.8,
    stationsReporting: 15249
  },
  {
    date: "2024-01-04",
    averageLevel: 12.9,
    rainfall: 8.7,
    temperature: 27.4,
    stationsReporting: 15253
  },
  {
    date: "2024-01-05",
    averageLevel: 13.2,
    rainfall: 0.0,
    temperature: 30.8,
    stationsReporting: 15247
  }
];

export const regionalStats = [
  {
    region: "Northern Plains",
    states: ["Punjab", "Haryana", "Delhi", "Uttar Pradesh"],
    averageLevel: 14.6,
    trend: "improving",
    stationCount: 3247,
    criticalStations: 145,
    lastRainfall: 12.4
  },
  {
    region: "Western Arid",
    states: ["Rajasthan", "Gujarat"],
    averageLevel: 8.2,
    trend: "declining",
    stationCount: 2156,
    criticalStations: 478,
    lastRainfall: 2.1
  },
  {
    region: "Central Plateau",
    states: ["Madhya Pradesh", "Chhattisgarh"],
    averageLevel: 11.8,
    trend: "stable",
    stationCount: 1834,
    criticalStations: 89,
    lastRainfall: 8.7
  },
  {
    region: "Eastern Plains",
    states: ["West Bengal", "Bihar", "Jharkhand"],
    averageLevel: 16.9,
    trend: "excellent",
    stationCount: 2378,
    criticalStations: 23,
    lastRainfall: 28.4
  },
  {
    region: "Southern Peninsula",
    states: ["Karnataka", "Tamil Nadu", "Andhra Pradesh", "Telangana"],
    averageLevel: 12.3,
    trend: "improving",
    stationCount: 3421,
    criticalStations: 234,
    lastRainfall: 18.9
  },
  {
    region: "Coastal Regions",
    states: ["Kerala", "Goa", "Coastal Maharashtra", "Coastal Karnataka"],
    averageLevel: 18.7,
    trend: "excellent", 
    stationCount: 1456,
    criticalStations: 12,
    lastRainfall: 45.2
  }
];

export const weatherData = [
  {
    date: "2024-01-07",
    temperature: 28.5,
    humidity: 65,
    rainfall: 12.4,
    windSpeed: 8.2,
    pressure: 1013.2
  }
];

export const mlPredictions = [
  {
    date: "2024-01-08",
    predictedLevel: 13.1,
    confidence: 87,
    factors: ["rainfall", "temperature", "seasonal"]
  },
  {
    date: "2024-01-15",
    predictedLevel: 14.2,
    confidence: 84,
    factors: ["monsoon_approach", "recharge_rate"]
  }
];

export const alerts = [
  {
    id: 1,
    type: "critical_level",
    station: "Jaipur DWLR Station 1",
    message: "Water level dropped below 3m threshold",
    severity: "critical",
    timestamp: "2024-01-07T09:45:00Z",
    acknowledged: false
  },
  {
    id: 2,
    type: "quality_degradation", 
    station: "Ahmedabad DWLR Station 2",
    message: "TDS levels exceed safe drinking water standards",
    severity: "warning",
    timestamp: "2024-01-07T08:30:00Z",
    acknowledged: true
  }
];