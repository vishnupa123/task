import express from "express";

import { addTodo, deleteTodo, getTodos ,updateTodo} from "../controllers/todoController.js";


const todoRouter = express.Router();

   // rout for create todo
   todoRouter.post('/add',addTodo)

   // rout for get all data
   todoRouter.get('/list',getTodos)



  todoRouter.post('/update',updateTodo);


   // delete the todo
   todoRouter.post('/delete',deleteTodo)



   export default todoRouter;
