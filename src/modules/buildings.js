// Buildings Module - Система зданий и строительства

const Buildings = {
  // Типы зданий
  TYPES: {
    TENT: 'tent',
    HOUSE: 'house',
    FARM: 'farm',
    WAREHOUSE: 'warehouse'
  },
  
  // Названия и описание
  INFO: {
    tent: { name: 'Палатка', desc: 'Начальное убежище', size: 40 },
    house: { name: 'Дом', desc: 'Привлекает жителей', size: 60 },
    farm: { name: 'Ферма', desc: 'Производит еду', size: 80 },
    warehouse: { name: 'Склад', desc: 'Увеличивает лимит ресурсов', size: 100 }
  },
  
  // Стоимость
  COST: {
    tent: { wood: 10, food: 5 },
    house: { wood: 30, stone: 10 },
    farm: { wood: 20, stone: 5 },
    warehouse: { wood: 50, stone: 30 }
  },
  
  // Создать здание
  create(type, x, y) {
    const info = this.INFO[type];
    return {
      type: type,
      x: x,
      y: y,
      width: info.size,
      height: info.size,
      name: info.name,
      built: false,
      builtTime: Date.now()
    };
  },
  
  // Проверить возможность постройки
  canBuild(type, inventory) {
    const cost = this.COST[type];
    if (!cost) return false;
    if (!window.Resources) return false;
    return window.Resources.canAfford(inventory, cost);
  },
  
  // Построить (списать ресурсы)
  build(type, inventory) {
    if (!this.canBuild(type, inventory)) return null;
    const cost = this.COST[type];
    window.Resources.spend(inventory, cost);
    return true;
  },
  
  // Получить список доступных зданий
  getAvailable() {
    return Object.keys(this.TYPES);
  },

  // Получить размер здания
  getSize(type) {
    return this.INFO[type]?.size || 40;
  },

  // Получить цвет здания для отрисовки
  getColor(type) {
    const colors = {
      tent: '#F4A460',    // Sandy brown
      house: '#CD853F',   // Peru
      farm: '#9ACD32',    // Yellow-green
      warehouse: '#696969' // Dim gray
    };
    return colors[type] || '#999';
  },

  // Получить производство в секунду (для ферм и т.д.)
  getProductionPerSecond(type) {
    const production = {
      tent: { wood: 0, stone: 0, food: 0 },     // Не производит
      house: { wood: 0, stone: 0, food: 0 },    // Не производит
      farm: { wood: 0, stone: 0, food: 0.5 },   // Производит еду
      warehouse: { wood: 0, stone: 0, food: 0 } // Не производит
    };
    return production[type] || { wood: 0, stone: 0, food: 0 };
  },

  // Проверить находится ли точка рядом со зданием (для взаимодействия)
  isNearby(building, x, y, radius = 150) {
    const bx = building.x + building.width / 2;
    const by = building.y + building.height / 2;
    const dx = x - bx;
    const dy = y - by;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist <= radius;
  },

  // Получить всю информацию о здании
  getInfo(type) {
    return this.INFO[type] || null;
  }
};

window.Buildings = Buildings;