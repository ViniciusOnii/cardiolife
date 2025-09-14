import { useState } from 'react';

export default function ContadorSeguro() {
  const [contador, setContador] = useState(0);

  const incrementarSeguro = () => {
    setContador(prev => prev + 1);
  };

  const decrementarSeguro = () => {
    setContador(prev => Math.max(0, prev - 1));
  };

  const incrementarDuplo = () => {
    setContador(prev => prev + 1);
    setContador(prev => prev + 1);
  };

  const resetar = () => {
    setContador(0);
  };

  return (
    <div>
      <h3>Contador Seguro - Frequência Cardíaca</h3>
      <p>
        BPM atual: <strong>{contador}</strong>
      </p>
      <p>
        Classificação: <strong>
          {contador < 60 ? 'Bradicardia' :
           contador > 100 ? 'Taquicardia' :
           'Normal'}
        </strong>
      </p>

      <div>
        <button onClick={incrementarSeguro} style={{ marginRight: "10px" }}>
          +1 BPM
        </button>
        <button onClick={decrementarSeguro} style={{ marginRight: "10px" }}>
          -1 BPM
        </button>
        <button onClick={incrementarDuplo} style={{ marginRight: "10px" }}>
          +2 BPM (Duplo)
        </button>
        <button onClick={resetar}>
          Reset
        </button>
      </div>
    </div>
  );
}