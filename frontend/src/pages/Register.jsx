import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../redux/authSlice";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const authError = useSelector((state) => state.auth.error);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await dispatch(
      register({ name, email: email.trim(), password })
    );
    if (result.meta.requestStatus === "fulfilled") {
      navigate("/login");
    } else {
      setError("No se pudo registrar");
    }
  };

  return (
    <div className="container center">
      <form onSubmit={handleSubmit} className="card auth-card">
        <h2>Registro</h2>

        {authError && <p className="error">{authError}</p>}
        {!authError && error && <p className="error">{error}</p>}

        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          title="Ingresa un correo valido"
          onInvalid={(e) => e.currentTarget.setCustomValidity("Ingresa un correo valido")}
          onInput={(e) => e.currentTarget.setCustomValidity("")}
        />

        <input
          type="password"
          placeholder="Contrasena"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          title="La contrasena debe tener al menos 6 caracteres"
          onInvalid={(e) =>
            e.currentTarget.setCustomValidity(
              "La contrasena debe tener al menos 6 caracteres"
            )
          }
          onInput={(e) => e.currentTarget.setCustomValidity("")}
        />

        <button className="btn-primary" type="submit">
          Registrarse
        </button>
      </form>
    </div>
  );
}

export default Register;
