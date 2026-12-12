# GoFun Jordan

The frontend for a Jordanian tourism platform where visitors can explore destinations and local experiences, preview a trip planner, register, sign in, and view their account.

Built with Next.js App Router, React, and TypeScript. The project uses Sass Modules for styling and Axios to communicate with the backend.

## Getting started

You will need Node.js and npm. The GoFun backend must also be running to use authentication.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and update the backend URL if needed:

   ```env
   BACKEND_API_URL=http://localhost:5227
   ```

   The application uses this URL by default if the variable is not set. The backend must be reachable from the Next.js server.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [localhost:3000](http://localhost:3000).

## Routes

| Route | Description |
| --- | --- |
| `/` | Checks the session and redirects to the account or login page. |
| `/Login` | Sign in. |
| `/SignUp` | Create an account. |
| `/Logout` | Sign out. |
| `/Account` | Account interface. |
| `/DestinationsAndGovernorates` | Explore destinations, filters, and the map. |
| `/Experiences` | Browse, search, filter, and sort experiences. |
| `/AiRoute` | Preview the trip planner and select travel preferences. |

Destination and experience data is currently stored in the frontend. Some buttons and sections are presentational and are not yet connected to booking services. The experiences page also uses some externally hosted images. The AI route page displays a sample itinerary and map; AI generation and booking are not connected, and their buttons are disabled.

## Authentication

Registration and login use Server Actions to call the backend's `POST /api/Auth/Register` and `POST /api/Auth/Login` endpoints. The session token is stored in an HTTP-only cookie. The home route uses `GET /api/Auth/Me` to verify the session before redirecting. Signing out clears the cookie.

## Project structure

```text
app/                    Next.js routes, Server Actions, and session logic
src/Authentication/     Sign-up, login, and account components
src/Header Links/       Destinations, experiences, and trip planner interfaces
src/GoFunHeader/        Shared site header
src/GoFunFooter/        Shared site footer
src/Interfaces/         TypeScript interfaces
public/                 Images and static assets
```

## Commands

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm start         # Serve the production build
npm run lint      # Run ESLint
npm run lint:fix  # Apply available ESLint fixes
```
