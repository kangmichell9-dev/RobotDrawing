export const LEVELS = [
  // 3x3 Levels
  {
    id: 1,
    size: 3,
    start: { r: 0, c: 0 },
    color: '#F92A82', // Pink
    commands: ['PAINT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'PAINT', 'DOWN', 'PAINT'] // 7 shape
  },
  {
    id: 2,
    size: 3,
    start: { r: 1, c: 1 },
    color: '#4CB5F5', // Blue
    commands: ['PAINT', 'UP', 'PAINT', 'DOWN', 'DOWN', 'PAINT', 'UP', 'LEFT', 'PAINT', 'RIGHT', 'RIGHT', 'PAINT'] // Cross
  },
  // 4x4 Levels
  {
    id: 3,
    size: 4,
    start: { r: 0, c: 0 },
    color: '#F27A18', // Orange
    commands: ['PAINT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'PAINT', 'LEFT', 'LEFT', 'LEFT', 'DOWN', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT'] 
  },
  {
    id: 4,
    size: 4,
    start: { r: 1, c: 0 },
    color: '#4BB543', // Green
    commands: ['RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'LEFT', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'PAINT', 'LEFT', 'PAINT'] // Face-ish
  },
  // 5x5 Levels
  {
    id: 5,
    size: 5,
    start: { r: 2, c: 2 },
    color: '#490B3D', // Purple
    commands: ['PAINT', 'UP', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'PAINT', 'DOWN', 'PAINT', 'LEFT', 'PAINT', 'LEFT', 'PAINT', 'UP', 'PAINT', 'UP', 'PAINT'] // Spiral
  },
  {
    id: 6,
    size: 5,
    start: { r: 0, c: 4 },
    color: '#F92A82', // Pink
    commands: ['PAINT', 'DOWN', 'LEFT', 'PAINT', 'DOWN', 'LEFT', 'PAINT', 'DOWN', 'LEFT', 'PAINT', 'DOWN', 'LEFT', 'PAINT'] // Diagonal line
  },
  // 6x6 Levels
  {
    id: 7,
    size: 6,
    start: { r: 0, c: 0 },
    color: '#4CB5F5', // Blue
    commands: ['RIGHT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'RIGHT', 'PAINT', 'DOWN', 'PAINT', 'DOWN', 'LEFT', 'PAINT', 'LEFT', 'PAINT', 'UP', 'LEFT', 'PAINT', 'UP', 'PAINT'] // Circle
  },
  {
    id: 8,
    size: 6,
    start: { r: 2, c: 1 },
    color: '#F27A18', // Orange
    commands: ['PAINT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'DOWN', 'PAINT', 'DOWN', 'PAINT', 'LEFT', 'PAINT', 'LEFT', 'PAINT', 'UP', 'PAINT', 'UP', 'PAINT', 'RIGHT', 'RIGHT', 'RIGHT', 'PAINT', 'DOWN', 'DOWN', 'PAINT'] // Some double shape
  },
  // 7x7 Levels
  {
    id: 9,
    size: 7,
    start: { r: 3, c: 3 },
    color: '#4BB543', // Green
    commands: ['PAINT', 'UP', 'PAINT', 'UP', 'PAINT', 'UP', 'PAINT', 'DOWN', 'DOWN', 'DOWN', 'DOWN', 'PAINT', 'DOWN', 'PAINT', 'DOWN', 'PAINT', 'UP', 'UP', 'UP', 'LEFT', 'PAINT', 'LEFT', 'PAINT', 'LEFT', 'PAINT', 'RIGHT', 'RIGHT', 'RIGHT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT', 'RIGHT', 'PAINT'] // Giant Plus
  },
  {
    id: 10,
    size: 7,
    start: { r: 1, c: 1 },
    color: '#490B3D', // Purple
    commands: ['PAINT', 'RIGHT', 'RIGHT', 'RIGHT', 'RIGHT', 'PAINT', 'DOWN', 'LEFT', 'PAINT', 'RIGHT', 'RIGHT', 'PAINT', 'DOWN', 'DOWN', 'LEFT', 'PAINT', 'LEFT', 'LEFT', 'PAINT', 'UP', 'UP', 'LEFT', 'PAINT'] // Face
  }
];

// Helper to compute correct grid for answering
export const computeAnswerGrid = (size, start, commands, activeColor) => {
  let grid = Array(size).fill(null).map(() => Array(size).fill(''));
  let r = start.r;
  let c = start.c;
  
  commands.forEach(cmd => {
    switch(cmd) {
      case 'UP': r = Math.max(0, r - 1); break;
      case 'DOWN': r = Math.min(size - 1, r + 1); break;
      case 'LEFT': c = Math.max(0, c - 1); break;
      case 'RIGHT': c = Math.min(size - 1, c + 1); break;
      case 'PAINT': grid[r][c] = activeColor; break;
      default: break;
    }
  });

  return grid;
};
