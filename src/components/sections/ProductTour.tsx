'use client';

import { motion } from 'framer-motion';
import { Check, Play, Bell, TrendingUp, Target, BarChart3 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ProductTourProps {
  dict: any;
}

export function ProductTour({ dict }: ProductTourProps) {
  const [activeFeature, setActiveFeature] = useState(0);

  const mockupFeatures = [
    {
      icon: Bell,
      title: 'Alerta de Señal',
      subtitle: 'XAUUSD · BUY',
      data: {
        entry: '2,045.80',
        sl: '2,042.30',
        tp: '2,053.80',
        rr: '1:2.3',
        time: '2 min ago',
      },
      color: 'green',
    },
    {
      icon: Target,
      title: 'Gestión de Riesgo',
      subtitle: 'Calculadora integrada',
      data: {
        capital: '$10,000',
        risk: '2%',
        lot: '0.20',
        profit: '$230',
        time: 'Live',
      },
      color: 'yellow',
    },
    {
      icon: BarChart3,
      title: 'Análisis de Rendimiento',
      subtitle: 'Últimos 30 días',
      data: {
        signals: '42',
        win: '68%',
        profit: '+$1,280',
        avg: '1:2.4 R:R',
        time: 'Updated',
      },
      color: 'blue',
    },
  ];

  // Auto-cycle features every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % mockupFeatures.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    dict.tour.feature1,
    dict.tour.feature2,
    dict.tour.feature3,
  ];

  return (
    <section className="py-20 pt-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Fixed content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full mb-6">
              <span className="text-gold text-sm font-semibold">{dict.tour.badge}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              {dict.tour.title}
            </h2>

            <p className="text-xl text-muted-foreground mb-8">
              {dict.tour.subtitle}
            </p>

            {/* Feature list */}
            <ul className="space-y-4 mb-8">
              {features.map((feature: string, index: number) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-muted-foreground text-lg">{feature}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA button */}
            <motion.button
              className="flex items-center gap-2 px-8 py-4 bg-gold text-gold-foreground font-semibold rounded-lg hover:bg-gold/90 transition-all shadow-lg shadow-gold/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-5 h-5" />
              {dict.tour.cta}
            </motion.button>
          </motion.div>

          {/* Right side - Custom interface mockup */}
          <motion.div
            className="relative pt-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative mx-auto w-full max-w-lg">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-gold/15 to-gold/10 blur-3xl"></div>

              {/* Main mockup container */}
              <motion.div
                className="relative pt-4"
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Background cards stack */}
                <div className="absolute inset-0 space-y-6">
                  {[1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-800 dark:to-slate-900 rounded-3xl border border-slate-700 shadow-xl"
                      style={{
                        transform: `translateY(${i * 10}px) scale(${1 - i * 0.03})`,
                        opacity: 0.5 - i * 0.15,
                        zIndex: 3 - i,
                      }}
                    ></motion.div>
                  ))}
                </div>

                {/* Main card with dynamic content */}
                <div className="relative z-10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 border-2 border-slate-700 shadow-2xl">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      key={activeFeature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center gap-3"
                    >
                      {(() => {
                        const IconComponent = mockupFeatures[activeFeature].icon;
                        return (
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            mockupFeatures[activeFeature].color === 'green'
                              ? 'bg-gradient-to-br from-green-600 to-green-700'
                              : mockupFeatures[activeFeature].color === 'yellow'
                              ? 'bg-gradient-to-br from-gold to-yellow-600'
                              : 'bg-gradient-to-br from-blue-600 to-blue-700'
                          }`}>
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                        );
                      })()}
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {mockupFeatures[activeFeature].title}
                        </h3>
                        <p className="text-sm text-slate-400">
                          {mockupFeatures[activeFeature].subtitle}
                        </p>
                      </div>
                    </motion.div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-slate-400">
                        {mockupFeatures[activeFeature].data.time}
                      </span>
                    </div>
                  </div>

                  {/* Content area */}
                  <motion.div
                    key={activeFeature}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="space-y-4"
                  >
                    {/* Dynamic data display */}
                    {activeFeature === 0 && (
                      <div className="space-y-3">
                        {/* Signal type badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-600/20 rounded-full border border-green-600/30">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-semibold text-green-500">BUY SIGNAL</span>
                        </div>
                        
                        {/* Levels grid */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">Entry</div>
                            <div className="text-xl font-bold text-white">{mockupFeatures[0].data.entry}</div>
                          </div>
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">Risk/Reward</div>
                            <div className="text-xl font-bold text-gold">{mockupFeatures[0].data.rr}</div>
                          </div>
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">Stop Loss</div>
                            <div className="text-xl font-bold text-red-500">{mockupFeatures[0].data.sl}</div>
                          </div>
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">Take Profit</div>
                            <div className="text-xl font-bold text-green-500">{mockupFeatures[0].data.tp}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeFeature === 1 && (
                      <div className="space-y-4">
                        {/* Risk calculator */}
                        <div className="p-4 bg-gradient-to-br from-gold/20 to-gold/10 rounded-xl border border-gold/30">
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <div className="text-xs text-gold mb-1">Capital</div>
                              <div className="text-2xl font-bold text-white">{mockupFeatures[1].data.capital}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gold mb-1">Riesgo</div>
                              <div className="text-2xl font-bold text-white">{mockupFeatures[1].data.risk}</div>
                            </div>
                          </div>
                          <div className="h-px bg-gold/20 mb-4"></div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-xs text-slate-400 mb-1">Tamaño Lot</div>
                              <div className="text-xl font-bold text-white">{mockupFeatures[1].data.lot}</div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-400 mb-1">Profit Potencial</div>
                              <div className="text-xl font-bold text-green-500">{mockupFeatures[1].data.profit}</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Progress indicator */}
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-gold to-yellow-500 rounded-full"
                              initial={{ width: '0%' }}
                              animate={{ width: '75%' }}
                              transition={{ duration: 1, delay: 0.3 }}
                            ></motion.div>
                          </div>
                          <span className="text-sm font-semibold text-slate-400">75%</span>
                        </div>
                      </div>
                    )}

                    {activeFeature === 2 && (
                      <div className="space-y-4">
                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">Señales</div>
                            <div className="text-2xl font-bold text-white">{mockupFeatures[2].data.signals}</div>
                          </div>
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">Win Rate</div>
                            <div className="text-2xl font-bold text-green-500">{mockupFeatures[2].data.win}</div>
                          </div>
                        </div>
                        
                        {/* Big metric */}
                        <div className="p-5 bg-gradient-to-br from-blue-600/20 to-blue-700/10 rounded-xl border border-blue-600/30">
                          <div className="text-sm text-blue-400 mb-2">Ganancia Total</div>
                          <div className="text-4xl font-bold text-green-500 mb-1">{mockupFeatures[2].data.profit}</div>
                          <div className="text-xs text-slate-400">Promedio {mockupFeatures[2].data.avg}</div>
                        </div>
                        
                        {/* Mini chart */}
                        <div className="flex items-end justify-between h-20 gap-1.5">
                          {[60, 45, 70, 55, 80, 65, 75].map((height, i) => (
                            <motion.div
                              key={i}
                              className="flex-1 bg-gradient-to-t from-blue-600 to-blue-500 rounded-t opacity-60 hover:opacity-100 transition-opacity"
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 0.5, delay: i * 0.1 }}
                            ></motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>

                  {/* Action button */}
                  <motion.button
                    key={`btn-${activeFeature}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all ${
                      mockupFeatures[activeFeature].color === 'green'
                        ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-500 hover:to-green-600'
                        : mockupFeatures[activeFeature].color === 'yellow'
                        ? 'bg-gradient-to-r from-gold to-yellow-600 text-black hover:bg-gold/90'
                        : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {activeFeature === 0 ? 'Ejecutar Señal' : activeFeature === 1 ? 'Calcular Riesgo' : 'Ver Detalles'}
                  </motion.button>
                </div>
              </motion.div>

              {/* Feature indicators */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                {mockupFeatures.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === activeFeature
                        ? 'bg-gold w-8'
                        : 'bg-slate-600 w-2'
                    }`}
                    aria-label={`Go to feature ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
