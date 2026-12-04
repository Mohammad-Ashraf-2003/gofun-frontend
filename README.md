# GoFun frontend

The frontend uses Next.js App Router, React, and TypeScript.

## Development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` to the backend URL.
3. Start the development server with `npm run dev` and open `http://localhost:3000`.

Available routes are `/Login`, `/SignUp`, `/Account`, and `/Logout`. The root route opens the account page for a valid session or redirects to login.

Login and signup call the ASP.NET API from Next.js Server Actions. The JWT is stored in an HTTP-only cookie; the browser does not read it. The account page verifies the session through the backend's `GET /api/Auth/Me` endpoint.

Use `npm run build` to create a production build and `npm start` to serve it.
# gofun-frontend
