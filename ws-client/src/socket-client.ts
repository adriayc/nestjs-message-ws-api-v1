import { Manager, Socket } from "socket.io-client";

export const connectToServer = () => {
  const manager = new Manager("http://localhost:3000/socket.io/socket.io.js");

  const socket = manager.socket("/"); // Connect namespace root
  // console.log({ socket });

  addListeners(socket);
};

const addListeners = (socket: Socket) => {
  const serverStatusLabel = document.querySelector("#server-status")!;

  // on - escuchar info del server
  socket.on("connect", () => {
    // console.log("connected");
    serverStatusLabel.innerHTML = "connected";
  });

  socket.on("disconnect", () => {
    // console.log("disconnected");
    serverStatusLabel.innerHTML = "disconnected";
  });
};
