import ChessLedger from "./ch355.js";
import { CustomThemeProvider } from "./ThemeContext.js";
import "./App.css";

function App() {
  return (
    <CustomThemeProvider>
      <ChessLedger />
    </CustomThemeProvider>
  );
}

export default App;