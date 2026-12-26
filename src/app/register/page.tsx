import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Register — KrishiHaat",
  description: "Create your KrishiHaat buyer or verified operator account.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      imageSrc="/images/auth/login-mangoes.jpg"
      imageAlt="Fresh Bangladeshi seasonal mangoes harvested for pre-order"
      title="Create your KrishiHaat account"
      subtitle="Join as a city buyer or a verified farmer cooperative."
    >
      <SignUpForm />
    </AuthShell>
  );
}
