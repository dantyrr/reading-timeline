# My reading timeline

**[View the timeline → dantyrr.github.io/reading-timeline](https://dantyrr.github.io/reading-timeline/)**

Every book I've read since 2015, laid out by month. It shows the stretches when I was listening to podcasts instead, and how far I've got toward reading a book about every U.S. president.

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
| `President` | The president(s) the book is about, separated by `;`. This lights up their tile. |

Edit the file, commit and push. GitHub Pages republishes within a minute or two.

## Files

- `index.html`: the page
- `js/dash.js`: loads the CSV, works out the totals and redraws the charts
- `css/theme.css`: colors and type, with a dark mode
- `vendor/d3.v7.min.js`: [D3](https://d3js.org) v7.9.2, ISC license (`vendor/d3-LICENSE`)
