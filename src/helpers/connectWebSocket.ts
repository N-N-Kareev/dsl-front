import { isProduction } from "@/src/helpers/isProduction";
import { PopupProps } from "../models/IDashboard";

let wsUrl = isProduction()
  ? "wss://app.wizquant.com/lowcode/dashboard-service"
  : "ws://app.wizquant.com/lowcode/dashboard-service";

const connectWebSocket = (
  sessionId: string,
  apiKey: string,
  switchDashboard: (data: any) => void,
  showWidgetInPopup: (data: PopupProps) => void,
) => {
  let url = `${wsUrl}/ws/dashboard_sessions/${sessionId}/dashboard`;
  console.log(
    "qweqweqweqohniasfjvbhqwefiuhvbwuivbhqwierjusvbiqwpruebvqeiprwubvreiphbviqeurbvierbvierubveiuabrviueabvipaeuhveruiahveuaihv",
  );
  let ws = new WebSocket(url);
  ws.onmessage = function (message) {
    const messageData = JSON.parse(message.data);

    switch (messageData.type) {
      case "OPEN_DASHBOARD":
        switchDashboard(messageData.data);
        break;
      case "POPUP_WIDGET":
        showWidgetInPopup(messageData.data as PopupProps);
        break;
    }
  };
  ws.onopen = function () {
    ws.send(
      JSON.stringify({
        type: "AUTH",
        apiKey: apiKey,
      }),
    );
  };
  ws.onclose = function (e) {
    console.log(
      "Socket is closed. Reconnect will be attempted in 30 second.",
      e.reason,
    );
    setTimeout(connectWebSocket, 30000);
  };
  ws.onerror = function (err) {
    // @ts-ignore
    console.error("Socket encountered error: ", err.message, "Closing socket");
    ws.close();
  };
  return ws;
};

export { connectWebSocket };
