import { useState, useEffect } from "react";

function Relogio() {
    const [hora, setHora] = useState(new Date());

    useEffect(() => {
        const temporizador = setInterval(() => {
            setHora(new Date());
        }, 1000);

        return () => {
            clearInterval(temporizador);
            console.log("Temporizador encerrado!");
        };
    }, []);

    return (
        <section>
            <h2>Relógio</h2>
            <h2>{hora.toLocaleTimeString("pt-PT")}</h2>
        </section>
    );
}

export default Relogio;