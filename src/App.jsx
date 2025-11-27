import { useRef, useState } from 'react'
import './App.css'
import InputArea from './Components/InputArea/InputArea';
import TabelaTreinos from './Components/TabelaTreinos/TabelaTreinos';
import Totalizador from './Components/Totalizador/Totalizador';

function App() {
  // array que vai guardar os treinos que serão renderizados
  const [exercicios, setExercicios] = useState([]);

  // id do próximo treino a ser adicionado. sempre que um treino é adicionado esse valor é incrementado
  const [id, setId] = useState(0);
  
  // funcao que cadastra treino, os valores vem de dentro do componente 'inputArea'
  const cadastrarTreino = (novoTreino) => {
    setExercicios(prev => [
      ...prev, 
      {
        id: id,
        data: (novoTreino.data || '2025-10-02'), 
        nome: (novoTreino.nome || '-'), 
        peso: Number(novoTreino.peso), 
        series: Number(novoTreino.series),
        repeticoes: Number(novoTreino.repeticoes),
        totalReps: Number(novoTreino.series) * Number(novoTreino.repeticoes),
        pesoTotal: (Number(novoTreino.peso) * Number(novoTreino.series)) * Number(novoTreino.repeticoes),
      } 
    ])
    setId(prev => prev + 1);
  }

  // funcao que deleta treino, o treino que será deletado vem do componente 'tabelaTreinos'
  const deletaTreino = (id) => {
    setExercicios(
      prev => prev.filter(item => item.id !== id)
    )
  }

  return (
    <div>
      <div>
        <h1>Controle de Treinos</h1>
      </div>
      <InputArea cadastrarTreino={(e) => cadastrarTreino(e)} />
      <TabelaTreinos dados={exercicios} deletar={(e) => deletaTreino(e)} />
      <Totalizador dados={exercicios} />
    </div>
  )
}

export default App
