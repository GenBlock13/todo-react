import Field from "./Field.jsx";
import Button from "./Button.jsx";

const AddTaskForm = (props) => {
    const {
        addTask,
    } = props

    const onSubmit = (event) => {
        event.preventDefault()
        addTask()
    }

    return (
        <form className="todo__form" onSubmit={onSubmit}>
            <Field
                className={"todo__form"}
                label={"New task"}
                id={"new-task"}
            />
            <Button type="submit">
                Plus
            </Button>
        </form>
    )
}
export default AddTaskForm