import { useState, useEffect } from 'react';
import { Header } from './componenets/Header';
import { AddTask } from './componenets/AddTask';
import { ShowTask } from './componenets/ShowTask';
import './App.css';


function App() {
  const [tasklist, setTasklist] = useState(JSON.parse(localStorage.getItem("tasklist"))|| [])
  const [task, setTask] = useState({});

  useEffect(() => {
    localStorage.setItem("tasklist", JSON.stringify(tasklist))
  },[tasklist])

  return (
    <div className="App">
      <Header/>
      <AddTask 
      tasklist={tasklist} 
      setTasklist={setTasklist}
      task = {task}
      setTask = {setTask}
      />
      <ShowTask 
      tasklist={tasklist} 
      setTasklist={setTasklist}
      task = {task}
      setTask = {setTask}
      />

    </div>
  );
}

export default App;
