# NightFocus

A night-themed focus timer website. Still in early development.

![NightFocus timer with the background picker open](docs/screenshot.png)

## Features so far

- **Two timer modes:** count down or count up, switched with a small scroll wheel next to the timer. You can switch while the timer is paused and the time you already focused carries over.
- **Time rotor:** in countdown mode, a watch-style rotor under the timer sets the length from 5 minutes to 3 hours in 5-minute steps. Drag or flick it and the timer updates as you go.
- **Background picker:** click anywhere outside the timer to zoom out, then switch backgrounds with the arrows, a swipe, or the arrow keys. Your choice is saved in the browser.
- **Stars:** while you focus, a new star lights up about every 17 seconds (give or take a few). Each one flares up bright and then settles into a small glowing dot. Pausing keeps your stars, and Reset clears the sky.
- **Milky Way galaxy:** the stars fill in a tilted two-armed spiral galaxy. Faint dust shows its outline before you start, and the spiral gets clearer the longer you focus.
- **3-hour limit:** both timer modes stop at 3 hours.

## Planned

- More galaxy shapes and a picker to choose between them.
- Session history.
- Accounts so your history syncs across devices, with a backend API and a PostgreSQL or MySQL database.

## Project layout

```
client/   React app (Vite)
server/   backend API (coming later)
```

## Running it locally

You need Node.js 20 or newer.

```
cd client
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

The original plain HTML/CSS/JS version is saved under the git tag `v0.1.0-vanilla`.
