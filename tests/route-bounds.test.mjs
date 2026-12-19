import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeBounds } from '../src/lib/routeBounds.ts';

const hyderabad = [78.49, 17.39];
for (const [place, point, expected] of [
  ['Jaipur', [75.79, 26.91], [[75.79, 17.39], [78.49, 26.91]]],
  ['Bengaluru', [77.59, 12.97], [[77.59, 12.97], [78.49, 17.39]]],
  ['Kolkata', [88.36, 22.57], [[78.49, 17.39], [88.36, 22.57]]],
  ['Chennai', [80.27, 13.08], [[78.49, 13.08], [80.27, 17.39]]],
]) test('Hyderabad to ' + place + ' and reverse', () => {
  assert.deepEqual(routeBounds(hyderabad, point), expected);
  assert.deepEqual(routeBounds(point, hyderabad), expected);
});

test('nearby locations across the date line', () => {
  assert.deepEqual(routeBounds([179, 8], [-179, 5]), [[179, 5], [181, 8]]);
});
