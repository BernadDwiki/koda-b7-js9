function processArray(arr, processor){
    let a = [];
    for (let i = 0; i < arr.length; i++){
        a[i] = processor(arr[i])
    }
    return a
}

const showNumber = num => `Number: ${num}`;
const makeDollar = num => `$${num}`;
const addFive = num => num + 5;

const numbers = [1, 2, 3, 4, 5];

console.log(processArray(numbers, showNumber));

console.log(processArray(numbers, makeDollar));

console.log(processArray(numbers, addFive));
