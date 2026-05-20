// Resources Module - независимая система ресурсов
// Не зависит от других модулей

const Resources = {
  // Типы ресурсов
  TYPES: {
    WOOD: 'wood',
    STONE: 'stone',
    FOOD: 'food'
  },
  
  // Названия для отображения
  NAMES: {
    wood: 'Дерево',
    stone: 'Камень',
    food: 'Еда'
  },
  
  // Создать пустой инвентарь игрока
  createInventory() {
    return {
      wood: 0,
      stone: 0,
      food: 0
    };
  },
  
  // Добавить ресурс
  add(inventory, type, amount) {
    if (!inventory[type]) inventory[type] = 0;
    inventory[type] += amount;
    if (inventory[type] < 0) inventory[type] = 0;
  },
  
  // Получить количество
  get(inventory, type) {
    return inventory[type] || 0;
  },
  
  // Проверить достаточно ли ресурсов
  canAfford(inventory, cost) {
    for (const [type, amount] of Object.entries(cost)) {
      if (this.get(inventory, type) < amount) return false;
    }
    return true;
  },
  
  // Списать ресурсы (если достаточно)
  spend(inventory, cost) {
    if (!this.canAfford(inventory, cost)) return false;
    for (const [type, amount] of Object.entries(cost)) {
      this.add(inventory, type, -amount);
    }
    return true;
  },

  // Создать один случайный ресурс на карте
  generateRandomResource(x, y) {
    const types = Object.values(this.TYPES);
    const type = types[Math.floor(Math.random() * types.length)];
    
    // Цвета для отображения
    const colors = {
      wood: '#8B4513',
      stone: '#808080',
      food: '#FFD700'
    };

    return {
      id: `res_${Date.now()}_${Math.random()}`,
      type: type,
      x: x,
      y: y,
      color: colors[type] || '#999',
      amount: 1 + Math.floor(Math.random() * 3) // 1-3
    };
  },

  // Создать начальный набор ресурсов на карте
  generateResourcesForMap(worldWidth, worldHeight, density = 200) {
    const resources = [];
    const count = density; // Примерно 200 ресурсов по карте
    
    for (let i = 0; i < count; i++) {
      const x = Math.random() * worldWidth;
      const y = Math.random() * worldHeight;
      resources.push(this.generateRandomResource(x, y));
    }
    
    return resources;
  }
};

// Стоимость зданий (подключим позже из buildings.js)
Resources.BUILDING_COSTS = {
  tent: { wood: 10, food: 5 },
  house: { wood: 30, stone: 10 },
  farm: { wood: 20, stone: 5 },
  warehouse: { wood: 50, stone: 30 }
};

window.Resources = Resources;