// Game Logic - основная логика игры
// правляет игровым процессом, взаимодействиями, обновлениями

(() => {
  const STATES = {
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAME_OVER: 'GAME_OVER'
  };

  const GameLogic = {
    // Состояние
    state: STATES.MENU,
    selectedFaction: 'human',
    gameStartTime: 0,
    lastUpdateTime: 0,
    
    // нициализация
    init() {
      this.state = STATES.MENU;
      this.selectedFaction = 'human';
      console.log('GameLogic: initialized');
    },

    // олучить текущее состояние
    getState() {
      return this.state;
    },

    // становить выбранную фракцию
    setSelectedFaction(faction) {
      if (faction === 'human' || faction === 'naga') {
        this.selectedFaction = faction;
      }
    },

    // апустить игру
    startGame(faction) {
      if (!faction) faction = this.selectedFaction;
      
      // нициализировать мир
      if (window.World) {
        window.World.init();
      }
      
      // Создать игрока
      const player = window.Entities.createPlayer(faction, 1600, 1600);
      
      // обавить в мир
      if (window.World) {
        window.World.addPlayer(player);
        window.World.updateCamera(player, 1280, 720);
      }
      
      // ачальные ресурсы
      player.inventory.wood = 20;
      player.inventory.stone = 10;
      player.inventory.food = 15;
      
      // Создать стартовую палатку рядом с игроком
      const startingTent = window.Buildings.create('tent', player.x - 50, player.y - 50);
      if (window.World) {
        window.World.addBuilding(startingTent);
      }
      
      this.state = STATES.PLAYING;
      this.gameStartTime = Date.now();
      this.lastUpdateTime = this.gameStartTime;
      
      if (window.GameCanvas) {
        window.GameCanvas.setGameState('PLAYING');
      }
      
      console.log('GameLogic: game started with faction', faction);
      return player;
    },

    // бновить игру (каждый фрейм)
    update(dt = 16) {
      if (this.state !== STATES.PLAYING) return;
      
      const player = window.World ? window.World.getPlayer() : null;
      if (!player) return;
      
      // бновить игрока (регенерация, голод и т.д.)
      if (window.Entities) {
        window.Entities.updatePlayer(player, dt / 1000);
      }
      
      // бновить камеру
      if (window.World) {
        window.World.updateCamera(player, 1280, 720);
      }
      
      // роверить сбор ресурсов рядом
      this.autoCollectNearbyResources();
      
      // трисовать
      if (window.GameCanvas) {
        window.GameCanvas.render(this.state);
      }
    },

    // втоматический сбор ресурсов рядом с игроком
    autoCollectNearbyResources() {
      const player = window.World ? window.World.getPlayer() : null;
      if (!player) return;
      
      const COLLECTION_RADIUS = 100;
      
      // Собрать все ресурсы в радиусе
      if (window.World) {
        const resource = window.World.collectResource(player.x, player.y, COLLECTION_RADIUS);
        if (resource) {
          window.Resources.add(player.inventory, resource.type, resource.amount);
        }
      }
    },

    // ереместить игрока
    movePlayer(dx, dy) {
      const player = window.World ? window.World.getPlayer() : null;
      if (!player) return false;
      
      const MAX_SPEED = 200; // пиксели в секунду
      const newX = player.x + dx;
      const newY = player.y + dy;
      
      // роверить границы карты
      if (window.World) {
        if (newX < 0 || newX > window.World.WIDTH ||
            newY < 0 || newY > window.World.HEIGHT) {
          return false;
        }
      }
      
      if (window.Entities) {
        window.Entities.setPosition(player, newX, newY);
      }
      
      return true;
    },

    // апросить строительство здания
    requestBuild(buildingType) {
      const player = window.World ? window.World.getPlayer() : null;
      if (!player) return false;
      
      // роверить можно ли построить
      if (!window.Buildings.canBuild(buildingType, player.inventory)) {
        console.log('Cannot build: insufficient resources');
        return false;
      }
      
      // Списать ресурсы
      if (!window.Resources.spend(player.inventory, window.Buildings.COST[buildingType])) {
        return false;
      }
      
      // Создать здание рядом с игроком
      const offsetX = Math.random() * 200 - 100;
      const offsetY = Math.random() * 200 - 100;
      
      const building = window.Buildings.create(
        buildingType,
        player.x + offsetX,
        player.y + offsetY
      );
      
      // роверить коллизию
      if (window.World && !window.World.canPlaceBuilding(
        building.x, building.y, building.width, building.height
      )) {
        console.log('Cannot place building: collision');
        // ернуть ресурсы
        window.Resources.add(player.inventory, window.Buildings.COST[buildingType]);
        return false;
      }
      
      // обавить здание в мир
      if (window.World) {
        window.World.addBuilding(building);
      }
      
      console.log('Building constructed:', buildingType, building.x, building.y);
      return true;
    },

    // лик по карте
    onCanvasClick(screenX, screenY, worldX, worldY) {
      // ожно использовать для сбора ресурсов по клику, атак и т.д.
      // ока не реализовано
    }
  };

  window.GameLogic = GameLogic;
  window.STATES = STATES;
})();
