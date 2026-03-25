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

    const deleteAllTasks = () => {
        console.log('Delete all tasks')
    }

    const deleteTask = (taskId) => {
        console.log(`Delete task Id: ${taskId}`)
    }

    const toggleTaskComplete = (taskId, isDone) => {
        console.log(`Task ${taskId} ${isDone ? 'completed': 'not completed'}`)
    }

    const filterTasks = (query) => {
        console.log(`Search: ${query}`)
    }

    const addTask = () => {
        console.log(`Task have been added!`)
    }


    return (
        <div className="todo">
            <h1 className="todo__title">ToDooshka</h1>
            <AddTaskForm
                addTask={addTask}
            />
            <SearchTaskForm
                onSearchInput={filterTasks}
            />
            <TodoInfo
                total={tasks.length}
                done={tasks.filter(({ isDone }) => isDone).length}
                onDeleteAllButtonClick={deleteAllTasks}
            />
            <TodoList
                tasks={tasks}
                onDeleteButtonClick={deleteTask}
                onTaskCompleteChange={toggleTaskComplete}
            />
        </div>
    )
}

export default Todo