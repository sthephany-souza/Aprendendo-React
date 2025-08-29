const filtro = ({filtro, setFiltro, setOrdem}) => {
  return (
    <div className="filtro">
        <h2>Filtrar:</h2>

        <div className="opcoesFiltro">
            <div>
                <p>Status</p>
                <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
                    <option value="todas">Todas</option>
                    <option value="completas">Completas</option>
                    <option value="incompletas">Incompletas</option>
                </select>
            </div>

            <div>
                <p>Ordem alfabética:</p>

                <button onClick={() => setOrdem("asc")}>Asc</button>
                <button onClick={() => setOrdem("desc")}>Desc</button>
            </div>
        </div>
    </div>
  )
}

export default filtro
