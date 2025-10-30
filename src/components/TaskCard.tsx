import type { Task } from "../types/taskTypes";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  return (
    <div className="card mb-3 p-3 shadow-sm">
      <h6 className="fw-bold">{task.title}</h6>
      <p className="text-muted">{task.description}</p>
      <div className="d-flex gap-2">
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={() => onEdit(task)}
        >
          ✏️
        </button>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => onDelete(task.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};
