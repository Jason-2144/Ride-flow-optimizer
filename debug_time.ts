import { processRideData } from './utils/h3Helper';
import { ProcessingConfig } from './types';

// Mock data with various time formats
const mockData = [
    // 1. Standard ISO
    { id: 'ISO', rideStartTime: '2023-10-27T14:00:00', pickupLat: 13.0, pickupLong: 80.2 }, // Hour 14
    // 2. "Hour" column as number
    { id: 'HourNum', Hour: 14, pickupLat: 13.0, pickupLong: 80.2 }, // Hour 14
    // 3. "Hour" column as string
    { id: 'HourStr', Hour: "14", pickupLat: 13.0, pickupLong: 80.2 }, // Hour 14
    // 4. "Hour" column with AM/PM (Potential Failure Point)
    { id: 'HourPM', Hour: "2 PM", pickupLat: 13.0, pickupLong: 80.2 }, // Should be 14, might be 2
    { id: 'HourAM', Hour: "2 AM", pickupLat: 13.0, pickupLong: 80.2 }, // Should be 2
    // 5. Date string with AM/PM
    { id: 'DatePM', rideStartTime: "10/27/2023 2:00 PM", pickupLat: 13.0, pickupLong: 80.2 }, // Should be 14
    // 6. Just Time string (Excel might do this)
    { id: 'TimeOnly', rideStartTime: "14:00:00", pickupLat: 13.0, pickupLong: 80.2 }, // Should be 14
];

const config: ProcessingConfig = {
    h3Resolution: 8,
    targetSlaMinutes: 5,
    avgTripTimeMinutes: 25,
    driverEfficiency: 0.85
};

console.log("--- Debugging Time Extraction ---");

// Helper to check extraction
const check = (targetHour: number) => {
    const res = processRideData(mockData, config, undefined, 'PICKUP', targetHour, targetHour);
    console.log(`Filtering for Hour ${targetHour}: Found ${res.allDay.length} records.`);
    // We can't easily see WHICH records without modifying h3Helper to log, 
    // but we can infer from counts if we know unique hours.
};

// Test Hour 14 (2 PM)
console.log("\nTesting Hour 14 (2 PM)...");
// Expect: ISO (14), HourNum (14), HourStr (14), HourPM (14?), DatePM (14), TimeOnly (14?)
// If logic is perfect, we expect 5 or 6 matches.
// If parseInt("2 PM") -> 2, then HourPM will fail.
const res14 = processRideData(mockData, config, undefined, 'PICKUP', 14, 14);
console.log(`Total found for Hour 14: ${res14.allDay.reduce((s, c) => s + c.demand, 0)}`);

// Test Hour 2 (2 AM)
console.log("\nTesting Hour 2 (2 AM)...");
// Expect: HourAM (2)
// If parseInt("2 PM") -> 2, then HourPM will INCORRECTLY show up here.
const res2 = processRideData(mockData, config, undefined, 'PICKUP', 2, 2);
console.log(`Total found for Hour 2: ${res2.allDay.reduce((s, c) => s + c.demand, 0)}`);
