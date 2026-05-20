// Main - инициализация и game loop

(() => {
  let gameRunning = true;
  let lastFrameTime = Date.now();
  
  function initializeGame() {
    console.log('=== Initializing Game ===');
    
    // Инициализировать все системы
    if (window.Input) window.Input.init();
    if (window.GameLogic) window.GameLogic.init();
    if (window.GameCanvas) window.GameCanvas.init();
    if (window.Menu) {
      const ui = document.getElementById('uiCanvas');
      if (ui) window.Menu.init(ui);
    }
    
    console.log('Game initialized successfully');
    
    // Запустить главный game loop
    gameLoop();
  }
  
  function gameLoop() {
    if (!gameRunning) return;
    
    const now = Date.now();
    const dt = now - lastFrameTime;
    lastFrameTime = now;
    
    // Обновить логику игры
    if (window.GameLogic) {
      window.GameLogic.update(dt);
    }
    
    // Следующий фрейм
    requestAnimationFrame(gameLoop);
  }
  
  // Инициализировать когда DOM готов
  function waitForDOM() {
    const maxAttempts = 100;
    let attempts = 0;
    
    const checker = setInterval(() => {
      attempts++;
      
      // Проверить что все canvases загружены
      const bg = document.getElementById('bgCanvas');
      const game = document.getElementById('gameCanvas');
      const ui = document.getElementById('uiCanvas');
      
      if (bg && game && ui && window.Resources && window.Entities && window.Buildings && window.World) {
        clearInterval(checker);
        console.log('DOM ready, starting game');
        initializeGame();
        return;
      }
      
      if (attempts >= maxAttempts) {
        clearInterval(checker);
        console.error('Failed to initialize game: timeout');
      }
    }, 50);
  }
  
  // Запустить инициализацию
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(waitForDOM, 100);
  } else {
    window.addEventListener('DOMContentLoaded', waitForDOM);
  }
  
  // Graceful shutdown
  window.addEventListener('beforeunload', () => {
    gameRunning = false;
  });
})();
