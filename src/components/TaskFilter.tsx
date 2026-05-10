import { FilterType } from "@/types";

interface Props {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export default function TaskFilter({ filter, setFilter }: Props) {
  return (
    <div className="flex gap-2">
      <button
        className="rounded border border-gray-300 bg-white px-3 py-1 text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        disabled={filter === "all"}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        className="rounded border border-gray-300 bg-white px-3 py-1 text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        disabled={filter === "pending"}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>
      <button
        className="rounded border border-gray-300 bg-white px-3 py-1 text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        disabled={filter === "completed"}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
}
