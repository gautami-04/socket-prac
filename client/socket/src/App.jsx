import { useEffect } from "react";
import { socket } from "./services/socket";

function App() {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    socket.on("connect_error", (err) => {
      console.log("Error:", err.message);
    });

    return () => {
      socket.off();
      socket.disconnect();
    };
  }, []);

  return <h1>Socket Connected </h1>;
}

export default App;