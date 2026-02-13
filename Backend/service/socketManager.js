let io;

module.exports = {
  init: (server) => {
    const { Server } = require('socket.io');
    const kuyruk = require("./kuyruk"); 

    io = new Server(server, { 
      cors: { origin: "*" } 
    });

    io.on("connection", (socket) => {
      console.log(" Yeni bağlantı:", socket.id);

      socket.on("convert-request", async (data) => {
        try {
          console.log(" İstek alındı:", data.url);
          
          await kuyruk.addVideoJob({
            url: data.url,
            socketId: socket.id,
            format: data.format
          });

        } catch (error) {
          console.error("Kuyruğa ekleme hatası:", error);
          socket.emit("error", { message: "İşlem sıraya alınamadı." });
        }
      });

      socket.on("disconnect", () => {
        console.log(" Kullanıcı ayrıldı:", socket.id);
      });
    });

    return io;
  },

  getIo: () => {
    if (!io) {
      throw new Error("Socket.io henüz başlatılmadı! Lütfen önce init() çağırın.");
    }
    return io;
  }
};