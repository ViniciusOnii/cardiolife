import { useState } from 'react';

export default function ListaNumeros() {
  const [numeros, setNumeros] = useState([120, 80, 72]);
  const [novoNumero, setNovoNumero] = useState('');

  const adicionarNumero = () => {
    const numero = parseFloat(novoNumero);
    if (!isNaN(numero)) {
      setNumeros(prev => [...prev, numero]);
      setNovoNumero('');
    }
  };

  const removerNumero = (index) => {
    setNumeros(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h3>Monitoramento de Pressão Arterial</h3>
      <p>Registros de pressão (mmHg):</p>

      <ul>
        {numeros.map((numero, index) => (
          <li key={index} style={{ marginBottom: '5px' }}>
            {numero} mmHg
            <button
              onClick={() => removerNumero(index)}
              style={{ marginLeft: '10px', fontSize: '12px' }}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>

      <div>
        <input
          type="number"
          value={novoNumero}
          onChange={(e) => setNovoNumero(e.target.value)}
          placeholder="Nova medição"
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button onClick={adicionarNumero}>
          Adicionar Medição
        </button>
      </div>
    </div>
  );
}