// function addTwoNumber(Number1, Number2) {
    
//     // let result = Number1 + Number2
//     // return result
//     return Number1 + Number2
// }

// const result = addTwoNumber(5, 10)
// // console.log("result: " , result);


// function loginusermessage(username, greetmsg) {
//     if(username === undefined || greetmsg === undefined) {
//         console.log("Please enter valid username and message")
//         return
//     }
//     return `Hello ${username} just logged in`
// }

// console.log(loginusermessage("Sameer"))

function calculateCartPrice(val1, val2, ...prices) {
    return prices

}

// console.log(calculateCartPrice(200, 300, 400, 500, 600));


const user = {
    username: "Sameer",
    price: 5000,
}

function handleObject(obj) {
    console.log(`username is ${obj.username} and price is ${obj.price}`);
}

// handleObject(user)

const mynewarray = [1, 2, 3, 4, 5]

function handleArray(getarray) {
    return getarray[1]
}

console.log(handleArray(mynewarray));