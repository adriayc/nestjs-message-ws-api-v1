import { Manager, Socket } from "socket.io-client";

let socket: Socket;

export const connectToServer = (token: string) => {
  const manager = new Manager("http://localhost:3000/socket.io/socket.io.js", {
    extraHeaders: {
      hola: "mundo",
      authentication: token,
    },
  });

  socket?.removeAllListeners(); // Remove all listeners
  socket = manager.socket("/"); // Connect namespace root
  // console.log({ socket });

  addListeners();
};

const addListeners = () => {
  const serverStatusLabel = document.querySelector("#server-status")!;
  const clientUl = document.querySelector("#clients-ul")!;
  const messageForm = document.querySelector<HTMLFormElement>("#message-form")!;
  const messageiInput =
    document.querySelector<HTMLInputElement>("#message-input")!;

  const messagesUl = document.querySelector<HTMLUListElement>("#messages-ul")!;

  // on - escuchar info del server
  socket.on("connect", () => {
    // console.log("connected");
    serverStatusLabel.innerHTML = "connected";
  });

  socket.on("disconnect", () => {
    // console.log("disconnected");
    serverStatusLabel.innerHTML = "disconnected";
  });

  // Escuchar el evento 'client-updated' desde el server en el cliente
  socket.on("client-updated", (clients: string[]) => {
    // console.log({ clients });
    let clientHtml = "";
    clients.forEach((clientId) => {
      clientHtml += `
        <li>${clientId}</li>
      `;
    });

    clientUl.innerHTML = clientHtml;
  });

  messageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (messageiInput.value.trim().length <= 0) return;

    // console.log({ id: "YO!", message: messageiInput.value });
    // Emitir info desde el client al server
    socket.emit("message-from-client", {
      id: "YO!",
      message: messageiInput.value,
    });

    // Limpiar el valor del input
    messageiInput.value = "";
  });

  // Escuchar el evento
  socket.on(
    "message-from-server",
    (payload: { fullName: string; message: string }) => {
      // console.log(payload);
      const newMessage = `
        <strong>${payload.fullName}</strong>
        <span>${payload.message}</span>
      `;
      const li = document.createElement("li");
      li.innerHTML = newMessage;
      messagesUl.append(li);
    },
  );
};
