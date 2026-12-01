const LOCATION_TYPES = new Set(['study_spot', 'meeting_room', 'event_venue']);

function parseCoordinate(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return NaN;
  if (typeof value === 'string' && !value.trim()) return NaN;
  return Number(value);
}

function optionalText(value, field, maxLength) {
  if (value == null) return { value: null };
  if (typeof value !== 'string') return { error: `${field} must be text.` };

  const text = value.trim();
  if (maxLength && text.length > maxLength) {
    return { error: `${field} must be ${maxLength} characters or fewer.` };
  }
  return { value: text || null };
}

function validateLocationInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Location details are required.' };
  }

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (!name || name.length > 150) {
    return { error: 'Name is required and must be 150 characters or fewer.' };
  }
  if (!LOCATION_TYPES.has(input.type)) {
    return { error: 'Type must be study_spot, meeting_room, or event_venue.' };
  }

  const latitude = parseCoordinate(input.latitude);
  const longitude = parseCoordinate(input.longitude);
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    return { error: 'Latitude must be a number from -90 to 90.' };
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    return { error: 'Longitude must be a number from -180 to 180.' };
  }

  const address = optionalText(input.address, 'Address', 255);
  if (address.error) return address;
  const description = optionalText(input.description, 'Description', 5000);
  if (description.error) return description;
  const shortDescription = optionalText(input.short_description, 'Short description', 200);
  if (shortDescription.error) return shortDescription;

  return {
    value: {
      name,
      type: input.type,
      address: address.value,
      latitude,
      longitude,
      description: description.value,
      short_description: shortDescription.value
    }
  };
}

module.exports = validateLocationInput;
