"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [loginName, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://172.12.99.99:6069/api/v2/Auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ loginName, password }),
      });
      console.log("res", res);
      const data = await res.json();
        console.log("data", data);

      if (!data.status) {
        setError(data.message || "Нэвтрэхэд алдаа гарлаа");
        return;
      }

      localStorage.setItem("token", data.result.token);
      localStorage.setItem("user", JSON.stringify(data.result.user));
      localStorage.setItem("modules", JSON.stringify(data.result.modules));

      router.push("/dashboard");
    } catch {
      setError("Сервертэй холбогдож чадсангүй");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl bg-white/90 backdrop-blur border border-slate-200 shadow-lg p-7 space-y-5"
      >
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-xl font-semibold text-slate-900">
            Нэвтрэх
          </h1>
          <p className="text-sm text-slate-500">
            Системд нэвтрэх
          </p>
        </div>

        {/* Login name */}
        <div className="space-y-1">
          <label className="text-sm text-slate-600">Login name</label>
          <input
            type="text"
            value={loginName}
            onChange={(e) => setLoginName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 text-black" 
            required
          />
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="text-sm text-slate-600">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            required
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-xs text-red-500 text-center">{error}</p>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white
                     hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Түр хүлээнэ үү..." : "Нэвтрэх"}
        </button>
      </form>
    </div>
  );
}
