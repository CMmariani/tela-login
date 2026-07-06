import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../services/firebase";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

function Cadastro() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [nascimento, setNascimento] = useState("");

  async function cadastrar() {
    try {
      const credencial = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const usuario = credencial.user;

      await setDoc(doc(db, "usuarios", usuario.uid), {
        uid: usuario.uid,
        email: email,
        nome: nome,
        sobrenome: sobrenome,
        nascimento: nascimento,
      });

      alert("Usuário cadastrado com sucesso!");

      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h1>Cadastro</h1>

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

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Sobrenome"
        value={sobrenome}
        onChange={(e) => setSobrenome(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={nascimento}
        onChange={(e) => setNascimento(e.target.value)}
      />

      <br />
      <br />

      <button onClick={cadastrar}>Cadastrar</button>
    </div>
  );
}

export default Cadastro;