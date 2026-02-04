     // create a model

     // import mongoose
     import mongoose from "mongoose";



     // create schema
   const todoSchema=new mongoose.Schema({

    title:{type:String,required:true},
    
    description:{type:String,required:true},

   })


   const todoModel=mongoose.model.todo || mongoose.model('todo',todoSchema)

   export default todoModel