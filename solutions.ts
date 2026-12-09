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

// console.log(concatenateArrays(["a", "b"], ["c", "d"]))
// console.log(concatenateArrays([1, 2], [3, 4], [5]))

// problem 5

interface Course{
    title: string;
    students: number;
    isPublished: boolean;
}

function getPopularCourses(courses: Course[],minStudents: number): Course[]{
    return  courses.filter((course)=>{
        return course.isPublished === true && course.students >= minStudents;
    })
}
// const courses = [
//   { title: "TypeScript Mastery", students: 120, isPublished: true },
//   { title: "Draft Course", students: 200, isPublished: false },
//   { title: "Basic HTML", students: 45, isPublished: true },
//   { title: "Next.js Pro", students: 85, isPublished: true }
// ];

// console.log(getPopularCourses(courses, 80))

// problem 6
function pluckValues<T, K extends keyof T>(items: T[],key: K): T[K][]{
    return items.map((item)=>item[key])
}
const users = [
  { id: 1, name: "Rakib", role: "Admin" },
  { id: 2, name: "Sadia", role: "Editor" },
  { id: 3, name: "Tariq", role: "Subscriber" }
];

// console.log(pluckValues(users, "name"))
// console.log(pluckValues(users, "id"))

// problem 7
class Employee{
    protected name: string
    private baseSalary: number

    constructor(name: string, baseSalary: number){
        this.name = name
        this.baseSalary = baseSalary
    }
    getDetails(): string{
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
    }
}

class Manager extends Employee{
    private department: string

    constructor(name: string, baseSalary: number, department: string){
        super(name, baseSalary)
        this.department = department
    }

    getRoleInfo(): string{
        return `Manager of ${this.department}: ${this.name}`
    }
}

// const manager = new Manager("Alice", 50000, "Engineering");
// console.log(manager.getDetails())
// console.log(manager.getRoleInfo())

// problem 8
function validateAgeAsync(age: number): Promise<string>{
    return new Promise<string>((resolve,reject)=>{
        if(age<18){
            reject(new Error("Access Denied: Must be18 or older"))
        }else{
            setTimeout(()=>{
                resolve("Access Granted")
            },1000)
        }
    })
}
