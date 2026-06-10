import { NextResponse } from "next/server";
import { auth } from "@/auth";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST() {
  try {
    // 1. Verificamos si el usuario inició sesión
    const sessionUser = await auth();

    if (!sessionUser || !sessionUser.user) {
      return NextResponse.json({ error: "Debes iniciar sesión primero" }, { status: 401 });
    }

    // 2. Extraemos el correo del usuario logueado
    const userEmail = sessionUser.user.email;

    // 3. Creamos la sesión de Stripe pasándole su correo automáticamente
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      customer_email: userEmail, // Vincula el pago al correo del login
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Curso de Programación Premium (Con Login)",
              description: "Acceso vinculado a tu cuenta de usuario.",
            },
            unit_amount: 2500, // $25.00
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Error en la API de pagos:", error);
    return NextResponse.json({ error: "Error al procesar el pago" }, { status: 500 });
  }
}
