import { useState } from "react";
import Contador from "./components/Contador";
import Relogio from "./components/Relogio";
import ListaTarefas from "./components/ListaTarefas";
import "./App.css";

function App() {
    const [mostrarRelogio, setMostrarRelogio] = useState(true);

    return (
        <main>
            <h1>Gestão de Estado e Ciclo de Vida</h1>

            <button
                onClick={() => setMostrarRelogio(!mostrarRelogio)}
            >
                {mostrarRelogio ? "Ocultar relógio" : "Mostrar relógio"}
            </button>

            <div className="container">
                <Contador />
                {mostrarRelogio && <Relogio />}
                <ListaTarefas />
            </div>
        </main>
    );
}

export default App;