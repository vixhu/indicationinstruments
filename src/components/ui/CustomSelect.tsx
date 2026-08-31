"use client";

import React, { useState, useRef, useEffect } from "react";

interface CustomSelectProps {
  options: string[];
  placeholder?: string;
  name?: string;
  required?: boolean;
}

export default function CustomSelect({ options, placeholder = "Select an option", name, required }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="custom-select-wrapper" ref={dropdownRef} style={{ position: "relative", width: "100%" }}>
      {/* Hidden input to ensure HTML form submission works normally */}
      <input type="hidden" name={name} value={selected} required={required && !selected} />
      
      <div
        className="contact-form-input"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: isOpen ? "#fff" : "#fafafa",
          borderColor: isOpen ? "#C6203F" : "rgba(0,0,0,0.12)",
          boxShadow: isOpen ? "0 0 0 4px rgba(198, 32, 63, 0.1)" : "none",
          color: selected ? "#111111" : "#888888" // Dimmer text if no option is selected
        }}
      >
        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {selected || placeholder}
        </span>
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
            flexShrink: 0,
            marginLeft: "8px"
          }}
        >
          <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            right: 0,
            backgroundColor: "#fff",
            border: "1px solid rgba(0, 0, 0, 0.1)",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            zIndex: 100,
            overflow: "hidden",
            animation: "fadeIn 0.2s ease"
          }}
        >
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
              style={{
                padding: "1rem 1.25rem",
                cursor: "pointer",
                color: "#111111",
                fontSize: "1rem",
                transition: "background-color 0.15s ease",
                backgroundColor: selected === option ? "rgba(198, 32, 63, 0.05)" : "transparent"
              }}
              onMouseEnter={(e) => {
                if (selected !== option) e.currentTarget.style.backgroundColor = "#f9f9f9";
              }}
              onMouseLeave={(e) => {
                if (selected !== option) e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
