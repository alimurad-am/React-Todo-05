import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
 const [error, setError] = useState("");

  function addToDo(event) {
    event.preventDefault();
    const todo = event.target.children[0].value;    
    
    if(todo.trim()===""){
        setError("Please enter a task")
        return
    }
    setError("")
    setTodos([...todos, todo]);
    event.target.children[0].value=""

  }

  return (
    <>

    <div className="main-container">
      <h1>Todo App</h1>
      <form onSubmit={addToDo} className="form-container">
        <input type="text" placeholder="add your task" />
        <button>Submit</button>

        <div className="result-div">
        <ul>
          {todos.map((element, index) => {
            return <li key={index}>{element}</li>;
          })}
        </ul>
        </div>
      </form>
      </div>
      
    </>
  );
}

export default App;
