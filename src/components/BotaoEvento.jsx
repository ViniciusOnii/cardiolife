import { useState } from 'react';

export default function BotaoEvento() {
  const [nome, setNome] = useState('');
  const [sintoma, setSintoma] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [cliques, setCliques] = useState(0);

  const handleClick = () => {
    setCliques(prev => prev + 1);
    setMensagem(`Botão clicado ${cliques + 1} vez(es)`);
  };

  const handleChange = (e) => {
    setNome(e.target.value);
    setMensagem(`Digitando: ${e.target.value}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nome && sintoma) {
      setMensagem(`Sintoma registrado para ${nome}: ${sintoma}`);
      setNome('');
      setSintoma('');
    } else {
      setMensagem('Por favor, preencha todos os campos!');
    }
  };

  return (
    <div>
      <h3>Eventos em React - Registro de Sintomas</h3>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={handleClick} style={{ marginRight: '10px' }}>
          Teste de Click ({cliques})
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            value={nome}
            onChange={handleChange}
            placeholder="Nome do paciente"
            style={{ padding: '5px', marginRight: '10px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <select
            value={sintoma}
            onChange={(e) => setSintoma(e.target.value)}
            style={{ padding: '5px', marginRight: '10px' }}
          >
            <option value="">Selecione um sintoma</option>
            <option value="Dor no peito">Dor no peito</option>
            <option value="Falta de ar">Falta de ar</option>
            <option value="Palpitações">Palpitações</option>
            <option value="Tontura">Tontura</option>
          </select>
        </div>

        <button type="submit">
          Registrar Sintoma
        </button>
      </form>

      {mensagem && (
        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#f0f0f0',
          border: '1px solid #ddd',
          borderRadius: '4px'
        }}>
          <strong>Feedback:</strong> {mensagem}
        </div>
      )}
    </div>
  );
}