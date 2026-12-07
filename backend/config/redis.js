const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL);

redis.on('connect',()=>{
    console.log("Connected to Redis");
})
redis.on('error',(err)=>{
    console.error("Error connecting to Redis:",err);
})
module.exports = redis;
