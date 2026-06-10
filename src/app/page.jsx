import { auth, signIn, signOut } from "@/auth";
import CheckoutButton from "@/components/CheckoutButton";

export default async function Home() {
  // 1. Revisamos si hay una sesión activa de usuario
  const session = await auth();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 border border-gray-100 text-center">
        
        {/* CASO 1: Si el usuario NO está logueado */}
        {!session ? (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Tienda con Login</h1>
            <p className="text-gray-600 text-sm mb-6">
              Debes iniciar sesión con tu cuenta de alumno para poder acceder a la pasarela de pago.
            </p>
            
            {/* Formulario que conecta con NextAuth para iniciar sesión */}
            <form
              action={async () => {
                "use server";
                await signIn();
              }}
            >
              <button
                type="submit"
                className="w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm"
              >
                Iniciar Sesión
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-3">Prueba con: test@correo.com / 123456</p>
          </div>
        ) : (
          /* CASO 2: Si el usuario SÍ está logueado */
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-green-600 bg-green-50 px-3 py-1 rounded-full">
              Sesión Activa
            </span>
            
            <h2 className="mt-4 text-xl font-bold text-gray-900">¡Hola, {session.user.name}!</h2>
            <p className="text-xs text-gray-500 mb-6">{session.user.email}</p>
            
            <div className="border-t border-b border-gray-100 py-6 my-6">
              <h3 className="font-semibold text-gray-800 text-left">Curso Premium (Con Login)</h3>
              <p className="text-gray-600 text-xs text-left mt-1 mb-4">
                Tu compra quedará vinculada automáticamente a tu correo: <strong>{session.user.email}</strong>.
              </p>
              
              {/* Llamamos al botón interactivo de Stripe que creamos en components */}
              <CheckoutButton />
            </div>

            {/* Formulario para cerrar sesión */}
            <form
              action={async () => {
                "use server";
                await signOut();
              }}
            >
              <button
                type="submit"
                className="text-sm text-red-500 hover:underline"
              >
                Cerrar Sesión
              </button>
            </form>
          </div>
        )}

      </div>
    </main>
  );
}
