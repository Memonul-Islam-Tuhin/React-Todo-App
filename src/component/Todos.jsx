import Todo from "./Todo";

import style from "./css/todos.module.css";

const Todos = (props) => {
  return (
    <section className={style.todos}>
      {props.todos.map((todo) => (
        <Todo
          todo={todo}
          key={todo.id}
          id={todo.id}
          handleRemoveTodo={props.handleRemoveTodo}
        />
      ))}
    </section>
  );
};

export default Todos;
