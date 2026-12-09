// problem 1

function multiplyvalue(value:number, multiplyer: number=2){
    return value*multiplyer
}

console.log(multiplyvalue(10))
console.log(multiplyvalue(10,5))
console.log(multiplyvalue(7,0))

// problem 2
function processInput(value: string | number | boolean):string |number {
    if(typeof value === "string"){
        return value.trim().toLowerCase();
    }else if(typeof value === "number"){
        return value*10;
    }else {
        if(value){
            return "Active";
        }else {
            return "Inactive";
        }
    }
}

// Sample Input:
console.log(processInput("  TypeScript  "))
console.log(processInput(7))
console.log(processInput(true));
console.log(processInput(false))

// Sample Output:
// "typescript"
// 70
// "Active"
// "Inactive"