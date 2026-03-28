# Nexus Authentication & UI Update - Walkthrough

## 🔐 Authentication System

We implemented a robust authentication system using **NextAuth.js v5**. This allows us to secure specific pages and personalize the user experience.

### How It Works (Architecture)

1.  **Middleware Protection (`src/middleware.ts`)**:
    -   Before any page loads, this script checks if the user is logged in.
    -   **Protected Routes**: `/dashboard`, `/team-finder`, `/admin`.
    -   If a user tries to access these without logging in, they are immediately redirected to `/login`.
    -   **Public Routes**: `/` (Landing), `/events`.

2.  **Auth Provider (`src/lib/auth.ts`)**:
    -   We use the **Credentials Provider** for this demo.
    -   It verifies the email and password against our **SQLite Database**.
    -   If the user matches the hardcoded demo credentials, it creates a session for them.
    -   **Session Strategy**: We use **JWT (JSON Web Tokens)** for fast, stateless sessions.

3.  **Database (`dev.db`)**:
    -   We switched to **SQLite** for local development. This means the database lives in a file (`dev.db`) inside your project folder. No external server installation is required!

---

## 🎨 UI Improvements

1.  **Premium Login Page**: A split-screen design with a glassmorphism card and a decorative gradient sidebar.
2.  **Dynamic Header**:
    -   **Logged Out**: Shows a "Sign In" button.
    -   **Logged In**: Shows your User Avatar. Clicking it opens a dropdown menu with "Dashboard", "Profile", and "Log out".
    -   **Admin Only**: The "Admin" link in the navigation only appears if you are logged in as an Admin.
3.  **Consistent Layout**: All inner pages (`/events`, `/dashboard`, etc.) now use a centered `max-w-screen-xl` container for a clean, professional look.

---

## 🧪 How to Test (Demo Steps)

### 1. Public Access
-   Go to **Home** (`/`) or **Events** (`/events`).
-   Notice you can browse freely. The header shows a **Sign In** button.

### 2. Try Protected Access
-   Click on **Dashboard** or **Squad Up**.
-   You will be redirected to the **Login Page**.

### 3. Login as Student
-   Use these credentials (pre-filled for convenience):
    -   **Email**: `student@nexus.com`
    -   **Password**: `password`
-   Click **Sign In**.
-   You are redirected to the **Dashboard**.
-   Look at the **Header**: You now see your Avatar!
-   Click **Squad Up**: You can now access the page.
-   Click **Admin**: You still CANNOT see/access the Admin panel (restricted role).

### 4. Login as Admin
-   Log out (click Avatar -> Log out).
-   Sign in again with:
    -   **Email**: `admin@nexus.com`
    -   **Password**: `password`
-   Now look at the **Header**: The **Admin** link is visible!
-   Click it to access the System Administration panel.

---

## 🛠️ Code Key Files

-   `src/lib/auth.ts`: Configuration for NextAuth, including demo accounts.
-   `src/middleware.ts`: Rules for protecting routes.
-   `src/app/login/page.tsx`: The UI for the login page.
-   `prisma/schema.prisma`: Database schema (User, Account, Session).
