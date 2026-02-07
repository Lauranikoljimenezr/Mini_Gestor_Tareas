export default function TaskFilter({ setFilter }) {
  return (
    <select onChange={(e) => setFilter(e.target.value)}>
      <option value="">Todas</option>
      <option value="Pendiente">Pendiente</option>
      <option value="Completada">Completada</option>
    </select>
  );
}
