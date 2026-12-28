import type { ComponentProps } from "react";

const control =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function Field({ label, id, ...props }: { label: string; id: string } & ComponentProps<"input">) {
  return (
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">
      {label}
      <input id={id} name={id} className={control} {...props} />
    </label>
  );
}

export function TextArea({ label, id, ...props }: { label: string; id: string } & ComponentProps<"textarea">) {
  return (
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">
      {label}
      <textarea id={id} name={id} className={control} {...props} />
    </label>
  );
}

export function Select({
  label,
  id,
  options,
  ...props
}: { label: string; id: string; options: { value: string; label: string }[] } & ComponentProps<"select">) {
  return (
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">
      {label}
      <select id={id} name={id} className={control} {...props}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
