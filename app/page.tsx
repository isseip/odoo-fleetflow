"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Truck, Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LoginPage() {
  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  })
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "dispatcher",
  })

  // ---------------- LOGIN ----------------
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(loginForm),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error("Login Failed", {
          description: data.message || "Invalid credentials",
        })
        return
      }
      toast.success("Login Successful 🎉", {
        description: "Redirecting to dashboard...",
      })
      setTimeout(() => {
        router.push("/dashboard")
      }, 1000)
    } catch (error) {
      toast.error("Error", {
        description: "Something went wrong",
      })
    } finally {
      setLoading(false)
    }
  }

  // ---------------- REGISTER ----------------
  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerForm),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error("Registration Failed", {
          description: data.message || "Something went wrong",
        })
        return
      }
      toast.success("Registration Successful ✅", {
        description: "You can now login",
      })
      setRegisterForm({
        name: "",
        email: "",
        password: "",
        role: "dispatcher",
      })
    } catch (error) {
      toast.error("Error", {
        description: "Something went wrong",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Truck className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-center">FleetFlow</h1>
          <p className="text-sm text-muted-foreground text-center">
            Modular Fleet & Logistics Management
          </p>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="login" className="flex-1">
                Login
              </TabsTrigger>
              <TabsTrigger value="register" className="flex-1">
                Register
              </TabsTrigger>
            </TabsList>

            {/* LOGIN TAB */}
            <TabsContent value="login" className="mt-6">
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    required
                    value={loginForm.email}
                    onChange={(e) =>
                      setLoginForm({ ...loginForm, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      required
                      value={loginForm.password}
                      onChange={(e) =>
                        setLoginForm({ ...loginForm, password: e.target.value })
                      }
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {/* ---- FORGOT PASSWORD LINK ---- */}
                  <div className="mt-1 text-right">
                    <button
                      type="button"
                      onClick={() => router.push("/forgot-password")}
                      className="text-xs text-muted-foreground hover:text-primary underline-offset-4 hover:underline transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>
                <Button type="submit" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </TabsContent>

            {/* REGISTER TAB */}
            <TabsContent value="register" className="mt-6">
              <form onSubmit={handleRegister} className="flex flex-col gap-4">
                <div>
                  <Label>Full Name</Label>
                  <Input
                    required
                    value={registerForm.name}
                    onChange={(e) =>
                      setRegisterForm({ ...registerForm, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    required
                    value={registerForm.email}
                    onChange={(e) =>
                      setRegisterForm({ ...registerForm, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Password</Label>
                  <Input
                    type="password"
                    required
                    value={registerForm.password}
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        password: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Role</Label>
                  <select
                    className="flex h-9 w-full rounded-md border px-3 text-sm"
                    value={registerForm.role}
                    onChange={(e) =>
                      setRegisterForm({ ...registerForm, role: e.target.value })
                    }
                  >
                    <option value="manager">Fleet Manager</option>
                    <option value="dispatcher">Dispatcher</option>
                    <option value="safety">Safety Officer</option>
                    <option value="analyst">Financial Analyst</option>
                  </select>
                </div>
                <Button type="submit" disabled={loading}>
                  {loading ? "Registering..." : "Register"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}