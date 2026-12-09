// problem 1

function multiplyvalue(value:number, multiplyer: number=2){
    return value*multiplyer
}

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

// console.log(processInput("  TypeScript  "))
// console.log(processInput(7))
// console.log(processInput(true));
// console.log(processInput(false))

// problem 3

function formatCoordinate(coordinate : readonly [number, number, string],): string{
    return `Location: ${coordinate[2]} (${coordinate[0]}, ${coordinate[1]})`
}

// console.log(formatCoordinate([23.81, 90.41, "Dhaka"]))
// console.log(formatCoordinate([22.35, 91.78, "Chittagong"]))

// problem 4
function concatenateArrays<T>(...arrays: T[][]): T[]{
    let result:T[]= []

    for(const array of arrays){
        result.push(...array)
    }
    return result
}

console.log(concatenateArrays(["a", "b"], ["c", "d"]))
console.log(concatenateArrays([1, 2], [3, 4], [5]))