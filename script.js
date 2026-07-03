const moods = [
  { text: "Happy 😄", color: "#FFD93D" },
  { text: "Calm 🌊", color: "#6BCBEF" },
  { text: "Focus 🔥", color: "#FF6B6B" },
  { text: "Night 🌙", color: "#2C3639" }
];

function changeMood() {
  const random = moods[Math.floor(Math.random() * moods.length)];

  document.body.style.background = random.color;
  document.getElementById("mood").innerText = random.text;
}