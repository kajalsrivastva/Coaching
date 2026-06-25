"use client";
import { useState, useRef, useEffect } from "react";
import { X, ChevronDown, Check, Plus } from "lucide-react";

interface MultiSelectDropdownProps {
  tags: string[];
  setTags: (tags: string[]) => void;
  placeholder: string;
  suggestions: string[];
}

export default function MultiSelectDropdown({ tags, setTags, placeholder, suggestions }: MultiSelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState<string[]>(suggestions);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newOptions = new Set([...suggestions, ...options, ...tags]);
    setOptions(Array.from(newOptions));
  }, [suggestions, tags]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddNew = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !options.includes(trimmed)) {
      setOptions([...options, trimmed]);
      setTags([...tags, trimmed]);
      setInputValue("");
    }
  };

  const removeTag = (tag: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTags(tags.filter((t) => t !== tag));
  };

  const filteredOptions = options.filter(opt => opt.toLowerCase().includes(inputValue.toLowerCase()));
  const exactMatchExists = options.some(opt => opt.toLowerCase() === inputValue.trim().toLowerCase());

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div 
        className={`min-h-[46px] w-full border ${isOpen ? 'border-primary ring-2 ring-primary/20' : 'border-gray-200'} rounded-xl px-3 py-2 bg-white flex flex-wrap gap-2 items-center cursor-text transition-all shadow-sm`}
        onClick={() => setIsOpen(true)}
      >
        {tags.map((t) => (
          <span key={t} className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1.5 animate-in zoom-in duration-200">
            {t}
            <X size={12} className="cursor-pointer hover:text-red-500 transition-colors" onClick={(e) => removeTag(t, e)} />
          </span>
        ))}
        <div className="flex-1 min-w-[120px] flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                if (inputValue.trim() && !exactMatchExists) {
                  handleAddNew();
                } else if (exactMatchExists && !tags.includes(inputValue.trim())) {
                   setTags([...tags, inputValue.trim()]);
                   setInputValue("");
                }
              }
            }}
            placeholder={tags.length === 0 ? placeholder : ""}
            className="w-full bg-transparent focus:outline-none text-sm text-gray-800"
          />
        </div>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-2xl max-h-64 overflow-y-auto animate-in fade-in slide-in-from-top-2">
          <div className="p-2 flex flex-col gap-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = tags.includes(opt);
                return (
                  <label 
                    key={opt} 
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
                  >
                    <div className="relative flex items-center">
                      <input 
                        type="checkbox" 
                        checked={isSelected}
                        onChange={() => {
                          if (isSelected) {
                            setTags(tags.filter(t => t !== opt));
                          } else {
                            setTags([...tags, opt]);
                          }
                        }}
                        className="peer w-5 h-5 opacity-0 absolute cursor-pointer"
                      />
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors pointer-events-none ${isSelected ? 'bg-primary border-primary text-white' : 'border-gray-300 group-hover:border-primary'}`}>
                        {isSelected && <Check size={14} strokeWidth={3} />}
                      </div>
                    </div>
                    <span className={`text-sm ${isSelected ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>{opt}</span>
                  </label>
                );
              })
            ) : (
              <div className="px-3 py-3 text-sm text-gray-500 italic text-center bg-gray-50 rounded-lg">No matching options found.</div>
            )}
            
            {inputValue.trim() && !exactMatchExists && (
              <button 
                type="button"
                onClick={handleAddNew}
                className="flex items-center gap-3 px-3 py-2.5 mt-1 rounded-lg text-sm font-bold text-primary bg-primary/5 hover:bg-primary/10 transition-colors text-left w-full"
              >
                <div className="w-5 h-5 rounded bg-primary text-white flex items-center justify-center shrink-0">
                  <Plus size={14} strokeWidth={3} />
                </div>
                Add new option "{inputValue.trim()}"
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
