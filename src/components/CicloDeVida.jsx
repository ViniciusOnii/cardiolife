import { useState, useEffect } from 'react';

export default function CicloDeVida() {
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    console.log('Componente CicloDeVida foi montado');

    return () => {
      console.log('Componente CicloDeVida será desmontado');
    };
  }, []);

  useEffect(() => {
    let intervalo = null;

    if (ativo) {
      intervalo = setInterval(() => {
        setSegundos(prev => prev + 1);
      }, 1000);
    } else if (!ativo && segundos !== 0) {
      clearInterval(intervalo);
    }

    return () => clearInterval(intervalo);
  }, [ativo, segundos]);

  const alternarMonitoramento = () => {
    setAtivo(!ativo);
  };

  const resetar = () => {
    setSegundos(0);
    setAtivo(false);
  };

  return (
    <div>
      <h3>Monitoramento Cardíaco em Tempo Real</h3>
      <p>
        Tempo de monitoramento: <strong>{segundos} segundos</strong>
      </p>
      <p>
        Status: <strong style={{color: ativo ? 'green' : 'red'}}>
          {ativo ? 'Monitorando' : 'Parado'}
        </strong>
      </p>

      <div>
        <button onClick={alternarMonitoramento} style={{ marginRight: "10px" }}>
          {ativo ? 'Parar' : 'Iniciar'} Monitoramento
        </button>
        <button onClick={resetar}>
          Resetar Timer
        </button>
      </div>

      <small style={{ display: 'block', marginTop: '10px', color: '#666' }}>
        * Verifique o console para logs de montagem/desmontagem
      </small>
    </div>
  );
}