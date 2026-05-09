const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Oyun durumu
let gameState = 'start'; // 'start', 'playing', 'gameover'
let score = 0;
let lives = 3;
let combo = 0;
let frame = 0;
let spawnRate = 90;   // her kaç frame'de bir obje düşer
let fallSpeed = 2.5;  // düşme hızı
let diffTimer = 0;    // zorluk artışı için sayaç
const player = {
  x: canvas.width / 2 - 50,
  y: canvas.height - 60,
  width: 100,
  height: 18,
  speed: 6,
  movingLeft: false,
  movingRight: false
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft')  player.movingLeft  = true;
  if (e.key === 'ArrowRight') player.movingRight = true;
  if ((e.key === ' ' || e.key === 'Enter') && gameState !== 'playing') {
    startGame();
  }
});
document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft')  player.movingLeft  = false;
  if (e.key === 'ArrowRight') player.movingRight = false;
});
// Obje tipleri: type='good' veya 'bad'
const ITEMS = [
  { label: 'C', color: '#f5c842', type: 'good',  points: 10 },  // Space Cheese
  { label: 'M', color: '#4ecb71', type: 'good',  points: 15 },  // Moon Mushroom
  { label: '★', color: '#ffd700', type: 'good',  points: 25 },  // Star Spice (nadir)
  { label: '☄', color: '#e84040', type: 'bad',   points: 0  },  // Meteor
  { label: '⬤', color: '#1a003a', type: 'bad',   points: 0  },  // Black Hole
];

let objects = []; // ekrandaki düşen objelerin listesi

function spawnObject() {
  // %60 good, %40 bad (zorluk arttıkça değişebilir)
  const pool = [...ITEMS, ...ITEMS, ITEMS[0], ITEMS[1]]; // good ağırlıklı
  const template = pool[Math.floor(Math.random() * pool.length)];
  objects.push({
    x: Math.random() * (canvas.width - 40) + 20,
    y: -30,
    radius: 20,
    speed: fallSpeed + Math.random() * 1.5,
    ...template
  });
}
function checkCollision(obj) {
  // Tray (oyuncu) ile obje çakışıyor mu?
  return (
    obj.x + obj.radius > player.x &&
    obj.x - obj.radius < player.x + player.width &&
    obj.y + obj.radius > player.y &&
    obj.y - obj.radius < player.y + player.height
  );
}
function update() {
  if (gameState !== 'playing') return;

  frame++;
  diffTimer++;

  // Her 600 frame'de (yaklaşık 10 saniye) zorluk artır
  if (diffTimer % 600 === 0) {
    fallSpeed += 0.5;
    spawnRate = Math.max(40, spawnRate - 8);
  }

  // Yeni obje üret
  if (frame % spawnRate === 0) spawnObject();

  // Oyuncuyu hareket ettir
  if (player.movingLeft)  player.x -= player.speed;
  if (player.movingRight) player.x += player.speed;
  player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));

  // Objeleri güncelle
  objects = objects.filter(obj => {
    obj.y += obj.speed;

    if (checkCollision(obj)) {
      if (obj.type === 'good') {
        combo++;
        const multiplier = combo >= 10 ? 3 : combo >= 5 ? 2 : 1;
        score += obj.points * multiplier;
      } else {
        lives--;
        combo = 0;
        if (lives <= 0) gameState = 'gameover';
      }
      return false; // objeyi listeden kaldır
    }

    // Ekranın altına düştüyse
    if (obj.y > canvas.height + 30) {
      if (obj.type === 'good') combo = 0; // iyi objeyi kaçırdın, combo sıfır
      return false;
    }

    return true;
  });
}
function draw() {
  // Arkaplan
  ctx.fillStyle = '#0d0d2b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Yıldızlar (sabit dekor)
  ctx.fillStyle = 'white';
  [[50,80],[120,30],[200,60],[350,20],[420,90],[300,150]].forEach(([x,y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (gameState === 'start') {
    drawStartScreen();
    return;
  }

  if (gameState === 'gameover') {
    drawGameOverScreen();
    return;
  }

  // Düşen objeler
  objects.forEach(obj => {
    ctx.beginPath();
    ctx.arc(obj.x, obj.y, obj.radius, 0, Math.PI * 2);
    ctx.fillStyle = obj.color;
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(obj.label, obj.x, obj.y);
  });

  // Oyuncu (tray)
  ctx.fillStyle = '#e8e8f5';
  ctx.beginPath();
  ctx.roundRect(player.x, player.y, player.width, player.height, 9);
  ctx.fill();

  // Chef kafası
  ctx.fillStyle = '#f5c8a0';
  ctx.beginPath();
  ctx.arc(player.x + player.width / 2, player.y - 12, 10, 0, Math.PI * 2);
  ctx.fill();

  // Şef şapkası
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(player.x + player.width / 2 - 10, player.y - 28, 20, 16);

  // HUD — Skor
  ctx.fillStyle = '#f0c040';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`SKOR: ${score}`, 12, 12);

  // HUD — Can
  ctx.fillStyle = '#ff6b6b';
  ctx.fillText('♥'.repeat(lives), 12, 36);

  // HUD — Combo
  if (combo >= 2) {
    ctx.fillStyle = '#5de0a0';
    ctx.textAlign = 'right';
    ctx.fillText(`× ${combo} COMBO`, canvas.width - 12, 12);
  }
}

function drawStartScreen() {
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#f0c040';
  ctx.font = 'bold 32px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ASTRO CHEF', canvas.width / 2, 220);

  ctx.fillStyle = '#ffffff';
  ctx.font = '16px monospace';
  ctx.fillText('Malzemeleri yakala!', canvas.width / 2, 280);
  ctx.fillText('Tehlikelerden kaç!', canvas.width / 2, 308);

  ctx.fillStyle = '#5de0a0';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('[ SPACE ] veya [ ENTER ]', canvas.width / 2, 380);
  ctx.fillText('başlamak için', canvas.width / 2, 406);

  ctx.fillStyle = '#a0a0d0';
  ctx.font = '13px monospace';
  ctx.fillText('← → tuşlarıyla hareket et', canvas.width / 2, 460);
}

function drawGameOverScreen() {
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ff6b6b';
  ctx.font = 'bold 36px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('OYUN BİTTİ', canvas.width / 2, 240);

  ctx.fillStyle = '#f0c040';
  ctx.font = '22px monospace';
  ctx.fillText(`Skor: ${score}`, canvas.width / 2, 300);

  ctx.fillStyle = '#5de0a0';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('[ SPACE ] tekrar oyna', canvas.width / 2, 380);
}
function startGame() {
  score = 0;
  lives = 3;
  combo = 0;
  frame = 0;
  diffTimer = 0;
  fallSpeed = 2.5;
  spawnRate = 90;
  objects = [];
  player.x = canvas.width / 2 - 50;
  gameState = 'playing';
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop(); // döngüyü başlat
