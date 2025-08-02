// List of property types for dropdowns and filtering
export const propertyTypes = [
  'Apartment',
  'Villa',
  'House',
  'Office',
  'Building',
  'Townhouse',
  'Shop',
  'Garage',
  'Commercial',
  'Land'
] as const;

export type PropertyType = typeof propertyTypes[number];
