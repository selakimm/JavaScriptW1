//Challange 3 Medium
function average(arr) {
    let number = 0;
    for(let i = 0; i < arr.length; i++) {
        number += arr[i];
    }
    return number/arr.length
}

let array = [85, 90, 78, 92];
console.log(average(array));
