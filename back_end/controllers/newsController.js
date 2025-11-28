const { bucket } = require("../firebase.js");

// Controller upload ảnh
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Tạo tên file unique
    const fileName = Date.now() + "-" + req.file.originalname;
    const file = bucket.file(fileName);

    // Upload file vào Firebase Storage
    await file.save(req.file.buffer, {
      metadata: { contentType: req.file.mimetype },
      public: true,
    });

    // Tạo URL public
    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${file.name}`;

    return res.json({
      message: "Upload thành công",
      url: publicUrl,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ error: "Upload failed" });
  }
};

module.exports = { uploadImage };
