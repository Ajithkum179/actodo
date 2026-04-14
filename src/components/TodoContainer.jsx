import { useState } from "react"
import AddTodoForm from "./AddTodoFom"
import TodoList from "./TodoList"
function TodoContainer() 
{
     const [activityArr, setActivityArr] = useState([
        {
            id: 1,
            activity: "Go for a walk"
        },
        {
            id: 2,
            activity: "it is a number"
        },
        {
            id: 3,
            activity: "i am good"
        }
    ])

    return (
        <div>

            <div className="flex gap-5 flex-wrap">
                <AddTodoForm activityArr={activityArr} setActivityArr={setActivityArr} />
                <TodoList activityArr={activityArr} setActivityArr={setActivityArr}/>
            </div>

        </div>
    )
}
export default TodoContainer