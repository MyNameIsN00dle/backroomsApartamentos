// Navegación entre pestañas
const navBtns = document.querySelectorAll('.nav-btn[data-target]');
const panels = document.querySelectorAll('.section-panel');

function switchTab(targetId) {
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.target === targetId));
  panels.forEach(p => p.classList.toggle('active', p.id === targetId));
}

navBtns.forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.target));
});

function selectLevelAndQuote(val) {
  document.getElementById('levelSelect').value = val;
  updateQuote();
  switchTab('cotizar');
}

// Calculadora de cotización
const levelSelect = document.getElementById('levelSelect');
const areaRange = document.getElementById('areaRange');
const areaVal = document.getElementById('areaVal');
const addons = document.querySelectorAll('.addon');
const totalPriceEl = document.getElementById('totalPrice');

function updateQuote() {
  const base = parseInt(levelSelect.value, 10);
  const area = parseInt(areaRange.value, 10);
  areaVal.textContent = area;

  let addonsTotal = 0;
  addons.forEach(cb => {
    if (cb.checked) addonsTotal += parseInt(cb.value, 10);
  });

  const extraAreaCost = Math.max(0, area - 30) * 1.5;
  const total = Math.round(base + extraAreaCost + addonsTotal);
  totalPriceEl.textContent = `$${total} / mes`;
}

levelSelect.addEventListener('change', updateQuote);
areaRange.addEventListener('input', updateQuote);
addons.forEach(cb => cb.addEventListener('change', updateQuote));
updateQuote();

document.getElementById('reserveBtn').addEventListener('click', () => {
  alert('¡Solicitud enviada! Párese frente a una pared ligeramente más oscura y espere a su agente.');
});

// Chat interactivo con los agentes
let currentAgent = 'pirata';
const agentCards = document.querySelectorAll('.agent-card');
const chatAgentName = document.getElementById('chatAgentName');
const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

const agentReplies = {
  pirata: [
    "¡Por mis barbas! Ese sector es tranquilo, siempre y cuando no mires directamente a las esquinas oscuras.",
    "Aceptamos doblones antiguos, botellas de Agua de Almendras o transferencia interdimensional.",
    "Si escuchas pasos detrás de ti en el Nivel 0, camina rápido pero no corras... o perderás el rumbo.",
    "Tengo un apartamento recién desocupado junto a una máquina expendedora que nunca se vacía."
  ],
  sofia: [
    "¡Excelente pregunta! Todos nuestros contratos incluyen mantenimiento de luces fluorescentes sin costo extra.",
    "El Nivel 4 es ideal si trabajas desde casa: internet estable y lluvia relajante todo el año.",
    "Podemos agendar una visita guiada hoy mismo; solo dime qué nivel te interesa más.",
    "¡Claro! Tenemos descuentos especiales si firmas por 12 meses o una eternidad."
  ]
};

agentCards.forEach(card => {
  card.addEventListener('click', () => {
    agentCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    currentAgent = card.dataset.agent;

    if (currentAgent === 'pirata') {
      chatAgentName.textContent = 'En línea: Capitán Barnaby';
      chatMessages.innerHTML = '<div class="msg agent">¡Arrr! Aquí el Capitán Barnaby al timón. ¿Qué sector de los Backrooms deseas explorar hoy?</div>';
    } else {
      chatAgentName.textContent = 'En línea: Sofía Liminal';
      chatMessages.innerHTML = '<div class="msg agent">¡Hola! Soy Sofía. Estoy lista para ayudarte a cotizar y elegir tu departamento ideal.</div>';
    }
  });
});

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  const userDiv = document.createElement('div');
  userDiv.className = 'msg user';
  userDiv.textContent = text;
  chatMessages.appendChild(userDiv);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    const pool = agentReplies[currentAgent];
    const reply = pool[Math.floor(Math.random() * pool.length)];
    const agentDiv = document.createElement('div');
    agentDiv.className = 'msg agent';
    agentDiv.textContent = reply;
    chatMessages.appendChild(agentDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 450);
});

// Videojuego Snake tematizado
const snakeModal = document.getElementById('snakeModal');
const openSnakeBtn = document.getElementById('openSnakeBtn');
const closeSnakeBtn = document.getElementById('closeSnakeBtn');
const restartSnakeBtn = document.getElementById('restartSnakeBtn');
const canvas = document.getElementById('snakeCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('snakeScore');
const highEl = document.getElementById('snakeHigh');

const box = 18;
const gridCount = canvas.width / box;
let snake = [];
let direction = 'RIGHT';
let nextDirection = 'RIGHT';
let food = { x: 10, y: 10 };
let score = 0;
let highScore = Number(localStorage.getItem('backrooms_snake_high') || 0);
let gameLoop = null;
highEl.textContent = highScore;

function initSnakeGame() {
  snake = [
    { x: 6, y: 10 },
    { x: 5, y: 10 },
    { x: 4, y: 10 }
  ];
  direction = 'RIGHT';
  nextDirection = 'RIGHT';
  score = 0;
  scoreEl.textContent = score;
  spawnFood();
  if (gameLoop) clearInterval(gameLoop);
  gameLoop = setInterval(drawSnakeGame, 115);
}

function spawnFood() {
  food = {
    x: Math.floor(Math.random() * gridCount),
    y: Math.floor(Math.random() * gridCount)
  };
  if (snake.some(seg => seg.x === food.x && seg.y === food.y)) {
    spawnFood();
  }
}

function setDirection(newDir) {
  if (newDir === 'LEFT' && direction !== 'RIGHT') nextDirection = 'LEFT';
  if (newDir === 'UP' && direction !== 'DOWN') nextDirection = 'UP';
  if (newDir === 'RIGHT' && direction !== 'LEFT') nextDirection = 'RIGHT';
  if (newDir === 'DOWN' && direction !== 'UP') nextDirection = 'DOWN';
}

document.addEventListener('keydown', e => {
  if (!snakeModal.classList.contains('open')) return;
  const key = e.key.toLowerCase();
  if (key === 'arrowleft' || key === 'a') setDirection('LEFT');
  if (key === 'arrowup' || key === 'w') setDirection('UP');
  if (key === 'arrowright' || key === 'd') setDirection('RIGHT');
  if (key === 'arrowdown' || key === 's') setDirection('DOWN');
});

document.querySelectorAll('.d-btn').forEach(btn => {
  btn.addEventListener('click', () => setDirection(btn.dataset.dir));
});

function drawSnakeGame() {
  direction = nextDirection;

  // Fondo con cuadrícula sutil estilo alfombra del Nivel 0
  ctx.fillStyle = '#242316';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(185, 184, 140, 0.08)';
  for (let i = 0; i < gridCount; i++) {
    ctx.beginPath();
    ctx.moveTo(i * box, 0);
    ctx.lineTo(i * box, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * box);
    ctx.lineTo(canvas.width, i * box);
    ctx.stroke();
  }

  // Botella de Agua de Almendras (comida)
  ctx.fillStyle = '#f5f2c4';
  ctx.beginPath();
  ctx.roundRect(food.x * box + 3, food.y * box + 2, box - 6, box - 4, 4);
  ctx.fill();
  ctx.fillStyle = '#4f5228';
  ctx.fillRect(food.x * box + 6, food.y * box + 1, box - 12, 3);

  // Mover cabeza
  const head = { ...snake[0] };
  if (direction === 'LEFT') head.x--;
  if (direction === 'RIGHT') head.x++;
  if (direction === 'UP') head.y--;
  if (direction === 'DOWN') head.y++;

  // Colisiones con paredes o cuerpo
  if (
    head.x < 0 || head.x >= gridCount ||
    head.y < 0 || head.y >= gridCount ||
    snake.some(seg => seg.x === head.x && seg.y === head.y)
  ) {
    clearInterval(gameLoop);
    ctx.fillStyle = 'rgba(20, 19, 12, 0.82)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f5f2c4';
    ctx.font = 'bold 20px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('¡NOCLIP FALLIDO!', canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = '14px Inter, sans-serif';
    ctx.fillStyle = '#b9b88c';
    ctx.fillText('Presiona Reiniciar Partida', canvas.width / 2, canvas.height / 2 + 18);
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    if (score > highScore) {
      highScore = score;
      highEl.textContent = highScore;
      localStorage.setItem('backrooms_snake_high', highScore);
    }
    spawnFood();
  } else {
    snake.pop();
  }

  // Dibujar serpiente
  snake.forEach((seg, idx) => {
    ctx.fillStyle = idx === 0 ? '#d9f598' : '#b9b88c';
    ctx.strokeStyle = '#14130c';
    ctx.fillRect(seg.x * box + 1, seg.y * box + 1, box - 2, box - 2);
    ctx.strokeRect(seg.x * box + 1, seg.y * box + 1, box - 2, box - 2);
  });
}

openSnakeBtn.addEventListener('click', () => {
  snakeModal.classList.add('open');
  initSnakeGame();
});

closeSnakeBtn.addEventListener('click', () => {
  snakeModal.classList.remove('open');
  if (gameLoop) clearInterval(gameLoop);
});

restartSnakeBtn.addEventListener('click', initSnakeGame);
