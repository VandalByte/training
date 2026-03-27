const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

let clients = [];

wss.on("connection", (ws) => {
  console.log("Client connected");
  
  clients.push(ws);

  ws.on("message", (data) => {
    console.log("received: %s", data);

    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("Client disconnected");
    clients = clients.filter((client) => client !== ws);
  });
});

console.log("WebSocket server running on ws://localhost:8080");