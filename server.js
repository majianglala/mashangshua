const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = 3000;
const ROOT = __dirname;

http.createServer((req, res) => {
  let urlPath = req.url.split("?")[0];
  
  if (urlPath === "/" || urlPath === "/app") {
    let data = fs.readFileSync(path.join(ROOT, "app.html"), "utf8");
    res.writeHead(200, {"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"});
    res.end(data);
    return;
  }
  
  let filePath = path.join(ROOT, urlPath);
  let ext = path.extname(filePath);
  let mime = {".html":"text/html; charset=utf-8",".js":"application/javascript",".json":"application/json",".png":"image/png",".css":"text/css"};
  
  try {
    let data = fs.readFileSync(filePath);
    res.writeHead(200, {"Content-Type":mime[ext]||"text/plain","Cache-Control":"no-store"});
    res.end(data);
  } catch(e) {
    res.writeHead(404);
    res.end("Not Found");
  }
}).listen(PORT, () => console.log("http://localhost:" + PORT));