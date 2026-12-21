const path = require("path");
const express = require("express");
const { sendToSupport } = require("./support");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  express.static(path.join(__dirname, "..", "public"), {
    extensions: ["html"],
  }),
);

app.post("/contact", (req, res) => {
  if (req.body.phone_number) {
    return res.json({ ok: true });
  }
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const message = (req.body.message || "").trim();

  const timestamp =
    typeof req.body.timestamp === "number" ||
    typeof req.body.timestamp === "string"
      ? Number(req.body.timestamp)
      : NaN;
  const elapsedTime = Date.now() - timestamp;
  if (
    !Number.isSafeInteger(timestamp) ||
    timestamp <= 0 ||
    elapsedTime < 3000
  ) {
    return res.json({ ok: true });
  }
  

  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      error: "Please fill in your name, email and message.",
    });
  }

  sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
