// function funcName(num1, num2) {
//     console.log(num1);

//     if (typeof num2 === "string") {
//         console.log(num2);
//     } else {
//         num2();
//     }

// }



// funcName(
//     2,
//     () => {
//         console.log("I am anonymous function")
//     }
// )

// function name() {}


// const name1 = () => {
//         console.log("I am anonymous function")
// }
    

// Variables (let, const)
// 	•	Functions & Arrow Functions
// 	•	this
// 	•	Promises
// 	•	async / await
// 	•	Array & Object methods (map, filter, reduce)


// class myClass {

//     num;

//     constructor(params) {
//         console.log(this.num)
//     }
// }

// const obj = new myClass(5);


// function heavyFunction() {
//     let name;

//     const promise = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             name = "Ankit";
//             resolve(name);
//         }, 5000);
//     })

//     return promise;
// }

// async function main() {
//     const result = await heavyFunction();

//     return result;
// }

// await main();


// class MyPromise {
//     constructor(func) {
//         func(2, 3);
//     }
// }

// const myObj = new MyPromise(
//     function (num1, num2) {
//         console.log("")
//     }
// );










// function handlePayment() {
//     // Payment handling logic
// }

// function processPayment(onStart, onComplete) {
//     onStart();
//     handlePayment();
//     onComplete();
// }

// processPayment(
//     function () {
//         showPOpup("Payment started");
//     },
//     function () {
//         console.log("Payment done, inform user")
//     }
// )


// name1(
//     function () {
//         console.log("I am a function");
//     }
// );

// name1(
//     function () {
//         console.log("I am another function");
//     }
// );





// function name4() {
//     const name = "Ankit";
//     return name;
// }


// console.log(name4());




// try {
//     ///
//     await processPayment();



// } catch (e) {
//     console.log(e);
//     informUserAboutFailure();
// }

///
//
//
//
//
//