const handleAddTodo = (e, todo, setTodo, todos, setTodos, navigate, updateMode) => {
  e.preventDefault(); //  stop page to refresh
  // get all the perivous todo from local storage and append users new todo the same
  let newList = [...todos]; // start with current todos
  if (updateMode) {
    // if true -> select the current todo
    newList = todos.map((t) => (t.id == todo.id ? todo : t));
  } else {
    //else -> get the todos (new-todo)
    newList = [...todos, { ...todo, id: Date.now() }];
  }

  // update state variable with updated list of todos
  setTodos(newList);
  // load in local storage
  localStorage.setItem("todos", JSON.stringify(newList));
  //empty the input field
  setTodo({
    title: "",
    description: "",
    dateTime: "",
  });

  //redirect to list component
 navigate("./list")
};
const handleEdit = (todo, setTodo, setCurrentId, setUpdateMode) => {
  console.log(todo)
  setCurrentId(todo.id);
  setUpdateMode(true);
  setTodo({
    id: todo.id,
    title: todo.title,
    description: todo.description,
    dateTime: todo.dateTime,
  });
};

const handleDelete = (id, todos, setTodos) => {
  console.log("inside function");

  const newList = todos.filter((todo) => todo.id != id);
  setTodos(newList);
  localStorage.setItem("todos", JSON.stringify(newList));
};

export { handleAddTodo, handleDelete, handleEdit };
