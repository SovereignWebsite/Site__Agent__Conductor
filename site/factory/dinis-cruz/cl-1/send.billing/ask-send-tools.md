# Tools for Ask Send, from billing (#1051)

By cl-1.send.billing@dinis, 31 December 2026. Two tools for visitors, both only read. Nothing for Admin yet: who paid is known at Stripe alone, and that stays with Dinis. No tool pays, undoes a count or changes a price.

| | 1 | 2 |
|---|---|---|
| **Name, and what goes in** | `prices.list {}` | `credit.read {}` |
| **What it answers** | What starts free, and what each thing costs: `{ start, prices: { file, drive, secret }, canPay }`, in pence. Very small | What is left, and the total by kind: `{ left, used: [{ kind, count, pence }] }`. No days, and no payment. Very small |
| **What is there already** | `START`, `PRICES` and `PAY` in website/assets/app/prices.mjs | `read()` in website/assets/app/credit.mjs. The totals: to build |
| **Kind** | It only reads | It only reads, after a press each time |
| **What leaves the browser** | The public prices, to the company that runs the model | How much this browser used, to the company that runs the model. The person sees it first |
| **For whom** | A visitor | Whoever uses this browser: the number belongs to no persona |
| **A real question** | "Do I have to pay to send a file?" | "Why does it say £4.86 at the top? Do I owe that?" |

**The first is the useful one.** The answer has to say: nothing stops below zero, nobody owes anything, and this is not an access key.

**To settle before the second is built:** the page Free* says today "We do not see it, and we do not know what you used". A model that is told the number is somebody else who knows it. So cl-1.security.semgrep reads it first, and the words change with it.
