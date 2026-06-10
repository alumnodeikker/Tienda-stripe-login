import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-red-50 p-6">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 text-center border border-red-100">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
          ✕
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Pago Cancelado</h1>
        <p className="mt-2 text-gray-600 text-sm">
          No se ha realizado ningún cobro. Puedes volver a la tienda cuando quieras.
        </p>
        <Link 
          href="/" 
          className="mt-6 inline-block px-5 py-2.5 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg transition-colors text-sm shadow-sm"
        >
          Regresar a la tienda
        </Link>
      </div>
    </main>
  );
}
