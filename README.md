[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/epul2/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/epul2/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Real Black Friday & Cyber Monday Deals, Checked Today

A static deal-finder site of real Black Friday and Cyber Monday deals, built
for the make.fun bounty
[Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

**56 deals, 19 stores, every price checked 28 November 2026** at the store's
own product page or in a deals source naming the store. Each deal shows its
product, store, sale price, usual price, discount, a link to the store, when
its price was checked, where it was read — an honest verdict, and an **honest
score (0–100)** computed from discount depth, verdict, cheapest-store
comparison, and a −10 penalty when the usual price is flagged as padded:

- **NEW LOW** — the lowest price we could find for it this year
- **STRONG DEAL** — a deep cut below its recent typical price
- **ROUTINE SALE** — a discount you see often

A **Padded was** flag calls out a usual price that looks inflated — the
product sold at or below the sale price before — instead of counting the fake
discount. The front page shows the totals: deals checked, stores, lowest-ever
count, average saving, total saving, and how many padded "was" prices were
caught.

The site is searchable and filterable by category, store and discount, sorts
by honest score (default), verdict, biggest discount, lowest price or name,
and compares the same product across stores where it is cheaper elsewhere. It
runs from static files with no network request, on a desktop and on a phone.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

or open `app/index.html` in a browser. The hand-in program is `main.ts`
(Node 22): it copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
