export const GAME_WIDTH = 720;
export const GAME_HEIGHT = 1280;

export const THEME = {
  bgTop: 0x241711,
  bgMid: 0x3b261c,
  bgBottom: 0x6a4330,
  cream: '#fff4e7',
  creamMuted: '#f0dcc4',
  gold: '#f4c95f',
  goldHex: 0xf4c95f,
  coral: '#e85a4f',
  coralHex: 0xe85a4f,
  mint: '#6bcb77',
  mintHex: 0x6bcb77,
  ink: '#2a211c',
  panel: 0x3a261e,
  panelStroke: 0xf4c95f,
  shadow: 0x000000,
  tableGlow: 0xffd27a,
  fonts: {
    display: 'Georgia, "Times New Roman", serif',
    body: 'Arial, Helvetica, sans-serif',
  },
};

export const RULES = {
  winDeliveries: 3,
  maxMistakes: 3,
  roundSeconds: 60,
  launchDuration: 420,
};

export const CTA_URL = 'https://playables42.com/';

export const DEPTH = {
  room: 0,
  table: 10,
  prop: 15,
  secret: 20,
  patron: 40,
  fx: 80,
  hud: 100,
  overlay: 120,
};

export const SEATS = [
  { id: 0, x: 200, y: 450, pairIndex: 2, column: 0, row: 0 },
  { id: 1, x: 520, y: 450, pairIndex: 3, column: 1, row: 0 },
  { id: 2, x: 200, y: 880, pairIndex: 0, column: 0, row: 1 },
  { id: 3, x: 520, y: 880, pairIndex: 1, column: 1, row: 1 },
];

export const GOSSIP_TYPES = [
  {
    id: 'crush',
    label: 'Crush',
    iconKey: 'iconCrush',
    accent: 0xe11d48,
  },
  {
    id: 'raise',
    label: 'Raise',
    iconKey: 'iconRaise',
    accent: 0x16a34a,
  },
  {
    id: 'recipe',
    label: 'Recipe',
    iconKey: 'iconRecipe',
    accent: 0xd97706,
  },
  {
    id: 'trip',
    label: 'Trip',
    iconKey: 'iconTrip',
    accent: 0x2563eb,
  },
];

export const NAME_POOL = [
  'Maya',
  'Leo',
  'Noor',
  'Sam',
  'Ava',
  'Kai',
  'Rita',
  'Omar',
  'Bea',
  'Jules',
  'Ivy',
  'Theo',
];

export const SKIN_KEYS = ['skinFair', 'skinWarm', 'skinDeep', 'skinOlive'];

export const HAIR_STYLES = ['bob', 'short', 'bun', 'side'];

export const HAIR_COLORS = [0x1f1a17, 0x5b3a29, 0x8b5a2b, 0x2c1810, 0xc4a574, 0x3b2f2f];

export const SHIRT_COLORS = [0xe85a4f, 0x3d7ea6, 0xc084fc, 0x4ade80, 0xf59e0b, 0xfb7185, 0x38bdf8];

export const ACCESSORIES = ['none', 'glasses', 'earrings', 'bow', 'cap'];
