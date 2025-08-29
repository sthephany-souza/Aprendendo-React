import { useState } from 'react'

import Tarefas from "./components/tarefas"
import FormsTarefas from "./components/formsTarefas"
import Pesquisa from "./components/pesquisa"
import Filtro from "./components/filtro"

import "./App.css"

function App() {
  // tarefas fixas
  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      texto: "Continuar PizzaBar",
      categoria: "Projeto",
      concluido: false,
    },

    {
      id: 2,
      texto: "Começar mini TCC",
      categoria: "Trabalho",
      concluido: false,
    },

    {
      id: 3,
      texto: "Ler Arsene Lupin",
      categoria: "Pessoal",
      concluido: false,
    },
  ]);

  const [busca, setBusca] = useState("");

  const [filtro, setFiltro] = useState("todas");
  const [ordem, setOrdem] = useState("asc");

  // adiciona nova tarefa
  const addTarefa = (texto, categoria) => {
    const itemTarefa = [
      ...tarefas,
      {
        id: Math.floor(Math.random() * 10000),
        texto,
        categoria,
        concluido: false,
      },
    ] // recebe as tarefas existentes mais nova tarefa

    setTarefas(itemTarefa);
  }

  // deleta tarefa
  const deletaTarefa = (id) => {
    const itemTarefa = [...tarefas];
    const filtrarTarefas = itemTarefa.filter((tarefas) => tarefas.id !== id ? tarefas : null);

    setTarefas(filtrarTarefas);
  }

  // concluir tarefa
  const concluirTarefa = (id) => {
    const itemTarefa = [...tarefas];
    itemTarefa.map((tarefas) => tarefas.id === id ? tarefas.concluido = !tarefas.concluido : tarefas);

    setTarefas(itemTarefa);
  }

  // corpo página
  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>

      <Pesquisa busca={busca} setBusca={setBusca} />

      <Filtro filtro={filtro} setFiltro={setFiltro} setOrdem={setOrdem} />

      <div className="lista-tarefas">
        {tarefas
          .filter((tarefas) => 
            filtro === "todas" 
              ? true 
              : filtro === "completas" 
              ? tarefas.concluido 
              : !tarefas.concluido
          )
          .filter((tarefas) =>
            tarefas.texto.toLowerCase().includes(busca.toLowerCase())
          )
          .sort((a, b) => 
            ordem === "asc" 
              ? a.texto.localeCompare(b.texto) 
              : b.texto.localeCompare(a.texto)
          )
          .map((tarefas) => ( // mapeia as tarefas
            <Tarefas
              key={tarefas.id}
              tarefas={tarefas}
              deletaTarefa={deletaTarefa}
              concluirTarefa={concluirTarefa}
            />
          ))}
      </div>

      <FormsTarefas addTarefa={addTarefa} />
    </div>
  )
}

export default App
