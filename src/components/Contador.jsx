import { useState } from 'react';

export default function Contador() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const zerar = () => {
    setContador(0);
  };

  return (
    <div>
      <h3>Contador Simples</h3>
      <p>
        Batimentos cardíacos monitorados: <strong>{contador}</strong>
      </p>
      <button onClick={incrementar} style={{ marginRight: "10px" }}>
        Registrar Batimento
      </button>
      <button onClick={zerar}>
        Zerar Contador
      </button>
    </div>
  );
}