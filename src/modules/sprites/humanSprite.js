// Human Sprite - Рисование человека
// Модуль рисует человека, не зависит от логики игры

function drawHuman(ctx, x, y, scale = 1, state = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  
  // Ноги
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(-6, 10, 4, 12);
  ctx.fillRect(2, 10, 4, 12);
  
  // Тело
  ctx.fillStyle = '#d4a574'; // кожа
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  
  // Рубашка
  ctx.fillStyle = '#FF6347';
  ctx.fillRect(-10, -5, 20, 12);
  
  // Голова
  ctx.fillStyle = '#f5deb3';
  ctx.beginPath();
  ctx.arc(0, -18, 10, 0, Math.PI * 2);
  ctx.fill();
  
  // Волосы
  ctx.fillStyle = '#8B4513';
  ctx.beginPath();
  ctx.arc(0, -22, 10, Math.PI, 0);
  ctx.fill();
  
  // Глаза
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(-3, -20, 1.5, 0, Math.PI * 2);
  ctx.arc(3, -20, 1.5, 0, Math.PI * 2);
  ctx.fill();
  
  // Рот
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, -16, 2, 0, Math.PI);
  ctx.stroke();
  
  // HP bar
  if (state.hpPercent !== undefined) {
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(-12, -32, 24, 3);
    ctx.fillStyle = '#00FF00';
    ctx.fillRect(-12, -32, 24 * Math.max(0, state.hpPercent), 3);
    ctx.strokeStyle = '#000';
    ctx.strokeRect(-12, -32, 24, 3);
  }
  
  ctx.restore();
}

window.drawHuman = drawHuman;