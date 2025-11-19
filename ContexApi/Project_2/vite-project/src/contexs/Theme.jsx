import { createContext, useContext, useState } from "react";
import React from 'react'

// 1. Create context
export const ThemeContext = createContext({
    themeMode: "dark",
    lightTheme: () => {},
    darkTheme: () => {},
  });
  
  // 2. Create a stateful Provider
  export const ThemeProvider = ({ children }) => {
    const [themeMode, setThemeMode] = useState("dark");

    const lightTheme = () => setThemeMode("light");
    const darkTheme = () => setThemeMode("dark");

    return (
      <ThemeContext.Provider value={{ themeMode, lightTheme, darkTheme }}>
        {children}
      </ThemeContext.Provider>
    );
  }

  // custom hook
export default function useTheme(){   
    return useContext(ThemeContext);
}