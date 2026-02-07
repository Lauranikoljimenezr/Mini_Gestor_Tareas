import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { store } from "../redux/store";
import Login from "../pages/Login";

test("renders login form", () => {
  render(
    <Provider store={store}>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </Provider>
  );

  expect(screen.getByText("Iniciar sesion")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Correo")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Contrasena")).toBeInTheDocument();
});
