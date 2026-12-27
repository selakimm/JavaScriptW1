//Challange 1 Easy
function challange1(width,heigt) {
    for(let i = 0; i < heigt; i++) {
        console.log("*".repeat(width));
        }
    }

challange1(3,4);

function challange_1(width, heigt) {
     let rectangle = "";
    for(let j = 0; j < width; j++) {
            rectangle += "*";
        }
    for(let i = 0; i < heigt; i++) {
       console.log(rectangle);   
    }
}
challange_1(4,8);