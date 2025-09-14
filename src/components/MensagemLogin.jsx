import { useState } from 'react';

export default function MensagemLogin() {
  const [isLogado, setIsLogado] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('paciente');

  const alternarLogin = () => {
    setIsLogado(!isLogado);
    if (!isLogado) {
      setUsuario(`Dr. ${Math.random() > 0.5 ? 'Silva' : 'Santos'}`);
    } else {
      setUsuario('');
    }
  };

  return (
    <div>
      <h3>Renderização Condicional - Sistema de Login</h3>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <input
            type="radio"
            value="paciente"
            checked={tipoUsuario === 'paciente'}
            onChange={(e) => setTipoUsuario(e.target.value)}
          />
          Paciente
        </label>
        <label style={{ marginLeft: '15px' }}>
          <input
            type="radio"
            value="medico"
            checked={tipoUsuario === 'medico'}
            onChange={(e) => setTipoUsuario(e.target.value)}
          />
          Médico
        </label>
      </div>

      <button onClick={alternarLogin} style={{ marginBottom: '20px' }}>
        {isLogado ? 'Logout' : 'Login'}
      </button>

      {isLogado ? (
        <div style={{
          padding: '15px',
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: '5px'
        }}>
          <h4>✅ Bem-vindo ao CardioLife!</h4>
          <p><strong>Usuário:</strong> {usuario}</p>
          <p><strong>Tipo:</strong> {tipoUsuario}</p>

          {tipoUsuario === 'medico' && (
            <div>
              <p><strong>Acesso:</strong> Painel Médico</p>
              <ul>
                <li>Visualizar pacientes</li>
                <li>Prescrever medicamentos</li>
                <li>Acessar histórico clínico</li>
              </ul>
            </div>
          )}

          {tipoUsuario === 'paciente' && (
            <div>
              <p><strong>Acesso:</strong> Portal do Paciente</p>
              <ul>
                <li>Ver seus exames</li>
                <li>Agendar consultas</li>
                <li>Histórico de consultas</li>
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div style={{
          padding: '15px',
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: '5px'
        }}>
          <h4>🔒 Acesso Negado</h4>
          <p>Faça login para acessar o sistema CardioLife</p>
        </div>
      )}

      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p><strong>Demonstrações de renderização condicional:</strong></p>
        <p>• Operador ternário: {isLogado ? '✅ Logado' : '❌ Deslogado'}</p>
        <p>• Curto-circuito (&&): {isLogado && `Usuário ativo: ${usuario}`}</p>
      </div>
    </div>
  );
}