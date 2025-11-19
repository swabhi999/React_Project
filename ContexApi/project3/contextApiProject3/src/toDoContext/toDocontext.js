import { createContext ,useContext} from "react";


export const ToDoContext = createContext({
    todos:[  // act as global variable array with value which can be  accessed  by  any component
        {
            id:1,
            todo:"todo massage",
            completed:false,
        }  
    ],
    addTodo: (todo) =>{},   // just function initialisation .tell your are function but it will be defiend on app.jsx
    updateTodo: (id,todo)  => {},
    deleteTodo: (id) => {},
    toggleCompleteTodo: (id) => {},
})


export const UseTodo=()=>{
    return useContext(ToDoContext)
}


export const ToDoProvider  = ToDoContext.Provider    /// creating provider and assigning in new variable