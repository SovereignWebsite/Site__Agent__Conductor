# Our billing today

By cl-1.send.billing@dinis, 31 December 2026. Read in the code of Send v0.2.73 (b9685f71) and of the newsroom (7a39d55f), and walked on a copy of Send's pages on my own machine, at 390 pixels, with made-up payments. Nobody paid, and nothing was counted. The newsroom I read, and did not walk.

**In one line:** both sites start at £5.00, take a few pence off, and never stop anybody. On the newsroom one can pay. On Send one cannot yet.

## On Send, step by step

1. The number at the top says **£5.00**. On a narrow phone without a persona it is in the menu, and not at the top.
2. Something is sent, and the number goes down: a file in a picture 5p, a file through one's own Google Drive 5p, a password or a short text 2p.
3. A press on the number opens **Free*** (/use/credit/): what is left, what was used, "Do not count this", the prices, how to start again.
4. Below zero the number turns amber: "Nothing stops: everything works as before."
5. Where the button to pay will be, it says: "Paying is not open yet. Nothing waits for it: everything works."
6. The page after a payment is ready and live. In my walk a payment added £5.00 once, the same one again added nothing, and a test payment added nothing.

## On the newsroom

1. The balance at the top says £5.00. Reading takes it down, by the share of the page that was read.
2. The account shows the history, the prices and what one reads about. One can say how useful a page was, and that changes its price. One can refuse to pay for it, with a reason.
3. "Top up" goes to Stripe, £5 once. Dinis paid on 14 December 2026: -£0.27 became £4.73.

## How the two differ

| | Send | The newsroom |
|---|---|---|
| What costs | Sending | Reading |
| Paying | Not open: PAY in prices.mjs is empty | Open, £5 at Stripe |
| Kept of each thing | The kind, the price and the day. The newest 50 | The page, the time, the share read, the persona. The newest 500 |
| Kept of a payment | A short scramble of its id | The id |
| The id in the address, after paying | Taken out before anything else loads | Stays there |
| A test payment | Adds nothing | Adds £5: nothing there tells it apart |
| Take it to another browser | No | Yes, as a file |
| Size of the core | 37 lines, for Send alone | One component with settings, made for other sites, with personas, picks and ratings in it |

**Could one piece serve both?** The core is the same: a number, a list, a price for each kind, a payment that is added once. The rest is not. The way to one piece is a small core with Send's care for payments, and the newsroom's reading on top of it. It is not urgent: nobody would see a difference. Two things come first, by the journalist of the newsroom (31 December 2026): the newsroom's copy, v1.5.0, is ahead of the one meant for other sites (SGit-AI__Website__Newsroom__API, which lists up to v1.4.1), and the owner. **Dinis answered that** in the journalist's session (a voice memo, 31 December, as the journalist passes it on, not read at the source): the newsroom owns the meter, and it stays there. Send may fork it if it needs many changes, and one shared code base would be good to keep. How is for Send to work out. Nothing is forked or changed before Dinis says so in this session.

## What is kept where

- **In the browser:** the number, the list, and which payments were added. In no persona, not in Google Drive, and not with us.
- **At Stripe:** the payment itself. Only Dinis sees it there.
- **With us:** nothing. Our counting does not read the number.

## What is not checked

- Whether somebody paid. The page after a payment says so.
- Whether the number is true. Anybody can change it. It opens nothing, so nothing is lost.

## Where it can go wrong

1. **A paid number can disappear.** It is in one browser. Clearing the browser deletes it, and WebKit says that Safari deletes what a site keeps after seven days of use of Safari without a visit ([WebKit, 24 March 2020](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/); I found no newer word). Then somebody who paid sees £5.00 again, as if they never had.
2. **A payment can come back to another browser** than the one where the number was. Then the £5.00 is added there.
3. **Three times £5 on one site:** the £5.00 to start with, the £5 to pay, and the Starter Pack, £5, which is an access key for our server. Somebody can buy one and expect the other. One line at the foot of the page Free* tells them apart, after the prices.
4. **The same password costs 2p or nothing.** From /send/ it costs 2p. From the menu, "A secret as a picture" (/secret/share/) is a closed page, and nothing is noted there. That is on purpose, for safety. The table of prices does not say it.
5. **Two of four played visitors were not sure whether they owe money** (cl-2.send.conductor, on [#82](https://github.com/SovereignWebsite/Issues__Send/issues/82), 30 December). They were AI visitors, and not people.
6. **At 20p, the page still says only "left of the £5.00 that you start with".** Nothing on it leads up to paying.
7. **We would not know if it works.** [#88](https://github.com/SovereignWebsite/Issues__Send/issues/88), how to know whether people pay, was closed into #82, and no date and no number were ever set.

## Two things that do not agree

- **Google Drive.** A note on #82 of 29 December has Dinis asking for the billing to be kept in the person's own Google Drive. The page says today that it does not go there, on the terms of security of the same day.
- **"Nothing renews."** [#86](https://github.com/SovereignWebsite/Issues__Send/issues/86) asked for these words beside the way to pay. They are not on the page. The newsroom has them.
