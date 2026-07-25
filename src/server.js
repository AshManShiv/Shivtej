const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");

const app = express();
app.use(bodyParser.json());
const cors = require("cors");
app.use(cors());


const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

app.post("/send-enquiry", async (req, res) => {
  const { name, phone, email, message } = req.body;
  // Log the incoming request body from React
  console.log("Received body:", req.body);

  try {
    const msg = await client.messages.create({
      from: "whatsapp:+14155238886",   // Twilio sandbox number
      to: "whatsapp:+919921241444",    // Owner’s WhatsApp number
      body: `📩 New enquiry received:\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`
    });

    // Log the Twilio message SID if it was accepted
    console.log("Message SID:", msg.sid);

    res.json({ success: true });
  } catch (err) {
    console.error("Twilio error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
