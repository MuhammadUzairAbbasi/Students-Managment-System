"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { AuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Login = () => {
  const { user, login, isLoggedIn, isLoggingUp } = AuthStore();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn && user) {
      if (user.role === "SUPER_ADMIN") {
        router.push("/superadmin/dashboard");
      } else if (user.role === "SCHOOL_ADMIN") {
        router.push("/school/dashboard");
      }
    }
  }, [user, isLoggedIn]);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="bg-blue-600 h-screen overflow-hidden flex justify-center items-center">
      <main className="md:grid flex item-center justify-center md:grid-cols-2   bg-white w-[90%] h-[80%]">
        <div className="flex flex-col h-full justify-center items-center space-y-2">
          <h3 className="text-black font-bold mb-8 text-3xl">Welcome Back</h3>
          <Button
            variant="outline"
            className="flex justify-start items-center md:w-[50%]"
          >
            <FcGoogle className="" />{" "}
            <p className="ml-10">Login in with Google</p>
          </Button>
          <p className="text-gray-500 m-4 text-[12px]">OR LOGIN WITH EMAIL</p>
          <form
            onSubmit={handleLogin}
            className="flex flex-col gap-3 w-full md:w-[50%]"
          >
            <div className="grid w-full max-w-sm items-center gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                type="email"
                id="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-3">
              <Label htmlFor="password">Password</Label>
              <Input
                type="password"
                id="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Link href={""} className="text-[12px] text-right mb-2">
              Forgot your password?
            </Link>

            <Button className="bg-blue-800" type="submit">
              {isLoggingUp ? "Logging..." : "Submit"}
            </Button>
          </form>
        </div>
        <div className="w-full overflow-hidden hidden md:flex justify-center items-center">
          <img
            src="/images/right_side.jpg" // Path is relative to public/
            alt="My Logo"
            className="w-[100%] h-[100%]"
          />
        </div>
      </main>
    </div>
  );
};

export default Login;
