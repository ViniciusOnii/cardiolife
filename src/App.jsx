import ExemploJSX from "./components/ExemploJSX";
import SaudacaoClasse from "./components/SaudacaoClasse";
import SaudacaoFuncional from "./components/SaudacaoFuncional";
import BoasVindas from "./components/BoasVindas";

export default function App() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: 16 }}>
      <ExemploJSX />
      <hr style={{ margin: "20px 0" }} />

      <BoasVindas nome="Dr. Vinícius" curso="Desenvolvimento React" />
      <hr style={{ margin: "20px 0" }} />

      <SaudacaoClasse />
      <hr style={{ margin: "20px 0" }} />

      <SaudacaoFuncional />
    </main>
  );
}