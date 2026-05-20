// World Module - Управление миром и картой

const World = {
  // Размер карты
  WIDTH: 3200,
  HEIGHT: 3200,
  
  // Типы ландшафта
  TERRAIN: {
    GRASS: 'grass',
    FOREST: 'forest',
    MOUNTAIN: 'mountain',
    WATER: 'water'
  },
  
  // Цвета ландшафта
  TERRAIN_COLORS: {
    grass: '#3d8b37',
    forest: '#1e5631',
    mountain: '#6b7280',
    water: '#3b82f6'
  },
  
  // Ресурсы на карте
  resources: [],
  
  // Здания на карте
  buildings: [],
  
  // Игроки
  players: [],
  
  // Камера
  camera: { x: 0, y: 0 },
  
  // Инициализировать мир
  init() {
    this.resources = [];
    this.buildings = [];
    this.players = [];
    this.generateResources();
    this.camera = { x: 0, y: 0 };
  },
  
  // Генерация ресурсов на карте
  generateResources() {
    // Деревья (леса)
    for (let i = 0; i < 150; i++) {
      this.resources.push({
        type: 'wood',
        x: Math.random() * this.WIDTH,
        y: Math.random() * this.HEIGHT,
        amount: 10 + Math.random() * 20,
        color: '#228b22'
      });
    }
    
    // Камни
    for (let i = 0; i < 80; i++) {
      this.resources.push({
        type: 'stone',
        x: Math.random() * this.WIDTH,
        y: Math.random() * this.HEIGHT,
        amount: 8 + Math.random() * 15,
        color: '#808080'
      });
    }
    
    // Еда (ягоды, дичь)
    for (let i = 0; i < 100; i++) {
      this.resources.push({
        type: 'food',
        x: Math.random() * this.WIDTH,
        y: Math.random() * this.HEIGHT,
        amount: 5 + Math.random() * 10,
        color: '#ff6b6b'
      });
    }
  },
  
  // Добавить здание
  addBuilding(building) {
    this.buildings.push(building);
  },
  
  // Получить ресурс в точке
  getResourceAt(x, y, radius = 30) {
    for (let i = 0; i < this.resources.length; i++) {
      const r = this.resources[i];
      const dx = r.x - x;
      const dy = r.y - y;
      if (Math.sqrt(dx*dx + dy*dy) < radius) {
        return { resource: r, index: i };
      }
    }
    return null;
  },
  
  // Собрать ресурс
  collectResource(x, y, radius = 30) {
    const found = this.getResourceAt(x, y, radius);
    if (found) {
      const amount = Math.min(5, found.resource.amount);
      found.resource.amount -= amount;
      if (found.resource.amount <= 0) {
        this.resources.splice(found.index, 1);
      }
      return { type: found.resource.type, amount: amount };
    }
    return null;
  },
  
  // Обновить камеру (следить за игроком)
  updateCamera(player, canvasWidth, canvasHeight) {
    // Центрировать на игроке
    this.camera.x = player.x - canvasWidth / 2;
    this.camera.y = player.y - canvasHeight / 2;
    
    // Ограничить границами карты
    this.camera.x = Math.max(0, Math.min(this.camera.x, this.WIDTH - canvasWidth));
    this.camera.y = Math.max(0, Math.min(this.camera.y, this.HEIGHT - canvasHeight));
  },
  
  // Преобразовать координаты экрана в мировые
  screenToWorld(screenX, screenY) {
    return {
      x: screenX + this.camera.x,
      y: screenY + this.camera.y
    };
  },

  // Преобразовать мировые координаты в экранные
  worldToScreen(worldX, worldY) {
    return {
      x: worldX - this.camera.x,
      y: worldY - this.camera.y
    };
  },

  // Получить тип ландшафта в точке (детерминированно по координатам)
  getTerrain(x, y) {
    // Используем простую функцию шума для различных террейнов
    const chunkSize = 200;
    const chunk = (Math.floor(x / chunkSize) + Math.floor(y / chunkSize)) % 4;
    
    if (chunk === 0) return this.TERRAIN.GRASS;
    if (chunk === 1) return this.TERRAIN.FOREST;
    if (chunk === 2) return this.TERRAIN.MOUNTAIN;
    return this.TERRAIN.WATER;
  },

  // Получить цвет ландшафта
  getTerrainColor(terrain) {
    return this.TERRAIN_COLORS[terrain] || '#999';
  },

  // Получить видимые ресурсы в текущей камере
  getResourcesInView(canvasWidth, canvasHeight, padding = 100) {
    return this.resources.filter(r => {
      return r.x >= this.camera.x - padding &&
             r.x <= this.camera.x + canvasWidth + padding &&
             r.y >= this.camera.y - padding &&
             r.y <= this.camera.y + canvasHeight + padding;
    });
  },

  // Получить видимые здания в текущей камере
  getBuildingsInView(canvasWidth, canvasHeight, padding = 100) {
    return this.buildings.filter(b => {
      const bx = b.x + b.width / 2;
      const by = b.y + b.height / 2;
      return bx >= this.camera.x - padding &&
             bx <= this.camera.x + canvasWidth + padding &&
             by >= this.camera.y - padding &&
             by <= this.camera.y + canvasHeight + padding;
    });
  },

  // Добавить игрока в мир
  addPlayer(player) {
    this.players.push(player);
  },

  // Получить игрока (обычно первый)
  getPlayer() {
    return this.players[0] || null;
  },

  // Проверить можно ли разместить здание в позиции
  canPlaceBuilding(x, y, width, height) {
    // Проверить границы карты
    if (x < 0 || y < 0 || x + width > this.WIDTH || y + height > this.HEIGHT) {
      return false;
    }
    
    // Проверить коллизии с другими зданиями
    for (const building of this.buildings) {
      const bx1 = building.x;
      const by1 = building.y;
      const bx2 = building.x + building.width;
      const by2 = building.y + building.height;
      
      const nx1 = x;
      const ny1 = y;
      const nx2 = x + width;
      const ny2 = y + height;
      
      // AABB collision
      if (nx1 < bx2 && nx2 > bx1 && ny1 < by2 && ny2 > by1) {
        return false; // Пересечение
      }
    }
    
    return true;
  }
};

window.World = World;
