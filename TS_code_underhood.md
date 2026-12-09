# TS Compilation and the ROle of tsconfig.json

TypeScript is a programming language built on JavaScript. It provides extra features like types and interfaces to help developers find mistakes in their code. However, browsers cannot directly run TypeScript code. We need a compiler called `tsc` to convert TypeScript into JavaScript. This process is called compilation.

## What Happens During Compilation?

When we run the `tsc` command, the TypeScript compiler performs several tasks.

First, it reads the TS code. Then it checks the code for syntax and type errors. After checking, it removes TypeScript-specific featured like type annotations and interfaces. Finally, it generats JS code.

For example, TypeScript code:
```ts
let age: number = 20;
function greet(name: string):string{
    return "Hello " + name;
}
```
After compilation, JS code looks like this:

```js
let age = 20;

function greet(name){
    return "Hello " + name;
}
```

We can see that type information is removed. The generated JS can run in a browser or node.js.


## What is tsconfig.json?

The `tsconfig.json` file is a configuration file for a TypeScript project. It tells the compiler how to compile the code. It controls settings like the JS version, error checking and output folder.

Example:

```json
{
    "compilerOptions":{
        "target": "ES2020",
        "strict": true,
        "outDir": "dist"
    }
}
```
Here, `target` selects the JS version, `strict` enables strict type checking and `outDir` sets te output folder.


The `tsc` compiler checks TypeScript code and converts it into JavaScript. The `tsconfig.json` file controls the compilation settings. Both are important for managing a TypeScript project properly.