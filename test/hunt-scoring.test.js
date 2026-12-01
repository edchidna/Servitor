'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateHuntPoints } = require('../hunt-scoring');

test('Absolute Stratagems awards Gene Seed, Armoury Data, and Pack Bonus', () => {
  const result = calculateHuntPoints({
    gameMode: 'Stratagems',
    geneSeed: 'Yes',
    armouryData: 3,
    participantCount: 3
  });

  assert.deepEqual(result, {
    basePoints: 6,
    resourceBonus: 2.5,
    packBonus: 1,
    bonusPoints: 3.5,
    totalPoints: 9.5
  });
});

test('Double Saga doubles Stratagems base and resource bonuses, not Pack Bonus', () => {
  const result = calculateHuntPoints({
    gameMode: 'Stratagems',
    geneSeed: 'Yes',
    armouryData: 3,
    participantCount: 3,
    doubleSagaEligible: true
  });

  assert.deepEqual(result, {
    basePoints: 12,
    resourceBonus: 5,
    packBonus: 1,
    bonusPoints: 6,
    totalPoints: 18
  });
});

test('PVP Victory awards 3 points plus Pack Bonus', () => {
  const result = calculateHuntPoints({
    gameMode: 'PVP',
    pvpResult: 'Victory',
    participantCount: 3
  });

  assert.equal(result.totalPoints, 4);
  assert.equal(result.basePoints, 3);
  assert.equal(result.packBonus, 1);
});

test('PVP Defeat awards 1 point plus Pack Bonus', () => {
  const result = calculateHuntPoints({
    gameMode: 'PVP',
    pvpResult: 'Defeat',
    participantCount: 3
  });

  assert.equal(result.totalPoints, 2);
});

test('Double Saga doubles PVP result points but not Pack Bonus', () => {
  const victory = calculateHuntPoints({
    gameMode: 'PVP',
    pvpResult: 'Victory',
    participantCount: 3,
    doubleSagaEligible: true
  });
  const defeat = calculateHuntPoints({
    gameMode: 'PVP',
    pvpResult: 'Defeat',
    participantCount: 3,
    doubleSagaEligible: true
  });

  assert.equal(victory.totalPoints, 7);
  assert.equal(defeat.totalPoints, 3);
});

test('Siege calculation remains unchanged', () => {
  const result = calculateHuntPoints({
    gameMode: 'Siege',
    wavesCompleted: 10,
    participantCount: 2
  });

  assert.equal(result.totalPoints, 11);
});

test('PVP Hunt rejects an unknown result', () => {
  assert.throws(
    () => calculateHuntPoints({ gameMode: 'PVP', pvpResult: 'Draw' }),
    /valid PVP result/
  );
});
