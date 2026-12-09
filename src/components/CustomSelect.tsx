"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface CustomSelectProps {
  id?: string;
  label: string;
  hideLabel?: boolean;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
  compact?: boolean;
}

export function CustomSelect({
  id,
  label,
  hideLabel = false,
  value,
  options,
  onChange,
  className = "",
  compact = false,
}: CustomSelectProps) {
  const autoId = useId();
  const triggerId = id ?? `select-${autoId}`;
  const listboxId = `${triggerId}-listbox`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  const selectedOption =
    options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const idx = options.findIndex((o) => o.value === value);
    if (idx >= 0) setActiveIndex(idx);
  }, [value, options]);

  useEffect(() => {
    if (!open || !listboxRef.current) return;
    const item = listboxRef.current.children[activeIndex] as HTMLElement | undefined;
    item?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open && options[activeIndex]) {
        onChange(options[activeIndex].value);
        setOpen(false);
      } else {
        setOpen(true);
      }
    } else if ((e.key === "Escape" || e.key === "Tab") && open) {
      if (e.key === "Escape") e.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <label
        htmlFor={triggerId}
        className={
          hideLabel
            ? "sr-only"
            : "block text-[13px] font-medium mb-1.5"
        }
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </label>

      <button
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open ? `${triggerId}-opt-${activeIndex}` : undefined
        }
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`w-full ${
          compact ? "h-9 px-3 text-[12px]" : "h-11 px-3.5 text-[14px]"
        } rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer transition-colors duration-150`}
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: open ? "var(--accent)" : "var(--border-strong)",
          color: "var(--text-primary)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <span className="flex items-center gap-2 min-w-0 truncate">
          <span className="truncate font-medium">{selectedOption?.label}</span>
          {selectedOption?.meta && (
            <span
              className="text-[11px] font-mono-num px-1.5 py-0.5 rounded shrink-0"
              style={{
                backgroundColor: "var(--bg-page)",
                color: "var(--text-muted)",
              }}
            >
              {selectedOption.meta}
            </span>
          )}
        </span>
        <ChevronDown
          size={compact ? 14 : 16}
          strokeWidth={1.75}
          className="shrink-0 transition-transform duration-150"
          style={{
            color: "var(--text-muted)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {open && (
        <ul
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute z-40 left-0 right-0 mt-1.5 max-h-60 overflow-y-auto rounded-xl border p-1.5 space-y-0.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-strong)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === activeIndex;
            return (
              <li
                key={opt.value}
                id={`${triggerId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full ${
                  compact ? "min-h-[36px] px-2.5 text-[12px]" : "min-h-[42px] px-3 text-[13.5px]"
                } rounded-lg flex items-center justify-between gap-2 cursor-pointer transition-colors duration-100`}
                style={{
                  backgroundColor: isHighlighted
                    ? "var(--bg-page)"
                    : "transparent",
                  color: "var(--text-primary)",
                }}
              >
                <span className="flex items-center gap-2 min-w-0 truncate">
                  <span className="truncate font-medium">{opt.label}</span>
                  {opt.meta && (
                    <span
                      className="text-[11px] font-mono-num shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {opt.meta}
                    </span>
                  )}
                </span>
                {isSelected && (
                  <Check
                    size={14}
                    strokeWidth={2}
                    className="shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
