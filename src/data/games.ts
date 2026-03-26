export interface Game {
  id: string
  title: string
  description: string
  category: string
  tags: string[]
  thumbnail: string
  embedUrl: string
  featured: boolean
  plays: number
  rating: number
}

export const categories = [
  'All',
  'Action',
  'Puzzle',
  'Racing',
  'Sports',
  'Strategy',
  'Arcade',
  'Adventure',
]

const games: Game[] = [
  {
    id: 'snake',
    title: 'Snake',
    description:
      'Classic snake game! Eat the food to grow longer, but avoid hitting the walls or yourself. How long can your snake get?',
    category: 'Arcade',
    tags: ['classic', 'snake', 'retro'],
    thumbnail: '/thumbnails/snake.svg',
    embedUrl: 'https://www.google.com/fbx?fbx=snake_arcade',
    featured: true,
    plays: 125000,
    rating: 4.5,
  },
  {
    id: '2048',
    title: '2048',
    description:
      'Slide numbered tiles on a grid to combine them and create a tile with the number 2048. A simple yet addictive puzzle game.',
    category: 'Puzzle',
    tags: ['numbers', 'puzzle', 'strategy'],
    thumbnail: '/thumbnails/2048.svg',
    embedUrl: 'https://play2048.co/',
    featured: true,
    plays: 98000,
    rating: 4.7,
  },
  {
    id: 'tetris',
    title: 'Tetris',
    description:
      'The iconic block-stacking game. Arrange falling tetrominoes to complete lines and score points. A timeless classic.',
    category: 'Puzzle',
    tags: ['blocks', 'classic', 'tetris'],
    thumbnail: '/thumbnails/tetris.svg',
    embedUrl: 'https://tetris.com/play-tetris',
    featured: true,
    plays: 210000,
    rating: 4.8,
  },
  {
    id: 'chess',
    title: 'Chess',
    description:
      'The ultimate strategy game. Play chess against AI opponents at various difficulty levels. Sharpen your mind!',
    category: 'Strategy',
    tags: ['chess', 'strategy', 'board'],
    thumbnail: '/thumbnails/chess.svg',
    embedUrl: 'https://lichess.org/embed/game/abc123',
    featured: false,
    plays: 75000,
    rating: 4.6,
  },
  {
    id: 'flappy-bird',
    title: 'Flappy Bird',
    description:
      'Tap to keep your bird airborne and navigate through the pipes. Sounds easy, but it is brutally challenging!',
    category: 'Arcade',
    tags: ['bird', 'tap', 'casual'],
    thumbnail: '/thumbnails/flappy.svg',
    embedUrl: 'https://flappybird.io/',
    featured: true,
    plays: 180000,
    rating: 4.3,
  },
  {
    id: 'pacman',
    title: 'Pac-Man',
    description:
      'Navigate Pac-Man through the maze, eat all the dots, and avoid the ghosts. Eat a power pellet to turn the tables!',
    category: 'Arcade',
    tags: ['maze', 'classic', 'retro'],
    thumbnail: '/thumbnails/pacman.svg',
    embedUrl: 'https://freepacman.org/',
    featured: false,
    plays: 155000,
    rating: 4.6,
  },
  {
    id: 'minesweeper',
    title: 'Minesweeper',
    description:
      'Clear the minefield without detonating any mines. Use logic and deduction to reveal safe squares.',
    category: 'Puzzle',
    tags: ['mines', 'logic', 'classic'],
    thumbnail: '/thumbnails/minesweeper.svg',
    embedUrl: 'https://minesweeper.online/',
    featured: false,
    plays: 62000,
    rating: 4.4,
  },
  {
    id: 'sudoku',
    title: 'Sudoku',
    description:
      'Fill the 9x9 grid so every row, column, and 3x3 box contains every digit from 1 to 9. Multiple difficulty levels.',
    category: 'Puzzle',
    tags: ['numbers', 'logic', 'sudoku'],
    thumbnail: '/thumbnails/sudoku.svg',
    embedUrl: 'https://sudoku.com/',
    featured: false,
    plays: 88000,
    rating: 4.5,
  },
  {
    id: 'wordle',
    title: 'Wordle',
    description:
      'Guess the hidden 5-letter word in 6 tries. Each guess reveals which letters are correct and in the right position.',
    category: 'Puzzle',
    tags: ['words', 'daily', 'letters'],
    thumbnail: '/thumbnails/wordle.svg',
    embedUrl: 'https://www.nytimes.com/games/wordle/index.html',
    featured: true,
    plays: 320000,
    rating: 4.9,
  },
  {
    id: 'agar',
    title: 'Agar.io',
    description:
      'Grow your cell by eating smaller cells while avoiding being eaten by larger ones in this massively multiplayer game.',
    category: 'Action',
    tags: ['multiplayer', 'io', 'grow'],
    thumbnail: '/thumbnails/agar.svg',
    embedUrl: 'https://agar.io/',
    featured: false,
    plays: 240000,
    rating: 4.4,
  },
  {
    id: 'slither',
    title: 'Slither.io',
    description:
      'Control your snake, eat glowing orbs to grow, and try to cut off other players. The biggest snake wins!',
    category: 'Action',
    tags: ['multiplayer', 'io', 'snake'],
    thumbnail: '/thumbnails/slither.svg',
    embedUrl: 'https://slither.io/',
    featured: false,
    plays: 195000,
    rating: 4.3,
  },
  {
    id: 'solitaire',
    title: 'Solitaire',
    description:
      'The classic card game. Move all cards to foundation piles sorted by suit. A relaxing brain teaser.',
    category: 'Strategy',
    tags: ['cards', 'solitaire', 'classic'],
    thumbnail: '/thumbnails/solitaire.svg',
    embedUrl: 'https://solitaire.gg/',
    featured: false,
    plays: 110000,
    rating: 4.5,
  },
  {
    id: 'stickman-archer',
    title: 'Stickman Archer',
    description:
      'Draw back your bow and fire arrows at enemy stickmen. Aim carefully — one shot can make all the difference!',
    category: 'Action',
    tags: ['stickman', 'archery', 'physics'],
    thumbnail: '/thumbnails/archer.svg',
    embedUrl: 'https://html5.gamedistribution.com/rvvASMiM7e3d/',
    featured: false,
    plays: 52000,
    rating: 4.1,
  },
  {
    id: 'dino-run',
    title: 'Dino Run',
    description:
      'Help the T-Rex dinosaur run through the desert, jumping over cacti and dodging pterodactyls. How far can you go?',
    category: 'Arcade',
    tags: ['dino', 'endless', 'runner'],
    thumbnail: '/thumbnails/dino.svg',
    embedUrl: 'https://chromedino.com/',
    featured: true,
    plays: 285000,
    rating: 4.7,
  },
  {
    id: 'bubble-shooter',
    title: 'Bubble Shooter',
    description:
      'Aim and shoot colored bubbles to match three or more. Clear the board before the bubbles reach the bottom!',
    category: 'Arcade',
    tags: ['bubbles', 'match', 'colorful'],
    thumbnail: '/thumbnails/bubble.svg',
    embedUrl: 'https://www.bubbleshooter.net/',
    featured: false,
    plays: 130000,
    rating: 4.2,
  },
  {
    id: 'tank-wars',
    title: 'Tank Wars',
    description:
      'Command your tank across the battlefield, destroy enemy tanks, and protect your base. Strategic and explosive fun.',
    category: 'Action',
    tags: ['tanks', 'war', 'strategy'],
    thumbnail: '/thumbnails/tank.svg',
    embedUrl: 'https://html5.gamedistribution.com/tankwars/',
    featured: false,
    plays: 67000,
    rating: 4.0,
  },
  {
    id: 'stack',
    title: 'Stack',
    description:
      'Tap to stack blocks as high as you can. Each level gets faster. How tall can you build your tower?',
    category: 'Arcade',
    tags: ['tap', 'stack', 'timing'],
    thumbnail: '/thumbnails/stack.svg',
    embedUrl: 'https://html5.gamedistribution.com/stack/',
    featured: false,
    plays: 91000,
    rating: 4.3,
  },
  {
    id: 'mini-golf',
    title: 'Mini Golf',
    description:
      'Play through creative mini golf courses. Aim carefully, adjust your power, and sink it in as few shots as possible.',
    category: 'Sports',
    tags: ['golf', 'mini', 'sports'],
    thumbnail: '/thumbnails/golf.svg',
    embedUrl: 'https://minigolf.io/',
    featured: false,
    plays: 78000,
    rating: 4.4,
  },
]

export default games
