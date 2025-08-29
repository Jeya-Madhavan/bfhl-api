// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // lets Express parse JSON request bodies

// ---------- Edit these with your details (easy for beginners) ----------
const FULL_NAME = "your full name here";   // e.g., "Jeya Madhavan"
const DOB_DDMMYYYY = "01012000";           // e.g., "17091999" (ddmmyyyy)
const EMAIL = "your-email@example.com";
const ROLL_NUMBER = "YOURROLL123";
// ---------------------------------------------------------------------

const user_id = FULL_NAME.trim().toLowerCase().replace(/\s+/g, "_") + "_" + DOB_DDMMYYYY;

// helper tests
const isNumericString = (s) => typeof s === "string" && /^[+-]?\d+$/.test(s);
const isAlphaString = (s) => typeof s === "string" && /^[A-Za-z]+$/.test(s);

// collects all letters from the input array, reverses them, then returns alternating caps
function buildAlternatingCapsFromAllLetters(inputArray) {
  const letters = [];
  for (const item of inputArray) {
    const str = String(item);
    for (const ch of str) {
      if (/[A-Za-z]/.test(ch)) letters.push(ch.toLowerCase());
    }
  }
  letters.reverse();
  return letters.map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join("");
}

app.post("/bfhl", (req, res) => {
  // Expecting payload like: { "data": ["a", "1", "334", "$", "R"] }
  const bodyData = req.body?.data;
  if (!Array.isArray(bodyData)) {
    // Always return status 200 per brief, but is_success false when payload is wrong
    return res.status(200).json({
      is_success: false,
      user_id,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: "",
      message: "Invalid payload. Send { \"data\": [ ... ] }"
    });
  }

  const odd_numbers = [];
  const even_numbers = [];
  const alphabets = [];
  const special_characters = [];
  let sum = 0;

  for (const item of bodyData) {
    const s = String(item);
    if (isNumericString(s)) {
      // keep numbers as strings in arrays
      const n = parseInt(s, 10);
      if (Math.abs(n % 2) === 1) odd_numbers.push(s);
      else even_numbers.push(s);
      sum += n;
    } else if (isAlphaString(s)) {
      alphabets.push(s.toUpperCase()); // tokens in alphabets array must be UPPERCASE
    } else {
      special_characters.push(s);
    }
  }

  const concat_string = buildAlternatingCapsFromAllLetters(bodyData);

  return res.status(200).json({
    is_success: true,
    user_id,
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters,
    sum: String(sum),      // sum must be a string
    concat_string
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
