// Naga Sprite - Рисование Наги (получеловек-полузмея)
// Модуль рисует нагу, не зависит от логики игры

function drawNaga(ctx, x, y, scale = 1, state = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  
  // Змеиное тело (нижняя часть) - основной хвост
  ctx.fillStyle = '#2d5a27'; // зеленая чешуя
  ctx.beginPath();
  ctx.ellipse(0, 18, 14, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Чешуйный узор
  ctx.strokeStyle = '#1a3d16';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(0, 8 + i * 7, 9 - i * 1.2, 0, Math.PI);
    ctx.stroke();
  }
  
  // Переход от хвоста к туловищу
  ctx.fillStyle = '#3d7a3d';
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Человеческое тело (торс)
  ctx.fillStyle = '#8fbc8f'; // зеленоватая кожа
  ctx.beginPath();
  ctx.arc(0, -8, 11, 0, Math.PI * 2);
  ctx.fill();
  
  // Руки
  ctx.fillStyle = '#7aa87a';
  ctx.fillRect(-15, -10, 6, 4);
  ctx.fillRect(9, -10, 6, 4);
  
  // Голова
  ctx.fillStyle = '#9acd32';
  ctx.beginPath();
  ctx.arc(0, -23, 11, 0, Math.PI * 2);
  ctx.fill();
  
  // Гребень на голове
  ctx.fillStyle = '#6b8e23';
  ctx.beginPath();
  ctx.moveTo(-6, -34);
  ctx.lineTo(-8, -40);
  ctx.lineTo(-3, -35);
  ctx.lineTo(0, -40);
  ctx.lineTo(3, -35);
  ctx.lineTo(8, -40);
  ctx.lineTo(6, -34);
  ctx.fill();
  
  // Глаза (змеиные - вертикальные зрачки)
  ctx.fillStyle = '#ffd700'; // золотые глаза
  ctx.beginPath();
  ctx.arc(-5, -25, 3.5, 0, Math.PI * 2);
  ctx.arc(5, -25, 3.5, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(-5, -25, 1.2, 2.2, 0, 0, Math.PI * 2);
  ctx.ellipse(5, -25, 1.2, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Раздвоенный язык
  ctx.strokeStyle = '#ff4444';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-1, -32);
  ctx.lineTo(-4, -40);
  ctx.moveTo(1, -32);
  ctx.lineTo(4, -40);
  ctx.stroke();
  
  // HP bar
  if (state.hpPercent !== undefined) {
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(-14, -37, 28, 3);
    ctx.fillStyle = '#00FF00';
    ctx.fillRect(-14, -37, 28 * Math.max(0, state.hpPercent), 3);
    ctx.strokeStyle = '#000';
    ctx.strokeRect(-14, -37, 28, 3);
  }
  
  ctx.restore();
}

window.drawNaga = drawNaga;