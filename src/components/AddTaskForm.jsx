import Field from "./Field.jsx";
import Button from "./Button.jsx";

const AddTaskForm = () => {
    return (
        <form className="todo__form">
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