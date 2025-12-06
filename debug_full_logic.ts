import { processRideData } from './utils/h3Helper';
import { RideDataRaw, ProcessingConfig } from './types';

const mockConfig: ProcessingConfig = {
    h3Resolution: 7,
    targetSlaMinutes: 5,
    avgTripTimeMinutes: 20,
    driverEfficiency: 0.8
};

const mockData: RideDataRaw[] = [
    // 1. Completed Ride (Should be counted)
    {
        id: '1',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'Completed',
        'Date': '2023-10-27',
        'Time': '10:00 AM'
    },
    // 2. Cancelled Ride (Should be counted)
    {
        id: '2',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'Cancelled',
        'Date': '2023-10-27',
        'Time': '10:15 AM'
    },
    // 3. Driver Not Found (Should be counted)
    {
        id: '3',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'Driver Not Found',
        'Date': '2023-10-27',
        'Time': '10:30 AM'
    },
    // 4. "Expired" Ride (Should this be counted in Demand?)
    {
        id: '4',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'Expired',
        'Date': '2023-10-27',
        'Time': '10:45 AM'
    },
    // 5. Different Date (Should be filtered out if date filter applied)
    {
        id: '5',
        pickupLat: 13.0827,
        pickupLong: 80.2707,
        'Ride Status': 'Completed',
        'Date': '2023-10-28',
        'Time': '10:00 AM'
    }
];

console.log("--- Running Logic Check ---");

// Test 1: No Filters
const result = processRideData(mockData, mockConfig);
const clusters = result.allDay;

if (clusters && clusters.length > 0) {
    const c = clusters[0];
    console.log(`Hex: ${c.hexId}`);
    console.log(`Total Demand: ${c.demand}`);
    console.log(`Completed: ${c.completed}`);
    console.log(`Cancelled: ${c.cancelled}`);
    console.log(`No Driver: ${c.driverNotFound}`);

    const sum = c.completed + c.cancelled + c.driverNotFound;
    console.log(`Sum of Statuses: ${sum}`);
    console.log(`Discrepancy: ${c.demand - sum}`);
} else {
    console.log("No clusters found.");
}
