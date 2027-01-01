# Society Management Portal

A web app for a housing society. Residents describe a problem to a chat assistant, and it registers a complaint. Admins see all complaints and update their status.

## Features

**Residents**
- Sign up with a block and flat number, log in and log out.
- Describe a problem in their own words. The assistant asks for missing details and prepares the complaint.
- Check the complaint before they submit it.
- See their own complaints and follow the status.

**Admins**
- See all complaints, with the name and flat of the resident.
- Filter the complaints by status.
- Change the status: Pending, In Progress or Resolved.

If the AI is not available, the chat asks fixed questions instead.

## Technology

| Part | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express, TypeScript, Zod |
| Database | MongoDB with Mongoose |
| AI | Google Gemini API |

## Run it on your computer

You need Node.js 24 and a MongoDB server on port 27017.

1. Install the packages:

   ```bash
   npm install
   npm install --prefix backend
   ```

2. Create the settings file:

   ```bash
   cp backend/.env.example backend/.env
   ```

3. Optional: to use the AI assistant, set `GEMINI_API_KEY` in `backend/.env`. You can get a free key from [Google AI Studio](https://aistudio.google.com).

4. Create the first admin. The command asks for a name, an email and a password:

   ```bash
   npm run create-admin --prefix backend
   ```

5. Start the backend:

   ```bash
   npm run dev --prefix backend
   ```

6. In a second terminal, start the frontend:

   ```bash
   npm run dev
   ```

7. Open http://localhost:5173. Residents create their account on the sign-up page.

## API

| Request | Who | Purpose |
|---|---|---|
| `POST /api/auth/signup` | Everyone | Create a resident account |
| `POST /api/auth/login` | Everyone | Log in |
| `POST /api/auth/logout` | Everyone | Log out |
| `GET /api/auth/me` | Everyone | Get the logged-in user |
| `GET /api/health` | Everyone | Check the API and the database |
| `POST /api/assistant` | Logged-in users | Get the next message of the assistant |
| `GET /api/categories` | Logged-in users | List the categories |
| `POST /api/complaints` | Residents | Create a complaint |
| `GET /api/complaints` | Logged-in users | List complaints: residents see their own, admins see all |
| `GET /api/complaints/:id` | Logged-in users | Get one complaint |
| `PATCH /api/complaints/:id/status` | Admins | Change the status |

## Security

- Passwords are stored as scrypt hashes with a random salt.
- The login session is in an `HttpOnly` cookie. The database stores only a hash of the session token.
- The API checks the role and the owner on every request.

## Known limits

- Sign-up does not check that a person lives in the flat.
- There is no limit on login attempts yet. Add one before you put the app on the internet.
- There is no password reset.
