interface User{
    readonly dbid:number
    email:string,
    userId:number,
    googleId?:string,
    // traila:()=>string
    traila():string,
    getCoupon(coupon:string,val:number):number
    
}


let hitesh:User={
    dbid:2211,
    email:'t@gmail.cm',
    userId:123,
    traila:()=>{
        return 'trial start'
    },
    getCoupon:(cc='hoofvdn',v=10)=>{
        return 10
    }
}