


// create todo  a todo

import todoModel from "../models/todoModel.js"

export const addTodo=async(req,res)=>{

    try {
          // get  data from body
        const{title,description}=req.body

               // create todo
        const newTodo=new todoModel({title,description})

        //save todo
        await newTodo.save()
            
          // response
        res.json({ success: true, message: "Todo Created..." });



    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}





       // get all todo list


    export const getTodos = async (req, res) => {
    try {
        const todos = await todoModel.find({});
        
        res.json({ success: true, todos }); 
    } catch (error) {
       
        res.json({ success: false, message: error.message });
    }
};








// update the todo

export const updateTodo = async (req, res) => {
  try {
    const { id, title, description } = req.body;

    // Check if the todo exists and update it
    const updatedTodo = await todoModel.findByIdAndUpdate(
      id, 
      { title, description }, 
      { new: true } // This returns the updated document instead of the old one
    );

    if (!updatedTodo) {
      return res.json({ success: false, message: "Todo not found" });
    }

    res.json({ success: true, message: "Todo Updated", data: updatedTodo });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};











      // delete the todo



      export const deleteTodo=async(req,res)=>{

        try {
              // get the id from the body
              const{id}=req.body

           // find if from todomodel 
           
           await todoModel.findByIdAndDelete(id);
           res.json({ success: true, message: "Todo Deleted" });
            
        } catch (error) {
            res.json({ success: false, message: error.message });
        }

      }