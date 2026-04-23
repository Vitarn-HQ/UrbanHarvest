import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sprout, Droplets, Thermometer, Sun, Activity, Leaf, Zap, AlertTriangle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, GaugeChart } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8015'

function App() {
  const [zones, setZones] = useState([])
  const [sensors, setSensors] = useState(null)
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    fetchZones()
    fetchSensors()
    fetchAlerts()
  }, [])

  const fetchZones = async () => {
    try {
      const response = await axios.get(`${API_URL}/zones`)
      setZones(response.data)
    } catch (error) {
      console.error('Failed to fetch zones:', error)
    }
  }

  const fetchSensors = async () => {
    try {
      const response = await axios.get(`${API_URL}/sensors`)
      setSensors(response.data)
    } catch (error) {
      console.error('Failed to fetch sensors:', error)
    }
  }

  const fetchAlerts = async () => {
    try {
      const response = await axios.get(`${API_URL}/alerts`)
      setAlerts(response.data)
    } catch (error) {
      console.error('Failed to fetch alerts:', error)
    }
  }

  const growthData = [
    { day: 'Mon', height: 12, biomass: 45 },
    { day: 'Tue', height: 14, biomass: 52 },
    { day: 'Wed', height: 16, biomass: 58 },
    { day: 'Thu', height: 18, biomass: 65 },
    { day: 'Fri', height: 20, biomass: 72 },
    { day: 'Sat', height: 22, biomass: 78 },
    { day: 'Sun', height: 24, biomass: 85 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-lime-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sprout className="w-8 h-8 text-lime-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-lime-400 to-green-500 bg-clip-text text-transparent">
              UrbanHarvest
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Leaf className="w-4 h-4 text-lime-400" />
            <span>Vertical Farming</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Sensor Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Droplets className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">Humidity</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">{sensors?.humidity || 0}%</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Thermometer className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">Temperature</span>
            </div>
            <p className="text-3xl font-bold text-green-400">{sensors?.temperature || 0}°C</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Sun className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-sm">Light Level</span>
            </div>
            <p className="text-3xl font-bold text-emerald-400">{sensors?.light || 0} lux</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Energy</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">{sensors?.energy || 0} kWh</p>
          </div>
        </motion.div>

        {/* Growing Zones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-lime-400">Growing Zones</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {zones.map((zone) => (
              <motion.div
                key={zone.id}
                whileHover={{ scale: 1.02 }}
                className="bg-[#0a0a0f]/50 border border-lime-500/20 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sprout className="w-5 h-5 text-lime-400" />
                    <span className="font-semibold">{zone.name}</span>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${zone.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {zone.status}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Crop</span>
                    <span>{zone.crop}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Growth Stage</span>
                    <span>{zone.stage}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Harvest In</span>
                    <span className="text-lime-400">{zone.harvest_days} days</span>
                  </div>
                  <div className="bg-gray-800 rounded-full h-2 mt-2">
                    <div 
                      className="bg-gradient-to-r from-lime-500 to-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${zone.progress}%` }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Growth Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-lime-400">Growth Metrics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="day" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #84cc16' }} />
              <Area type="monotone" dataKey="height" stroke="#84cc16" fill="#84cc16" fillOpacity={0.3} name="Height (cm)" />
              <Area type="monotone" dataKey="biomass" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Biomass (%)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-lime-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-lime-400">System Alerts</h2>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div key={index} className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
                <AlertTriangle className={`w-5 h-5 ${alert.severity === 'high' ? 'text-red-400' : 'text-yellow-400'}`} />
                <div className="flex-1">
                  <p className="font-semibold">{alert.title}</p>
                  <p className="text-sm text-gray-400">{alert.description}</p>
                </div>
                <span className="text-sm text-gray-400">{alert.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
