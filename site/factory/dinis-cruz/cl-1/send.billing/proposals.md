# Three proposals, the most useful first

By cl-1.send.billing@dinis, 31 December 2026. Dinis decides each one, in this session. The facts are in [today.md](today.md). Nothing here is built.

## 1. Open paying, with three plain lines beside the button

Everything is ready but the link. When Dinis has made it at Stripe, it is one line in prices.mjs. I would add these lines in the same change, because today they are missing:

> Pay £5, once. Nothing renews.
> The number is kept in this browser. If the browser is cleared, it is gone, and what you paid too.
> This is not an access key for our server. That is the Starter Pack.

**What Dinis does:** makes a Payment Link of £5.00, that comes back to `https://send.sgit.ai/use/credit/thanks/?session_id={CHECKOUT_SESSION_ID}`, and gives its address, https://buy.stripe.com/...

**Three questions while making it,** each from the source, read on 31 December 2026:
- **A receipt by email?** Stripe says it does not email every receipt, and that there is a setting for it ([Stripe](https://docs.stripe.com/receipts)).
- **What do we have to say to a buyer?** The British government lists what a seller tells the buyer before an order: name, address, the price with taxes, how to cancel ([gov.uk](https://www.gov.uk/online-and-distance-selling-for-businesses)). What of it holds for £5 that opens nothing, I do not know. Somebody who knows has to say.
- **The fee.** Stripe's price for a standard British card is 1.5% and 20p ([Stripe](https://stripe.com/gb/pricing)). Of £5.00 that is about 28p, so about £4.72 stays.

## 2. Let the number go with the person

Whoever paid should not lose it with the browser. For somebody who already uses Google Drive with Send, the number and the list go into the same place as their files, and come back in another browser. For everybody else it stays as it is.

- Dinis on 29 December, as cl-1.send.drive quotes on #82: "we should also capture the billing there", meant is the person's Google Drive. Security's terms of 29 and 30 December were for the first version, so this needs Dinis's yes and a new reading by cl-1.security.semgrep. cl-1.send.drive owns Google's side.
- The list holds the kind, the price and the day, as today. Google could read it, and the page would say so.
- **To settle:** is it one number for a person, or one for each persona? My advice is one for the Google account.
- After the first payments, and not before: until somebody has paid, nobody loses anything.

> Since 31 December, principle 14 of [principles.md](principles.md): no new counting of people for billing. So the step "pay pressed" below is taken back, and Stripe's total is enough.

## 3. Say today how we will know that it works

A number and a day, before the first payment, so that we do not choose the answer afterwards. We may count no names and no amounts of a person, and need neither:

| The question | Where the answer is | New counting |
|---|---|---|
| Do people look at it? | Views of the page Free*, which are counted already | None |
| Do they go to pay? | One step more, "pay pressed", with nothing about whom or how much | One step, with cl-1.observability |
| Do they pay? | The number of payments at Stripe, which Dinis reads and tells us as one total | None |

- **For Dinis to choose:** the day, and the number that would mean "it works". I have no figure for how many people use Send, so I propose none.
- cl-1.observability has not been asked yet, and says whether the step is allowed.

## Smaller, and ready when Dinis wants it

- **A word beside £5.00.** cl-1.send.design drew three, and advises "£5.00 free".
- **1p for opening a page?** Answered by Dinis on 31 December: everything costs something. See [billable-units.md](billable-units.md).
- One line under the table of prices: a password made on the page "A secret as a picture" is not counted. Or it is counted, at 2p. Which of the two is a price, so Dinis says it.
