import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';
import { cn } from '../utils/cn';

const TIMEZONES = [
  { name: 'New York', tz: 'America/New_York', color: 'from-blue-500 to-blue-400' },
  { name: 'London', tz: 'Europe/London', color: 'from-purple-500 to-purple-400' },
  { name: 'Tokyo', tz: 'Asia/Tokyo', color: 'from-pink-500 to-pink-400' },
  { name: 'Sydney', tz: 'Australia/Sydney', color: 'from-emerald-500 to-emerald-400' },
  { name: 'Dubai', tz: 'Asia/Dubai', color: 'from-amber-500 to-amber-400' },
  { name: 'Paris', tz: 'Europe/Paris', color: 'from-rose-500 to-rose-400' },
];

function TimeZoneClock({ name, tz, color }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const timeString = formatter.format(time);
  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'short',
    month: 'short',
    day: '2-digit',
  });

  const dateString = dateFormatter.format(time);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        'rounded-2xl border border-white/10 bg-gradient-to-br p-4 backdrop-blur',
        `bg-gradient-to-br ${color}`
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-white" />
          <span className="text-sm font-semibold text-white/90">{name}</span>
        </div>
        <div className="font-mono text-3xl font-black text-white tracking-tight">
          {timeString}
        </div>
        <div className="text-xs text-white/70 font-medium">{dateString}</div>
      </div>
    </motion.div>
  );
}

export default function DigitalClock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 rounded-[30px] border border-white/10 bg-slate-900/70 shadow-2xl backdrop-blur p-6"
    >
      <div className="mb-6 flex items-center gap-2">
        <Clock3 className="h-6 w-6 text-cyan-300" />
        <h2 className="text-2xl font-black text-white">⏰ Market Hours Worldwide</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TIMEZONES.map((tz) => (
          <TimeZoneClock
            key={tz.tz}
            name={tz.name}
            tz={tz.tz}
            color={tz.color}
          />
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm text-slate-300">
          💡 <strong>Trading Tip:</strong> Garde un œil sur ces horaires pour trader pendant les heures de marché actif.
          NY = NYSE, London = Forex, Tokyo = Asia markets, etc.
        </p>
      </div>
    </motion.div>
  );
}
