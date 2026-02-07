import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { editTask, fetchTasks } from "../redux/taskSlice";
import { useEffect, useState } from "react";

const TaskEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");

  const { tasks, loading } = useSelector((state) => state.tasks);
  const task = tasks.find((t) => t.id === Number(id));

  useEffect(() => {
    if (!tasks.length) {
      dispatch(fetchTasks());
    }
  }, [dispatch, tasks.length]);

  if (loading && !task) {
    return <p>Cargando...</p>;
  }

  if (!task) {
    return <p>Tarea no encontrada</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;

    const result = await dispatch(
      editTask({
        id,
        task: {
          title: form.title.value,
          description: form.description.value,
          status: form.status.value,
        },
      })
    );

    if (result.meta.requestStatus === "fulfilled") {
      navigate("/");
    } else {
      setError("No se pudo actualizar la tarea");
    }
  };

  return (
    <div className="container">
      <h1>Editar Tarea</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="card">
        <input name="title" defaultValue={task.title} required />

        <textarea name="description" defaultValue={task.description || ""} />

        <select name="status" defaultValue={task.status}>
          <option value="pending">Pendiente</option>
          <option value="in_progress">En progreso</option>
          <option value="done">Hecha</option>
        </select>

        <button className="btn-primary">Guardar</button>
      </form>
    </div>
  );
};

export default TaskEdit;
