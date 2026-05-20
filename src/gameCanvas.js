// GameCanvas - Система отрисовки игры
// правляет всеми canvas элементами и визуальной частью

(() => {
  const CANVAS_WIDTH = 1280;
  const CANVAS_HEIGHT = 720;
  
  const GameCanvas = {
    // онтексты canvas'ов
    bgCtx: null,
    gameCtx: null,
    uiCtx: null,
    
    // Canvases
    bgCanvas: null,
    gameCanvas: null,
    uiCanvas: null,
    
    // Состояние игры для отрисовки
    gameState: 'MENU',
    
    // нициализация
    init(opts = {}) {
      const maxAttempts = 40;
      let attempts = 0;

      const checker = setInterval(() => {
        attempts += 1;
        const bg = document.getElementById('bgCanvas');
        const game = document.getElementById('gameCanvas');
        const ui = document.getElementById('uiCanvas');

        if (!bg || !game || !ui) {
          if (attempts >= maxAttempts) {
            clearInterval(checker);
            console.error('GameCanvas.init: canvases not found');
          }
          return;
        }

        clearInterval(checker);
        this.initGame(bg, game, ui);
      }, 50);
    },

    initGame(bg, game, ui) {
      this.bgCanvas = bg;
      this.gameCanvas = game;
      this.uiCanvas = ui;
      
      this.bgCtx = bg.getContext('2d');
      this.gameCtx = game.getContext('2d');
      this.uiCtx = ui.getContext('2d');
      
      // обавить обработчики мыши
      game.addEventListener('click', (e) => this.handleCanvasClick(e));
      ui.addEventListener('click', (e) => this.handleUIClick(e));
      
      console.log('GameCanvas: initialized');
    },

    // становить состояние игры
    setGameState(state) {
      this.gameState = state;
    },

    // трисовать фон
    renderBackground() {
      if (!this.bgCtx) return;
      const ctx = this.bgCtx;
      
      // ерный фон
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    },

    // трисовать мир (ландшафт)
    renderWorld() {
      if (!this.gameCtx || !window.World) return;
      const ctx = this.gameCtx;
      
      // чистить canvas
      ctx.fillStyle = '#2d5a27';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      
      const world = window.World;
      const camera = world.camera;
      
      // трисовать ландшафт (простая версия - все травой)
      ctx.fillStyle = '#3d8b37';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      
      // Сетка для отладки (каждые 100 пикселей)
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= CANVAS_WIDTH; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
      }
      for (let y = 0; y <= CANVAS_HEIGHT; y += 100) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
      }
    },

    // трисовать ресурсы на карте
    renderResources() {
      if (!this.gameCtx || !window.World) return;
      const ctx = this.gameCtx;
      const world = window.World;
      const camera = world.camera;
      
      const visibleResources = world.getResourcesInView(CANVAS_WIDTH, CANVAS_HEIGHT);
      
      for (const res of visibleResources) {
        const screenX = res.x - camera.x;
        const screenY = res.y - camera.y;
        
        // трисовать в зависимости от типа
        if (res.type === 'wood') {
          ctx.fillStyle = '#228b22';
          ctx.beginPath();
          ctx.arc(screenX, screenY, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#1a6b1a';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else if (res.type === 'stone') {
          ctx.fillStyle = '#808080';
          ctx.fillRect(screenX - 10, screenY - 10, 20, 20);
          ctx.strokeStyle = '#606060';
          ctx.lineWidth = 2;
          ctx.strokeRect(screenX - 10, screenY - 10, 20, 20);
        } else if (res.type === 'food') {
          ctx.fillStyle = '#ff6b6b';
          ctx.beginPath();
          ctx.arc(screenX, screenY, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffff00';
          ctx.beginPath();
          ctx.arc(screenX - 2, screenY - 2, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // оличество рядом (опционально)
        ctx.fillStyle = '#fff';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(Math.ceil(res.amount), screenX, screenY + 20);
      }
    },

    // трисовать здания
    renderBuildings() {
      if (!this.gameCtx || !window.World || !window.Buildings) return;
      const ctx = this.gameCtx;
      const world = window.World;
      const camera = world.camera;
      
      const visibleBuildings = world.getBuildingsInView(CANVAS_WIDTH, CANVAS_HEIGHT);
      
      for (const building of visibleBuildings) {
        const screenX = building.x - camera.x;
        const screenY = building.y - camera.y;
        
        // вет здания
        const color = window.Buildings.getColor(building.type);
        ctx.fillStyle = color;
        ctx.fillRect(screenX, screenY, building.width, building.height);
        
        // амка
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(screenX, screenY, building.width, building.height);
        
        // азвание
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(building.name, screenX + building.width / 2, screenY + building.height / 2);
      }
    },

    // трисовать игрока и других сущностей
    renderEntities() {
      if (!this.gameCtx || !window.World || !window.Entities) return;
      const ctx = this.gameCtx;
      const world = window.World;
      const camera = world.camera;
      const player = world.getPlayer();
      
      if (!player) return;
      
      // трисовать игрока
      const screenX = player.x - camera.x;
      const screenY = player.y - camera.y;
      
      const playerState = window.Entities.getState(player);
      
      // ыбрать функцию отрисовки в зависимости от фракции
      if (player.faction === 'human') {
        if (typeof window.drawHuman === 'function') {
          window.drawHuman(ctx, screenX, screenY, 1, playerState);
        }
      } else if (player.faction === 'naga') {
        if (typeof window.drawNaga === 'function') {
          window.drawNaga(ctx, screenX, screenY, 1, playerState);
        }
      }
      
      // озиция для отладки
      ctx.fillStyle = '#fff';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(Math.floor(player.x) + ',' + Math.floor(player.y), screenX, screenY + 50);
    },

    // трисовать UI
    renderUI() {
      if (!this.uiCtx || !window.GameLogic || !window.World) return;
      const ctx = this.uiCtx;
      
      // чистить UI canvas
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      
      if (this.gameState !== 'PLAYING') return;
      
      // анель ресурсов (верх-левый угол)
      this.renderResourcesPanel(ctx);
      
      // анель строительства (верх-правый угол)
      this.renderBuildingPanel(ctx);
    },

    // трисовать панель ресурсов
    renderResourcesPanel(ctx) {
      const world = window.World;
      const player = world.getPlayer();
      
      if (!player) return;
      
      const x = 10;
      const y = 10;
      const width = 200;
      const height = 120;
      
      // он
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(x, y, width, height);
      
      // амка
      ctx.strokeStyle = '#00ff00';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, height);
      
      // аголовок
      ctx.fillStyle = '#00ff00';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('есурсы:', x + 10, y + 20);
      
      // есурсы
      const resources = [
        { type: 'wood', name: 'ерево', amount: player.inventory.wood },
        { type: 'stone', name: 'амень', amount: player.inventory.stone },
        { type: 'food', name: 'да', amount: player.inventory.food }
      ];
      
      resources.forEach((res, i) => {
        ctx.fillStyle = '#fff';
        ctx.font = '12px sans-serif';
        ctx.fillText(res.name + ': ' + res.amount, x + 10, y + 40 + i * 25);
      });
      
      // HP
      ctx.fillStyle = '#fff';
      ctx.font = '12px sans-serif';
      ctx.fillText('HP: ' + Math.floor(player.hp) + '/' + player.maxHp, x + 10, y + 115);
    },

    // трисовать панель строительства
    renderBuildingPanel(ctx) {
      const x = CANVAS_WIDTH - 250;
      const y = 10;
      const width = 240;
      const height = 250;
      
      // он
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(x, y, width, height);
      
      // амка
      ctx.strokeStyle = '#ffff00';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, height);
      
      // аголовок
      ctx.fillStyle = '#ffff00';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Строительство:', x + 10, y + 20);
      
      if (!window.Buildings) return;
      
      const buildings = ['tent', 'house', 'farm', 'warehouse'];
      
      buildings.forEach((type, i) => {
        const info = window.Buildings.INFO[type];
        const cost = window.Buildings.COST[type];
        
        // нопка
        const btnX = x + 10;
        const btnY = y + 35 + i * 50;
        const btnW = 220;
        const btnH = 45;
        
        // он кнопки
        ctx.fillStyle = window.Buildings.getColor(type);
        ctx.fillRect(btnX, btnY, btnW, btnH);
        
        // амка кнопки
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.strokeRect(btnX, btnY, btnW, btnH);
        
        // Текст
        ctx.fillStyle = '#000';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText((i + 1) + '. ' + info.name, btnX + 5, btnY + 15);
        
        ctx.font = '9px sans-serif';
        ctx.fillStyle = '#333';
        const costStr = Object.entries(cost).map(pair => pair[0] + ': ' + pair[1]).join(', ');
        ctx.fillText('Стоимость: ' + costStr, btnX + 5, btnY + 30);
      });
    },

    // бработка клика по canvas
    handleCanvasClick(e) {
      if (this.gameState !== 'PLAYING') return;
      
      const rect = this.gameCanvas.getBoundingClientRect();
      const screenX = e.clientX - rect.left;
      const screenY = e.clientY - rect.top;
      
      if (!window.World) return;
      
      const worldCoords = window.World.screenToWorld(screenX, screenY);
      
      // тправить событие клика в gameLogic
      if (window.GameLogic && typeof window.GameLogic.onCanvasClick === 'function') {
        window.GameLogic.onCanvasClick(screenX, screenY, worldCoords.x, worldCoords.y);
      }
    },

    // бработка клика по UI
    handleUIClick(e) {
      if (this.gameState !== 'PLAYING') return;
      
      const rect = this.uiCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // роверить клики на кнопки строительства (1-4)
      const buildingTypes = ['tent', 'house', 'farm', 'warehouse'];
      const panelX = CANVAS_WIDTH - 250;
      const panelY = 35;
      
      for (let i = 0; i < buildingTypes.length; i++) {
        const btnY = panelY + i * 50;
        const btnH = 45;
        const btnW = 220;
        
        if (x >= panelX + 10 && x <= panelX + 10 + btnW && 
            y >= btnY && y <= btnY + btnH) {
          // лик на кнопку строительства
          if (window.GameLogic && typeof window.GameLogic.requestBuild === 'function') {
            window.GameLogic.requestBuild(buildingTypes[i]);
          }
        }
      }
    },

    // лавный render loop
    render(gameState) {
      this.gameState = gameState;
      
      if (gameState === 'MENU') {
        this.renderBackground();
        // Menu отрисовывается в menu.js
      } else if (gameState === 'PLAYING') {
        this.renderBackground();
        this.renderWorld();
        this.renderResources();
        this.renderBuildings();
        this.renderEntities();
        this.renderUI();
      }
    }
  };

  window.GameCanvas = GameCanvas;
})();
