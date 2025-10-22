import Input from "./Input.jsx";
import { useRef } from "react";
import Modal from "./Modal.jsx";

export default function NewProject({ onAdd, onCancel }) {
  const modal = useRef();
  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  function handleSave() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDueDate = dueDate.current.value;

    if (
      !enteredTitle.trim() ||
      !enteredDescription.trim() ||
      !enteredDueDate.trim()
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate,
    });
  }

  return (
    <>
      <Modal ref={modal} buttonCaption="Okay">
        <h2 className="text-xl font-bold text-stone-700 my-4">
          ورودی نامعتبر است
        </h2>
        <p className="text-stone-600 mb-4">هیج مقداری وارد نشده است.</p>
        <p className="text-stone-600 mb-4">
          لطفاً مطمئن شوید که برای هر فیلد ورودی، مقدار معتبری ارائه می‌دهید.
        </p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center gap-4 my-4">
          <li>
            <button
              onClick={onCancel}
              className="text-stone-800 hover:text-stone-950"
            >
              کنسل
            </button>
          </li>
          <li>
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
            >
              ذخیره
            </button>
          </li>
        </menu>
        <div className="ml-5">
          <Input type="text" ref={title} label="اسم" />
          <Input ref={description} label="توضیحات" textarea />
          {/* <Input type="date" ref={dueDate} label="تاریخ تحویل" /> */}
          <Input label="تاریخ تحویل" jalali ref={dueDate} />
        </div>
      </div>
    </>
  );
}
