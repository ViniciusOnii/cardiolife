import { Component } from 'react';

class SaudacaoClasse extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contador: 0
    };
  }

  incrementar = () => {
    this.setState({ contador: this.state.contador + 1 });
  };

  render() {
    return (
      <div>
        <h2>Componente de Classe - CardioLife</h2>
        <p>Este é um componente de classe (padrão histórico)</p>
        <p>Contador: {this.state.contador}</p>
        <button onClick={this.incrementar}>
          Incrementar Contador
        </button>
      </div>
    );
  }
}

export default SaudacaoClasse;