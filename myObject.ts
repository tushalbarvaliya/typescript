// const user = {
//   name: "tushal",
//   email: "tishal@12332@gmail.com",
//   isActive: true,
// };

// getuser({ name: "tushal", ispaid: false });

// function createUser(): { name: string; ispaid: boolean } {
//   return { name: "tushal", ispaid: false };
// }

type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  craditcard?: number;
};

function createUser(user: User): User {
  return user;
}

let myUser: User = {
  _id: "12345",
  name: "t",
  email: "t@t.com",
  isActive: false,
};
type cardNumber = {
  cardnumber: number;
};

type cardname = {
  cardname: string;
};

type cardDetails = cardNumber &
  cardname & {
    cvv: number;
  };
// myUser._id='rghuhvod'

// createUser({name:'',email:'',isActive:true})

export {};
