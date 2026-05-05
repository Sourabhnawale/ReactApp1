import { useState } from "react"

export default function P11Todo (){

    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const addTask = () => {
        if(input.trim() === '')
            return
        setTasks([...tasks, { id: Date.now(), text:input}])
        setInput('')
    }

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id))
    }

    return (
        <div style={{width:'300px',backgroundColor:'#eaeaea', margin:'auto', minHeight:'300px'}}>
            <h1 style={{textAlign:'center'}}>ToDo Manager</h1>
            <div style={{textAlign:'center'}}>
                <input 
                type="text" 
                placeholder="Enter Task"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                />
                <button onClick={addTask}>Add Task</button>
            </div>
            <ul>
                {
                    tasks.map((task) => (
                        <li key={task.id}>
                           <span>{task.text}</span> &nbsp;
                           <button onClick={()=> deleteTask(task.id)}> &times; </button>
                        </li>
                    ))
                }
            </ul>
        </div>
    )

}