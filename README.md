# Statsify

Statsify shows statistics from your full Spotify listening history. It runs entirely in your browser: you import the JSON files from your Spotify data export, and Statsify turns them into tables of your favourites, your most skipped tracks and your listening habits.

Your data never leaves your computer. There is no server and no account, and nothing is uploaded anywhere.

## Why I built this

A few months ago, I needed to put together a data analysis project, and my first idea was to analyse my own Spotify history. I wrote a few Python scripts for it, which you can also find on my profile.

I wanted to learn how web development works and go beyond what we cover at school, so I decided to turn those scripts into something bigger that my friends could use too: a web application.

At first, I was tempted to vibe code the UI, so the first version was written by Claude. Then I realised that this wasn't why I wanted to build the project. I started a new branch and relearned HTML and CSS, which I had last used in high school. Once the pages were done, I learned the basics of JavaScript and translated my Python functions into it.

I wrote all of the code in this version by hand. I used Claude to help me find bugs, guide me through the process, and explain CSS and JavaScript concepts and the features HTML, CSS and JavaScript offer.

Next, I plan to improve the design, and maybe add more statistics or some graphs. I would also like to add simple, privacy-friendly visit analytics: counting page views without cookies and without collecting any personal data, so the app keeps its promise that your data stays with you.

## Features

- **Favourites:** your top tracks, artists, albums and podcasts.
- **Most skipped:** what you skip the most, or the least.
- **Activity:** how your listening changes by year, month, date, day of the week or hour.

You can filter every view by year, month, day of the month, day of the week and hour, and choose how many results to show.

## Getting your data

Statsify needs your **Extended streaming history**. The basic "Account data" package only covers the past year.

1. Sign in on the [Spotify Account Privacy page](https://www.spotify.com/account/privacy/).
2. Scroll down to **Download your data** and tick **Extended streaming history**.
3. Click **Request data**, then confirm the request using the link Spotify emails you.
4. Wait for the email with the download link. It can take up to 30 days.
5. Download and unzip the archive. Your history is in files named like `Streaming_History_Audio_*.json`.

The same steps are on the app's **Download JSONs** page.

## How it works

- Statsify reads the imported JSON files and loads them into an in-memory SQLite database ([sql.js](https://github.com/sql-js/sql.js)). Music and podcasts go into separate tables, and duplicate plays are skipped.
- The database is saved in your browser's IndexedDB, so you only have to import once. Use **Delete history** on the start page to remove it.
- Each statistics page runs a SQL query on that database and shows the result as a table.

## Project structure

```
index.html            start page and file import
favourites.html       top tracks, artists, albums, podcasts
skipped.html          most and least skipped
activity.html         listening activity over time
download_jsons.html   how to get your Spotify data
scripts/              page logic, data import, IndexedDB storage
styles/               stylesheets
libs/                 sql.js (SQLite compiled to WebAssembly)
```

## Credits

- [sql.js](https://github.com/sql-js/sql.js) (MIT license), bundled in `libs/`.

Statsify is not affiliated with or endorsed by Spotify.
