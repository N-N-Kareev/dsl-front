import { useEffect, useRef, useState } from "react";
import { store } from "@/src/store/store";
import { scriptLogsSet } from "@/src/store/counter/scriptLogsSlice";

const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ||
  "wss://app.wizquant.com/lowcode/dashboard-service/ws";

export const useWebSocket = (
  scriptId: string | null,
  instanceId: string | null,
  apiKey: string | null,
) => {
  const wsRef = useRef<WebSocket | null>(null);
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    if (wsRef.current) {
      console.warn("🛑 Закрытие предыдущего WebSocket");
      wsRef.current.close();
    }
  }, [scriptId]);

  useEffect(() => {
    if (!scriptId || !instanceId || !apiKey) return;

    const url = `${WS_URL}/scripts/${scriptId}/instances/${instanceId}/logs`;

    const socket = new WebSocket(url);
    wsRef.current = socket;
    setWs(socket);

    socket.onopen = () => {
      socket.send(JSON.stringify({ type: "AUTH", apiKey }));
    };

    socket.onmessage = (message) => {
      try {
        const data = JSON.parse(message.data);
        console.log("📩 Получен новый лог:", data);
        store.dispatch(scriptLogsSet(data));
      } catch (error) {
        console.error("❌ Ошибка при разборе сообщения WebSocket:", error);
      }
    };

    socket.onclose = (e) => {
      console.log("🔴 WebSocket закрыт. ", e.reason);
      // setTimeout(() => {
      //   if (wsRef.current === socket) {
      //     wsRef.current = new WebSocket(url);
      //     setWs(wsRef.current);
      //   }
      // }, 3000);
    };
    socket.onerror = (error) => {
      console.error("❌ Ошибка WebSocket:", error);
    };

    return () => {
      console.log("🛑 Закрытие WebSocket перед размонтированием");
      socket.close();
    };
  }, [instanceId, apiKey]);

  return ws;
};
