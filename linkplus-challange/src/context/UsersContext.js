import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
} from "react";
import { fetchUsers } from "../api/usersApi";

const UsersStateContext = createContext(undefined);
const UsersDispatchContext = createContext(undefined);

const ACTIONS = {
  INIT: "INIT",
  ADD: "ADD",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
};

function usersReducer(state, action) {
  switch (action.type) {
    case ACTIONS.INIT:
      return {
        ...state,
        loading: false,
        error: action.error || null,
        users: action.users || [],
      };
    case ACTIONS.ADD:
      return { ...state, users: [action.user, ...state.users] };
    case ACTIONS.UPDATE:
      return {
        ...state,
        users: state.users.map((u) =>
          u.id === action.user.id ? action.user : u
        ),
      };
    case ACTIONS.DELETE:
      return { ...state, users: state.users.filter((u) => u.id !== action.id) };
    default:
      return state;
  }
}

const initialState = { users: [], loading: true, error: null };

export function UsersProvider({ children }) {
  const [state, dispatch] = useReducer(usersReducer, initialState);

  useEffect(() => {
    const cached = localStorage.getItem("users-cache");
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        dispatch({ type: ACTIONS.INIT, users: parsed });
        return;
      } catch (_) {}
    }
    let active = true;
    fetchUsers()
      .then((users) => {
        if (!active) return;
        const now = Date.now();
        const decorated = users.map((u, i) => ({
          ...u,
          createdAt: now - (users.length - i) * 1000,
        }));
        dispatch({ type: ACTIONS.INIT, users: decorated });
        localStorage.setItem("users-cache", JSON.stringify(decorated));
      })
      .catch((error) => {
        if (!active) return;
        dispatch({ type: ACTIONS.INIT, users: [], error });
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!state.loading) {
      localStorage.setItem("users-cache", JSON.stringify(state.users));
    }
  }, [state.users, state.loading]);

  const addUser = useCallback(
    (userData) => {
      const id = Math.max(0, ...state.users.map((u) => u.id)) + 1;
      const user = { id, createdAt: Date.now(), ...userData };
      dispatch({ type: ACTIONS.ADD, user });
      return user;
    },
    [state.users]
  );

  const updateUser = useCallback(
    (id, updates) => {
      const existing = state.users.find((u) => u.id === id);
      if (!existing) return;
      const user = { ...existing, ...updates };
      dispatch({ type: ACTIONS.UPDATE, user });
    },
    [state.users]
  );

  const deleteUser = useCallback((id) => {
    dispatch({ type: ACTIONS.DELETE, id });
  }, []);

  const value = state;
  const actions = { addUser, updateUser, deleteUser };

  return (
    <UsersStateContext.Provider value={value}>
      <UsersDispatchContext.Provider value={actions}>
        {children}
      </UsersDispatchContext.Provider>
    </UsersStateContext.Provider>
  );
}

export function useUsersState() {
  const ctx = useContext(UsersStateContext);
  if (ctx === undefined)
    throw new Error("useUsersState must be used within UsersProvider");
  return ctx;
}

export function useUsersActions() {
  const ctx = useContext(UsersDispatchContext);
  if (ctx === undefined)
    throw new Error("useUsersActions must be used within UsersProvider");
  return ctx;
}
