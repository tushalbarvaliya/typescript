let score :number| string=44

score='55'


type User ={
    name:string,
    id:number
}
type AdminUser ={
    username:string,
    id:number
}

let hitesh :User|AdminUser={
    name:'hitesh',
    id:984651
}

hitesh={
    username:'hitesh123',
    id:946565132
}

function getDBId(id:string|number){
    if(typeof id === "string"){
        id.toUpperCase();
    }else{
        id=id+1
    }
    return `DB Id is ${id}`

}

getDBId(3)
getDBId('3')

let data:number[]=[1,2,3,4]
let data2:string[]=['1','2','3','4']
// let data3:string|number[]=[1,2,3,'4'] // ERROR
let data4 : (string|number)[]=[1,'2',3,'4']
export{}