const express = require("express");

const {
  shortenUrl,
  redirectUrl
} = require("../controllers/url.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/shorten", authMiddleware, shortenUrl);

router.get("/:shortCode", authMiddleware, redirectUrl);

module.exports = router;