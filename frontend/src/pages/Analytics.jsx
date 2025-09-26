import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Brain, TrendingUp, Zap, Globe, Calendar, Download, Filter, RefreshCw, BarChart3, Activity, AlertCircle } from 'lucide-react';

const Analytics = () => {
  const [selectedAnalysis, setSelectedAnalysis] = useState('prediction');
  const [timeRange, setTimeRange] = useState('3months');
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Enhanced ML prediction data
  const predictionData = [
    { month: 'Jan', actual: 12.5, predicted: 12.3, confidence: 85, rainfall: 32 },
    { month: 'Feb', actual: 11.8, predicted: 12.0, confidence: 82, rainfall: 28 },
    { month: 'Mar', actual: 13.2, predicted: 13.5, confidence: 88, rainfall: 45 },
    { month: 'Apr', actual: 14.1, predicted: 13.9, confidence: 86, rainfall: 52 },
    { month: 'May', actual: null, predicted: 12.8, confidence: 79, rainfall: 38 },
    { month: 'Jun', actual: null, predicted: 11.2, confidence: 74, rainfall: 125 },
    { month: 'Jul', actual: null, predicted: 13.8, confidence: 81, rainfall: 180 },
    { month: 'Aug', actual: null, predicted: 15.2, confidence: 84, rainfall: 195 },
  ];

  const rainfallCorrelation = [
    { rainfall: 0, waterLevel: 8.2, region: 'Rajasthan' },
    { rainfall: 5, waterLevel: 9.1, region: 'Rajasthan' },
    { rainfall: 12, waterLevel: 11.3, region: 'Gujarat' },
    { rainfall: 18, waterLevel: 13.7, region: 'Maharashtra' },
    { rainfall: 25, waterLevel: 15.2, region: 'Karnataka' },
    { rainfall: 32, waterLevel: 16.8, region: 'Kerala' },
    { rainfall: 28, waterLevel: 15.9, region: 'Tamil Nadu' },
    { rainfall: 15, waterLevel: 12.4, region: 'Uttar Pradesh' },
    { rainfall: 8, waterLevel: 10.7, region: 'Madhya Pradesh' },
    { rainfall: 22, waterLevel: 14.6, region: 'West Bengal' },
    { rainfall: 35, waterLevel: 18.2, region: 'Assam' },
    { rainfall: 40, waterLevel: 19.5, region: 'Meghalaya' },
  ];

  const regionalTrends = [
    { region: 'Northern Plains', jan: 15.2, feb: 14.8, mar: 16.1, apr: 17.3, trend: 'improving', change: 2.1 },
    { region: 'Western Arid', jan: 8.3, feb: 7.9, mar: 8.8, apr: 9.5, trend: 'stable', change: 1.2 },
    { region: 'Central Plateau', jan: 12.5, feb: 11.9, mar: 13.4, apr: 14.2, trend: 'improving', change: 1.7 },
    { region: 'Eastern Plains', jan: 18.7, feb: 18.2, mar: 17.9, apr: 17.1, trend: 'declining', change: -1.6 },
    { region: 'Southern Peninsula', jan: 14.1, feb: 13.8, mar: 15.2, apr: 16.4, trend: 'improving', change: 2.3 },
    { region: 'Coastal Regions', jan: 19.3, feb: 19.8, mar: 20.1, apr: 21.2, trend: 'excellent', change: 1.9 },
  ];

  const seasonalPattern = [
    { season: 'Pre-Monsoon', current: 11.2, lastYear: 10.8, average: 10.5 },
    { season: 'Monsoon', current: 16.8, lastYear: 15.2, average: 15.9 },
    { season: 'Post-Monsoon', current: 14.5, lastYear: 13.9, average: 14.1 },
    { season: 'Winter', current: 12.3, lastYear: 11.7, average: 12.0 },
  ];

  const insights = [
    {
      type: 'prediction',
      title: 'Monsoon Water Level Forecast',
      description: 'ML models predict 18% increase in groundwater levels during monsoon with 89% confidence',
      confidence: '89%',
      impact: 'positive',
      icon: Brain,
      priority: 'high'
    },
    {
      type: 'trend',
      title: 'Regional Recovery Analysis',
      description: 'Southern Peninsula shows consistent 2.3m improvement due to conservation initiatives',
      confidence: '94%',
      impact: 'positive',
      icon: TrendingUp,
      priority: 'medium'
    },
    {
      type: 'alert',
      title: 'Critical Zone Expansion',
      description: '47 stations in Western Arid region predicted to reach critical levels by June',
      confidence: '82%',
      impact: 'negative',
      icon: AlertCircle,
      priority: 'high'
    },
    {
      type: 'seasonal',
      title: 'Pre-Monsoon Analysis',
      description: 'Current levels 15% higher than last year across all monitored regions',
      confidence: '91%',
      impact: 'positive',
      icon: Globe,
      priority: 'low'
    },
  ];

  const getImpactColor = (impact) => {
    return impact === 'positive' ? 'text-green-400' : impact === 'negative' ? 'text-red-400' : 'text-yellow-400';
  };

  const getImpactBg = (impact) => {
    return impact === 'positive' ? 'bg-green-500/20 border-green-500/30' : 
           impact === 'negative' ? 'bg-red-500/20 border-red-500/30' : 
           'bg-yellow-500/20 border-yellow-500/30';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const analysisOptions = [
    { value: 'prediction', label: 'AI Predictions', icon: Brain },
    { value: 'correlation', label: 'Rainfall Impact', icon: Zap },
    { value: 'trends', label: 'Regional Trends', icon: TrendingUp },
    { value: 'seasonal', label: 'Seasonal Patterns', icon: Globe },
    { value: 'comparative', label: 'Comparative Analysis', icon: BarChart3 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-16 px-4 max-w-7xl mx-auto premium-scrollbar"
    >
      {/* Premium Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.8, 0.25, 1] }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Advanced Analytics
          </span>
        </h1>
        <p className="text-xl text-gray-300 max-w-4xl mx-auto">
          AI-powered insights and predictive analytics for comprehensive groundwater intelligence
        </p>
      </motion.div>

      {/* Enhanced Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="glass-ultra rounded-3xl p-8 mb-12 border-2 border-purple-500/20"
      >
        <div className="flex flex-wrap gap-6 items-center justify-between">
          <div className="flex flex-wrap gap-4">
            {/* Analysis Type Tabs */}
            <div className="flex items-center space-x-2">
              {analysisOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedAnalysis(option.value)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                      selectedAnalysis === option.value
                        ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg'
                        : 'glass-morphism text-gray-300 hover:text-purple-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium hidden sm:inline">{option.label}</span>
                  </motion.button>
                );
              })}
            </div>
            
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="glass-morphism border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
            >
              <option value="1month">Last Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
              <option value="5years">5 Year Analysis</option>
            </select>

            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="glass-morphism border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
            >
              <option value="all">All Regions</option>
              <option value="northern">Northern Plains</option>
              <option value="western">Western Arid</option>
              <option value="central">Central Plateau</option>
              <option value="eastern">Eastern Plains</option>
              <option value="southern">Southern Peninsula</option>
            </select>
          </div>
          
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 glass-morphism text-cyan-400 rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Refresh</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl shadow-lg hover:shadow-green-500/25"
            >
              <Download className="w-5 h-5" />
              <span>Export Report</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Premium AI Insights Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
      >
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ 
                delay: 0.4 + index * 0.1, 
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                rotateX: 5,
                boxShadow: '0 25px 50px rgba(168, 85, 247, 0.4)'
              }}
              className={`glass-ultra rounded-3xl p-8 border-2 ${getImpactBg(insight.impact)} premium-transition relative overflow-hidden`}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 opacity-10"
                animate={{
                  background: [
                    `radial-gradient(circle at 0% 0%, ${insight.impact === 'positive' ? '#10B981' : insight.impact === 'negative' ? '#EF4444' : '#F59E0B'} 0%, transparent 70%)`,
                    `radial-gradient(circle at 100% 100%, ${insight.impact === 'positive' ? '#34D399' : insight.impact === 'negative' ? '#F87171' : '#FBBF24'} 0%, transparent 70%)`,
                  ]
                }}
                transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
              />
              
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className={`p-4 bg-gradient-to-r ${
                  insight.impact === 'positive' ? 'from-green-400 to-emerald-500' :
                  insight.impact === 'negative' ? 'from-red-400 to-rose-500' :
                  'from-yellow-400 to-orange-500'
                } rounded-2xl shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <div className={`px-3 py-1 rounded-full text-sm font-bold border ${getPriorityColor(insight.priority)}`}>
                    {insight.priority.toUpperCase()}
                  </div>
                  <div className={`text-lg font-bold ${getImpactColor(insight.impact)}`}>
                    {insight.confidence}
                  </div>
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-3">{insight.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg mb-4">{insight.description}</p>
                
                <motion.div
                  className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Main Analytics Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="lg:col-span-2 glass-ultra rounded-3xl p-8 border-2 border-purple-500/20 relative overflow-hidden"
        >
          {/* Background animation */}
          <motion.div
            className="absolute inset-0 opacity-5"
            animate={{
              background: [
                'linear-gradient(45deg, #8B5CF6 0%, #06B6D4 100%)',
                'linear-gradient(225deg, #06B6D4 0%, #8B5CF6 100%)',
                'linear-gradient(45deg, #8B5CF6 0%, #06B6D4 100%)',
              ]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3 relative z-10">
            <Brain className="w-7 h-7 text-purple-400" />
            <span>AI Prediction Model with Confidence Intervals</span>
          </h3>
          <div className="h-96 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <defs>
                  <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" tick={{ fill: '#9CA3AF', fontSize: 14 }} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 14 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                    border: '2px solid #8B5CF6',
                    borderRadius: '16px',
                    backdropFilter: 'blur(16px)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#06b6d4" 
                  fillOpacity={1}
                  fill="url(#actualGradient)"
                  strokeWidth={3}
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#8b5cf6" 
                  fillOpacity={1}
                  fill="url(#predictedGradient)"
                  strokeWidth={3}
                  strokeDasharray="8 8"
                />
                <Line 
                  type="monotone" 
                  dataKey="confidence" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                  dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="glass-ultra rounded-3xl p-8 border-2 border-cyan-500/20"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
            <span>Regional Performance</span>
          </h3>
          <div className="space-y-6">
            {regionalTrends.map((region, index) => (
              <motion.div 
                key={index} 
                className="p-5 glass-morphism rounded-2xl border border-gray-700/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-bold text-lg">{region.region}</span>
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                    region.trend === 'excellent' ? 'text-green-400 bg-green-500/20' :
                    region.trend === 'improving' ? 'text-blue-400 bg-blue-500/20' : 
                    region.trend === 'stable' ? 'text-yellow-400 bg-yellow-500/20' :
                    'text-red-400 bg-red-500/20'
                  }`}>
                    {region.trend}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-cyan-400">{region.apr}m</div>
                    <div className="text-sm text-gray-400">Current Level</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${region.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {region.change > 0 ? '+' : ''}{region.change}m
                    </div>
                    <div className="text-sm text-gray-400">Monthly Change</div>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="mt-4 w-full bg-gray-700/50 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${
                      region.trend === 'excellent' ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                      region.trend === 'improving' ? 'bg-gradient-to-r from-blue-400 to-cyan-500' :
                      region.trend === 'stable' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                      'bg-gradient-to-r from-red-400 to-rose-500'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(region.apr / 25) * 100}%` }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 1.5, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Enhanced Correlation Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="glass-ultra rounded-3xl p-8 border-2 border-cyan-500/20 mb-12"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
          <Zap className="w-6 h-6 text-cyan-400" />
          <span>Rainfall vs Water Level Correlation Analysis</span>
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart data={rainfallCorrelation}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="rainfall" 
                tick={{ fill: '#9CA3AF', fontSize: 14 }}
                label={{ value: 'Rainfall (mm)', position: 'insideBottom', offset: -10, fill: '#9CA3AF', fontSize: 16 }}
              />
              <YAxis 
                dataKey="waterLevel" 
                tick={{ fill: '#9CA3AF', fontSize: 14 }}
                label={{ value: 'Water Level (m)', angle: -90, position: 'insideLeft', fill: '#9CA3AF', fontSize: 16 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                  border: '2px solid #06B6D4',
                  borderRadius: '16px',
                  backdropFilter: 'blur(16px)'
                }} 
              />
              <Scatter dataKey="waterLevel" fill="#06b6d4" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Seasonal Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="glass-ultra rounded-3xl p-8 border-2 border-green-500/20"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
          <Globe className="w-6 h-6 text-green-400" />
          <span>Seasonal Pattern Analysis</span>
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={seasonalPattern}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="season" tick={{ fill: '#9CA3AF', fontSize: 14 }} />
              <YAxis tick={{ fill: '#9CA3AF', fontSize: 14 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(17, 24, 39, 0.95)', 
                  border: '2px solid #10B981',
                  borderRadius: '16px',
                  backdropFilter: 'blur(16px)'
                }} 
              />
              <Bar dataKey="current" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lastYear" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="average" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Analytics;