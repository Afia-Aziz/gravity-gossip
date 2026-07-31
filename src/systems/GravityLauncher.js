import { RULES, SEATS } from '../config/gameConfig.js';

export function launchTableContents({
  scene,
  fromTable,
  tables,
  secrets,
  props,
  onEmpty,
  onComplete,
}) {
  const fromIndex = fromTable.tableId;
  const toIndex = SEATS[fromIndex].pairIndex;
  const targetTable = tables[toIndex];

  const flyingSecrets = secrets.filter(
    (s) => !s.isDelivered && !s.isFlying && s.tableIndex === fromIndex,
  );
  const flyingProps = props.filter((p) => !p.isFlying && p.tableIndex === fromIndex);

  if (flyingSecrets.length === 0 && flyingProps.length === 0) {
    onEmpty?.();
    return;
  }

  let pending = flyingSecrets.length + flyingProps.length;
  const finishOne = () => {
    pending -= 1;
    if (pending <= 0) onComplete?.();
  };

  const occupied = countOccupiedSlots(toIndex, secrets, props);

  flyingSecrets.forEach((secret, i) => {
    secret.isFlying = true;
    scene.tweens.killTweensOf(secret);
    const dest = targetTable.getSeatPosition((occupied.secrets + i) % 3);
    const peak = (secret.y + dest.y) / 2 - 90;

    scene.tweens.add({
      targets: secret,
      x: dest.x,
      duration: RULES.launchDuration,
      ease: 'Sine.easeInOut',
    });

    scene.tweens.add({
      targets: secret,
      y: peak,
      duration: RULES.launchDuration / 2,
      ease: 'Quad.easeOut',
      onComplete: () => {
        scene.tweens.add({
          targets: secret,
          y: dest.y,
          duration: RULES.launchDuration / 2,
          ease: 'Quad.easeIn',
          onComplete: () => {
            secret.setTable(toIndex, dest.x, dest.y);
            finishOne();
          },
        });
      },
    });
  });

  flyingProps.forEach((prop, i) => {
    prop.isFlying = true;
    const dest = targetTable.getSeatPosition((occupied.props + flyingSecrets.length + i) % 3);
    scene.tweens.add({
      targets: prop,
      x: dest.x,
      y: dest.y + 10,
      duration: RULES.launchDuration,
      ease: 'Back.easeInOut',
      onComplete: () => {
        prop.setTable(toIndex, dest.x, dest.y + 10);
        finishOne();
      },
    });
  });
}

function countOccupiedSlots(tableIndex, secrets, props) {
  return {
    secrets: secrets.filter((s) => !s.isDelivered && s.tableIndex === tableIndex).length,
    props: props.filter((p) => p.tableIndex === tableIndex).length,
  };
}
