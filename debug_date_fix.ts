import { extractDate, extractHour } from './utils/h3Helper';

const testDates = [
    "2023-10-27",
    "27-10-2023",
    "10/27/2023",
    "2023/10/27",
    "45226", // Excel serial for 2023-10-27
    "45226.5" // Excel serial with time
];

console.log("--- Testing Date Parsing ---");
testDates.forEach(date => {
    try {
        const result = extractDate(date);
        console.log(`Input: "${date}" -> Output: "${result}"`);
    } catch (e) {
        console.error(`Input: "${date}" -> Error: ${e}`);
    }
});

const testTimes = [
    "14:30",
    "2:30 PM",
    "02:30 PM",
    "14",
    "0.6041666666666666" // Excel time fraction for 14:30
];

console.log("\n--- Testing Time Parsing ---");
testTimes.forEach(time => {
    try {
        const result = extractHour(time);
        console.log(`Input: "${time}" -> Output: ${result}`);
    } catch (e) {
        console.error(`Input: "${time}" -> Error: ${e}`);
    }
});
