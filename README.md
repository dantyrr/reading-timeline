# My reading timeline

**[View the timeline → dantyrr.github.io/reading-timeline](https://dantyrr.github.io/reading-timeline/)**

Every book I've read since 2015, laid out by month. It shows the stretches when I was listening to podcasts instead, how far I've got toward reading a book about every U.S. president, and which stretches of history from 1850 to 2025 my history books and biographies cover.

Two switches at the top color the books: one for books about a president, one for books about the American century (any book that covers part of 1900–2000).

![The reading timeline](docs/screenshot.png)

## View it

The timeline is live at <https://dantyrr.github.io/reading-timeline/>, published by GitHub Pages from the `main` branch.

To run it on your own computer instead: the page reads its data from `data/books.csv`, so it needs to be served rather than opened straight from disk. From this folder:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Update it

Everything comes from `data/books.csv`, one row per book:

| Column | What goes in it |
|---|---|
| `Title` | Book title |
| `Author` | Author(s) |
| `Date` | When I finished it, as `YYYY-MM-DD`. Books with no date are counted but left off the timeline. |
| `Date note` | Blank if the date is exact. `month`: only the month is known. `logged`: no finish date, so this is when I logged it. `estimated`: the month is a best guess, so only the month is shown. `earlier`: read as a kid, a teen or in college, when exactly I don't know, so it has no date and stays off the timeline. |
| `Read again` | Dates I read it again, separated by `;`, as `YYYY-MM-DD` or `YYYY-MM`. Each one shows as an open circle. |
| `Status` | `Read` shows on the page. Anything else, such as `Reading`, is skipped. |
| `President` | The president(s) the book is about, separated by `;`. This lights up their tile, and selecting the tile lists the book. |
| `Covers from` | For history books and biographies: the first year the book covers, such as `1917`. Books with these two years filled in go on the history chart. |
| `Covers to` | The last year the book covers. Use the same year as `Covers from` for a book about a single year. |
| `Caveat` | `yikes`: books in a row with this get a bracket and a "yikes" in the book list. `not endorsed`: gets a "read, not endorsed" tag. Both say "Read, not endorsed" when you point at the book in the charts. |

Podcast stretches are found automatically wherever 4 or more months in a row have no book. To mark shorter ones, add a row to `data/podcasts.csv` with the first and last month, as `YYYY-MM`.

Novels, science, travel and books that span many centuries are left without years, so they stay off the history chart. The chart starts at 1850, so books entirely about earlier times are left off it too.

Edit the file, commit and push. GitHub Pages republishes within a minute or two.

## Files

- `index.html`: the page
- `js/dash.js`: loads the CSV, works out the totals and redraws the charts
- `css/theme.css`: colors and type, with a dark mode
- `vendor/d3.v7.min.js`: [D3](https://d3js.org) v7.9.2, ISC license (`vendor/d3-LICENSE`)
