import { EntitySchema} from 'typeorm';
export const item=new EntitySchema({
    name:"item",
    tableName:"items",
    columns:{
        id:{type:Number,primary:true,generated:true},
        name:{type:String}
    },
});