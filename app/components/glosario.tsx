import { STATE_COLORS, STATE_NAMES } from "../constants";

export default function Glosario() {
  return (
    <section>
      <div className="flex items-center justify-end gap-3 flex-wrap">
        {Object.entries(STATE_NAMES).map(([key, name]) => (
          <div
            key={key}
            className="flex items-center gap-1.5 text-xs font-medium"
          >
            <div className={`w-4 h-4 rounded ${STATE_COLORS[key]}`} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
