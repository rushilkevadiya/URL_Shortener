const express = require("express");

const router = express.Router();
const { HandleGenerateNewShortURL , HandlefindOneandUpdate ,HandleGetAnalytics ,HandleDeleteByIndex ,HandleDeleteAll} = require("../Controllers/url");

router.post("/", HandleGenerateNewShortURL);

router.get("/analytics/:shortId",HandleGetAnalytics).post("/delete/:shortId",HandleDeleteByIndex).get("/:shortId",HandlefindOneandUpdate);

router.post("/deleteAll", HandleDeleteAll);
module.exports = router;