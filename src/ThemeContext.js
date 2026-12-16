import React, {
  createContext,
  useState,
  useMemo,
  useContext,
  useEffect,
} from "react";

// Create the context with a default value
const ThemeContext = createContext({
  toggleTheme: () => {},
  xmode: "dark",
});

// Custom hook for easy consumption of the context
export const useTheme = () => useContext(ThemeContext);

// The provider component that will wrap your app
export const CustomThemeProvider = ({ children }) => {
  // State to hold the current theme mode. We read from localStorage to keep the user's preference.
  const [xmode, setXmode] = useState(
    localStorage.getItem("themeMode") || "dark"
  );

  // Persist the theme mode to localStorage whenever it changes.
  useEffect(() => {
    localStorage.setItem("themeMode", xmode);
  }, [xmode]);

  // The function to toggle the theme
  const toggleTheme = () => {
    setXmode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  // We use useMemo to prevent re-creating the value object on every render
  const themeContextValue = useMemo(
    () => ({
      xmode,
      toggleTheme,
    }),
    [xmode]
  );

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
