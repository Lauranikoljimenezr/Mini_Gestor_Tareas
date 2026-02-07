export default function TaskCard({ task, onEdit }) {
  return (
    <div className="card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span>{task.status}</span>
      <button onClick={() => onEdit(task.id)}>Editar</button>
    </div>
  );
}
