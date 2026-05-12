'use client';

import { Zap, TrendingUp, Target, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface SocialProofProps {
  dict: any;
}

export function SocialProof({ dict }: SocialProofProps) {
  return (
    <section className="py-12 bg-background border-y">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <motion.div
            className="flex items-center gap-2 px-5 py-3 bg-muted/50 border rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="w-5 h-5 text-gold" />
            <span className="text-muted-foreground">{dict.socialProof.badges.fastAlerts}</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-5 py-3 bg-muted/50 border rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <Target className="w-5 h-5 text-gold" />
            <span className="text-muted-foreground">{dict.socialProof.badges.levels}</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-5 py-3 bg-muted/50 border rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-5 h-5 text-gold" />
            <span className="text-muted-foreground">{dict.socialProof.badges.history}</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-5 py-3 bg-muted/50 border rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-5 h-5 text-gold" />
            <span className="text-muted-foreground">{dict.socialProof.badges.metrics}</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-5 py-3 bg-muted/50 border rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <Award className="w-5 h-5 text-gold" />
            <span className="text-muted-foreground">{dict.socialProof.badges.premium}</span>
          </motion.div>
        </div>

        {/* Why section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {dict.socialProof.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {dict.socialProof.description}
          </p>
        </div>

        {/* Assets section */}
        <motion.div
          className="bg-gradient-to-br from-slate-900 to-black dark:from-slate-900 dark:to-black border border-gold/20 rounded-2xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full">
              <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-gold font-semibold">{dict.socialProof.assets.badge}</span>
            </div>
          </div>
          
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {dict.socialProof.assets.title}
          </h3>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {dict.socialProof.assets.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
