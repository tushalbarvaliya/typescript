"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    return num + 2;
    // return "Hello";
}
// addTwo("s")
addTwo(10);
function greet(val) {
    return 'Hello' + val.toUpperCase();
}
greet('Tushal');
function signUp(name, email, isPaid) {
    return { name: name, email: email, isPaid: isPaid };
}
signUp('tushal', 'dev@tushal.com', true);
var islogin = function (name, email, isPaid) {
    if (isPaid === void 0) { isPaid = false; }
    return { name: name, email: email, isPaid: isPaid };
};
islogin('h', 'h@h.com');
// function getValue(myval:number){
//     if(myval>5){
//         return myval;
//     }
//     return "200 OK"
// }
var hethello = function (s) {
    return "Hello ".concat(s);
};
var hero = ['thor', 'spiderman', 'ironman'];
// const hero = [1,2,3]
hero.map(function (hero) {
    return "hero is ".concat(hero);
    // return 1;
});
function handelError(erroMsg) {
    // console.log(erroMsg);
    throw new Error(erroMsg);
}
