const Url = require("../models/url.model");

const { nanoid } = require("nanoid");

const {
  redisClient
} = require("../config/redis");

const createShortUrl = async (originalUrl) => {

  const shortCode = nanoid(6);

  const url = await Url.create({
    originalUrl,
    shortCode
  });

  return url;
};

const getOriginalUrl = async (shortCode) => {

  // 1. CHECK REDIS CACHE

  const cachedUrl =
    await redisClient.get(shortCode);

  if (cachedUrl) {

    console.log("Cache Hit");

    return {
      originalUrl: cachedUrl
    };
  }

  console.log("Cache Miss");

  // 2. FETCH FROM MONGODB

  const url =
    await Url.findOne({
      shortCode
    });

  if (!url) {
    return null;
  }

  // 3. STORE IN REDIS

  await redisClient.set(
    shortCode,
    url.originalUrl,
    {
      EX: 3600
    }
  );

  return url;
};

module.exports = {
  createShortUrl,
  getOriginalUrl
};