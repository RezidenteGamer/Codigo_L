import { useRef, useState } from 'react';
import './InputArea.css'
import InputField from './InputField';

export default function InputArea ({
  cadastrarTreino,
}) {
  // estados dos inputs
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [peso, setPeso] = useState(1);
  const [repeticoes, setRepeticoes] = useState(1);
  const [series, setSeries] = useState(1);

  // enviar dados para cadatro
  const handleCadastraTreino = () => {
    cadastrarTreino(
      {
        "nome":  nome, 
        "data": data, 
        peso: peso, 
        repeticoes: repeticoes, 
        "series": series,
      }
    );
  }

  return (
    <>
      <div>
        <div className="inputsContainer">
          <InputField 
            label='Exercício'
            value={nome} 
            onChange={e => setNome(e.target.value)}
          />
          <InputField 
            label="data"
            type='date'
            value={data}
            onChange={e => setData(e.target.value)}
          />
          <InputField 
            label='Peso (kg)'
            type='number'
            value={peso} 
            onChange={e => setPeso(e.target.value)}
          />
          <InputField 
            label='Repetições' 
            type='number'
            value={repeticoes}
            onChange={e => setRepeticoes(e.target.value)}
          />
          <InputField 
            type='number'
            label='Séries' 
            value={series}
            onChange={e => setSeries(e.target.value)}
          />
          <div className="">
            <button onClick={() => handleCadastraTreino()}>
              +Adicionar Treino
            </button>
          </div>
        </div>
        <div className='buttonContainer'>
        </div>
      </div>
    </>
  )
}