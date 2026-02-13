const { Queue } = require("bullmq");
const Redis = require("ioredis");

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const connection = new Redis(redisUrl, {
    maxRetriesPerRequest: null,
    retryStrategy: (times) => Math.min(times * 50, 2000),
});


const VIDEO_QUEUE_NAME = "video-conversion";
const videoKuyruk = new Queue(VIDEO_QUEUE_NAME, { connection });

/**
  @param {Object} data 
 */
const addVideoJob = async (data) => {
    try {
        const job = await videoKuyruk.add("convert", data, {
            removeOnComplete: true, 
            removeOnFail: 1000,     
            attempts: 3,            
            backoff: {
                type: 'exponential',
                delay: 1000,       
            }
        });
        console.log(` İş eklendi: ID ${job.id}`);
        return job;
    } catch (error) {
        console.error("Kuyruğa ekleme sırasında hata:", error);
        throw error; 
    }
};

module.exports = {
    videoKuyruk,
    addVideoJob,
    connection 
};