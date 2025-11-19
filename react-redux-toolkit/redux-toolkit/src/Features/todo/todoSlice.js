import { createSlice ,nanoid} from "@reduxjs/toolkit"; 


const initialState = {
    todos:[{
        id:1,
        text: "hello  world"
    }]
}

// function sayhello(){
//     console.log("hanji thik he ")
// }
export const todoSlice = createSlice({
    name:"todo",
    initialState,
    reducers:{
    addTodo:(state,action)=>{  // state and action are default perameter provided by redux  
        todo={ 
            id:nanoid(),  
            text: action.payload
        }
   state.todos.todo
    } ,   
    removeTodo: (state,action)=>{
        state.todos= state.todos.filter((state)=>
            todo.id!==action.payload
        )
    } 
   }   // reducers contains the properties and function
})


console.log(todoSlice.actions);

export const { addTodo,removeTodo} = todoSlice.actions;