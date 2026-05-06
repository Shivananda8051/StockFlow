import { useEffect, useState, useRef } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { heroFlowSteps } from '../data/features';

export default function HeroFlow({ mode }) {
  const steps = heroFlowSteps[mode];
  const isStock = mode === 'stockflow';
  const [activeStep, setActiveStep] = useState(0);
  const intervalRef = useRef(null);

  // Auto-cycle through steps
  useEffect(() => {
    setActiveStep(0);
    intervalRef.current = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 2200);
    return () => clearInterval(intervalRef.current);
  }, [mode, steps.length]);

  const handleStepClick = (i) => {
    setActiveStep(i);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 2200);
  };

  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <div className="relative w-full">
      {/* Glow background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px] opacity-20 transition-colors duration-700"
        style={{ background: accentColor }}
      />

      {/* Flow visualization - S-curve layout */}
      <div className="relative">
        {/* SVG connecting lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
          {/* Row 1: Step 0 -> Step 1 -> Step 2 */}
          <path
            d="M 100,80 L 250,80"
            className="flow-path"
            stroke={accentColor}
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
          />
          <path
            d="M 250,80 L 400,80"
            className="flow-path"
            stroke={accentColor}
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            style={{ animationDelay: '0.3s' }}
          />
          {/* Connector: Step 2 down to Step 3 */}
          <path
            d="M 400,110 C 400,170 400,170 400,200"
            className="flow-path"
            stroke={accentColor}
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            style={{ animationDelay: '0.6s' }}
          />
          {/* Row 2 (reversed): Step 5 <- Step 4 <- Step 3 */}
          <path
            d="M 400,230 L 250,230"
            className="flow-path"
            stroke={accentColor}
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            style={{ animationDelay: '0.9s' }}
          />
          <path
            d="M 250,230 L 100,230"
            className="flow-path"
            stroke={accentColor}
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            style={{ animationDelay: '1.2s' }}
          />

          {/* Animated particles along paths */}
          {[0, 1, 2, 3, 4].map((i) => {
            const paths = [
              'M 100,80 L 250,80',
              'M 250,80 L 400,80',
              'M 400,110 C 400,170 400,170 400,200',
              'M 400,230 L 250,230',
              'M 250,230 L 100,230',
            ];
            return (
              <circle key={i} r="3" fill={accentLight} opacity="0.8">
                <animateMotion
                  dur="2.5s"
                  repeatCount="indefinite"
                  begin={`${i * 0.5}s`}
                  path={paths[i]}
                />
                <animate
                  attributeName="opacity"
                  values="0;0.9;0.9;0"
                  dur="2.5s"
                  repeatCount="indefinite"
                  begin={`${i * 0.5}s`}
                />
              </circle>
            );
          })}
        </svg>

        {/* Flow nodes - positioned in S-curve */}
        <div className="relative" style={{ minHeight: '250px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Row 1: Steps 0, 1, 2 */}
              <div className="flex justify-between items-center mb-8 sm:mb-16 px-1 sm:px-2">
                {steps.slice(0, 3).map((step, i) => (
                  <FlowNode
                    key={`${mode}-${i}`}
                    step={step}
                    index={i}
                    isActive={activeStep === i}
                    isPast={activeStep > i}
                    accentColor={accentColor}
                    accentLight={accentLight}
                    isStock={isStock}
                    onClick={() => handleStepClick(i)}
                    delay={i * 0.12}
                  />
                ))}
              </div>

              {/* Row 2: Steps 5, 4, 3 (reversed for S-curve) */}
              <div className="flex justify-between items-center flex-row-reverse px-1 sm:px-2">
                {steps.slice(3, 6).map((step, i) => (
                  <FlowNode
                    key={`${mode}-${i + 3}`}
                    step={step}
                    index={i + 3}
                    isActive={activeStep === i + 3}
                    isPast={activeStep > i + 3}
                    accentColor={accentColor}
                    accentLight={accentLight}
                    isStock={isStock}
                    onClick={() => handleStepClick(i + 3)}
                    delay={(i + 3) * 0.12}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Active step detail card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-detail-${activeStep}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="mt-6 mx-auto max-w-sm"
        >
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: accentColor }}
              />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: accentLight }}>
                Step {activeStep + 1} of {steps.length}
              </span>
            </div>
            <p className="text-white/80 text-sm font-medium">
              {steps[activeStep].label}: <span className="text-white/50">{steps[activeStep].desc}</span>
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function FlowNode({ step, index, isActive, isPast, accentColor, accentLight, isStock, onClick, delay }) {
  const Icon = Icons[step.icon];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay, type: 'spring', stiffness: 200 }}
      onClick={onClick}
      className="flow-node cursor-pointer flex flex-col items-center gap-2 relative"
    >
      {/* Glow ring for active */}
      {isActive && (
        <motion.div
          layoutId="activeGlow"
          className="absolute -inset-3 rounded-2xl"
          style={{
            background: `radial-gradient(circle, ${accentColor}20 0%, transparent 70%)`,
            border: `1px solid ${accentColor}30`,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}

      {/* Node circle */}
      <div
        className={`relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center transition-all duration-500 ${
          isActive
            ? 'shadow-lg'
            : isPast
              ? 'bg-white/8'
              : 'bg-white/4 hover:bg-white/8'
        }`}
        style={isActive ? {
          background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}10)`,
          border: `1.5px solid ${accentColor}50`,
          boxShadow: `0 0 30px ${accentColor}20`,
        } : {
          border: `1px solid rgba(255,255,255,0.08)`,
        }}
      >
        {Icon && (
          <Icon
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 transition-colors duration-500"
            style={{ color: isActive ? accentLight : 'rgba(255,255,255,0.5)' }}
          />
        )}

        {/* Step number */}
        <span
          className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center transition-all duration-500"
          style={isActive ? {
            background: accentColor,
            color: 'white',
          } : {
            background: 'rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          {index + 1}
        </span>
      </div>

      {/* Label */}
      <span
        className={`text-[9px] sm:text-[11px] md:text-xs font-semibold text-center transition-colors duration-500 max-w-[60px] sm:max-w-[80px] leading-tight ${
          isActive ? 'text-white' : 'text-white/40'
        }`}
      >
        {step.label}
      </span>
    </motion.div>
  );
}
