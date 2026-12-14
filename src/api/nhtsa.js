import axios from 'axios';

// NHTSA public API - free, no key needed
const nhtsa = axios.create({
  baseURL: 'https://api.nhtsa.gov',
  timeout: 15000,
});

export default nhtsa;

// Paths used by the screens
export const MAKES_PATH = '/products/vehicle/makes';
export const MODELS_PATH = '/products/vehicle/models';
export const RECALLS_PATH = '/recalls/recallsByVehicle';

export function safetyVariantsPath(year, make, model) {
  return `/SafetyRatings/modelyear/${year}/make/${encodeURIComponent(make)}/model/${encodeURIComponent(model)}`;
}

export function safetyRatingPath(vehicleId) {
  return `/SafetyRatings/VehicleId/${vehicleId}`;
}
