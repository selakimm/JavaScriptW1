function countword(string) {
    let count = 0;
    for(let i in string) {
        if(string[i] == " ") {
            count++;
        }
    }
    return count + 1
}

let text = "this is the best day"
console.log(`There are ${countword(text)} in this text`);
