import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      email: e.target.email.value.trim(),
      password: e.target.password.value,
    };

    const result = await dispatch(login(data));
    if (result.meta.requestStatus === "fulfilled") {
      navigate("/");
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="container center">
      <form onSubmit={handleSubmit} className="card auth-card">
        <h2>Iniciar sesion</h2>

        {error && <p className="error">{error}</p>}

        <input
          name="email"
          type="email"
          placeholder="Correo"
          required
          title="Ingresa un correo valido"
          onInvalid={(e) => e.currentTarget.setCustomValidity("Ingresa un correo valido")}
          onInput={(e) => e.currentTarget.setCustomValidity("")}
        />
        <input
          name="password"
          type="password"
          placeholder="Contrasena"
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

        <button className="btn-primary" disabled={loading}>
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <p className="muted">
          ¿No tienes cuenta? <Link className="link" to="/register">Registrate</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
