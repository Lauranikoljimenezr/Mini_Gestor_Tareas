import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const TaskCreate = ({ onClose, asModal = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;

    const result = await dispatch(
      addTask({
        title: form.title.value,
        description: form.description.value,
        status: form.status.value,
      })
    );

    if (result.meta.requestStatus === "fulfilled") {
      if (asModal && onClose) {
        onClose();
      } else {
        navigate("/");
      }
    } else {
      setError("No se pudo crear la tarea");
    }
  };

  const content = (
    <form onSubmit={handleSubmit} className="card">
      <div className="modal-header">
        <h1 className="text-center">Nueva Tarea</h1>
        {asModal && (
          <button
            type="button"
            className="icon-btn"
            aria-label="Cerrar"
            onClick={onClose}
          >
            ×
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}
      <input name="title" placeholder="Titulo" required />

      <textarea name="description" placeholder="Descripcion" />

      <select name="status" defaultValue="pending">
        <option value="pending">Pendiente</option>
        <option value="in_progress">En progreso</option>
        <option value="done">Hecha</option>
      </select>

      <button className="btn-primary btn-center">Crear</button>
    </form>
  );

  if (!asModal) {
    return <div className="container">{content}</div>;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {content}
      </div>
    </div>
  );
};

export default TaskCreate;
