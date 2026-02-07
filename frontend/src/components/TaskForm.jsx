import { useState } from "react";

export default function TaskForm({ onSubmit, initialData }) {
  const [task, setTask] = useState(
    initialData || { title: "", description: "", status: "Pendiente" }
  );

  const handleChange = (e) =>
    setTask({ ...task, [e.target.name]: e.target.value });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      onSubmit(task);
    }}>
      <input
        name="title"
        placeholder="Título"
        value={task.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Descripción"
        value={task.description}
        onChange={handleChange}
      />
      <select
        name="status"
        value={task.status}
        onChange={handleChange}
      >
        <option>Pendiente</option>
        <option>Completada</option>
      </select>
      <button>Guardar</button>
    </form>
  );
}
