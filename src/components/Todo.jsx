import AddTaskForm from "./AddTaskForm.jsx";
import SearchTaskForm from "./SearchTaskForm.jsx";
import TodoInfo from "./TodoInfo.jsx";
import TodoList from "./TodoList.jsx";

const Todo = () => {
    const tasks = [
        {id: 'task-1', title: 'Купить молоко', isDone: false},
        {id: 'task-2', title: 'Купить пивасик', isDone: true},
        {id: 'task-3', title: 'Купить сухарики', isDone: false},
    ]
    return (
        <div className="todo">
            <h1 className="todo__title">ToDooshka</h1>
            <AddTaskForm/>
            <SearchTaskForm/>
            <TodoInfo
                total={tasks.length}
                done={tasks.filter(({ isDone }) => isDone).length}
            />
            <TodoList tasks={tasks}/>
        </div>
    )
}

export default Todo