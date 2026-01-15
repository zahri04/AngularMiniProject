# AngularTpProject

A simple Angular application for managing loan applications (dossiers), including login and signup pages.

## Features

- User authentication (mocked login/signup)
- Dashboard listing all loan applications (dossiers)
- Create a new loan application
- View detailed information for each application
- Sidebar navigation
- Settings page
- Mock data for demonstration

## Pages

- **Login**: `/login` — User login form
- **Signup**: `/signup` — User registration form
- **Dashboard**: `/dashboard` — List of all dossiers
- **New Application**: `/new-application` — Create a new loan application
- **Application Details**: `/application/:id` — View details of a specific application
- **Settings**: `/settings` — Application settings

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   ng serve
   ```
3. Open your browser at [http://localhost:4200](http://localhost:4200)

## Project Structure

- `src/app/pages/` — All main pages/components (login, signup, dashboard, etc.)
- `src/app/layout/` — Layout components (sidebar, header, main layout)
- `src/app/models/` — TypeScript interfaces and enums for data models
- `src/app/services/` — Services for data management (mocked with localStorage)

## Notes
- This project uses Angular standalone components and Angular Material for UI.
- Authentication is mocked for demonstration; no backend is used.
- All data is stored in browser localStorage.

---

Feel free to customize and extend the app for your needs!
