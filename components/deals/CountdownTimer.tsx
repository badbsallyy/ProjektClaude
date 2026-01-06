"use client";

import { useEffect, useState } from "react";
import { calculateTimeLeft } from "@/lib/utils";
import { motion } from "framer-motion";

interface CountdownTimerProps {
  expiryDate: string;
}

export default function CountdownTimer({ expiryDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(expiryDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(expiryDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryDate]);

  if (timeLeft.expired) {
    return (
      <div className="text-center py-4 px-6 bg-red-100 dark:bg-red-900/30 border border-red-500 rounded-xl">
        <p className="text-red-700 dark:text-red-400 font-bold">
          Dieser Deal ist leider abgelaufen
        </p>
      </div>
    );
  }

  const timeUnits = [
    { label: "Tage", value: timeLeft.days },
    { label: "Stunden", value: timeLeft.hours },
    { label: "Minuten", value: timeLeft.minutes },
    { label: "Sekunden", value: timeLeft.seconds },
  ];

  return (
    <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
      <h3 className="text-center text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-4 uppercase tracking-wider">
        Deal endet in
      </h3>
      <div className="grid grid-cols-4 gap-4">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <div className="bg-white dark:bg-neutral-900 rounded-lg p-4 shadow-lg">
              <motion.div
                key={unit.value}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
              >
                {String(unit.value).padStart(2, "0")}
              </motion.div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 font-medium">
                {unit.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
