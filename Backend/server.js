const express = require("express");
const cors = require("cors");
const http = require("http");
const path = require("path");
const socketManager = require("./service/socketManager");

require("./service/worker");

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(cors({
    origin:"*"
}))

app.use("/download",express.static(path.join(__dirname,"public/download")));

socketManager.init(server);

const PORT = process.env.PORT || 3001;
server.listen(PORT,()=>{
    console.log("server çalışıyor : http://localhost:"+PORT+"/");
})



