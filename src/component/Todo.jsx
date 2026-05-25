import style from "./css/todo.module.css";

const Todo = (props) => {
  const { title, description } = props.todo;
  const { id } = props;

  const handleClick = (id) => {
    props.handleRemoveTodo(id);
  };

  return (
    <article className={style.todo}>
      <div>
        <p>{id}</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div>
        <button className={style.btn} onClick={() => handleClick(id)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default Todo;
