
// object literals
// const mySym = Symbol('myValue')

// const JsUser = {
//     name: "Sameer",
//     age: 30,
//     email: "Sameer01@google.com",
//     [mySym]: "myValue",
//     isAdmin: true,
//     courses: ["html", "css", "js"],
// }

// console.log(JsUser.courses)
// console.log(JsUser['age'])
// console.log(JsUser[mySym])

// Object.freeze(JsUser[email])
// JsUser.email = 'Sameer66665767@googlenot.com' //update
// console.log(JsUser);


// JsUser.Greeting = function() {  //method
//     console.log('Hello JsUser');
// }

// JsUser.Greeting2 = function() {  //method
//     console.log(`Hello JsUser, ${this.name}`);
// }

// console.log(JsUser.Greeting2());



// singleton

// const linkedinUser = new Object()
const linkedinUser = {}

linkedinUser.id = "12345"
linkedinUser.name = "Sameer"
linkedinUser.age = 30
linkedinUser.email = "sameer15@gooogle.id"
linkedinUser.isLoggedIn = false
linkedinUser.lastLoginDays = ["Monday", "Friday"]

// console.log(linkedinUser);

// const regularuser = {
//     email: "sameer15@gooogle.id",
//     fullname: {
//         userFullname: {
//             firstName: "Mohd",
//             lastName: "Sameer"
//         }
//     }
// }

// console.log(regularuser.fullname.userFullname.firstName);

const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "c", 4: "d" }

// const obj3 = Object.assign({}, obj1, obj2)
const obj3 = { ...obj1, ...obj2 }
// console.log(obj3);  //{ '1': 'a', '2': 'b', '3': 'c', '4': 'd' }


// console.log(Object.keys(linkedinUser));
// console.log(Object.values(linkedinUser));
// console.log(Object.entries(linkedinUser));

// console.log(linkedinUser.hasOwnProperty('age'));  //true
// console.log(linkedinUser.hasOwnProperty('age1'));  //false

const course = {
    courseName: "JavaScript",
    price: 299,
    courseInstructor: "Sameer"
}

const { courseName, price, courseInstructor } = course
console.log(courseName);
console.log(price);
console.log(courseInstructor);  