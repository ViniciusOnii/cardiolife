import { useState } from 'react';

export default function TextoDinamico() {
  const [texto, setTexto] = useState('Coração saudável');
  const [cor, setCor] = useState('red');
  const [renderizacoes, setRenderizacoes] = useState(0);

  const textosCardiacos = [
    'Coração saudável',
    'Batimentos regulares',
    'Pressão normal',
    'Circulação adequada',
    'Ritmo cardíaco estável'
  ];

  const cores = ['red', 'blue', 'green', 'purple', 'orange'];

  const alterarTexto = () => {
    const novoTexto = textosCardiacos[Math.floor(Math.random() * textosCardiacos.length)];
    setTexto(novoTexto);
    setRenderizacoes(prev => prev + 1);
  };

  const alterarCor = () => {
    const novaCor = cores[Math.floor(Math.random() * cores.length)];
    setCor(novaCor);
    setRenderizacoes(prev => prev + 1);
  };

  const alterarAmbos = () => {
    const novoTexto = textosCardiacos[Math.floor(Math.random() * textosCardiacos.length)];
    const novaCor = cores[Math.floor(Math.random() * cores.length)];

    setTexto(novoTexto);
    setCor(novaCor);
    setRenderizacoes(prev => prev + 2);
  };

  return (
    <div>
      <h3>Virtual DOM em Ação</h3>
      <p>
        Demonstração de como o React otimiza re-renderizações:
      </p>

      <div style={{
        border: '2px solid #ddd',
        padding: '20px',
        margin: '20px 0',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h2 style={{
          color: cor,
          fontSize: '2em',
          transition: 'color 0.3s ease'
        }}>
          ❤️ {texto} ❤️
        </h2>
      </div>

      <div>
        <button onClick={alterarTexto} style={{ marginRight: '10px' }}>
          Alterar Texto
        </button>
        <button onClick={alterarCor} style={{ marginRight: '10px' }}>
          Alterar Cor
        </button>
        <button onClick={alterarAmbos}>
          Alterar Ambos
        </button>
      </div>

      <div style={{
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#f9f9f9',
        border: '1px solid #ddd',
        borderRadius: '4px'
      }}>
        <small>
          <strong>Estatísticas de Re-renderização:</strong><br />
          Total de mudanças de estado: {renderizacoes}<br />
          Texto atual: "{texto}"<br />
          Cor atual: {cor}
        </small>
      </div>
    </div>
  );
}