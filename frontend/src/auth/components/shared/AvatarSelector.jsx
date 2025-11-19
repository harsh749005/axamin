/**
 * AvatarSelector Component
 * Allows user to select from predefined avatar options
 */

import { Check } from "lucide-react";

const AvatarSelector = ({ selected, onSelect, options }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Choose Your Avatar
      </label>
      <div className="grid grid-cols-3 gap-4">
        {options.map((avatar) => (
          <button
            key={avatar.id}
            type="button"
            onClick={() => onSelect(avatar.id)}
            aria-label={`Select avatar ${avatar.label}`}
            aria-pressed={selected === avatar.id}
            className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
              selected === avatar.id
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <div className="text-4xl mb-2" role="img">
              {avatar.emoji}
            </div>
            <div className="text-xs text-gray-600">{avatar.label}</div>
            {selected === avatar.id && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AvatarSelector;
