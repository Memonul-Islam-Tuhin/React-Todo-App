import { useState } from "react";

import style from "./css/newtodo.module.css";

const NewTodo = (props) => {
  const [todo, setTodo] = useState({ title: "", description: "" });
  const { title, description } = todo;

  const handleChange = (event) => {
    const TodoName = event.target.name;
    setTodo((oldTodo) => {
      return { ...oldTodo, [TodoName]: event.target.value };
    });
  };

  const handleOnSubmit = (event) => {
    event.preventDefault();
    props.onAddTodo(todo);
    setTodo({
      title: "",
      description: "",
    });
  };

  return (
    <form onSubmit={handleOnSubmit} className={style.form}>
      <div className={style["form-field"]}>
        <label htmlFor="title">Title :</label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={handleChange}
          required
        />
      </div>
      <div className={style["form-field"]}>
        <label htmlFor="description">Description :</label>
        <textarea
          name="description"
          id="description"
          value={description}
          onChange={handleChange}
          required
        ></textarea>
      </div>
      <button className={style.btn} type="submit">
        Add Task
      </button>
    </form>
  );
};

export default NewTodo;
