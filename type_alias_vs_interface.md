#Type Alias vs Interface in TypeScript

## Introduction

TypeScript has two important features called `type` and `interface`. Both are used to define the structure of data. They help developers write clean code and avoid mistakes. Although they look similar, they have some differences.

### 1. Interface
An interface works like a blueprint. It defines what properties an object should have.

```ts
interface Student{
    name: string;
    age: number;
}
```
Now, we can create an object using this interface:

```ts
const student: Student={
    name: "Ananna",
    age:22
}
```

The object must follow the rules of the interface. Otherwise, TypeScript will show an error.

### 2. Type Alias

A type alias can also define an object structure.

```ts
type Student ={
    name: string;
    age: number;
}
```
Both `type` and `interface` work similarly for objects.

### 3. Main Differences

**Extending:** An interface can extend another interface using `extends`.

```ts
interface Person{
    name: string;
}

interface Student extends Person{
    age: number;
}
```

A type alias can do something similar using the `&` symbol.

```ts
type Person ={
    name: string;
}

type Student = Person &{
    age : number;
}
```

***Union Types:*** A type alias can create union types, which allow a value to have different possible types.

```ts
type ID = number | string;
```

Here, ID can be either a number or a string. An inteface cannoot directly create this kind of union.


### 4. When to use them?

- Use `interface` for obejct structures that may need to be executed
- Use `type` for union types, tuples and other complex types
- For simple objects, both are good choices.

Both are useful in TypeScript. An interface is good for defining object structures, while a type alias is more flexible. The choice depends on the project requirements.
