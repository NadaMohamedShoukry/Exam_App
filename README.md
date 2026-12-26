# Exam App

A web app where students take timed exams inside diplomas, and admins manage the content.
It is built with Next.js and connects to a separate Express REST API.

## Features

**Students**

- Register, log in and reset a forgotten password
- Browse diplomas and their exams
- Take a timed exam, one question at a time
- See results with correct and wrong answers
- Edit the profile, change email with a verification code, or delete the account

**Admins**

- Add, edit, view and delete diplomas, exams and questions
- Add questions one at a time or in bulk
- Search, filter, sort and page through lists
- Review audit logs
- Role-based permissions; immutable items are marked as such

## Tech stack

| Area                 | Tool                               |
| -------------------- | ---------------------------------- |
| Framework            | Next.js 16 (App Router, Turbopack) |
| Language             | TypeScript                         |
| Styling              | Tailwind CSS, shadcn/ui            |
| Authentication       | NextAuth.js                        |
| Server data          | TanStack Query, Axios              |
| Forms and validation | React Hook Form, Zod               |
| Icons and messages   | Lucide, React Hot Toast            |

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 20.9 or newer
- [Git](https://git-scm.com)
- The Exam App Express API, running and reachable

### 1. Download

Clone the repository (replace `<repository-url>` with the project's URL):

```bash
git clone <repository-url> exam_app
cd exam_app
```

Without Git, open the repository page, choose **Code → Download ZIP**, and extract it.

### 2. Install

```bash
npm install
```

### 3. Configure

Create a file named `.env.local` in the project root:

```env
# URL of the Express API
API_URL=http://localhost:5000

# URL of this app
NEXTAUTH_URL=http://localhost:3000

# Any long random string
NEXTAUTH_SECRET=replace-me
```

To generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Never commit `.env.local`.

### 4. Run

```bash
npm run dev
```

Open http://localhost:3000.

### Production build

```bash
npm run build
npm start
```

## How to use

### As a student

1. Create an account or log in.
2. Open **Diplomas** and choose one.
3. Pick an exam and start it.
4. Answer the questions using **Next** and **Previous**.
5. Press **Submit**. The exam also submits when the time runs out.
6. Review your results, then restart or explore other exams.

### As an admin

Log in with an admin account.

- **Diplomas:** add a diploma with an image, title and description.
- **Exams:** create an exam, choose its diploma and set the duration in minutes.
- **Questions:** save the exam first, then add questions. Each needs 2 to 4 answers with one marked correct.
- **Bulk Add Mode:** write several questions and save them together.
- **Audit logs:** see who created, updated or deleted items, and when.

## Project structure

```
src/
  app/          Pages, layouts and API route handlers
    (auth)/     Login and registration
    (user)/     Student dashboard
    (admin)/    Admin dashboard
  features/     Code grouped by feature (diplomas, exams, questions, ...)
  shared/       Reusable components, hooks and helpers
  components/   shadcn/ui components
```

Inside a feature:

```
components/     UI
lib/            API calls, server actions, hooks, schemas and types
```

### How data flows

```
Read:   component → query hook → route handler → Express API
Change: component → mutation hook → server action → Express API
```

The Express access token stays on the server.

## Troubleshooting

| Problem                                | Try                                                            |
| -------------------------------------- | -------------------------------------------------------------- |
| Login fails or the session is empty    | Check `NEXTAUTH_SECRET` and `NEXTAUTH_URL`, then sign in again |
| Data does not load                     | Make sure the API is running and `API_URL` is correct          |
| Changes to `.env.local` have no effect | Restart the dev server                                         |
| Strange hydration or routing errors    | Stop the server, delete `.next`, and run it again              |
