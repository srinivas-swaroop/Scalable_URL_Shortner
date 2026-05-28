const urlService = require("../services/url.service");

const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        message: "Original URL is required"
      });
    }

    const url = await urlService.createShortUrl(
      originalUrl
    );

    return res.status(201).json({
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await urlService.getOriginalUrl(
      shortCode
    );

    if (!url) {
      return res.status(404).json({
        message: "URL not found"
      });
    }

    return res.status(201).json({
        originalUrl : url
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

module.exports = {
  shortenUrl,
  redirectUrl
};