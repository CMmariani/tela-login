import { useEffect, useState } from "react";

import { auth, db } from "../services/firebase";

import { doc, getDoc } from "firebase/firestore";

function Principal() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    async function carregarUsuario() {
      const usuarioLogado = auth.currentUser;

      if (!usuarioLogado) {
        return;
      }

      const docRef = doc(db, "usuarios", usuarioLogado.uid);

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUsuario(docSnap.data());
      }
    }

    carregarUsuario();
  }, []);

  if (!usuario) {
    return <h2>Carregando...</h2>;
  }

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto" }}>
      <h1>Página Principal</h1>

      <h3>Nome:</h3>
      <p>{usuario.nome}</p>

      <h3>Sobrenome:</h3>
      <p>{usuario.sobrenome}</p>

      <h3>Data de nascimento:</h3>
      <p>{usuario.nascimento}</p>
    </div>
  );
}

export default Principal;