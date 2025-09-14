export default function BoasVindas({ nome, curso }) {
  return (
    <div>
      <h2>Boas-vindas ao CardioLife!</h2>
      <p>
        Olá, <strong>{nome || "Visitante"}</strong>!
        Bem-vindo(a) ao nosso sistema de cardiologia.
      </p>
      {curso && (
        <p>
          Curso: <strong>{curso}</strong>
        </p>
      )}
      <p>
        Aqui você aprenderá sobre React enquanto explora
        conceitos de medicina cardiovascular.
      </p>
    </div>
  );
}