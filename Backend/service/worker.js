const { Worker } = require('bullmq');
const Redis = require('ioredis');
const fs = require('fs');
const socketManager = require('./socketManager');
const path = require('path');
const { create } = require('youtube-dl-exec');
require("dotenv").config()

function normalizeYoutubeUrl(url) {
  if (url.includes('/shorts/')) {
    const id = url.split('/shorts/')[1].split('?')[0];
    return `https://www.youtube.com/watch?v=${id}`;
  }
  return url;
}

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const connection = new Redis(redisUrl, {
  maxRetriesPerRequest: null,
  maxRetriesPerRequest: null,
});

const binPath = process.env.NODE_ENV === 'production'
  ? '/usr/local/bin/yt-dlp'
  : '/opt/homebrew/bin/yt-dlp';

const systemYtDlp = create(binPath);
const ffmpegPath = process.env.NODE_ENV === 'production'
  ? '/usr/bin/ffmpeg'
  : '/opt/homebrew/bin/ffmpeg';

const worker = new Worker('video-conversion', async (job) => {
  const { url, socketId, format } = job.data;
  const io = socketManager.getIo();
  console.log("JOB DATA:", job.data);

  const targetFormat = format.toLowerCase();
  const fileName = `output_${job.id}`;
  const finalFileName = `${fileName}.${targetFormat}`;

  const downloadDir = path.join(__dirname, '..', 'public', 'download');
  const outputPath = path.join(downloadDir, `${fileName}.%(ext)s`);
 if (!fs.existsSync(downloadDir)) {
    fs.mkdirSync(downloadDir, { recursive: true });
  }
  console.log(`${job.id} nolu iş (${targetFormat}) işleniyor...`);

let options = {
  output: outputPath,
  ffmpegLocation: ffmpegPath,
  noCheckCertificates: true,
  noWarnings: true,
  noPlaylist: true,
  newline: true,
  format: 'bestaudio/best', 
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  referer: 'https://www.youtube.com/',
  extractorArgs: 'youtube:player_client=android,web' 
};

  const normalizedUrl = normalizeYoutubeUrl(url);
  await systemYtDlp(normalizedUrl, options);

  try {
    if (targetFormat === "mp3" || targetFormat === "wav") {
      options.extractAudio = true;
      options.audioFormat = targetFormat;
      options.preferFreeFormats = true;
      options.audioQuality = 0;
    } else if (targetFormat === "mp4") {
      options.format = 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best';
      options.mergeOutputFormat = 'mp4';
    }

    await systemYtDlp(url, options);

    const downloadUrl = `http://localhost:3001/download/${finalFileName}`;

    io.to(socketId).emit("conversion-done", {
      message: targetFormat === "mp4" ? "Videon hazır!" : "Müziğin hazır!",
      downloadUrl: downloadUrl
    });

    io.to(socketId).emit("progress-update", { percent: 100 });

    console.log(`${job.id} tamamlandı.`);

    setTimeout(() => {
      if (fs.existsSync(outputPath)) {
        fs.unlinkSync(outputPath);
        console.log(`Temizlik: ${fileName} silindi.`);
      }
    }, 30 * 60 * 1000);

    return { status: 'success' };

  } catch (err) {
    console.error("Dönüştürme Hatası:", err);
    io.to(socketId).emit("conversion-error", { message: "İşlem başarısız!" });
    throw err;
  }
}, { connection });