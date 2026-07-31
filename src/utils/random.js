export function shuffle(list, rng = Math.random) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pick(list, rng = Math.random) {
  return list[Math.floor(rng() * list.length)];
}

export function pickUnique(list, count, rng = Math.random) {
  const pool = shuffle(list, rng);
  const out = [];
  for (let i = 0; i < count; i += 1) {
    out.push(pool[i % pool.length]);
  }

  if (count > list.length) {
    return shuffle(out, rng);
  }
  return out;
}
