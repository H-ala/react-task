// export default function Input({ label, textarea, ...props }) {
//   const classes =
//     "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";

//   return (
//     <p className="flex flex-col gap-1 my-4">
//       <label className="text-sm font-bold uppercase text-stone-500">
//         {label}
//       </label>
//       {textarea ? (
//         <textarea className={classes} {...props} />
//       ) : (
//         <input className={classes} {...props} />
//       )}
//     </p>
//   );
// }
import { useState } from "react";
import persianDate from "persian-date";

export default function Input({ label, textarea, jalali, ...props }) {
  const [value, setValue] = useState("");

  const classes =
    "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const setTodayJalali = () => {
    if (!jalali) return;

    const pd = new persianDate();
    const formatted = pd.format("YYYY/MM/DD");
    setValue(formatted);
  };

  return (
    <p className="flex flex-col gap-1 my-4">
      <label className="text-sm font-bold uppercase text-stone-500">
        {label}
      </label>

      {textarea ? (
        <textarea className={classes} {...props} />
      ) : (
        <div className="flex gap-2">
          <input
            className={classes}
            value={value}
            onChange={handleChange} // این اجازه تایپ دستی میده
            placeholder={jalali ? "انتخاب تاریخ" : ""}
            {...props}
          />
          {jalali && (
            <button
              type="button"
              className="px-2 bg-stone-300 rounded-sm"
              onClick={setTodayJalali} // این تاریخ امروز شمسی میذاره
            >
              امروز
            </button>
          )}
        </div>
      )}
    </p>
  );
}

