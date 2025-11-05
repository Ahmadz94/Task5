//אחמד זוביידאת -313536633
//לרה חורי211565445
//50-2
const http = require("http");
const fs = require("fs");
const path = require("path");
const dirPath = path.join(__dirname, "/Template");

//Reading the HTML file
const file2send = fs.readFileSync(`${dirPath}/page.html`);
const server = http.createServer(function (req, res) {
  console.log(req);
  //writing the header
  res.setHeader("Content-Type", "text/html");
  res.end(file2send);
});

server.listen(3000);
console.log("Server listening on port 3000");
