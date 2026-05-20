(() => {
  const CELL_COUNT = 10;

  function drawBoard(ctx, x, y, size) {
    const cell = size / CELL_COUNT;
    ctx.save();
    ctx.translate(x,y);
    ctx.fillStyle = '#e6f6ea';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    for (let r = 0; r < CELL_COUNT; r++){
      for (let c = 0; c < CELL_COUNT; c++){
        const idx = r*CELL_COUNT + c + 1;
        const cx = c*cell; const cy = (CELL_COUNT-1-r)*cell;
        ctx.fillStyle = ( (r+c) % 2 === 0 ) ? '#f8fafc' : '#e6f6ea';
        ctx.fillRect(cx, cy, cell, cell);
        ctx.strokeRect(cx, cy, cell, cell);
        ctx.fillStyle = '#0b1220';
        ctx.font = `${Math.max(10,cell*0.16)}px sans-serif`;
        ctx.fillText(idx, cx+6, cy+14);
      }
    }
    ctx.restore();
  }

  function coordForSquare(n, size, x0, y0) {
    if (n <= 0) return null;
    const cell = size / CELL_COUNT;
    const index = n-1;
    const row = Math.floor(index / CELL_COUNT);
    let col = index % CELL_COUNT;
    if (row % 2 === 1) col = CELL_COUNT - 1 - col;
    const x = x0 + col*cell + cell/2;
    const y = y0 + (CELL_COUNT-1-row)*cell + cell/2;
    return {x,y};
  }

  function drawSnakesAndLadders(ctx, x0, y0, size){
    ctx.save(); ctx.lineWidth = 4;
    (window.LADDERS||[]).forEach(l => {
      const a = coordForSquare(l.bottom,size,x0,y0); const b = coordForSquare(l.top,size,x0,y0);
      if (!a||!b) return; ctx.strokeStyle = '#0ea5a0'; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    });
    (window.SNAKES||[]).forEach(s => { const a = coordForSquare(s.head,size,x0,y0); const b = coordForSquare(s.tail,size,x0,y0); if (!a||!b) return; ctx.strokeStyle='#ef4444'; ctx.beginPath(); ctx.moveTo(a.x,a.y); const mx=(a.x+b.x)/2; const my=(a.y+b.y)/2+20; ctx.quadraticCurveTo(mx,my,b.x,b.y); ctx.stroke(); });
    ctx.restore();
  }

  function drawPlayers(ctx, players, size, x0, y0){
    players.forEach((p,i)=>{
      const pos = Math.max(0, Math.min(100, p.position));
      const coord = pos===0 ? {x:x0-40, y:y0+size-20-i*18} : coordForSquare(pos,size,x0,y0);
      if(!coord) return; ctx.save(); const r=10; ctx.beginPath(); ctx.fillStyle = playerColorFor(p.color||'red'); ctx.arc(coord.x+(i*6), coord.y+(i*6), r,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#021022'; ctx.font='12px sans-serif'; ctx.fillText(p.name, coord.x+14, coord.y+4); ctx.restore();
    });
  }

  function playerColorFor(name){ switch(name){ case 'red': return '#ef4444'; case 'blue': return '#3b82f6'; case 'green': return '#10b981'; case 'yellow': return '#f59e0b'; default: return '#334155' } }

  window.Render = { drawBoard, drawSnakesAndLadders, drawPlayers, coordForSquare };
})();
