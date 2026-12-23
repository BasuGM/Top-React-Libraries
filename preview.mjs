import http from "node:http";
import fs from "node:fs";
const server = http
  .createServer((req, res) => {
    let path = new URL(req.url, "http://localhost").pathname.replace(
      process.env.BASE_PATH || "/Top-React-Libraries",
      "",
    );
    try {
      path = decodeURIComponent(path);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (!path.startsWith("/") || path.split("/").includes("..")) {
      res.statusCode = 400;
      res.end();
      return;
    }
    if (path.endsWith("/")) path += "index.html";
    res.setHeader(
      "Content-Type",
      {
        js: "text/javascript",
        svg: "image/svg+xml",
        css: "text/css",
        html: "text/html",
        woff2: "font/woff2",
      }[path.split(".").pop()] || "text/plain",
    );
    fs.readFile("out" + path, (e, b) => {
      if (e) res.statusCode = 404;
      res.end(b);
    });
  })
  .listen(8787, "127.0.0.1");
