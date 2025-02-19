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

  console.log(
    "лог 1) scriptId, instanceId, apiKey",
    scriptId,
    instanceId,
    apiKey,
  );

  useEffect(() => {
    if (wsRef.current) {
      console.log("🛑 Закрытие предыдущего WebSocket");
      wsRef.current.close();
    }
  }, [scriptId]);

  useEffect(() => {
    if (!scriptId || !instanceId || !apiKey) return;
    console.log(
      "лог 2) scriptId, instanceId, apiKey",
      scriptId,
      instanceId,
      apiKey,
    );

    const url = `${WS_URL}/scripts/${scriptId}/instances/${instanceId}/logs`;
    console.log("🔗 Подключение к WebSocket:", url);

    const socket = new WebSocket(url);
    wsRef.current = socket;
    setWs(socket);

    socket.onopen = () => {
      console.log("✅ WebSocket подключен");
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

    socket.onerror = (error) => {
      console.error("❌ Ошибка WebSocket:", error);
    };

    socket.onclose = (e) => {
      console.log(
        "🔴 WebSocket закрыт. Переподключение через 3 секунды...",
        e.reason,
      );
      setTimeout(() => {
        if (wsRef.current === socket) {
          wsRef.current = new WebSocket(url);
          setWs(wsRef.current);
        }
      }, 3000);
    };

    return () => {
      console.log("🛑 Закрытие WebSocket перед размонтированием");
      socket.close();
    };
  }, [instanceId, apiKey]); // WebSocket перезапускается только при изменении scriptId

  return ws;
};
