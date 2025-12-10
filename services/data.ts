import { District, AlertLevel, Resource } from '../types';

export const AP_DISTRICTS: District[] = [
  {
    id: 'vizag',
    name: 'Visakhapatnam',
    coords: { lat: 17.6868, lng: 83.2185 },
    population: 2300000,
    alertLevel: AlertLevel.NORMAL,
    weather: { temp: 28, rainfall: 0, windSpeed: 15 },
  },
  {
    id: 'vijayawada',
    name: 'Vijayawada',
    coords: { lat: 16.5062, lng: 80.6480 },
    population: 1700000,
    alertLevel: AlertLevel.WARNING,
    weather: { temp: 31, rainfall: 12, windSpeed: 25 },
  },
  {
    id: 'tirupati',
    name: 'Tirupati',
    coords: { lat: 13.6288, lng: 79.4192 },
    population: 900000,
    alertLevel: AlertLevel.NORMAL,
    weather: { temp: 30, rainfall: 0, windSpeed: 10 },
  },
  {
    id: 'kakinada',
    name: 'Kakinada',
    coords: { lat: 16.9891, lng: 82.2475 },
    population: 600000,
    alertLevel: AlertLevel.CRITICAL, // Simulating a cyclone threat
    weather: { temp: 26, rainfall: 45, windSpeed: 65 },
  },
  {
    id: 'guntur',
    name: 'Guntur',
    coords: { lat: 16.3067, lng: 80.4365 },
    population: 800000,
    alertLevel: AlertLevel.WARNING,
    weather: { temp: 32, rainfall: 8, windSpeed: 20 },
  },
  {
    id: 'nellore',
    name: 'Nellore',
    coords: { lat: 14.4426, lng: 79.9865 },
    population: 750000,
    alertLevel: AlertLevel.NORMAL,
    weather: { temp: 29, rainfall: 2, windSpeed: 12 },
  },
  {
    id: 'srikakulam',
    name: 'Srikakulam',
    coords: { lat: 18.3065, lng: 83.8965 },
    population: 400000,
    alertLevel: AlertLevel.CRITICAL,
    weather: { temp: 27, rainfall: 50, windSpeed: 70 },
  },
  {
    id: 'kurnool',
    name: 'Kurnool',
    coords: { lat: 15.8281, lng: 78.0373 },
    population: 650000,
    alertLevel: AlertLevel.NORMAL,
    weather: { temp: 34, rainfall: 0, windSpeed: 5 },
  }
];

export const INITIAL_RESOURCES: Resource[] = [
  { id: 'r1', type: 'Rescue Team', quantity: 5, districtId: 'vizag', status: 'Available' },
  { id: 'r2', type: 'Medical', quantity: 200, districtId: 'kakinada', status: 'Deployed' },
  { id: 'r3', type: 'Food', quantity: 5000, districtId: 'vijayawada', status: 'Available' },
  { id: 'r4', type: 'Vehicle', quantity: 12, districtId: 'tirupati', status: 'Available' },
  { id: 'r5', type: 'Rescue Team', quantity: 8, districtId: 'srikakulam', status: 'Deployed' },
];
