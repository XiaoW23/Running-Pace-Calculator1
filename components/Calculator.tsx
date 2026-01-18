import React, { useState, useEffect, useCallback } from 'react';
import { CalcMode, COMMON_DISTANCES, TimeState, PaceState } from '../types';
import { TabButton } from './TabButton';
import { InputGroup } from './InputGroup';
import { ResultCard } from './ResultCard';

export const Calculator: React.FC = () => {
  // --- State ---
  const [mode, setMode] = useState<CalcMode>(CalcMode.CALC_PACE);
  
  // Inputs
  const [distance, setDistance] = useState<string>('');
  const [time, setTime] = useState<TimeState>({ hours: '', minutes: '', seconds: '' });
  const [pace, setPace] = useState<PaceState>({ minutes: '', seconds: '' });

  // Results
  const [resultMain, setResultMain] = useState<string | null>(null);
  const [resultSub, setResultSub] = useState<string | null>(null);

  // --- Helpers ---
  const toSeconds = (h: string, m: string, s: string): number => {
    return (parseInt(h || '0') * 3600) + (parseInt(m || '0') * 60) + parseInt(s || '0');
  };

  const formatTime = (totalSeconds: number): string => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.round(totalSeconds % 60);
    
    // If hours > 0, show H:MM:SS, else MM:SS
    const mStr = m < 10 && h > 0 ? `0${m}` : `${m}`;
    const sStr = s < 10 ? `0${s}` : `${s}`;
    
    if (h > 0) return `${h}:${mStr}:${sStr}`;
    return `${mStr}:${sStr}`;
  };

  const calculate = useCallback(() => {
    setResultMain(null);
    setResultSub(null);

    const distVal = parseFloat(distance);

    if (mode === CalcMode.CALC_PACE) {
      // Logic: (Time / Distance)
      const totalSeconds = toSeconds(time.hours, time.minutes, time.seconds);
      if (distVal > 0 && totalSeconds > 0) {
        const paceSecondsPerKm = totalSeconds / distVal;
        const speedKmph = (distVal / (totalSeconds / 3600)).toFixed(2);
        
        setResultMain(formatTime(paceSecondsPerKm) + " /km");
        setResultSub(`时速: ${speedKmph} km/h`);
      }
    } 
    else if (mode === CalcMode.CALC_TIME) {
      // Logic: (Pace * Distance)
      const paceSeconds = toSeconds('0', pace.minutes, pace.seconds);
      if (distVal > 0 && paceSeconds > 0) {
        const totalTimeSeconds = paceSeconds * distVal;
        setResultMain(formatTime(totalTimeSeconds));
        setResultSub("预计完赛时间");
      }
    } 
    else if (mode === CalcMode.CALC_DIST) {
      // Logic: (Time / Pace)
      const totalSeconds = toSeconds(time.hours, time.minutes, time.seconds);
      const paceSeconds = toSeconds('0', pace.minutes, pace.seconds);
      
      if (totalSeconds > 0 && paceSeconds > 0) {
        const distResult = (totalSeconds / paceSeconds).toFixed(2);
        setResultMain(`${distResult} km`);
        setResultSub("预计可跑距离");
      }
    }
  }, [mode, distance, time, pace]);

  // Auto-calculate when inputs change (optional, but feels modern)
  useEffect(() => {
    calculate();
  }, [calculate]);

  // Handlers
  const handleDistancePreset = (val: number) => {
    setDistance(val.toString());
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex bg-gray-100 p-1">
        <TabButton 
          active={mode === CalcMode.CALC_PACE} 
          onClick={() => setMode(CalcMode.CALC_PACE)}
          label="算配速"
        />
        <TabButton 
          active={mode === CalcMode.CALC_TIME} 
          onClick={() => setMode(CalcMode.CALC_TIME)}
          label="算时间"
        />
        <TabButton 
          active={mode === CalcMode.CALC_DIST} 
          onClick={() => setMode(CalcMode.CALC_DIST)}
          label="算距离"
        />
      </div>

      <div className="p-6 space-y-6">
        
        {/* INPUT: DISTANCE */}
        {(mode === CalcMode.CALC_PACE || mode === CalcMode.CALC_TIME) && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">距离 (公里)</label>
            <InputGroup>
              <input 
                type="number" 
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="例如: 5"
                className="block w-full text-lg border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 p-2"
              />
            </InputGroup>
            {/* Quick Chips */}
            <div className="flex flex-wrap gap-2 mt-2">
              {COMMON_DISTANCES.map((d) => (
                <button
                  key={d.label}
                  onClick={() => handleDistancePreset(d.value)}
                  className="px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full hover:bg-indigo-100 transition-colors"
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* INPUT: TIME */}
        {(mode === CalcMode.CALC_PACE || mode === CalcMode.CALC_DIST) && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">用时</label>
            <div className="flex gap-2">
              <InputGroup label="时">
                <input 
                  type="number" 
                  value={time.hours}
                  onChange={(e) => setTime({...time, hours: e.target.value})}
                  placeholder="0"
                  className="block w-full text-center text-lg p-2 bg-transparent outline-none"
                />
              </InputGroup>
              <InputGroup label="分">
                <input 
                  type="number" 
                  value={time.minutes}
                  onChange={(e) => setTime({...time, minutes: e.target.value})}
                  placeholder="00"
                  className="block w-full text-center text-lg p-2 bg-transparent outline-none"
                />
              </InputGroup>
              <InputGroup label="秒">
                <input 
                  type="number" 
                  value={time.seconds}
                  onChange={(e) => setTime({...time, seconds: e.target.value})}
                  placeholder="00"
                  className="block w-full text-center text-lg p-2 bg-transparent outline-none"
                />
              </InputGroup>
            </div>
          </div>
        )}

        {/* INPUT: PACE */}
        {(mode === CalcMode.CALC_TIME || mode === CalcMode.CALC_DIST) && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">配速 (分/公里)</label>
            <div className="flex gap-2">
              <InputGroup label="分">
                <input 
                  type="number" 
                  value={pace.minutes}
                  onChange={(e) => setPace({...pace, minutes: e.target.value})}
                  placeholder="5"
                  className="block w-full text-center text-lg p-2 bg-transparent outline-none"
                />
              </InputGroup>
              <div className="flex items-center text-gray-400 font-bold">:</div>
              <InputGroup label="秒">
                <input 
                  type="number" 
                  value={pace.seconds}
                  onChange={(e) => setPace({...pace, seconds: e.target.value})}
                  placeholder="30"
                  className="block w-full text-center text-lg p-2 bg-transparent outline-none"
                />
              </InputGroup>
            </div>
          </div>
        )}

        {/* RESULT */}
        <ResultCard main={resultMain} sub={resultSub} />
      </div>
    </div>
  );
};