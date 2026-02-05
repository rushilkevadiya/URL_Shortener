const URL = require("../Models/url");
const shortid = require("shortid");

// Utility: URL validation

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}


// Create Short URL
async function HandleGenerateNewShortURL(req, res) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({ error: "Invalid URL format" });
    }

    // ensure unique shortId
    let shortId;
    do {
      shortId = shortid();
    } while (await URL.findOne({ shortId }));

    await URL.create({
      shortId,
      redirectUrl: url,
      visitHistory: [],
      createdBy: req.user._id,
    });

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

// Redirect + Update Analytics
async function HandlefindOneandUpdate(req, res) {
  try {
    const { shortId } = req.params;

    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: {
            timestamp: new Date(),
            userAgent: req.get("user-agent"),
            ipAddress: req.ip,
          },
        },
      },
      { new: true }
    );

    if (!entry) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.redirect(entry.redirectUrl);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}


// Analytics
async function HandleGetAnalytics(req, res) {
  try {
    const { shortId } = req.params;

    const entry = await URL.findOne({ shortId });

    if (!entry) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.json({
      shortId: entry.shortId,
      redirectUrl: entry.redirectUrl,
      totalClicks: entry.visitHistory.length,
      visitHistory: entry.visitHistory,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

// Delete Single URL (OWNER ONLY)

async function HandleDeleteByIndex(req, res) {
  try {
    const { shortId } = req.params;

    const deleted = await URL.findOneAndDelete({
      shortId,
      createdBy: req.user._id, // 🔐 ownership check
    });

    if (!deleted) {
      return res
        .status(403)
        .json({ error: "Not authorized or URL not found" });
    }

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

// Delete All URLs (ADMIN ONLY)
async function HandleDeleteAll(req, res) {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ error: "Admin access required" });
    }

    await URL.deleteMany({});
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  HandleGenerateNewShortURL,
  HandlefindOneandUpdate,
  HandleGetAnalytics,
  HandleDeleteByIndex,
  HandleDeleteAll,
};
