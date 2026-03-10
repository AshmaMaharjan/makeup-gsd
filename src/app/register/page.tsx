import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Create Account - GlamCart",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Create Account
        </h1>
        <RegisterForm />
      </div>
    </div>
  );
}
