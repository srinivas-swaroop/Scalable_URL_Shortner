const Url = require("../models/url.model");

const { nanoid } = require("nanoid");

const createShortUrl = async (originalUrl) => {
  const shortCode = nanoid(6);

  const url = await Url.create({
    originalUrl,
    shortCode
  });

  return url;
};

const getOriginalUrl = async (shortCode) => {
  return Url.findOne({
    shortCode
  });
};

module.exports = {
  createShortUrl,
  getOriginalUrl
};