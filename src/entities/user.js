import {EntitySchema} from "typeorm";
const User=new EntitySchema({
    name : "User",
    tablename : "users",
    columns: {
        id: {
            primary :true,
            type:"int",
            generated:true
        },
        password:{
            type:"varchar",
            nullable:true
        },
        name:{
            type:"varchar"
        },
        email:{
            type:"varchar",
            unique:true
        },
        age:{
            type:"int",
            nullable:true
        }
    }
});
export default User;