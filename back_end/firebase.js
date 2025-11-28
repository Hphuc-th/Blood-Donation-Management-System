const admin = require("firebase-admin");
const fs = require("fs");

const serviceAccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "newspaperproject-c5e83.appspot.com"
});

const bucket = admin.storage().bucket();

module.exports = { bucket };
