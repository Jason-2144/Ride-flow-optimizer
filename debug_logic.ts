import { processRideData } from './utils/h3Helper';
import { ProcessingConfig } from './types';

const mockData = [
    { id: 1, pickupLat: 13.0, pickupLong: 80.2, "Unique Req?": "Yes" }, // Should keep
    { id: 2, pickupLat: 13.0, pickupLong: 80.2, "Unique Req?": "yes" }, // Should keep
    { id: 3, pickupLat: 13.0, pickupLong: 80.2, "Unique Req?": "Y" },   // Currently DROPS
    { id: 4, pickupLat: 13.0, pickupLong: 80.2, "Unique Req?": "True" }, // Currently DROPS
    { id: 5, pickupLat: 13.0, pickupLong: 80.2, "Unique Req?": "" },     // Currently DROPS
    { id: 6, pickupLat: 13.0, pickupLong: 80.2, "Unique Req?": "No" },   // Should drop
];

const config: ProcessingConfig = {
    h3Resolution: 8,
    targetSlaMinutes: 5,
    avgTripTimeMinutes: 25,
    driverEfficiency: 0.85
};

console.log("--- Debugging Unique Req Filter ---");
const res = processRideData(mockData, config, undefined, 'PICKUP', 'ALL', 'ALL');
console.log("Total Demand:", res.allDay.reduce((sum, c) => sum + c.demand, 0));
// If strict 'yes', result is 2. If we want more, we need to change logic.
