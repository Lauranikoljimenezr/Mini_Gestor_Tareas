import Echo from "laravel-echo";
import Pusher from "pusher-js";

let echoInstance = null;

export const connectEcho = (token) => {
  if (echoInstance) return echoInstance;

  window.Pusher = Pusher;

  echoInstance = new Echo({
    broadcaster: "pusher",
    key: import.meta.env.VITE_WS_KEY || "local",
    cluster: import.meta.env.VITE_WS_CLUSTER || "mt1",
    wsHost: import.meta.env.VITE_WS_HOST || "127.0.0.1",
    wsPort: Number(import.meta.env.VITE_WS_PORT || 6001),
    forceTLS: false,
    disableStats: true,
    enabledTransports: ["ws", "wss"],
    authEndpoint:
      import.meta.env.VITE_WS_AUTH_ENDPOINT ||
      "http://127.0.0.1:8000/api/broadcasting/auth",
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });

  return echoInstance;
};

export const disconnectEcho = () => {
  if (!echoInstance) return;
  echoInstance.disconnect();
  echoInstance = null;
};
