import { useState } from 'react';

export default function MensagemUsuario() {
  const [status, setStatus] = useState('normal');
  const [idade, setIdade] = useState(25);
  const [temHistorico, setTemHistorico] = useState(false);

  const StatusCard = ({ tipo, titulo, cor, mensagem }) => (
    <div style={{
      padding: '10px',
      margin: '10px 0',
      backgroundColor: cor,
      borderRadius: '5px',
      color: 'white'
    }}>
      <h4>{titulo}</h4>
      <p>{mensagem}</p>
    </div>
  );

  const IdadeComponent = () => {
    if (idade < 18) {
      return <StatusCard
        tipo="jovem"
        titulo="👶 Paciente Jovem"
        cor="#17a2b8"
        mensagem="Acompanhamento pediátrico recomendado"
      />;
    } else if (idade >= 65) {
      return <StatusCard
        tipo="idoso"
        titulo="👴 Paciente Idoso"
        cor="#6f42c1"
        mensagem="Monitoramento cardiovascular intensivo"
      />;
    } else {
      return <StatusCard
        tipo="adulto"
        titulo="👤 Paciente Adulto"
        cor="#28a745"
        mensagem="Acompanhamento de rotina"
      />;
    }
  };

  const renderizarStatus = () => {
    switch (status) {
      case 'critico':
        return <StatusCard
          tipo="critico"
          titulo="🚨 Estado Crítico"
          cor="#dc3545"
          mensagem="Intervenção médica imediata necessária"
        />;

      case 'atencao':
        return <StatusCard
          tipo="atencao"
          titulo="⚠️ Atenção Requerida"
          cor="#ffc107"
          mensagem="Monitoramento contínuo recomendado"
        />;

      case 'normal':
        return <StatusCard
          tipo="normal"
          titulo="✅ Estado Normal"
          cor="#28a745"
          mensagem="Paciente em condições estáveis"
        />;

      default:
        return <StatusCard
          tipo="indefinido"
          titulo="❓ Status Indefinido"
          cor="#6c757d"
          mensagem="Avaliação médica necessária"
        />;
    }
  };

  return (
    <div>
      <h3>Componentes Condicionais - Status do Paciente</h3>

      <div style={{ marginBottom: '20px' }}>
        <div>
          <label style={{ marginRight: '10px' }}>Status Cardíaco:</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ padding: '5px' }}
          >
            <option value="normal">Normal</option>
            <option value="atencao">Atenção</option>
            <option value="critico">Crítico</option>
          </select>
        </div>

        <div style={{ marginTop: '10px' }}>
          <label style={{ marginRight: '10px' }}>Idade:</label>
          <input
            type="number"
            value={idade}
            onChange={(e) => setIdade(parseInt(e.target.value))}
            min="1"
            max="120"
            style={{ padding: '5px', width: '60px' }}
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>
            <input
              type="checkbox"
              checked={temHistorico}
              onChange={(e) => setTemHistorico(e.target.checked)}
            />
            Histórico de problemas cardíacos
          </label>
        </div>
      </div>

      <div>
        {renderizarStatus()}

        <IdadeComponent />

        {temHistorico && (
          <StatusCard
            tipo="historico"
            titulo="📋 Histórico Clínico"
            cor="#fd7e14"
            mensagem="Paciente com histórico de problemas cardiovasculares - atenção especial"
          />
        )}

        {idade > 50 && temHistorico && (
          <StatusCard
            tipo="alerta"
            titulo="🔔 Alerta Médico"
            cor="#e83e8c"
            mensagem="Paciente em grupo de risco - avaliação cardiológica urgente"
          />
        )}

        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: '5px'
        }}>
          <small><strong>Renderização condicional demonstrada:</strong></small>
          <ul style={{ fontSize: '12px', margin: '5px 0' }}>
            <li>Switch/case para status</li>
            <li>If/else em componente (IdadeComponent)</li>
            <li>Operador && para histórico</li>
            <li>Condição múltipla (idade + histórico)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}