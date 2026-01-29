import { useEffect, useState } from "react";

// Создаём диагностический компонент
export const DiagnosticsPanel: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Перехватываем console.warn и console.error
    const originalWarn = console.warn;
    const originalError = console.error;

    console.warn = (...args) => {
      setLogs((prev) => [...prev, `⚠️ ${args.join(" ")}`]);
      originalWarn.apply(console, args);
    };

    console.error = (...args) => {
      setLogs((prev) => [...prev, `❌ ${args.join(" ")}`]);
      originalError.apply(console, args);
    };

    return () => {
      console.warn = originalWarn;
      console.error = originalError;
    };
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-40 bg-black text-white p-2 overflow-auto text-xs">
      <div className="font-bold mb-2">Diagnostics:</div>
      {logs.map((log, i) => (
        <div key={i} className="border-b border-gray-700 py-1">
          {log}
        </div>
      ))}
    </div>
  );
};
