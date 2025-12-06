import { processRideData } from './utils/h3Helper';
import { ProcessingConfig } from './types';

const mockData = [
    { rideStartTime: '2023-10-27T10:00:00', pickupLat: 13.0, pickupLong: 80.2 }, // Date: 27, Hour: 10
    { rideStartTime: '2023-10-27T14:00:00', pickupLat: 13.0, pickupLong: 80.2 }, // Date: 27, Hour: 14
    { rideStartTime: '2023-10-28T10:00:00', pickupLat: 13.0, pickupLong: 80.2 }, // Date: 28, Hour: 10
    { rideStartTime: '2023-10-28T14:00:00', pickupLat: 13.0, pickupLong: 80.2 }, // Date: 28, Hour: 14
];

const config: ProcessingConfig = {
    h3Resolution: 8,
    targetSlaMinutes: 5,
    avgTripTimeMinutes: 25,
    driverEfficiency: 0.85
};

console.log("--- Test 1: No Filters ---");
const res1 = processRideData(mockData, config, undefined, 'PICKUP', 'ALL', 'ALL');
console.log("Total:", res1.allDay.reduce((sum, c) => sum + c.demand, 0)); // Expect 4

console.log("\n--- Test 2: Date Filter Only (2023-10-27) ---");
const dateFilter2 = { startDate: new Date('2023-10-27'), endDate: new Date('2023-10-27'), timeView: 'ALL' as const };
const res2 = processRideData(mockData, config, dateFilter2, 'PICKUP', 'ALL', 'ALL');
console.log("Total:", res2.allDay.reduce((sum, c) => sum + c.demand, 0)); // Expect 2

console.log("\n--- Test 3: Time Filter Only (10:00) ---");
const res3 = processRideData(mockData, config, undefined, 'PICKUP', 10, 10);
console.log("Total:", res3.allDay.reduce((sum, c) => sum + c.demand, 0)); // Expect 2

console.log("\n--- Test 4: Date AND Time Filter (2023-10-27 AND 10:00) ---");
const dateFilter4 = { startDate: new Date('2023-10-27'), endDate: new Date('2023-10-27'), timeView: 'ALL' as const };
const res4 = processRideData(mockData, config, dateFilter4, 'PICKUP', 10, 10);
console.log("Total:", res4.allDay.reduce((sum, c) => sum + c.demand, 0)); // Expect 1
