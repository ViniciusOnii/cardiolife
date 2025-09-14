import ExemploJSX from "./components/ExemploJSX";
import SaudacaoClasse from "./components/SaudacaoClasse";
import SaudacaoFuncional from "./components/SaudacaoFuncional";
import BoasVindas from "./components/BoasVindas";
import Contador from "./components/Contador";
import UsuarioInfo from "./components/UsuarioInfo";
import ListaNumeros from "./components/ListaNumeros";
import ContadorSeguro from "./components/ContadorSeguro";
import CicloDeVida from "./components/CicloDeVida";
import BotaoEvento from "./components/BotaoEvento";
import TextoDinamico from "./components/TextoDinamico";
import MensagemLogin from "./components/MensagemLogin";
import MensagemUsuario from "./components/MensagemUsuario";
import ListaNomes from "./components/ListaNomes";
import ListaComIds from "./components/ListaComIds";

export default function App() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: 16, maxWidth: "1200px" }}>
      <div style={{
        textAlign: "center",
        marginBottom: "30px",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        borderRadius: "10px",
        border: "2px solid #e9ecef"
      }}>
        <h1 style={{ color: "#dc3545", margin: "0 0 10px 0" }}>
          ❤️ CardioLife - Sistema de Cardiologia
        </h1>
        <p style={{ color: "#666", margin: 0 }}>
          Demonstração completa de componentes React para estudos médicos
        </p>
      </div>

      <ExemploJSX />
      <hr style={{ margin: "30px 0" }} />

      <BoasVindas nome="Dr. Vinícius" curso="Desenvolvimento React" />
      <hr style={{ margin: "30px 0" }} />

      <SaudacaoClasse />
      <hr style={{ margin: "30px 0" }} />

      <SaudacaoFuncional />
      <hr style={{ margin: "30px 0" }} />

      <Contador />
      <hr style={{ margin: "30px 0" }} />

      <UsuarioInfo />
      <hr style={{ margin: "30px 0" }} />

      <ListaNumeros />
      <hr style={{ margin: "30px 0" }} />

      <ContadorSeguro />
      <hr style={{ margin: "30px 0" }} />

      <CicloDeVida />
      <hr style={{ margin: "30px 0" }} />

      <BotaoEvento />
      <hr style={{ margin: "30px 0" }} />

      <TextoDinamico />
      <hr style={{ margin: "30px 0" }} />

      <MensagemLogin />
      <hr style={{ margin: "30px 0" }} />

      <MensagemUsuario />
      <hr style={{ margin: "30px 0" }} />

      <ListaNomes />
      <hr style={{ margin: "30px 0" }} />

      <ListaComIds />

      <div style={{
        textAlign: "center",
        marginTop: "40px",
        padding: "20px",
        backgroundColor: "#d1ecf1",
        borderRadius: "10px",
        border: "1px solid #bee5eb"
      }}>
        <h3 style={{ color: "#0c5460", margin: "0 0 10px 0" }}>
          🎯 Componentes Implementados com Sucesso!
        </h3>
        <p style={{ color: "#0c5460", margin: 0 }}>
          Todos os 15+ componentes React foram criados seguindo as melhores práticas
        </p>
      </div>
    </main>
  );
}