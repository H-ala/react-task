import NewTask from "./NewTask.jsx";

export default function Tasks({
  tasks,
  selectedProjectId,
  onAddTask,
  onDeleteTask,
}) {
  tasks = tasks.filter((task) => task.projectId === selectedProjectId);

  return (
    <section>
      <h2 className="text-xl md:text-2xl font-bold text-stone-700 mb-4">فعالیت ها</h2>
      <NewTask onAddTask={onAddTask} />
      {tasks.length === 0 && (
        <p className="text-stone-800 my-4">این پروژه هنوز هیچ فعالیتی ندارد.</p>
      )}
      {tasks.length > 0 && (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {tasks.map((task) => {
            return (
              <li key={task.id} className="flex justify-between my-4 text-sm">
                <span>{task.text}</span>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="text-stone-700 hover:text-red-500 text-sm"
                >
                  پاکسازی
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
