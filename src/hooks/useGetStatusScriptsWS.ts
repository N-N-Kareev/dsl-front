import { useEffect, useRef, useState } from "react";
import { store } from "@/src/store/store";
import { scriptOneUpdStatus } from "../store/counter/scriptOneSlice";

const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ||
  "wss://app.wizquant.com/lowcode/dashboard-service/ws";

export const useWebSocketStatus = (
  departmentId: string | null,
  apiKey: string | null,
  scriptId: string | null,
  instanceId: string | null,
) => {
  const wsRef = useRef<WebSocket | null>(null);
  const [wsStat, setWsStat] = useState<WebSocket | null>(null);

  useEffect(() => {
    if (wsRef.current) {
      wsRef.current.close();
    }
  }, [departmentId]);

  useEffect(() => {
    if (!departmentId || !apiKey) return;

    const url = `${WS_URL}/departments/${departmentId}/script_instances`;

    const socket = new WebSocket(url);
    wsRef.current = socket;
    setWsStat(socket);

    socket.onopen = () => {
      socket.send(JSON.stringify({ type: "AUTH", apiKey }));
    };

    socket.onmessage = (message) => {
      try {
        const data = JSON.parse(message.data);
        console.log(
          data.scriptId == scriptId,
          data.scriptInstanceId == instanceId,
        );

        if (data.scriptId == scriptId) {
          store.dispatch(scriptOneUpdStatus(data));
        }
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
          setWsStat(wsRef.current);
        }
      }, 3000);
    };

    return () => {
      console.log("🛑 Закрытие WebSocket перед размонтированием");
      socket.close();
    };
  }, [departmentId, apiKey]);

  return wsStat;
};
