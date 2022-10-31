const http = require("http");

const server = http.createServer();

server.on("request", (req, res) => res.end("ok"));
server.on("listening", () => {
  const { port, address, family } = server.address();
  console.log(`Family: ${family}`);
  if (family === "IPv6") {
    console.log(`Listening on http://[${address}]:${port}`);
  } else if (family === "IPv4") {
    console.log(`Listening on http://${address}:${port}`);
  }
});

server.listen(5000, "127.0.0.1");
