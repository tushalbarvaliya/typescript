// let tuser:(string|number)[]=[1,'hc'] // Valid
// let tuser:(string|number)[]=['hc',1] // Valid



let tUser:[string,number,boolean]=['hc',122,true] // Valid
// let tUser:[string,number,boolean]=['hc','hd',122,true] // InValid
// let tUser:[string,number,boolean]=[122,'hc',true] // InValid


type User =[number,string]


let user1:User =[123,'hc']


user1[1]='hc@gmail.com'
// user1.push(true)