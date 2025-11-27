import './TabelaTreinos.css'

export default function TabelaTreinos ({
  dados, 
  deletar,
}) {

  return (
    <div className="tableContainer">
      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Exercicio</th>
            <th>Peso (kg)</th>
            <th>Séries</th>
            <th>Reps</th>
            <th>Total Reps</th>
            <th>Peso Total</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {/* INSERE UMA LINHA NA TABELA PARA CADA OBJETO DENTRO DO ARRAY DE DADOS */}
          {dados.map(exercicio => {
            return (
              <tr>
                <td>{exercicio.data}</td>
                <td>{exercicio.nome}</td>
                <td>{exercicio.peso}</td>
                <td>{exercicio.series}</td>
                <td>{exercicio.repeticoes}</td>
                <td>{exercicio.totalReps}</td>
                <td>{exercicio.pesoTotal}</td>
                {/* DELETA UM ITEM DA TABELA PASSANDO O SEU ID PARA A FUNCAO DE DELETAR */}
                <button 
                  className='cancelar'
                  onClick={() => deletar(exercicio.id)}
                >
                  X
                </button>
              </tr>
            )
          })}
        </tbody> 
      </table>
    </div>
  )
}