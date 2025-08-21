import { useState, useRef, useEffect } from "react";
import { format } from "date-fns";

function formatRange(start: string, end: string) {
  if (!start || !end) return "Select range";
  const f = (d: string) => format(new Date(d), "MMM dd, yyyy");
  return `${f(start)} - ${f(end)}`;
}

export default function DateRangePicker({
  value,
  onChange,
}: {
  value: { startDate: string; endDate: string };
  onChange: (arg0: { startDate: string; endDate: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div ref={ref} className="relative w-fit">
      <button
        className="border bg-[#F7FAF5] px-4 py-2 rounded-lg text-gray-700 text-sm min-w-[250px] flex items-center shadow-sm transition"
        onClick={() => setOpen((v) => !v)}
        type="button"
      >
        {formatRange(value.startDate, value.endDate)}
        <span className="ml-auto pl-2 text-gray-400">▼</span>
      </button>
      {open && (
        <div className="absolute left-0 mt-2 p-4 bg-white rounded shadow-lg flex gap-2 z-50 flex-col min-w-[250px]">
          <label className="text-xs mb-1 text-[#2E3E48]">Start date
            <input
              type="date"
              className="block mt-1 border px-2 py-1 rounded text-xs"
              value={value.startDate}
              onChange={e => onChange({ ...value, startDate: e.target.value })}
              max={value.endDate}
            />
          </label>
          <label className="text-xs mb-1 text-[#2E3E48]">End date
            <input
              type="date"
              className="block mt-1 border px-2 py-1 rounded text-xs"
              value={value.endDate}
              onChange={e => onChange({ ...value, endDate: e.target.value })}
              min={value.startDate}
            />
          </label>
          <button
            className="mt-2 py-1 bg-green-600 text-white rounded text-xs"
            onClick={() => setOpen(false)}
            type="button"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}
