import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Log In - GlamCart",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Log In
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
