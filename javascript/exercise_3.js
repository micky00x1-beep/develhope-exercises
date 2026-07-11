const numbers = [2, 3, 4, 5, 6, 7];
function getPrimes(numbers) {
    let result = [];

    for (let i = 0; i < numbers.length; i++) {
        let num = numbers[i];
        let isPrime = true;

        for (let j = 2; j < num; j++) {
            if (num % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime === true) {
            result.push(num);
        }
    }

    return result;
}

console.log(getPrimes(numbers));