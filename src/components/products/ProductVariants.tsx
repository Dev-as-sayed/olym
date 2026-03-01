"use client";

import { useState } from "react";
import { Plus, X, GripVertical } from "lucide-react";

interface ProductVariantsProps {
  specifications: Record<string, string>;
  onChange: (specifications: Record<string, string>) => void;
  disabled?: boolean;
}

export default function ProductVariants({
  specifications,
  onChange,
  disabled = false,
}: ProductVariantsProps) {
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");

  const addSpecification = () => {
    if (newKey.trim() && newValue.trim() && !disabled) {
      onChange({
        ...specifications,
        [newKey.trim()]: newValue.trim(),
      });
      setNewKey("");
      setNewValue("");
    }
  };

  const removeSpecification = (key: string) => {
    if (disabled) return;
    const newSpecs = { ...specifications };
    delete newSpecs[key];
    onChange(newSpecs);
  };

  const updateSpecification = (
    oldKey: string,
    newKey: string,
    value: string
  ) => {
    if (disabled) return;
    const newSpecs = { ...specifications };
    delete newSpecs[oldKey];
    newSpecs[newKey] = value;
    onChange(newSpecs);
  };

  return (
    <div className="space-y-4">
      {/* Specifications List */}
      {Object.entries(specifications).length > 0 ? (
        <div className="space-y-2">
          {Object.entries(specifications).map(([key, value]) => (
            <div
              key={key}
              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl group"
            >
              <div className="cursor-move text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <GripVertical size={16} />
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={key}
                  onChange={(e) =>
                    updateSpecification(key, e.target.value, value)
                  }
                  className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  disabled={disabled}
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) =>
                    updateSpecification(key, key, e.target.value)
                  }
                  className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  disabled={disabled}
                />
              </div>
              <button
                type="button"
                onClick={() => removeSpecification(key)}
                disabled={disabled}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <p className="text-gray-500 dark:text-gray-400">
            No specifications added yet
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Add specifications like color, size, material, etc.
          </p>
        </div>
      )}

      {/* Add Specification Form */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Add New Specification
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
              Key (e.g., Color, Size)
            </label>
            <input
              type="text"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              placeholder="Enter specification name"
              className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={disabled}
              onKeyDown={(e) => e.key === "Enter" && addSpecification()}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
              Value (e.g., Red, Large)
            </label>
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Enter specification value"
              className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={disabled}
              onKeyDown={(e) => e.key === "Enter" && addSpecification()}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={addSpecification}
          disabled={disabled || !newKey.trim() || !newValue.trim()}
          className="w-full sm:w-auto px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          Add Specification
        </button>
      </div>

      {/* Preset Specifications */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Quick Add
        </h4>
        <div className="flex flex-wrap gap-2">
          {["Color", "Size", "Material", "Weight", "Dimensions"].map(
            (preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  if (!disabled) {
                    setNewKey(preset);
                    setNewValue("");
                  }
                }}
                disabled={disabled}
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm disabled:opacity-50"
              >
                {preset}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
