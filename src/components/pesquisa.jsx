const pesquisa = ({busca, setBusca}) => {
  return (
    <div className="pesquisa">
        <h2>Pesquisar:</h2>

        <input 
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)} 
            placeholder="Digite para pesquisar..." 
        />
    </div>
  )
}

export default pesquisa
