import { useState } from 'react';

export default function SaudacaoFuncional() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  return (
    <div>
      <h2>Componente Funcional - CardioLife</h2>
      <p>Este é um componente funcional (padrão atual)</p>
      <p>Contador: {contador}</p>
      <button onClick={incrementar}>
        Incrementar Contador
      </button>
    </div>
  );
}