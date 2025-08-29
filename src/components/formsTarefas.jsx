import React, { useState } from 'react'

const formsTarefas = ({addTarefa}) => {
    // recebe o valor dos inputs
    const [titulo, setTitulo] = useState("");
    const [categoria, setCategoria] = useState("");

    // trata do envio do botão
    const enviar = (e) => {
        e.preventDefault();
        if(!titulo || !categoria) return;

        // adicionar tudo
        addTarefa(titulo, categoria);
        setTitulo("");
        setCategoria("");
    }

    return (
        <div className="forms">
            <h2>Criar tarefa:</h2>

            <form onSubmit={enviar}>
                <input 
                    type="text" 
                    placeholder="Digite o título" 
                    value={titulo} 
                    onChange={(e) => setTitulo(e.target.value)} />

                <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                    <option value="">Selecione uma categoria</option>
                    <option value="trabalho">Trabalho</option>
                    <option value="pessoal">Pessoal</option>
                    <option value="projeto">Projeto</option>
                    <option value="estudos">Estudos</option>
                </select>

                <button type="submit">Criar tarefa</button>
            </form>
        </div>
    )
}

export default formsTarefas
