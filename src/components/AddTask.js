import { useState } from "react";
import "./AddTask.css";

export const AddTask = ({tasks, setTasks}) => {
    const [taskValue, setTaskValue] = useState("");
    const [progress, setProgress] = useState(false);

    const handleChange = (event) => {
        setTaskValue(event.target.value);
    }

    const handleReset = () => {
        setTaskValue("");
        setProgress(false);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const task = {
            id: Math.floor(Math.random() * 10000),
            name: taskValue,
            completed: Boolean(progress)
        }
        console.log(task)

        setTasks([...tasks, task]); // ajoute la tâche au parent
        setTaskValue("");
        setProgress(false);
    }

  return (
    <section className="addtask">
        <form onSubmit={handleSubmit}>
            <input onChange={handleChange} type="text" name="task" id="task" placeholder="Nom du client" autoComplete="off" value={taskValue} />
            <select onChange={(event) => setProgress(event.target.value)} value={progress}>
                <option value="false">Prospect</option>
                <option value="true">Client </option>
            </select>
            <span onClick={handleReset} className="reset">Réinitialiser</span>
            <button type="submit">Ajouter un client</button>
        </form>
        {/* <p>{taskValue}</p> */}
    </section>
  )
}