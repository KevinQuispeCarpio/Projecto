'use client';

import { TrendingUp, Target, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

interface MetricsProps {
  dict: any;
}

export function Metrics({ dict }: MetricsProps) {
  const metrics = [
    {
      icon: TrendingUp,
      label: dict.metrics.winrate.label,
      value: '68.5%',
      trend: '+3.2%',
      color: 'from-green-600 to-green-800',
      chartData: [45, 52, 48, 65, 58, 70, 68.5],
    },
    {
      icon: Target,
      label: dict.metrics.riskReward.label,
      value: '1:2.4',
      trend: '+0.3',
      color: 'from-gold to-yellow-800',
      chartData: [1.8, 2.1, 1.9, 2.3, 2.2, 2.5, 2.4],
    },
    {
      icon: Activity,
      label: dict.metrics.signals.label,
      value: '245',
      trend: 'Last 6 months',
      color: 'from-blue-600 to-blue-800',
      chartData: [35, 38, 42, 40, 45, 38, 42],
    },
  ];

  return (
    <section id="metricas" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.div
            className="inline-block px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-gold text-sm font-semibold">{dict.metrics.noHype}</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {dict.metrics.title}
          </motion.h2>
          <p className="text-xl text-muted-foreground mb-2">
            {dict.metrics.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Metrics cards */}
          <div className="grid gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                className="bg-card border rounded-2xl p-6 hover:border-gold/30 transition-all"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -3 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center mb-4`}>
                      <metric.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{metric.label}</div>
                    <div className="text-4xl font-bold text-foreground mb-1">{metric.value}</div>
                    <div className="text-sm text-green-500 font-medium">{metric.trend}</div>
                  </div>

                  {/* Mini chart */}
                  <div className="w-32 h-16 flex items-end gap-1">
                    {metric.chartData.map((height, i) => {
                      const maxHeight = Math.max(...metric.chartData);
                      const normalizedHeight = (height / maxHeight) * 100;
                      return (
                        <div
                          key={i}
                          className={`flex-1 bg-gradient-to-t ${metric.color} rounded-t opacity-60 hover:opacity-100 transition-opacity`}
                          style={{ height: `${normalizedHeight}%` }}
                        />
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right side - Custom metrics dashboard mockup */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative mx-auto w-full max-w-lg">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-gold/20 to-blue-600/20 blur-3xl"></div>
              
              {/* Main dashboard container */}
              <motion.div
                className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 border-2 border-slate-700 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">
                      Performance Dashboard
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-slate-400">Live</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">
                    XAUUSD · Last 6 months
                  </p>
                </div>

                {/* Big metric display */}
                <motion.div
                  className="mb-8 p-6 bg-gradient-to-br from-green-600/20 to-green-800/20 rounded-2xl border border-green-600/30"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-sm text-green-400 mb-1">
                        Success Rate
                      </div>
                      <div className="text-5xl font-bold text-white">
                        68.5%
                      </div>
                    </div>
                    <div className="px-3 py-1.5 bg-green-500/20 rounded-full">
                      <span className="text-sm font-semibold text-green-500">+3.2%</span>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="relative w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-600 to-green-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: '68.5%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                    ></motion.div>
                  </div>
                </motion.div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {/* Risk/Reward */}
                  <motion.div
                    className="p-4 bg-slate-800/50 rounded-xl border border-slate-700"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-gold" />
                      <div className="text-xs text-slate-400">
                        Risk/Reward
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white">
                      1:2.4
                    </div>
                    <div className="text-xs text-gold mt-1">+0.3</div>
                  </motion.div>

                  {/* Total signals */}
                  <motion.div
                    className="p-4 bg-slate-800/50 rounded-xl border border-slate-700"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-blue-600" />
                      <div className="text-xs text-slate-400">
                        Total Signals
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white">
                      245
                    </div>
                    <div className="text-xs text-slate-400 mt-1">6 months</div>
                  </motion.div>
                </div>

                {/* Chart visualization */}
                <div>
                  <div className="text-xs text-slate-400 mb-3">
                    Monthly Evolution
                  </div>
                  <div className="flex items-end justify-between h-32 gap-2">
                    {[45, 52, 48, 65, 58, 70, 68.5].map((value, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 flex flex-col items-center gap-2"
                        initial={{ height: 0 }}
                        whileInView={{ height: 'auto' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      >
                        <div className="relative flex-1 w-full">
                          <motion.div
                            className={`absolute bottom-0 w-full rounded-t-lg ${
                              value >= 60
                                ? 'bg-gradient-to-t from-green-600 to-green-500'
                                : value >= 50
                                ? 'bg-gradient-to-t from-gold to-yellow-500'
                                : 'bg-gradient-to-t from-red-600 to-red-500'
                            }`}
                            style={{ height: `${(value / 70) * 100}%` }}
                            whileHover={{ opacity: 0.8 }}
                          ></motion.div>
                        </div>
                        <div className="text-xs text-slate-500">
                          {['J', 'F', 'M', 'A', 'M', 'J', 'J'][i]}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Footer note */}
                <div className="mt-6 pt-6">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                    <p className="text-xs text-slate-500">
                      {dict.metrics.disclaimer}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
