import express from "express";
import path from "path";
import "dotenv/config";

import fetchPlaylist from "./components/spotifyAPI/spotify.js";
import fetchQuote from "./components/quotableAPI/quotable.js";

const __dirname = import.meta.dirname;
const app = express();
const PORT = process.env.PORT || 3080;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res) => {
  res.render("index");
});

app.get("/answer", async (req, res) => {
  let playlistUrl = "";
  let quoteData = "";
  let quoteAuthor = "";

  try {
    const mood = req.query.mood || "happy";
    const data = await fetchPlaylist(mood);

    // Filter out null/undefined values
    const validPlaylists = data.playlists.items.filter((item) => item != null);

    if (validPlaylists.length === 0) {
      return res.status(404).json({ error: "No valid playlists found" });
    }

    let random = Math.floor(Math.random() * validPlaylists.length);
    let playlist = validPlaylists[random];
    const embedUrl = playlist.external_urls.spotify;
    playlistUrl = embedUrl.replace(
      "https://open.spotify.com/playlist/",
      "https://open.spotify.com/embed/playlist/"
    );
  } catch (error) {
    console.error("Error fetching playlist:", error);
    res.status(500).json({ error: "Failed to fetch playlist" });
  }

  try {
    const quoteMood = req.query.mood;
    let moodtoString = quoteMood.toString();
    let data = "";

    if (moodtoString === "happy") {
      data = await fetchQuote("humorous");
    } else if (moodtoString === "sad") {
      data = await fetchQuote("history");
    } else if (moodtoString === "calm") {
      data = await fetchQuote("faith");
    } else if (moodtoString === "motivated") {
      data = await fetchQuote("inspirational");
    } else if (moodtoString === "stressed") {
      data = await fetchQuote("wisdom");
    } else if (moodtoString === "energetic") {
      data = await fetchQuote("sports");
    } else {
      data = await fetchQuote(moodtoString);
    }

    let randomQuote = Math.floor(Math.random() * data.results.length);

    quoteData = data.results[randomQuote].content;
    quoteAuthor = data.results[randomQuote].author;
  } catch (error) {
    // console.error("Error fetching quote:", error);
    res.status(500).json({ error: "Failed to fetch quote" });
  }

  res.render("answer", { quoteData, playlistUrl, quoteAuthor });
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
