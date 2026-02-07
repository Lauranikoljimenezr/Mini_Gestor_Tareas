import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, setFilter } from "../redux/taskSlice";
import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { deleteTask } from "../api/taskApi";
import { removeTask } from "../redux/taskSlice";
import { useState } from "react";
import TaskCreate from "./TaskCreate";

const TaskList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tasks, filter, loading, error } = useSelector((state) => state.tasks);
  const { user } = useSelector((state) => state.auth);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const statusLabels = {
    pending: "Pendiente",
    in_progress: "En progreso",
    done: "Hecha",
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    dispatch(removeTask(id));
  };

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="header">
        <div className="title-block">
          <h1 className="text-center">Gestor de Tareas</h1>
          {user && <p className="muted text-center">Hola, {user.name}</p>}
        </div>
        <button className="btn-secondary" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </div>

      <div className="toolbar">
        <button className="btn-primary" onClick={() => setShowCreate(true)}>
          + Nueva tarea
        </button>
        <select
          value={filter}
          onChange={(e) => dispatch(setFilter(e.target.value))}
        >
          <option value="all">Todas</option>
          <option value="pending">Pendientes</option>
          <option value="in_progress">En progreso</option>
          <option value="done">Hechas</option>
        </select>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Tarea</th>
              <th>Estado</th>
              <th>Descripcion</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 && !loading && !error ? (
              <tr>
                <td colSpan={4} className="muted text-center">
                  No hay tareas para mostrar.
                </td>
              </tr>
            ) : (
              filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div className="task-title">{task.title}</div>
                  </td>
                  <td>
                    <span className={`badge ${task.status}`}>
                      {statusLabels[task.status] || task.status}
                    </span>
                  </td>
                  <td>
                    <div className="task-desc">
                      {task.description || "-"}
                    </div>
                  </td>
                  <td>
                    <div className="task-actions">
                      <button onClick={() => navigate(`/edit/${task.id}`)}>
                        Editar
                      </button>
                      <button className="danger" onClick={() => handleDelete(task.id)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showCreate && (
        <TaskCreate asModal onClose={() => setShowCreate(false)} />
      )}
    </div>
  );
};

export default TaskList;
