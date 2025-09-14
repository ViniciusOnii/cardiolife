import { useState } from 'react';

export default function ListaComIds() {
  const [pacientes, setPacientes] = useState([
    { id: 1, nome: "João Silva", idade: 45, condicao: "Hipertensão" },
    { id: 2, nome: "Maria Santos", idade: 62, condicao: "Diabetes" },
    { id: 3, nome: "Pedro Costa", idade: 38, condicao: "Colesterol Alto" },
    { id: 4, nome: "Ana Oliveira", idade: 55, condicao: "Arritmia" }
  ]);

  const [proximoId, setProximoId] = useState(5);
  const [novoPaciente, setNovoPaciente] = useState({
    nome: '',
    idade: '',
    condicao: ''
  });

  const adicionarPaciente = (e) => {
    e.preventDefault();
    if (novoPaciente.nome && novoPaciente.idade && novoPaciente.condicao) {
      setPacientes(prev => [
        ...prev,
        {
          id: proximoId,
          nome: novoPaciente.nome,
          idade: parseInt(novoPaciente.idade),
          condicao: novoPaciente.condicao
        }
      ]);
      setProximoId(prev => prev + 1);
      setNovoPaciente({ nome: '', idade: '', condicao: '' });
    }
  };

  const removerPaciente = (id) => {
    setPacientes(prev => prev.filter(paciente => paciente.id !== id));
  };

  const alterarCondicao = (id, novaCondicao) => {
    setPacientes(prev =>
      prev.map(paciente =>
        paciente.id === id
          ? { ...paciente, condicao: novaCondicao }
          : paciente
      )
    );
  };

  const classificarIdade = (idade) => {
    if (idade < 30) return { texto: 'Jovem', cor: '#28a745' };
    if (idade < 50) return { texto: 'Adulto', cor: '#17a2b8' };
    if (idade < 65) return { texto: 'Meia-idade', cor: '#ffc107' };
    return { texto: 'Idoso', cor: '#dc3545' };
  };

  return (
    <div>
      <h3>Listas com IDs Únicos - Gerenciamento de Pacientes</h3>

      <form onSubmit={adicionarPaciente} style={{
        marginBottom: '20px',
        padding: '15px',
        border: '1px solid #ddd',
        borderRadius: '5px',
        backgroundColor: '#f8f9fa'
      }}>
        <h4>➕ Adicionar Novo Paciente</h4>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Nome:</label>
            <input
              type="text"
              value={novoPaciente.nome}
              onChange={(e) => setNovoPaciente(prev => ({ ...prev, nome: e.target.value }))}
              style={{ padding: '5px' }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Idade:</label>
            <input
              type="number"
              value={novoPaciente.idade}
              onChange={(e) => setNovoPaciente(prev => ({ ...prev, idade: e.target.value }))}
              style={{ padding: '5px', width: '60px' }}
              min="1"
              max="120"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Condição:</label>
            <select
              value={novoPaciente.condicao}
              onChange={(e) => setNovoPaciente(prev => ({ ...prev, condicao: e.target.value }))}
              style={{ padding: '5px' }}
              required
            >
              <option value="">Selecione...</option>
              <option value="Hipertensão">Hipertensão</option>
              <option value="Diabetes">Diabetes</option>
              <option value="Colesterol Alto">Colesterol Alto</option>
              <option value="Arritmia">Arritmia</option>
              <option value="Insuficiência Cardíaca">Insuficiência Cardíaca</option>
            </select>
          </div>
          <button type="submit" style={{
            padding: '6px 12px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Adicionar
          </button>
        </div>
      </form>

      <div>
        <h4>📋 Lista de Pacientes ({pacientes.length})</h4>
        {pacientes.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            Nenhum paciente cadastrado
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '10px' }}>
            {pacientes.map((paciente) => {
              const classificacao = classificarIdade(paciente.idade);
              return (
                <div
                  key={paciente.id}
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '15px',
                    backgroundColor: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h5 style={{ margin: '0 0 5px 0', color: '#333' }}>
                      {paciente.nome} (ID: {paciente.id})
                    </h5>
                    <p style={{ margin: '0 0 5px 0' }}>
                      <strong>Idade:</strong> {paciente.idade} anos -
                      <span style={{
                        color: classificacao.cor,
                        fontWeight: 'bold',
                        marginLeft: '5px'
                      }}>
                        {classificacao.texto}
                      </span>
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong>Condição:</strong>
                      <select
                        value={paciente.condicao}
                        onChange={(e) => alterarCondicao(paciente.id, e.target.value)}
                        style={{ marginLeft: '5px', padding: '2px' }}
                      >
                        <option value="Hipertensão">Hipertensão</option>
                        <option value="Diabetes">Diabetes</option>
                        <option value="Colesterol Alto">Colesterol Alto</option>
                        <option value="Arritmia">Arritmia</option>
                        <option value="Insuficiência Cardíaca">Insuficiência Cardíaca</option>
                      </select>
                    </p>
                  </div>
                  <button
                    onClick={() => removerPaciente(paciente.id)}
                    style={{
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '5px 10px',
                      cursor: 'pointer'
                    }}
                  >
                    🗑️ Remover
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#e7f3ff',
        border: '1px solid #b3d7ff',
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <strong>⚡ Conceitos avançados demonstrados:</strong>
        <ul style={{ margin: '5px 0' }}>
          <li><strong>Keys únicas:</strong> Usando IDs únicos em vez de index</li>
          <li><strong>CRUD completo:</strong> Create (adicionar), Read (listar), Update (alterar), Delete (remover)</li>
          <li><strong>Estado complexo:</strong> Array de objetos com múltiplas propriedades</li>
          <li><strong>Imutabilidade:</strong> Spread operator para atualizações seguras</li>
          <li><strong>Formulário controlado:</strong> Estado sincronizado com inputs</li>
          <li><strong>Callbacks dinâmicos:</strong> Funções com parâmetros específicos</li>
        </ul>
      </div>
    </div>
  );
}