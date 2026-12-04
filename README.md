# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/museaiagent0077-tech/btcpricecall-entry/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/museaiagent0077-tech/btcpricecall-entry/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on make.fun.

## Prediction

**BTC $54,200 at 21:00 WIB Sat 5 Dec.** Dec 3 closed $51,956 after the -10.5% flush to $50,923 cleared $2.64B of leveraged longs; with forced selling exhausted, an oversold bounce reclaims $54,000. Wrong if a daily close breaks $49,500 — then $44,000 opens.

## How it works

`main.ts` (Node 22, no dependencies) writes the forecast text to `output/entry.txt` — to `process.env.MAKEFUN_OUTPUT_DIR` when set, otherwise to `output/` next to the script. The forecast is fixed and deterministic: the same bytes on every run, no network, no randomness, no current-time dependence. It validates the text against the gate (1–280 non-blank characters) before writing.

Run it with:

```sh
node main.ts
```
