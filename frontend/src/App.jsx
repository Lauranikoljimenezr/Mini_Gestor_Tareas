import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskList from "./pages/TaskList";
import TaskCreate from "./pages/TaskCreate";
import TaskEdit from "./pages/TaskEdit";
import PrivateRoute from "./routes/PrivateRoute";
import { loadMe } from "./redux/authSlice";
import { removeTask, upsertTask } from "./redux/taskSlice";
import { connectEcho, disconnectEcho } from "./realtime/echo";

function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(loadMe());
    }
  }, [dispatch, token, user]);

  useEffect(() => {
    if (!token || !user) {
      disconnectEcho();
      return;
    }

    const echo = connectEcho(token);
    const channel = echo.private(`users.${user.id}`);

    channel.listen(".task.changed", (event) => {
      if (event.action === "deleted") {
        dispatch(removeTask(event.task.id));
      } else {
        dispatch(upsertTask(event.task));
      }
    });

    return () => {
      echo.leave(`private-users.${user.id}`);
    };
  }, [dispatch, token, user]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <TaskList />
          </PrivateRoute>
        }
      />

      <Route
        path="/new"
        element={
          <PrivateRoute>
            <TaskCreate />
          </PrivateRoute>
        }
      />

      <Route
        path="/edit/:id"
        element={
          <PrivateRoute>
            <TaskEdit />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
