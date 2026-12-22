# E-vote Kahmi

Prototype of an electronic voting app: voters pick a candidate, and an admin area shows the results. The interface is in Indonesian.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS and Recharts.

## Run it

```bash
cd code
npm install
npm run dev
```

Then open http://localhost:3000.

## Pages

| Path | What it shows |
|---|---|
| `/` | Choose voter or admin mode |
| `/user` | Candidates and voting |
| `/results` | Results |
| `/dashboard/admin` | Admin dashboard |
| `/dashboard/admin/results` | Results for the admin |

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/candidates` | List candidates |
| GET | `/api/candidates/:id` | One candidate |
| GET | `/api/votes` | Voting statistics |
| POST | `/api/votes` | Submit a vote: `{ "candidateId": 1 }` |
| POST | `/api/admin/reset` | Reset the votes |

## Limits

This is a prototype and is not ready for a real election. Votes are kept in memory and disappear on restart, candidates are sample data, and there is no real login for voters or admins.
