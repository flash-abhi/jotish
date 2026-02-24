import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    if (trimmedUser === "testuser" && trimmedPass === "Test123") {
      localStorage.setItem("auth", "true");
      navigate("/list");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center gap-10 justify-center overflow-hidden bg-gradient-to-br from-green-400 via-emerald-500 to-green-300">
      <div className="w-2 h-2 absolute top-30 animate-ping rounded-full bg-white/80" />
      <div className="w-2 h-2 absolute left-20 bottom-30 animate-ping rounded-full bg-white/70" />
      <div className="w-2 h-2 absolute top-20 left-30 animate-ping rounded-full bg-white/70" />
      <div className="w-2 h-2 absolute top-20 right-30 animate-ping rounded-full bg-white/70" />

      <div className="hidden md:flex w-1/2  rounded-2xl text-white p-12 flex-col justify-center relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute w-72 h-72 bg-white/50 animate-pulse  rounded-full blur-3xl top-[-80px] left-[-80px]"></div>
        <div className="absolute w-72 h-72 bg-white/50 rounded-full blur-3xl bottom-[-80px] right-[-80px]"></div>

        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Welcome to <br />
          <span className="text-green-100">Jotish Employee Portal</span>
        </h1>

        <p className="text-lg text-green-100 mb-8">
          A smart dashboard solution designed to manage employee records,
          visualize salary insights, and capture real-time data efficiently.
        </p>
      </div>
      <div className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-green-200/30 rounded-full blur-3xl bottom-[-120px] right-[-100px] animate-pulse"></div>

      <div className="relative bg-white/20 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-[400px] border border-white/30">
        <h2 className="text-4xl mb-6   font-bold text-white text-center mb-2 tracking-wide">
          Login Page 💚
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Username */}
          <div className="relative">
            <input
              type="text"
              placeholder=" "
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="peer w-full px-4 pt-5 pb-2 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
            />
            <label
              className="absolute left-4 top-2 text-sm text-gray-600 
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-base 
            peer-placeholder-shown:text-gray-500 
            transition-all peer-focus:top-2 peer-focus:text-sm peer-focus:text-emerald-700"
            >
              Username
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="peer w-full px-4 pt-5 pb-2 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
            />
            <label
              className="absolute left-4 top-2 text-sm text-gray-600 
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-base 
            peer-placeholder-shown:text-gray-500 
            transition-all peer-focus:top-2 peer-focus:text-sm peer-focus:text-emerald-700"
            >
              Password
            </label>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/20 text-red-100 text-sm text-center py-2 rounded-lg border border-red-300">
              {error}
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 
            text-white font-semibold py-3 rounded-xl shadow-lg 
            hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Login
          </button>
        </form>

        {/*  Credentials Details */}
        <div className="mt-8 text-center text-white/90 text-sm">
          <p className="font-semibold mb-1">Demo Credentials</p>
          <p className="bg-white/20 rounded-lg px-3 py-1 inline-block">
            Username: <span className="font-bold">testuser</span>
          </p>
          <p className="bg-white/20 rounded-lg ml-3 px-3 py-1 inline-block mt-2">
            Password: <span className="font-bold ">Test123</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
