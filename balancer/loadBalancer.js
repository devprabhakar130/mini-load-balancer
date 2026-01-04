import express from "express";
import httpProxy from "http-proxy";
import axios from "axios";
import servers from "../config/servers.json" assert { type: "json" };

const app = express();
const proxy = httpProxy.createProxyServer();

let currentIndex = 0;


function getNextServer() {
  const healthyServers = servers.filter(server => server.alive);

  if (healthyServers.length === 0) {
    return null;
  }

  const server = healthyServers[currentIndex % healthyServers.length];
  currentIndex++;
  return server.url;
}


app.use((req, res) => {
  const target = getNextServer();

  if (!target) {
    return res.status(503).json({
      error: "No healthy servers available"
    });
  }

  proxy.web(req, res, { target });
});


setInterval(async () => {
  for (const server of servers) {
    try {
      await axios.get(server.url);
      server.alive = true;
    } catch {
      server.alive = false;
    }
  }
}, 5000);


app.listen(8080, () => {
  console.log("Load Balancer running on port 8080");
});
