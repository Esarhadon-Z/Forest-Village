(() => {
  const Menu = {
    visible: true,
    selectedFaction: 'human',
    gameState: 'FACTION_SELECT', // FACTION_SELECT or START_BUTTON
    
    factionButtons: [
      { id: 'human', text: 'Человек', x: 0, y: 0, w: 180, h: 80, hover: false, color: '#2c5282', hoverColor: '#4a90d9' },
      { id: 'naga', text: 'Нага', x: 0, y: 0, w: 180, h: 80, hover: false, color: '#276749', hoverColor: '#38a169' }
    ],
    
    startButton: { id: 'start', text: 'Начать', x: 0, y: 0, w: 200, h: 60, hover: false, color: '#12323a', hoverColor: '#1e6b63' },
    
    canvas: null,
    ctx: null,
    
    init(uiCanvas) {
      this.canvas = uiCanvas;
      this.ctx = uiCanvas.getContext('2d');
      this.visible = true;
      this.selectedFaction = 'human';
      
      this._boundClick = this._onClick.bind(this);
      this._boundMove = this._onMouseMove.bind(this);
      uiCanvas.addEventListener('click', this._boundClick);
      uiCanvas.addEventListener('mousemove', this._boundMove);
      
      this.updateButtonPositions();
      this.draw();
    },
    
    updateButtonPositions() {
      const c = this.canvas;
      
      // Faction buttons - side by side
      this.factionButtons[0].x = c.width / 2 - 200;
      this.factionButtons[0].y = c.height / 2 - 40;
      
      this.factionButtons[1].x = c.width / 2 + 20;
      this.factionButtons[1].y = c.height / 2 - 40;
      
      // Start button - below
      this.startButton.x = c.width / 2 - 100;
      this.startButton.y = c.height / 2 + 100;
    },
    
    setVisible(v) {
      this.visible = !!v;
      this.draw();
    },
    
    _onClick(e) {
      if (!this.visible) return;
      
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      
      // Check faction buttons
      for (const btn of this.factionButtons) {
        if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
          this.selectedFaction = btn.id;
          if (window.GameLogic) {
            window.GameLogic.setSelectedFaction(btn.id);
          }
          this.draw();
          return;
        }
      }
      
      // Check start button
      const sb = this.startButton;
      if (mx >= sb.x && mx <= sb.x + sb.w && my >= sb.y && my <= sb.y + sb.h) {
        if (window.GameLogic) {
          window.GameLogic.startGame(this.selectedFaction);
        }
        this.setVisible(false);
      }
    },
    
    _onMouseMove(e) {
      if (!this.visible) return;
      
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      
      let changed = false;
      
      // Check faction buttons
      for (const btn of this.factionButtons) {
        const hover = mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h;
        if (btn.hover !== hover) {
          btn.hover = hover;
          changed = true;
        }
      }
      
      // Check start button
      const sb = this.startButton;
      const sbHover = mx >= sb.x && mx <= sb.x + sb.w && my >= sb.y && my <= sb.y + sb.h;
      if (sb.hover !== sbHover) {
        sb.hover = sbHover;
        changed = true;
      }
      
      if (changed) this.draw();
    },
    
    draw() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const c = this.canvas;
      
      ctx.clearRect(0, 0, c.width, c.height);
      if (!this.visible) return;
      
      // Dim background
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, c.width, c.height);
      
      // Title
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 48px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Выживание и Строительство', c.width / 2, c.height / 2 - 120);
      
      // Subtitle
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('Выберите фракцию:', c.width / 2, c.height / 2 - 70);
      
      // Faction buttons
      for (const btn of this.factionButtons) {
        ctx.fillStyle = btn.hover ? btn.hoverColor : btn.color;
        ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
        
        ctx.strokeStyle = '#2ee7c1';
        ctx.lineWidth = 2;
        ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);
        
        // Button text
        ctx.fillStyle = '#fff';
        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(btn.text, btn.x + btn.w / 2, btn.y + btn.h / 2 + 6);
        
        // Selected indicator
        if (btn.id === this.selectedFaction) {
          ctx.fillStyle = '#ffff00';
          ctx.font = 'bold 20px sans-serif';
          ctx.fillText('✓', btn.x + btn.w / 2 + 85, btn.y + btn.h / 2);
        }
      }
      
      // Start button
      const sb = this.startButton;
      ctx.fillStyle = sb.hover ? sb.hoverColor : sb.color;
      ctx.fillRect(sb.x, sb.y, sb.w, sb.h);
      
      ctx.strokeStyle = '#2ee7c1';
      ctx.lineWidth = 2;
      ctx.strokeRect(sb.x, sb.y, sb.w, sb.h);
      
      ctx.fillStyle = '#e6fff9';
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(sb.text, sb.x + sb.w / 2, sb.y + sb.h / 2 + 7);
    }
  };

  window.Menu = Menu;
})();
