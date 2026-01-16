function addTwo(num:number):number{
    return num+2;
    // return "Hello";
}
// addTwo("s")
addTwo(10)


function greet(val:string){
    return 'Hello'+val.toUpperCase();
}

greet('Tushal')

function signUp(name:string,email:string,isPaid:boolean){
    return {name,email,isPaid}
}
signUp('tushal','dev@tushal.com',true)

let islogin=(name:string,email:string,isPaid:boolean=false)=>{
    return {name,email,isPaid}
}

islogin('h','h@h.com');

// function getValue(myval:number){
//     if(myval>5){
//         return myval;
//     }
//     return "200 OK"
// }



const hethello=(s:string):string=>{
    return `Hello ${s}`
}

const hero = ['thor','spiderman','ironman']
// const hero = [1,2,3]

hero.map((hero:string):string=>{
    return `hero is ${hero}`
    // return 1;
})


function handelError(erroMsg:string):never{
    // console.log(erroMsg);
    throw new Error(erroMsg)
    
}
export {}