import ChessLedger from "./ch355.js";
import { CustomThemeProvider } from "./ThemeContext.js";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";

function App() {
  return (
    <CustomThemeProvider>
      <ChessLedger />
      <Analytics />
    </CustomThemeProvider>
  );
}

export default App;