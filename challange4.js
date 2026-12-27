//Challange 4 Medium
function count(string) {
    let n = 0;
    for(let i in string) {
        if(string[i] == 'a') {
            n++;
        }
    }
    return n
}
    let text = "hella sela"
console.log(`There are ${count(text)}letter 'a' in this text`);