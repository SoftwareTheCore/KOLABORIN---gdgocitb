const assert = require('assert');
const validateLocationInput = require('./locationInput');

const validInput = {
  name: '  Perpustakaan  ',
  type: 'study_spot',
  address: ' Kampus ',
  latitude: '-6.8893',
  longitude: 107.6104,
  description: ' Area baca ',
  short_description: '  '
};

const validResult = validateLocationInput(validInput);
assert.ifError(validResult.error);
assert.deepStrictEqual(validResult.value, {
  name: 'Perpustakaan',
  type: 'study_spot',
  address: 'Kampus',
  latitude: -6.8893,
  longitude: 107.6104,
  description: 'Area baca',
  short_description: null
});

assert.match(validateLocationInput({ ...validInput, latitude: '' }).error, /Latitude/);
assert.match(validateLocationInput({ ...validInput, longitude: 181 }).error, /Longitude/);
assert.match(validateLocationInput({ ...validInput, type: 'other' }).error, /Type/);
assert.match(validateLocationInput({ ...validInput, name: ' '.repeat(2) }).error, /Name/);
assert.match(validateLocationInput({ ...validInput, description: 'x'.repeat(5001) }).error, /Description/);

console.log('location input validation: ok');
