const myArr = [1, 2, 3, 4, 5];

const coWorkers = ["sameer", "sachin", "rahul", "sonam", "swati"]

const myArr2 = new Array(1, 2, 3, 4, 5)



// Array Methods

// myArr.push(6) //add at last
// myArr.push(7 , 8 , 100, 199)
// myArr.unshift(1000) //add at start
// myArr.shift() //remove from start
// console.log(myArr);

// const newArr = myArr.join()
// console.log(myArr)
// console.log(newArr);


//  slice and splice

console.log( "A" , myArr)
const myn1 = myArr.slice(1, 4) //does not change the original array
console.log(myn1)
console.log("B" , myArr)

const myn2 = myArr.splice(1, 4)
console.log("C" , myArr)
console.log(myn2);