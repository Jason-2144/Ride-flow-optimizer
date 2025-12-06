import { processRideData } from './utils/h3Helper';
import { RideDataRaw, ProcessingConfig } from './types';

const mockConfig: ProcessingConfig = {
    h3Resolution: 7,
    targetSlaMinutes: 5,
    avgTripTimeMinutes: 20,
    driverEfficiency: 0.8
};

const mockData: RideDataRaw[] = [
    // 1. "Completed " (Trailing space)
    {
        id: '1',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'Completed ',
        'Date': '2023-10-27',
        'Time': '10:00 AM'
    },
    // 2. " Cancelled" (Leading space)
    {
        id: '2',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': ' Cancelled',
        'Date': '2023-10-27',
        'Time': '10:15 AM'
    },
    // 3. "driver not found" (Lowercase)
    {
        id: '3',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'driver not found',
        'Date': '2023-10-27',
        'Time': '10:30 AM'
    },
    // 4. "COMPLETED" (Uppercase)
    {
        id: '4',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'COMPLETED',
        'Date': '2023-10-27',
        'Time': '10:45 AM'
    }
];

console.log("--- Running Messy Data Check ---");

const result = processRideData(mockData, mockConfig);
const clusters = result.allDay;

if (clusters && clusters.length > 0) {
    const c = clusters[0];
    console.log(`Hex: ${c.hexId}`);
    console.log(`Total Demand: ${c.demand}`);
    console.log(`Completed: ${c.completed}`);
    console.log(`Cancelled: ${c.cancelled}`);
    console.log(`No Driver: ${c.driverNotFound}`);
} else {
    console.log("No clusters found (All rows rejected).");
}
