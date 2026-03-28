import {useState, useEffect, useRef, useCallback, useMemo} from "react";
import AddTaskForm from "./AddTaskForm.jsx";
import SearchTaskForm from "./SearchTaskForm.jsx";
import TodoInfo from "./TodoInfo.jsx";
import TodoList from "./TodoList.jsx";
import Button from "./Button.jsx";

const Todo = () => {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks')

        if (savedTasks) {
            return JSON.parse(savedTasks)
        }

        return [{id: 'task-1', title: 'Купить молоко', isDone: false}, {
            id: 'task-2', title: 'Купить пивасик', isDone: true
        }, {id: 'task-3', title: 'Купить сухарики', isDone: false},]
    })

    const [newTaskTitle, setNewTaskTitle] = useState('')

    const [searchQuery, setSearchQuery] = useState('')

    const newTaskInputRef = useRef(null)

    const firstIncompleteTaskRef = useRef(null)
    const firstIncompleteTaskId = tasks.find(({isDone}) => !isDone)?.id

    const deleteAllTasks = useCallback(() => {
        const isConfirmed = confirm('Are you sure?')

        if (isConfirmed) {
            setTasks([])
        }
    }, [])

    const deleteTask = useCallback((taskId) => {
        setTasks(tasks.filter((task) => task.id !== taskId))
    }, [tasks])

    const toggleTaskComplete = useCallback(
        (taskId, isDone) => {
            console.log(`Task ${taskId} ${isDone ? 'completed' : 'not completed'}`)
            setTasks(tasks.map((task) => {
                if (task.id === taskId) {
                    return {...task, isDone}
                }

                return task
            }))
        }, [tasks]
    )

    const addTask = useCallback(
        () => {
            if (newTaskTitle.trim().length > 0) {
                const newTask = {
                    id: crypto?.randomUUID() ?? Date.now().toString(), title: newTaskTitle, isDone: false,
                }

                setTasks((prevTasks) => [...prevTasks, newTask])
                setNewTaskTitle('')
                setSearchQuery('')
                newTaskInputRef.current.focus()
            }
        }, [newTaskTitle]
    )

    useEffect(() => {
        console.log('Save data to storage')
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks]);

    useEffect(() => {
        newTaskInputRef.current.focus()
    }, []);



    const filteredTasks = useMemo(
        () => {
            const clearSearchQUery = searchQuery.trim().toLowerCase()
            return clearSearchQUery.length > 0
                ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQUery))
                : null
        },[searchQuery, tasks]
    )

    const doneTasks = useMemo(
        () => {
            return tasks.filter(({ isDone }) => isDone).length
        }, [tasks]
    )

    return <div className="todo">
        <h1 className="todo__title">ToDooshka</h1>
        <AddTaskForm
            addTask={addTask}
            newTaskTitle={newTaskTitle}
            setNewTaskTitle={setNewTaskTitle}
            newTaskInputRef={newTaskInputRef}
        />
        <SearchTaskForm
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
        />
        <TodoInfo
            total={tasks.length}
            done={doneTasks}
            onDeleteAllButtonClick={deleteAllTasks}
        />
        <Button onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}>
            Show incomplete task
        </Button>

        <TodoList
            tasks={tasks}
            filteredTasks={filteredTasks}
            firstIncompleteTaskRef={firstIncompleteTaskRef}
            firstIncompleteTaskId={firstIncompleteTaskId}
            onDeleteButtonClick={deleteTask}
            onTaskCompleteChange={toggleTaskComplete}
        />
    </div>
}

export default Todo