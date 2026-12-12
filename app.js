const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");
const ipfs = require("./ipfs");

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("landing", { ok: "ok" });
});

app.post("/", async (req, res) => {
  const paste = "\n" + req.body.paste.toString("utf-8");
  console.log(paste);
  let pasteArr = Buffer.from(paste);
  console.log(pasteArr);
  try {
    const pushDetails = await ipfs.add(pasteArr, { cidVersion: 1 });
    console.log(pushDetails);
    const item = Array.isArray(pushDetails) ? pushDetails[0] : pushDetails;
    let ipfsHash = item.hash || item.cid.toString();
    res.redirect("/" + ipfsHash);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Failed to save paste to IPFS.");
  }
});

app.get("/:hash", async (req, res) => {
  const hash = req.params.hash;
  try {
    let paste = await ipfs.files.get(hash);
    console.log(paste);
    paste = new TextDecoder("utf-8").decode(paste[0].content);
    res.render("show", { paste: paste, key: hash });
  } catch (err) {
    console.log(err.message);
    res.status(404).send("Paste not found.");
  }
});

// //not needed anymore
// app.post("/download", (req, res) => {
//   const data = req.body.raw_paste.toString("utf-8");
//   const key = req.body.key.toString("utf-8");
//   console.log(data);

//   var writeStream = fs.createWriteStream("pastebin.txt");
//   writeStream.write(data);
//   writeStream.end();
//   res.redirect("/"+key);
// });

app.get("/:hash/download", async (req, res) => {

  try {
    //decode content
    let paste = await ipfs.files.get(req.params.hash);
    paste = new TextDecoder("utf-8").decode(paste[0].content);
    //create/link to file pastebin.txt
    const downloadPath = path.join("/tmp", "pastebin.txt");
    var writeStream = fs.createWriteStream(downloadPath);
    //write paste into file
    writeStream.write(paste, 'utf8', () => {
      //no need to delete file since it will just overwrite again and again
      res.download(downloadPath);
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Failed to download paste.");
  }

});



const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log("The server has started...");
  });
}

module.exports = app;
