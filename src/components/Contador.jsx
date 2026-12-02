import { useState } from "react";

function Contador() {
    const [contador, setContador] = useState(0);

    return (
        <section>
            <h2>Contador</h2>

            <button onClick={() => setContador(contador - 1)}>
                -
            </button>

            <span>{contador}</span>

            <button onClick={() => setContador(contador + 1)}>
                +
            </button>
        </section>
    );
}

export default Contador;