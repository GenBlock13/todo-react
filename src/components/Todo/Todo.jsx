import AddTaskForm from "../AddTAskForm/AddTaskForm.jsx";
import SearchTaskForm from "../SearchTaskForm/SearchTaskForm.jsx";
import TodoInfo from "../TodoInfo/TodoInfo.jsx";
import TodoList from "../TodoList/TodoList.jsx";
import Button from "../Button/Button.jsx";
import {TasksContext} from "../../context/TasksContext.jsx";
import {useContext} from "react";
import styles from './Todo.module.scss'

const Todo = () => {
    const { firstIncompleteTaskRef } = useContext(TasksContext)

    return (
        <div className={styles.todo}>
            <h1 className={styles.title}>ToDooshka</h1>
            <AddTaskForm styles={styles}/>
            <SearchTaskForm styles={styles}/>
            <TodoInfo styles={styles}/>
            <Button onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}>
                Show incomplete task
            </Button>
            <TodoList styles={styles}/>
        </div>
    )
}

export default Todo