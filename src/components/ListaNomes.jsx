import { useState } from 'react';

export default function ListaNomes() {
  const [pacientes] = useState([
    "Dr. João Silva",
    "Dra. Maria Santos",
    "Dr. Pedro Costa",
    "Dra. Ana Oliveira",
    "Dr. Carlos Mendes"
  ]);

  const [medicamentos] = useState([
    "Losartana",
    "Atenolol",
    "Sinvastatina",
    "AAS",
    "Enalapril"
  ]);

  const [filtro, setFiltro] = useState('');

  const pacientesFiltrados = pacientes.filter(paciente =>
    paciente.toLowerCase().includes(filtro.toLowerCase())
  );

  const medicamentosFiltrados = medicamentos.filter(medicamento =>
    medicamento.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div>
      <h3>Renderização de Arrays - Lista Básica</h3>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          placeholder="Filtrar listas..."
          style={{ padding: '8px', width: '200px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '250px' }}>
          <h4>👨‍⚕️ Equipe Médica ({pacientesFiltrados.length})</h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            border: '1px solid #ddd',
            borderRadius: '5px'
          }}>
            {pacientesFiltrados.map((paciente, index) => (
              <li
                key={index}
                style={{
                  padding: '10px',
                  borderBottom: index < pacientesFiltrados.length - 1 ? '1px solid #eee' : 'none',
                  backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
                }}
              >
                <span style={{ marginRight: '10px' }}>
                  {index + 1}.
                </span>
                {paciente}
              </li>
            ))}
            {pacientesFiltrados.length === 0 && (
              <li style={{ padding: '10px', color: '#666', fontStyle: 'italic' }}>
                Nenhum médico encontrado
              </li>
            )}
          </ul>
        </div>

        <div style={{ flex: 1, minWidth: '250px' }}>
          <h4>💊 Medicamentos ({medicamentosFiltrados.length})</h4>
          <div style={{
            border: '1px solid #ddd',
            borderRadius: '5px',
            padding: '10px'
          }}>
            {medicamentosFiltrados.map((medicamento, index) => (
              <div
                key={index}
                style={{
                  display: 'inline-block',
                  margin: '5px',
                  padding: '5px 10px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  borderRadius: '15px',
                  fontSize: '14px'
                }}
              >
                {medicamento}
              </div>
            ))}
            {medicamentosFiltrados.length === 0 && (
              <p style={{ color: '#666', fontStyle: 'italic' }}>
                Nenhum medicamento encontrado
              </p>
            )}
          </div>
        </div>
      </div>

      <div style={{
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#f8f9fa',
        border: '1px solid #dee2e6',
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <strong>Conceitos demonstrados:</strong>
        <ul style={{ margin: '5px 0' }}>
          <li>Array.map() para renderização de listas</li>
          <li>Key prop usando index (adequado para listas estáticas)</li>
          <li>Array.filter() para busca dinâmica</li>
          <li>Renderização condicional para lista vazia</li>
          <li>Estilos condicionais (alternando cores)</li>
        </ul>
      </div>
    </div>
  );
}