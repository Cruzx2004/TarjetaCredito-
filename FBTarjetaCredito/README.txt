FBTarjetaCredito - Backend (lista para usar)

Endpoints:
- POST /cards
- POST /api/cards
- POST /guardarTarjeta
  => Espera JSON con al menos: name, number, expMonth, expYear, cvv
     (el backend acepta múltiples nombres para estos campos)

- GET /cards  => Lista tarjetas guardadas (solo para desarrollo)

Seguridad:
- El CVV **NO** se almacena. Solo guardamos masked_number, last4, exp, name, token, created_at.
- En producción DEBES usar HTTPS y un proveedor de pagos (Stripe/Adyen/etc.) para tokenizar realmente.

Instalación:
1. npm install
2. node init_db.js   (opcional)
3. node index.js

Servidor por defecto: http://localhost:4000