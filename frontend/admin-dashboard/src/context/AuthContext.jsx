import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(undefined);

const MOCK_USERS = [
  {
    id: "1",
    email: "admin@newsportal.com",
    name: "Admin User",
    role: "admin",
    contact: "+1 555-0100",
    address: "123 Admin Street, New York, NY",
  },
  {
    id: "2",
    email: "writer@newsportal.com",
    name: "John Writer",
    role: "writer",
    contact: "+1 555-0101",
    address: "456 Writer Lane, Los Angeles, CA",
  },
];

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [userPasswords, setUserPasswords] = useState(() => {
    const saved = localStorage.getItem("userPasswords");
    return saved
      ? JSON.parse(saved)
      : {
          "admin@newsportal.com": "admin123",
          "writer@newsportal.com": "writer123",
        };
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem("userPasswords", JSON.stringify(userPasswords));
  }, [userPasswords]);

  const login = async (email, password) => {
    const foundUser = MOCK_USERS.find((u) => u.email === email);
    const storedPassword = userPasswords[email];

    if (foundUser && storedPassword === password) {
      const savedUserData = localStorage.getItem(`userData_${foundUser.id}`);
      const mergedUser = savedUserData
        ? { ...foundUser, ...JSON.parse(savedUserData) }
        : foundUser;
      setUser(mergedUser);
      localStorage.setItem("user", JSON.stringify(mergedUser));
      return { success: true };
    }
    return { success: false, error: "Invalid email or password" };
  };

  const signup = async (name, email, password) => {
    const existingUser = MOCK_USERS.find((u) => u.email === email);
    if (existingUser || userPasswords[email]) {
      return { success: false, error: "Email already registered" };
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      name,
      role: "writer",
      contact: "",
      address: "",
    };

    MOCK_USERS.push(newUser);
    setUserPasswords((prev) => ({ ...prev, [email]: password }));
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const updateProfile = (updates) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      localStorage.setItem(`userData_${user.id}`, JSON.stringify(updates));
    }
  };

  const changePassword = (currentPassword, newPassword) => {
    if (user && userPasswords[user.email] === currentPassword) {
      setUserPasswords((prev) => ({ ...prev, [user.email]: newPassword }));
      return { success: true };
    }
    return { success: false, error: "Current password is incorrect" };
  };

  const requestPasswordReset = (email) => {
    const foundUser = MOCK_USERS.find((u) => u.email === email);
    if (foundUser) {
      const token = Math.random().toString(36).substring(2, 15);
      localStorage.setItem(
        "resetToken",
        JSON.stringify({ email, token, expires: Date.now() + 3600000 }),
      );
      return { success: true, token };
    }
    return { success: false, error: "Email not found" };
  };

  const resetPassword = (token, newPassword) => {
    const resetData = JSON.parse(localStorage.getItem("resetToken") || "{}");
    if (resetData.token === token && resetData.expires > Date.now()) {
      setUserPasswords((prev) => ({ ...prev, [resetData.email]: newPassword }));
      localStorage.removeItem("resetToken");
      return { success: true };
    }
    return { success: false, error: "Invalid or expired token" };
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAdmin,
        updateProfile,
        changePassword,
        requestPasswordReset,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export { AuthProvider, useAuth };
