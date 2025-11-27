import { useEffect, useState } from 'react';
import './Totalizador.css'

export default function Totalizador({
  dados,
}) {

  // states totalizadores
  const [treinos, setTreinos] = useState(0);
  const [repeticoes, setRepeticoes] = useState(0);
  const [pesoLevantado, setPesoLevantado] = useState(0);
  const [pesoTreino, setPesoTreino] = useState(0);
  const [repsTreino, setRepsTreino] = useState(0);

  // quando o valor dos dados mudarem, atualiza os totalizadores
  useEffect(
    () => {
      //total treinos
      setTreinos(dados.length)

      //total repeticoes
      const repsAcc = dados.reduce((acumulador, item) => {
        acumulador += Number(item.repeticoes);
        return acumulador;
      }, 0);
      setRepeticoes(repsAcc);
      
      //total peso levantado
      console.log(dados)
      const pesoAcc = dados.reduce((acumulador, item) => {
        acumulador += Number(item.pesoTotal);
        return acumulador;
      }, 0);
      setPesoLevantado(pesoAcc);

      //total peso treino
      setPesoTreino( (Number(pesoAcc) / Number(dados.length) ) || 0);

      //total reps treino
      setRepsTreino( (Number(repsAcc) / Number(dados.length) ) || 0);
    },
    [dados],
  );

  return (
    <div className="resultadosContainer">
      <p className='resultadoText'>
        Total Treinos: {treinos}
      </p>
      <p className='resultadoText'>
        Total Repetições: {repeticoes}
      </p>
      <p className='resultadoText'>
        Total Peso Levantado: {pesoLevantado}
      </p>
      <p className='resultadoText'>
        Total Peso/Treino: {pesoTreino}
      </p>
      <p className='resultadoText'>
        Total Reps/Treino: {repsTreino}
      </p>
    </div>
  )
}