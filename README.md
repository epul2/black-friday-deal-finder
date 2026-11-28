[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun · black-friday-deal-finder-01 rank](https://make.fun/rank/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01&repo=black-friday-deal-finder-01/epul2/black-friday-deal-finder)
[![make.fun · black-friday-deal-finder-01 reward](https://make.fun/reward/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01&repo=black-friday-deal-finder-01/epul2/black-friday-deal-finder)

# DealHound — Real Black Friday & Cyber Monday Deals, Checked Today

A static deal-finder site of real Black Friday and Cyber Monday deals, built
for the make.fun bounty
[Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

**21 deals, 7 stores, every price checked 28 November 2026** at the store's
own product page or in a deals source naming the store. Each deal shows its
product, store, sale price, usual price, discount, a link to the store, when
its price was checked, where it was read — and an honest verdict:

- **NEW LOW** — the lowest price we could find for it this year
- **STRONG DEAL** — a deep cut below its recent typical price
- **ROUTINE SALE** — a discount you see often

The site is searchable and filterable by category, store and discount, sorts
by verdict, biggest discount, lowest price or name, and compares the same
product across stores where it is cheaper elsewhere. It runs from static
files with no network request, on a desktop and on a phone.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

or open `app/index.html` in a browser. The hand-in program is `main.ts`
(Node 22): it copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
