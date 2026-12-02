import { useState, useEffect } from "react";

function ListaTarefas() {
    const [tarefas, setTarefas] = useState([]);
    const [texto, setTexto] = useState("");
    const [carregado, setCarregado] = useState(false);

    useEffect(() => {
        const tarefasSalvas = localStorage.getItem("tarefas");

        if (tarefasSalvas) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setTarefas(JSON.parse(tarefasSalvas));
        }
       
        setCarregado(true);
    }, []);

    useEffect(() => {
        if (carregado) {
            localStorage.setItem(
                "tarefas",
                JSON.stringify(tarefas)
            );
        }
    }, [tarefas, carregado]);

    function adicionarTarefa() {
        if (texto.trim() === "") return;

        setTarefas([...tarefas, texto]);
        setTexto("");
    }

    function removerTarefa(indice) {
        setTarefas(
            tarefas.filter((_, index) => index !== indice)
        );
    }

    return (
        <section>
            <h2>Lista de tarefas</h2>

            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Digite uma tarefa"
            />

            <button onClick={adicionarTarefa}>
                Adicionar
            </button>

            <ul>
                {tarefas.map((tarefa, index) => (
                    <li key={index}>
                        {tarefa}

                        <button onClick={() => removerTarefa(index)}>
                            X
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default ListaTarefas;