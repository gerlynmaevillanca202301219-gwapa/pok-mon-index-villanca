import { PokedexProvider } from "./contexts/PokedexContext";
import { SearchBar } from "./components/SearchBar";
import { ItemList } from "./components/ItemList";
import "./App.css";

function App() {
  return (
    <PokedexProvider>
      <Dashboard />
    </PokedexProvider>
  );
}

function Dashboard() {
  return (
    <div className="app-shell">
      <main className="workspace">
        <header className="workspace-header">
          <p className="brand-name">
            <span className="brand-poke">Poké</span><span className="brand-mon">mon</span>{" "}
            <span className="brand-index">Index</span>
          </p>
          <SearchBar />
        </header>
        <ItemList />
      </main>
    </div>
  );
}

export default App;
