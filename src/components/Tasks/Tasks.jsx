import { useEffect, useState , useMemo } from "react";
import "./Tasks.css";
import doHubLogowhite from "../../assets/Do Hub White.png";
import checkSound from "../../assets/check.mp3";
import { Link } from "react-router";
function Tasks(){
const [isDarkMode, setIsDarkMode] = useState(false);
const [task , setTask] = useState("");
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
const [filter, setFilter] = useState("all");
const [editingTaskId, setEditingTaskId] = useState(null);
const [editText, setEditText] = useState("");
const filteredTasks = tasks
  .filter(task => {
    if (filter === "completed") return task.isChecked;
    if (filter === "active") return !task.isChecked;
    return true;
  })
  .sort(
    (a, b) => Number(a.isChecked) - Number(b.isChecked)
  );
const completedTasks = useMemo(() => {
  return tasks.filter(task => task.isChecked).length;
},[tasks]) 


const progressPercentage =   tasks.length === 0
    ? 0 : Math.floor((completedTasks / tasks.length) * 100)
const incompleteTasks = tasks.filter(task => !task.isChecked).length;

const addTask = () => {
  if (task.trim().length === 0) {
    return;
  }

  setTasks((prevTasks) => [...prevTasks,{text:task , isChecked:false , id:Date.now()}]);
  setTask("");
};

const toggleTask = (task) => {
  if(!task.isChecked){
    const audio = new Audio(checkSound);
    audio.play();
  }
setTasks(prevTasks => prevTasks.map(currentTask => currentTask === task ? {...currentTask ,  isChecked:!currentTask.isChecked}:currentTask));
};


const deleteCompleted = () => {
  setTasks(prevTasks =>
    prevTasks.filter(task => !task.isChecked)
  );
};

const deleteTask = (id) => {
setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
}

const edittask = (id , text) => {
  setEditingTaskId(id);
  setEditText(text);
}

const saveTask = () => {
  setTasks(prevTasks =>
  prevTasks.map(task =>
    task.id === editingTaskId
      ? { ...task, text: editText }
      : task
  )
);

setEditingTaskId(null);
}
    return(
   <>
       <div className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite}alt="logo" />
        <Link to="/" className="side-bar-link" ><i className="fa-solid fa-home"></i>Home</Link>
        <Link to="/search" className="side-bar-link"><i className="fa-solid fa-search"></i> Search</Link>
        <Link to="/reels" className="side-bar-link"><i className="fa-solid fa-video"></i> Reels</Link>
        <Link to="/chats" className="side-bar-link" ><i className="fa-solid fa-message"></i> Chat</Link>
        <Link to="/notifications" className="side-bar-link "><i className="fa-solid fa-bell" /> Notifications</Link>
        <Link to="/tasks" className="side-bar-link active"> <i className="fa-solid fa-tasks"></i> Tasks</Link>
        <Link to="/profile" className="side-bar-link"><i className="fa-solid fa-user"></i> Profile</Link>
         <Link to="/settings" className="side-bar-link"><i className="fa-solid fa-gear"></i>Settings</Link>
        <div className="theme-toggle">
            <span>Dark Mode</span>
            <button
                type="button"
                className={`toggle-btn ${isDarkMode ? "on" : ""}`}
                onClick={() => setIsDarkMode(!isDarkMode)}
                aria-label="Toggle dark mode"
                aria-pressed={isDarkMode}
            >
                <span className="toggle-circle"></span>
            </button>
        </div>
       </div>
    <h1  className="title">Hello, User</h1>
    <p className="subtitle">
  Organize your tasks and get things done
</p>

<div className="progress-box">
    <h2 className="progress-heading">Your Day is {progressPercentage}% done keep going</h2>
    <p className="progress-para">{completedTasks} out of {tasks.length} tasks done. {progressPercentage === 100 ? "Congrats" : "You are on track!"} </p>
    <p className="percentage">{progressPercentage}%</p>
</div>

<div className="to-do-list">
    <h2 className="list-heading">Tasks</h2>
    <div className="input-container">
    <input value={task} onChange={(e) => setTask(e.target.value)} id="task-input" type="text" placeholder="What do you want to do?" />
    <button onClick={addTask} id="add-task-btn">Add Task+</button>
    </div>
<nav className="filter-nav">
    <button onClick={() => setFilter("all")} id="All" type="button" className="filter-btn" >All</button>
    <button onClick={() => setFilter("active")}  id="Active" className="filter-btn">Incomplete</button>
    <button onClick={() => setFilter("completed")} id="Completed" className="filter-btn" >Completed</button>
</nav>
<ul id="task-list">
  
<div id="controls">
  <div className="task-summary">
    <div className="status">
      <p>
        <i className="fa-solid fa-list-check"></i>
        Incomplete: <span id="task-count">{incompleteTasks}</span>
      </p>
    </div>

    <div className="complete-box">
      <p>
        <i className="fa-solid fa-check"></i>
        Completed: <span id="completed-count">{completedTasks}</span>
      </p>
    </div>
  </div>

  <button onClick={deleteCompleted} type="button" id="delete-complete-btn">
    <i className="fa-solid fa-trash"></i>
    Clear Completed
  </button>
</div>
{filteredTasks.map((task) => (
<li className="task-item" key={task.id}>
  <input
    onChange={() => toggleTask(task)}
    className="task-checkbox"
    type="checkbox"
    checked={task.isChecked}
  />

  {task.id === editingTaskId ? (
    <>
      <input
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        className="edit-input"
      />

      <button className="edit-btn" onClick={saveTask}>
        Save
      </button>
    </>
  ) : (
    <>
      <span className={`task-text ${task.isChecked ? "completed" : ""}`}>
        {task.text}
      </span>

      <button
        onClick={() => edittask(task.id, task.text)}
        className="edit-btn"
      >
        <i className="fa-solid fa-pencil"></i>
      </button>
    </>
  )}

  <button
    onClick={() => deleteTask(task.id)}
    className="delete-button"
  >
    <i className="fa-solid fa-trash"></i>
  </button>
</li>
))}
</ul>
</div>

        <nav className="nav-bar" aria-label="Main navigation">
          <Link to="/" className="nav-link-mobile" aria-label="Home">
            <i className="fa-solid fa-home"></i>
          </Link>
          <Link to="/search" className="nav-link-mobile" aria-label="Search">
            <i className="fa-solid fa-search"></i>
          </Link>
          <Link to="/reels" className="nav-link-mobile" aria-label="Reels">
            <i className="fa-solid fa-video"></i>
          </Link>
          <Link to="/settings"  className="nav-link-mobile" aria-label="Settings">
            <i className="fa-solid fa-gear"></i>
          </Link>
          <Link to="/tasks" className="nav-link-mobile active" aria-label="Tasks">
            <i className="fa-solid fa-tasks"></i>
          </Link>
          <Link to="/profile" className="nav-link-mobile" aria-label="Profile">
            <i className="fa-solid fa-user"></i>
          </Link>
        </nav>

</>
    )
}

export default Tasks;
