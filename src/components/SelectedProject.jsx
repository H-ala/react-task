import Tasks from "./Tasks.jsx";
import persianDate from "persian-date";

export default function selectedProject({
  project,
  selectedProjectId,
  onDelete,
  onAddTask,
  onDeleteTask,
  tasks,
}) {
  const pd = new persianDate(project.dueDate, "YYYY/MM/DD"); // ورودی شمسی
  const formattedDate = pd.format(" DD MMMM YYYY"); // خروجی: "1404 مهر 30"

  return (
    <div className="w-[35rem] mt-16">
      <header className="pb-4 mb-4 border-b-2 border-stone-300">
        <div className="flex items-center justify-between">
          <h1 className="md:text-3xl font-bold text-stone-600 mb-2 text-lg">
            {project.title}
          </h1>
          <button
            onClick={onDelete}
            className="text-stone-600 hover:text-stone-950 ml-5 text-sm"
          >
            حذف
          </button>
        </div>
        <p className="mb-4 text-stone-400 text-sm">{formattedDate}</p>
        <p className="text-stone-600 whitespace-pre-wrap text-sm">
          {project.description}
        </p>
      </header>
      <Tasks
        onAddTask={onAddTask}
        onDeleteTask={onDeleteTask}
        tasks={tasks}
        selectedProjectId={selectedProjectId}
      />
    </div>
  );
}
