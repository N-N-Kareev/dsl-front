import { ActionScope } from "../models/types";

interface Props {
  onSelect: (scope: ActionScope) => void;
}

export const ActionScopeSection: React.FC<Props> = ({ onSelect }) => {
  return (
    <div>
      {/* >>>>>>action scope */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button
          className="px-4 py-2 rounded bg-blue-600 text-white"
          onClick={() => onSelect("SESSION")}
        >
          Session Connect
        </button>

        <button
          className="px-4 py-2 rounded bg-blue-600 text-white"
          onClick={() => onSelect("GLOBAL")}
        >
          Interface Connect
        </button>
      </div>
    </div>
  );
};
