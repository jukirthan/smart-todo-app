import { Task } from "@/types";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center gap-3 rounded border border-gray-200 bg-white p-3">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="h-4 w-4 accent-gray-700"
      />
      <span className="flex-1 text-gray-800">{task.completed ? <s className="text-gray-500">{task.title}</s> : task.title}</span>
      <small className="text-xs text-gray-500">{new Date(task.createdAt).toLocaleString()}</small>
      <button
        className="rounded border border-gray-300 px-2 py-1 text-gray-700 hover:bg-gray-100"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}
