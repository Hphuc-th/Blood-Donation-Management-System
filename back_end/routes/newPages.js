const express = require("express");
const multer = require("multer");
const { uploadImage } = require("../controllers/newsController.js");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("image"), uploadImage);

module.exports = router;
