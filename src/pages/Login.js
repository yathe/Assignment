import { useState } from "react";
import { useLoginUserMutation } from "../ReduxQuery/auth";
import {useNavigate} from "react-router-dom";
export default function Login({onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const navigate=useNavigate();
  const [loginUser, { data,isLoading, error }] = useLoginUserMutation();

  async function handleLoginSubmit(e) {
    e.preventDefault();

    const result = await loginUser({ email, password,role });

    if (result?.data) {
      alert("Login Successful: " + result.data.user.role);
      onLogin();
       console.log("Redirect to Admin AddProduct",result.data.role);
      if (result.data.user.role === "admin") {
       
        navigate("/admin/AddProduct");
      } else {
        console.log("Redirect to Home");
      }
    } else {
      alert(error?.message || "Login Failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
      <div className="bg-white/10 backdrop-blur-lg shadow-xl rounded-2xl p-8 w-full max-w-md border border-white/20">
        
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img
            className="w-24"
            src="https://assets.stickpng.com/thumbs/6160562276000b00045a7d97.png"
            alt=""
          />
        </div>

        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Login
        </h1>

        <form onSubmit={handleLoginSubmit} className="space-y-4">

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
           <h1 className="text-3xl font-bold text-left text-white mb-6">
          Role
        </h1>
          {/* Role Toggle */}
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              className={`flex-1 py-2 rounded-xl border ${
                role === "user"
                  ? "bg-white text-indigo-600 font-semibold"
                  : "bg-transparent text-white border-white/40"
              }`}
              onClick={() => setRole("user")}
            >
              User
            </button>
            <button
              type="button"
              className={`flex-1 py-2 rounded-xl border ${
                role === "admin"
                  ? "bg-white text-indigo-600 font-semibold"
                  : "bg-transparent text-white border-white/40"
              }`}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
          </div>

          {/* Submit */}
          <button
            className="w-full py-3 mt-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition"
          >
            Login
          </button>
{isLoading && <p>Loading...</p>}
      {data && <p>Welcome {data.user.role}</p>}
      {error && <p style={{ color: "red" }}>{error.message}</p>}
          {/* Register */}
          <p className="text-center text-white/80 mt-2">
            Don't have an account?{" "}
            <span className="underline cursor-pointer text-white">
              Register now
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
