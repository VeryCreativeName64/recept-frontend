import React from "react";
import { ApiProvider } from "./contexts/ApiContext";
import TablazatReceptek from "./components/TablazatReceptek";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <ApiProvider>
      <div className="container">
        <header className="text=center my-4">
          <h1>Gasztropropaganda</h1>
        </header>

        <main>
          <section>
            <TablazatReceptek/>
          </section>
        </main>
      </div>
    </ApiProvider>
  );
}

export default App;
