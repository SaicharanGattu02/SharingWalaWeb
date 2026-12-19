import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = { self: { addEventListener() {} } };
vm.runInNewContext(readFileSync(new URL('../public/sw-push.js', import.meta.url), 'utf8'), context);
for (const [data, path] of [
  [{ type: 'PARKING_UPDATE', bookingId: '123', tab: 'spaces' }, '/parking/host'],
  [{ type: 'PARKING_UPDATE', bookingId: '123', tab: 'bookings' }, '/parking/bookings'],
  [{ module: 'homestay', bookingId: 'abc' }, '/stays/booking/abc'],
  [{ screen: 'homestay_my_stays' }, '/stays/host?tab=stays'],
  [{ type: 'CHAT_MESSAGE', conversationId: 'chat-1' }, '/messages/chat-1'],
  [{ type: 'CHAT_MESSAGE', conversationId: '../account' }, '/messages'],
  [{ rideId: 'abc', bookingId: '123' }, '/rides/abc'],
  [{ type: 'RIDE_UPDATE' }, '/rides/my'],
  [{ route: 'https://example.com' }, '/account'],
]) test(path, () => assert.equal(context.pageFor(data), path));
