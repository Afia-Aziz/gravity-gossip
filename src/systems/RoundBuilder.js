import {
  ACCESSORIES,
  GOSSIP_TYPES,
  HAIR_COLORS,
  HAIR_STYLES,
  NAME_POOL,
  SEATS,
  SHIRT_COLORS,
  SKIN_KEYS,
} from '../config/gameConfig.js';
import { pickUnique, shuffle } from '../utils/random.js';

export function buildRound(rng = Math.random) {
  const gossipOrder = shuffle(GOSSIP_TYPES, rng);
  const names = pickUnique(NAME_POOL, SEATS.length, rng);
  const skins = pickUnique(SKIN_KEYS, SEATS.length, rng);
  const hairStyles = pickUnique(HAIR_STYLES, SEATS.length, rng);
  const hairColors = pickUnique(HAIR_COLORS, SEATS.length, rng);
  const shirts = pickUnique(SHIRT_COLORS, SEATS.length, rng);
  const accessories = pickUnique(ACCESSORIES, SEATS.length, rng);

  const patrons = SEATS.map((seat, index) => {
    const wants = gossipOrder[index];
    return {
      seatId: seat.id,
      x: seat.x,
      y: seat.y,
      pairIndex: seat.pairIndex,
      name: names[index],
      wants: wants.id,
      appearance: {
        skinKey: skins[index],
        hairStyle: hairStyles[index],
        hairColor: hairColors[index],
        shirtColor: shirts[index],
        accessory: accessories[index],
      },
    };
  });


  const secrets = patrons.map((patron) => ({
    gossipId: patron.wants,
    tableIndex: patron.pairIndex,
  }));


  const propKeys = shuffle(['cup', 'phone', 'cup', 'phone'], rng);

  return {
    patrons,
    secrets: shuffle(secrets, rng),
    props: SEATS.map((seat, index) => ({
      key: propKeys[index],
      tableIndex: seat.id,
      slot: 2,
    })),
    seedMeta: {
      accessorySet: accessories,
      names,
    },
  };
}

export function getGossip(id) {
  return GOSSIP_TYPES.find((g) => g.id === id);
}

export function describeAppearance(appearance) {
  return [
    appearance.skinKey,
    appearance.hairStyle,
    appearance.hairColor,
    appearance.shirtColor,
    appearance.accessory,
  ].join('-');
}

export function assertUniqueLooks(patrons) {
  const keys = patrons.map((p) => describeAppearance(p.appearance));
  return new Set(keys).size === keys.length;
}
