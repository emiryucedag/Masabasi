type Props<T> = { legend: string; value: T; options: [T, string][]; onChange: (value: T) => void }

export function Choice<T extends string | boolean>({ legend, value, options, onChange }: Props<T>) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div>
        {options.map(([option, label]) => (
          <button type="button" key={label} aria-pressed={value === option} onClick={() => onChange(option)}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
