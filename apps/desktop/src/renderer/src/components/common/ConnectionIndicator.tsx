import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';

export interface ConnectionIndicatorProps {
  serverUrl?: string;
}

export const ConnectionIndicator: React.FC<ConnectionIndicatorProps> = ({
  serverUrl = 'http://127.0.0.1:4001'
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [lastChecked, setLastChecked] = useState<Date>(new Date());

  const checkHealth = async () => {
    setIsChecking(true);
    try {
      const res = await fetch(`${serverUrl}/api/health`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      });
      setIsOnline(res.ok);
    } catch {
      setIsOnline(false);
    } finally {
      setIsChecking(false);
      setLastChecked(new Date());
    }
  };

  useEffect(() => {
    checkHealth();
    // Ping backend health every 15 seconds
    const interval = setInterval(checkHealth, 15000);
    return () => clearInterval(interval);
  }, [serverUrl]);

  return (
    <div className="flex items-center gap-2 select-none">
      <div
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
          isOnline
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-red-50 text-red-700 border-red-200 animate-pulse'
        }`}
        title={`Last probed: ${lastChecked.toLocaleTimeString()}`}
      >
        {isOnline ? (
          <>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <Wifi className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">LAN Server Online</span>
          </>
        ) : (
          <>
            <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Server Disconnected</span>
          </>
        )}
      </div>

      <button
        onClick={checkHealth}
        disabled={isChecking}
        className="p-1 rounded text-gray-400 hover:text-navy-800 hover:bg-gray-100 transition disabled:opacity-50"
        title="Check server connection"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
};
