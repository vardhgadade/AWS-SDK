import { PutItemCommand }  from "@aws-sdk/client-dynamodb";
import { DynoDB } from "./Client.js";


const PutItem= async()=>{
    return await DynoDB.send( 
        new PutItemCommand({
            TableName:"personal-use",
            Item:{
                Vardh00:{S:"001"},
                createdAt:{S:new Date().toISOString()},
                name:{S:"John Doe"},
                age:{N:"30"}
            }
        })
    )
}

(async ()=>{
    try{
        const data= await PutItem();
        console.log("Item Inserted Successfully")

    }catch(err){
        console.log("Error",err)
    }
})();