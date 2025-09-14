import { useState } from 'react';

export default function UsuarioInfo() {
  const [usuario, setUsuario] = useState({
    nome: "Dr. João",
    idade: 35,
    ativo: true
  });

  const alternarStatus = () => {
    setUsuario(prev => ({ ...prev, ativo: !prev.ativo }));
  };

  const atualizarIdade = () => {
    setUsuario(prev => ({ ...prev, idade: prev.idade + 1 }));
  };

  const alterarNome = (novoNome) => {
    setUsuario(prev => ({ ...prev, nome: novoNome }));
  };

  return (
    <div>
      <h3>Informações do Paciente</h3>
      <p><strong>Nome:</strong> {usuario.nome}</p>
      <p><strong>Idade:</strong> {usuario.idade} anos</p>
      <p>
        <strong>Status:</strong>
        <span style={{
          color: usuario.ativo ? 'green' : 'red',
          marginLeft: '5px'
        }}>
          {usuario.ativo ? 'Ativo' : 'Inativo'}
        </span>
      </p>

      <div>
        <button onClick={alternarStatus} style={{ marginRight: "10px" }}>
          {usuario.ativo ? 'Desativar' : 'Ativar'} Paciente
        </button>
        <button onClick={atualizarIdade} style={{ marginRight: "10px" }}>
          Aniversário (+1 ano)
        </button>
        <button onClick={() => alterarNome("Dra. Maria")}>
          Alterar para Dra. Maria
        </button>
      </div>
    </div>
  );
}