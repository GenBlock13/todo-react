import {memo} from "react";
import TodoItem from "./TodoItem.jsx";

const TodoList = (props) => {
    const {
        tasks = [],
        filteredTasks: filteredTasks,
        onDeleteButtonClick,
        onTaskCompleteChange,
        firstIncompleteTaskRef,
        firstIncompleteTaskId,
    } = props

    const hasTasks = tasks.length > 0
    const isEmptyFilteredTasks = filteredTasks?.length === 0

    if (!hasTasks) {
        return <div className="todo__empty-message">No task yet</div>
    }

    if (hasTasks && isEmptyFilteredTasks) {
        return <div className="todo__empty-message">Task not founded</div>
    }

    return (<ul className="todo__list">
            {(filteredTasks ?? tasks).map((task) => (<TodoItem
                    className="todo__item"
                    key={task.id}
                    ref={task.id === firstIncompleteTaskId ? firstIncompleteTaskRef : null}
                    onDeleteTaskButtonClick={onDeleteButtonClick}
                    onTaskCompleteChange={onTaskCompleteChange}
                    {...task}
                />))}
        </ul>)
}

export default memo(TodoList)