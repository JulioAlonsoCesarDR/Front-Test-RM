import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import "./App.css";

const Characters = lazy(() => import("mf_characters/App"));
const CharacterDetail = lazy(
  () => import("mf_character_detail/CharacterDetail"),
);

function AppContent() {
  const location = useLocation();
  const showHeader = location.pathname.startsWith("/characterdetail");

  return (
    <div className="layout">
      {showHeader && (
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            padding: "1rem",
            background: "#fff",
            color: "#222 ",
            justifyContent: "center",
            width: "30%",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <nav>
            <Link to="/" style={{ color: "#222 " }}>
              Lista de Personajes
            </Link>
          </nav>
        </header>
      )}
      <main style={{ padding: "2rem" }}>
        <Suspense fallback={<div>Cargando...</div>}>
          <Routes>
            <Route path="/" element={<Characters />} />
            <Route path="/characterdetail/:id" element={<CharacterDetail />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
