//Challange 2 Medium

function reserve(arr) {
    for(let i = 0; i < (arr.length)/2; i++) {
        let temp = arr[i];
        arr[i] = arr[arr.length-i-1];
        arr[arr.length-i-1] = temp;
    }
}
let array = [14,15,16,20]
reserve(array);

for(let arr of array) {
    console.log(arr);
}