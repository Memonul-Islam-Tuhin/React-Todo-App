import { useState } from "react";
import NewTodo from "./NewTodo";
import Todos from "./Todos";
import { v4 as uuidv4 } from "uuid";

import style from "./css/home.module.css";

const Home = () => {
  const [todos, setTodos] = useState([]);

  const handleNewTodo = (todo) => {
    setTodos((prevTodos) => {
      return [...prevTodos, { ...todo, id: uuidv4() }];
    });
  };

  const handleRemoveTodo = (id) => {
    setTodos((prevTodos) => {
      const filtered = prevTodos.filter((todo) => {
        return todo.id !== id;
      });

      return filtered;
    });
  };

  return (
    <div className={style.container}>
      <h1> Add List All Task In Todo</h1>
      <NewTodo onAddTodo={handleNewTodo} />
      {todos && <Todos todos={todos} handleRemoveTodo={handleRemoveTodo} />}

      <button className={style.btn} onClick={() => setTodos([])}>
        Clear All Task
      </button>
    </div>
  );
};

export default Home;
