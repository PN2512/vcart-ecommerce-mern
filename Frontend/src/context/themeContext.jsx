import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Load saved colors from localStorage or use defaults
  const [bgColor, setBgColor] = useState(
    () => localStorage.getItem("bgColor") || "#ffffff"
  );
  const [navColor, setNavColor] = useState(
    () => localStorage.getItem("navColor") || "#1a73e8"
  );

  // Function to calculate text color based on background brightness
  const getContrastColor = (color) => {
    let r = 0, g = 0, b = 0;
    if (color.startsWith("#") && color.length === 7) {
      r = parseInt(color.slice(1, 3), 16);
      g = parseInt(color.slice(3, 5), 16);
      b = parseInt(color.slice(5, 7), 16);
    }
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 125 ? "#000000" : "#ffffff";
  };

  const textColor = getContrastColor(bgColor);
  const navTextColor = getContrastColor(navColor);

  // Save colors to localStorage
  useEffect(() => {
    localStorage.setItem("bgColor", bgColor);
    localStorage.setItem("navColor", navColor);
  }, [bgColor, navColor]);

  // APPLY COLORS GLOBALLY USING CSS VARIABLES
  useEffect(() => {
  const textColor = getContrastColor(bgColor);
  const navTextColor = getContrastColor(navColor);

  // body background and text
  document.body.style.backgroundColor = bgColor;
  document.body.style.color = textColor;

  // CSS variables
  document.documentElement.style.setProperty("--bg-color", bgColor);
  document.documentElement.style.setProperty("--text-color", textColor);
  document.documentElement.style.setProperty("--nav-color", navColor);
  document.documentElement.style.setProperty("--nav-text-color", navTextColor);
}, [bgColor, navColor]);

  // Toggle function for dark/light mode
  const toggleTheme = () => {
    if (bgColor === "#ffffff") {
      setBgColor("#1e1e1e"); // dark background
      setNavColor("#121212");
    } else {
      setBgColor("#ffffff"); // light background
      setNavColor("#1a73e8");
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        bgColor,
        setBgColor,
        textColor,
        navColor,
        setNavColor,
        navTextColor,
        toggleTheme, // expose toggle
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};