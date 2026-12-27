function printResult(arr) {
    if(arr.length == 0) {
        console.log("There is not vote yet");
        return
    }
    let countA = 0;
    let countB = 0;
    let countC = 0;
    for(let i in arr) {
        if(arr[i] == 'A') {
            countA++;
        }
        else if(arr[i] == 'B') {
            countB++;
        }
        else if(arr[i] == 'C'){
            countC++;
        }
    }
    if(countA > countB && countA > countC) {
        console.log("A is the winner")
    }
    else if(countB > countA && countB > countC) {
        console.log("B is the winner")
    }
    else if(countC > countA && countC > countB) {
        console.log("C is the winner")
    }
    else if(countA == countB) {
        console.log("A and B are both winners");
    }
    else if(countB == countC) {
        console.log("B and C are both winners");
    }
    else if(countA == countC) {
        console.log("A and C are both winners")
    }
}

let votes = ['A','C','C','B','B'];
printResult(votes);