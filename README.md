# 🔑 Guía de Next.js + NextAuth (Auth.js) + Stripe CLI

Este documento explica el flujo completo de una tienda digital con inicio de sesión y pagos automatizados.

---

## 🏗️ 1. Estructura Profesional del Proyecto (`src/`)

Para que el proyecto compile sin errores en Next.js con Turbopack, los archivos clave deben estar ordenados exactamente así:

* 📁 `src`
  * 📁 `app`
    * 📁 `api`
      * 📁 `auth` ➔ 📁 `[...nextauth]` ➔ 📄 `route.js` (Manejador del Login)
      * 📁 `pagos` ➔ 📄 `route.js` (API inteligente de Stripe)
    * 📁 `cancel` ➔ 📄 `page.jsx` (Pantalla roja de cancelación)
    * 📁 `success` ➔ 📄 `page.jsx` (Pantalla verde de éxito)
    * 📄 `page.jsx` (Tienda principal con lógica de sesión)
  * 📁 `components`
    * 📄 `CheckoutButton.jsx` (Botón interactivo de cliente)
  * 📄 `auth.js` (Configuración central de usuarios)

---

## ⚙️ 2. Variables de Entorno Obligatorias (`.env.local`)

```env
# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_URL=http://localhost:3000

# NextAuth (Llave para encriptar las sesiones)
AUTH_SECRET=mi_clave_secreta_del_login_2026
```

---

## 🧠 3. Lógica del Flujo de Datos (Cómo se conectan)

1. **El Login (`src/auth.js`)**: Configura un usuario simulado de pruebas. Si el correo es `test@correo.com` y la clave es `123456`, el sistema le genera una sesión activa.
2. **La Página Principal (`src/app/page.jsx`)**: Es un *Server Component*. Revisa si existe `session`. Si no existe, bloquea la tienda y muestra el botón de Iniciar Sesión. Si existe, muestra el botón de compra.
3. **El Botón (`src/components/CheckoutButton.jsx`)**: Es un *Client Component* (`"use client"`). Hace un `fetch` hacia nuestra API de pagos cuando el usuario hace clic.
4. **La API de Pagos (`src/app/api/api/pagos/route.js`)**: Recupera los datos del usuario logueado usando `auth()`. Si el usuario es real, extrae su email y se lo pasa a Stripe en la propiedad `customer_email: userEmail`. De esta forma, el correo aparece ya rellenado en la pasarela.

---

## ⚡ 4. Recordatorio para el Examen
* **Error `POST defined multiple times`**: Pasa si mezclas el código de pagos dentro del archivo de NextAuth. Cada `route.js` debe estar en su propia carpeta independiente.
* **Error `404 Not Found` en /success o /cancel**: Ocurre si dejas las carpetas de las páginas sueltas en `src`. Recuerda que en el App Router, **todas las páginas visuales deben ir dentro de `app`**.
