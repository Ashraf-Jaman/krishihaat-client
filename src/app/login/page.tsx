import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login — KrishiHaat",
  description: "Login to your KrishiHaat account to manage pre-orders and harvests.",
};

export default function LoginPage() {
  return (
    <AuthShell
      imageSrc="/images/auth/login-mangoes.jpg"
      imageAlt="Woven bamboo basket filled with ripe golden Bangladeshi mangoes and fresh green leaves"
      title="Welcome Back!"
      subtitle="Login to your KrishiHaat account"
    >
      <LoginForm />
    </AuthShell>
  );
}
