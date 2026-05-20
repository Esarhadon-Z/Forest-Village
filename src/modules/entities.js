// Entities Module - Игровые существа (Люди и Наги)

const Entities = {
  // Типы фракций
  TYPES: {
    HUMAN: 'human',
    NAGA: 'naga'
  },
  
  // Названия
  NAMES: {
    human: 'Человек',
    naga: 'Нага'
  },
  
  // Создать игрока
  createPlayer(faction, x, y) {
    return {
      id: 1,
      name: this.NAMES[faction],
      faction: faction,
      x: x,
      y: y,
      hp: 100,
      maxHp: 100,
      inventory: window.Resources ? window.Resources.createInventory() : { wood: 0, stone: 0, food: 0 },
      buildings: [],
      selectedBuilding: null
    };
  },
  
  // Создать жителя
  createResident(faction, x, y, type = 'worker') {
    return {
      id: Date.now() + Math.random(),
      name: type === 'worker' ? 'Рабочий' : 'Стражник',
      faction: faction,
      x: x,
      y: y,
      type: type,
      hp: 50,
      maxHp: 50
    };
  },
  
  // Переместить сущность
  move(entity, dx, dy) {
    entity.x += dx;
    entity.y += dy;
  },
  
  // Установить позицию
  setPosition(entity, x, y) {
    entity.x = x;
    entity.y = y;
  },

  // Добавить здоровье (отрицательное = урон)
  addHealth(entity, amount) {
    entity.hp = Math.max(0, Math.min(entity.maxHp, entity.hp + amount));
    return entity.hp;
  },

  // Apдэйт игрока (голод, регенерация и т.д.)
  updatePlayer(player, dt) {
    // Может быть расширено: голод, естественная регенерация и т.д.
    if (player.hp < player.maxHp) {
      player.hp = Math.min(player.maxHp, player.hp + dt * 5); // медленная регенерация
    }
  },

  // Проверить находятся ли две сущности рядом (для взаимодействия)
  isNearby(entity1, entity2, radius = 100) {
    const dx = entity1.x - entity2.x;
    const dy = entity1.y - entity2.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist <= radius;
  },

  // Получить информацию о состоянии для отрисовки
  getState(entity) {
    return {
      x: entity.x,
      y: entity.y,
      faction: entity.faction,
      hp: entity.hp,
      maxHp: entity.maxHp,
      hpPercent: entity.hp / entity.maxHp,
      type: entity.type || 'player',
      isAlive: entity.hp > 0
    };
  }
};

window.Entities = Entities;