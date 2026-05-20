(() => {
  const Input = {
    keys: {},
    mouseX: 0,
    mouseY: 0,
    
    // Скорость движения (пиксели/секунду)
    MOVE_SPEED: 150,
    
    init() {
      // Keyboard events
      window.addEventListener('keydown', (e) => {
        this.keys[e.key.toLowerCase()] = true;
      });
      
      window.addEventListener('keyup', (e) => {
        this.keys[e.key.toLowerCase()] = false;
      });
      
      // Mouse events
      window.addEventListener('mousemove', (e) => {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
      });
      
      // Обновить состояние каждый фрейм
      this.startUpdateLoop();
    },
    
    isDown(key) {
      return !!this.keys[key.toLowerCase()];
    },
    
    // Получить направление движения
    getMovementDirection() {
      let dx = 0;
      let dy = 0;
      
      // WASD controls
      if (this.isDown('w') || this.isDown('arrowup')) dy -= 1;
      if (this.isDown('s') || this.isDown('arrowdown')) dy += 1;
      if (this.isDown('a') || this.isDown('arrowleft')) dx -= 1;
      if (this.isDown('d') || this.isDown('arrowright')) dx += 1;
      
      // Нормализовать направление (так чтобы диагональное движение не было быстрее)
      if (dx !== 0 && dy !== 0) {
        dx *= 0.707;
        dy *= 0.707;
      }
      
      return { dx, dy };
    },
    
    // Game loop для обработки input
    startUpdateLoop() {
      let lastTime = Date.now();
      
      const updateLoop = () => {
        const now = Date.now();
        const dt = now - lastTime;
        lastTime = now;
        
        this.processMovement(dt);
        
        requestAnimationFrame(updateLoop);
      };
      
      requestAnimationFrame(updateLoop);
    },
    
    // Обработить движение
    processMovement(dt) {
      const direction = this.getMovementDirection();
      
      if (direction.dx === 0 && direction.dy === 0) return;
      
      // Вычислить расстояние для движения
      const moveDistance = (this.MOVE_SPEED * dt) / 1000; // dt в миллисекундах
      const dx = direction.dx * moveDistance;
      const dy = direction.dy * moveDistance;
      
      // Отправить в gameLogic
      if (window.GameLogic && typeof window.GameLogic.movePlayer === 'function') {
        window.GameLogic.movePlayer(dx, dy);
      }
    },
    
    // Проверить нажата ли клавиша для действия
    isActionKey() {
      return this.isDown(' ') || this.isDown('enter');
    },
    
    // Проверить горячие клавиши для строительства (1,2,3,4)
    getBuildingShortcut() {
      const buildingTypes = ['tent', 'house', 'farm', 'warehouse'];
      for (let i = 0; i < buildingTypes.length; i++) {
        if (this.isDown(String(i + 1))) {
          this._buildingShortcutUsed = i;
          return buildingTypes[i];
        }
      }
      return null;
    }
  };
  
  window.Input = Input;
})();
