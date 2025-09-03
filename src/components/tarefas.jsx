import React from 'react'

const tarefas = ({ tarefas, deletaTarefa, concluirTarefa }) => {
    return (
        <div className="tarefas" style={{ textDecoration: tarefas.concluido ? "line-through" : ""}}>
            <div className="conteudo">
                <p>{tarefas.texto}</p>
                <p className="categoria">({tarefas.categoria})</p>
            </div>

            <div>
                {tarefas.concluido ? (
                    <button className="desfazer" onClick={() => concluirTarefa(tarefas.id)}>Desfazer</button>
                ) : (
                    <button className="completar" onClick={() => concluirTarefa(tarefas.id)}>Completar</button>
                )}
                
                <button className="deletar" onClick={() => deletaTarefa(tarefas.id)}>X</button>
            </div>
        </div >
    )
}

export default tarefas
