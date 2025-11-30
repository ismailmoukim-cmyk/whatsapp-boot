
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

app.post('/webhook', (req, res) => {
  const message = req.body.message;
  let reply = "مرحبا! شنو نقدرو نعاونك؟";

  if (message.includes("ثمن") || message.includes("price")) {
    reply = "الثمن هو 199 درهم 🌟";
  } else if (message.includes("السلام")) {
    reply = "وعليكم السلام ورحمة الله!";
  }

  res.send({ reply: reply });
});

app.get('/', (req, res) => {
  res.send("WhatsApp Auto Reply Bot Running ✔");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Bot running on port " + port));
