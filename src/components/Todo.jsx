import AddTaskForm from "./AddTaskForm.jsx";
import SearchTaskForm from "./SearchTaskForm.jsx";
import TodoInfo from "./TodoInfo.jsx";
import TodoList from "./TodoList.jsx";
import Button from "./Button.jsx";
import {TasksContext} from "../context/TasksContext.jsx";
import {useContext} from "react";

const Todo = () => {
    const { firstIncompleteTaskRef } = useContext(TasksContext)

    return (
        <div className="todo">
            <h1 className="todo__title">ToDooshka</h1>
            <AddTaskForm/>
            <SearchTaskForm/>
            <TodoInfo/>
            <Button onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}>
                Show incomplete task
            </Button>
            <TodoList/>
        </div>
    )
}

export default Todo