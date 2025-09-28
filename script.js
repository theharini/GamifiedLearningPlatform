const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(name && email && message){
    formMsg.textContent = `Thank you, ${name}! We have received your message. 🌱`;
    contactForm.reset();
  } else {
    formMsg.textContent = "Please fill all fields!";
  }
});

let gameScores = {}; // Track scores for each game

// Game descriptions
const gameDescriptions = {
  'Water Conservation Game': '💧 Allocate water efficiently to crops to prevent wastage. Tap to water!',
  'Pest Control Challenge': '🐛 Identify pests and select eco-friendly control methods.',
  'Crop Planning Simulator': '🌱 Plan crop placement to maximize yield sustainably.',
  'Soil Moisture Management': '🌾 Monitor soil moisture and water crops at the right time.',
  'Rainwater Harvesting Quiz': '🌊 Answer quiz questions to learn about rainwater harvesting.'
};

function openGame(gameName) {
  document.getElementById('game-title').innerText = gameName;
  document.getElementById('game-desc').innerText = gameDescriptions[gameName];
  
  // Reset gameplay area
  document.getElementById('game-play').innerHTML = `
    <p>Score: <span id="score">0</span></p>
    <button onclick="increaseScore('${gameName}')">Tap to Score</button>
    <button onclick="finishGame('${gameName}')">Finish Game</button>
  `;

  gameScores[gameName] = 0;
  document.getElementById('gameModal').style.display = 'block';
}

function increaseScore(gameName) {
  gameScores[gameName]++;
  document.getElementById('score').innerText = gameScores[gameName];
}

function finishGame(gameName) {
  const score = gameScores[gameName];
  document.getElementById('game-play').innerHTML = `
    <h4>${gameName} Completed!</h4>
    <p>Your Score: ${score}</p>
    <p>${score >= 5 ? '🏆 You earned a badge!' : '👍 Try again to earn a badge!'}</p>
    <button onclick="closeModal()">Close</button>
  `;
}

function closeModal() {
  document.getElementById('gameModal').style.display = 'none';
}

// Close modal if clicked outside
window.onclick = function(event) {
  const modal = document.getElementById('gameModal');
  if (event.target == modal) {
    modal.style.display = 'none';
  }
};
