import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-green-50 p-6">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 text-center border border-green-100">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          ✓
        </div>
        <h1 className="text-2xl font-bold text-gray-900">¡Compra Completada!</h1>
        <p className="mt-2 text-gray-600 text-sm">
          El pago con tu cuenta ha sido exitoso. Tu acceso al Curso Premium ya está activo.
        </p>
        <Link 
          href="/" 
          className="mt-6 inline-block px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors text-sm shadow-sm"
        >
          Ir al Inicio
        </Link>
      </div>
    </main>
  );
}
