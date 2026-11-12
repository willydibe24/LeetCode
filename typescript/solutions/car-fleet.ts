type Car = {
    speed: number;
    position: number;
    timeToTarget: number;
};

function carFleet(target: number, position: number[], speed: number[]): number {
    const cars: Car[] = new Array(position.length);

    for (let i = 0; i < cars.length; i++) {
        cars[i] = { 
            speed: speed[i],
            position: position[i],
            timeToTarget: (target - position[i]) / speed[i],
        };
    }

    // Sort so that the furthest car is iterated first
    cars.sort((a, b) => b.position - a.position);

    /** 
     * At least one fleet always arrives:
     * 
     * The array start with the timeToTarget of the nearest car to the target.
     * 
     * If some other cars have a greater timeToTarget than the current timeToTarget,
     * those will form a new fleet with the given timeToTarget (which gets pushed into the stack).
    **/
    const timesPerFleet: number[] = [cars[0].timeToTarget];

    for (const car of cars) {
        if (car.timeToTarget > timesPerFleet[timesPerFleet.length - 1]) {
            timesPerFleet.push(car.timeToTarget);
        }
    }

    return timesPerFleet.length;
}



const tests = [
    { target: 12, position: [10,8,0,5,3], speed: [2,4,1,1,3], expected: 3 },
    { target: 12, position: [3], speed: [3], expected: 1 },
    { target: 100, position: [0,2,4], speed: [4,2,1], expected: 1 },
];

for (const test of tests) {
    const result = carFleet(test.target, test.position, test.speed);
    console.log(result === test.expected ? "OK" : `KO (expected: ${test.expected}, received ${result})`);
}