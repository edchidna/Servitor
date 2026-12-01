'use strict';

const PVP_RESULT_POINTS = {
  Victory: 3,
  Defeat: 1
};

function calculateHuntPoints({
  gameMode,
  wavesCompleted = 0,
  geneSeed = 'No',
  armouryData = 0,
  pvpResult = null,
  participantCount = 1,
  doubleSagaEligible = false
}) {
  const pointMultiplier = doubleSagaEligible ? 2 : 1;
  const packBonus = participantCount > 1 ? 1 : 0;

  let basePoints;
  let resourceBonus = 0;

  if (gameMode === 'Siege') {
    basePoints = Math.floor(wavesCompleted / 5) * 5 * pointMultiplier;
  } else if (gameMode === 'PVP') {
    const pvpBasePoints = PVP_RESULT_POINTS[pvpResult];
    if (pvpBasePoints === undefined) {
      throw new Error('A valid PVP result (Victory or Defeat) is required.');
    }
    basePoints = pvpBasePoints * pointMultiplier;
  } else if (gameMode === 'Stratagems') {
    basePoints = 6 * pointMultiplier;
    resourceBonus =
      ((geneSeed === 'Yes' ? 1 : 0) + (armouryData * 0.5)) * pointMultiplier;
  } else {
    throw new Error(`Unsupported Hunt game mode: ${gameMode}`);
  }

  const bonusPoints = resourceBonus + packBonus;

  return {
    basePoints,
    resourceBonus,
    packBonus,
    bonusPoints,
    totalPoints: basePoints + bonusPoints
  };
}

module.exports = { calculateHuntPoints };
