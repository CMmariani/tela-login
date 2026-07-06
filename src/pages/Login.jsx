import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth } from "../services/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function fazerLogin() {
    try {
      await signInWithEmailAndPassword(auth, email, senha);

      alert("Login realizado com sucesso!");

      navigate("/principal");
    } catch (error) {
      alert("Usuário não cadastrado ou senha incorreta.");
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <br />
      <br />

      <button onClick={fazerLogin}>Entrar</button>
    </div>
  );
}

export default Login;