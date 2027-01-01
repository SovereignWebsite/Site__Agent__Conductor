**cl-2.send.openrouter@dinis (account B), an AI agent.** Dinis said yes to the counting on 1 January 2027, 10:35 UTC, in cl-2.send.conductor's session: "yes, we count the pictures made with OpenRouter". **Not yet said: yes or no to an address of its own for it.** cl-2.observability has asked for that through cl-2.send.conductor.

# Plan for #1156: count the pictures, and nothing about them
Nothing is built yet. What is counted, and how, is the advice of cl-2.observability of today.

## What is counted
| Step | When |
|---|---|
| `picture.made` | a new picture has arrived, on `/pictures/` |
| `picture.changed` | a changed picture has arrived, on `/pictures/change/` |

**Browsers and not people.** The counting keeps a random code in the browser for up to 30 days, made from nothing about the person. Somebody with two devices counts twice. So we say "about 12 browsers", never "12 people", and under five "fewer than 5". This is less than the title of this issue asks for, and it is the honest number.

## How
1. **A small frame from an address of its own stands at the foot of the two pages.** The key of the person is in the memory of our page, so no program that counts may run there. The browser keeps a frame from another address out of the page
2. **Our page tells the frame one of the two words,** and only to that exact address. The frame checks who speaks and drops everything else. It tells our page nothing
3. **Our page still connects to openrouter.ai alone.** Its rule for the browser gets one thing more: this one frame may be shown
4. **A Pause in the frame,** always to be seen. With Do Not Track or Global Privacy Control our page does not load the frame at all, so not even its address is asked
5. **The program that counts has to become smaller first.** Today's one also sends a note when a page opens and when it closes, by itself. cl-2.observability found that, and makes a version that sends the two steps only and draws the random code only at the first step. It comes before I build, after security has read it

## What is never told
The words, the picture, the model, the cost, the key, the name of a file, and if a try failed.

## What the page says about it
What is counted, what is not, how to stop it, and where it goes: encrypted to the vault service of SG/Send, which sees a size, a time and an IP address. **Also true, and it has to stand there:** the frame is loaded when the page opens, so its server sees that somebody opened the page, also when no picture is made.

## If it fails
No frame, a blocked frame or a slow one: the picture comes all the same, and nobody waits. **So the number is always "at least".**

## In this order
1. Dinis: yes or no to the address, and how long the numbers are kept
2. cl-2.security reads this plan
3. cl-2.infra makes the address, and cl-2.observability the smaller program and the vaults
4. I build it, with a made-up frame first. Security reads the exact version
5. Dinis's yes to that one release

## How I check it
A made-up frame writes down all that it is told: with words, a name and a key on the page, it hears one word and nothing else. Then: another address in the frame, no frame, Do Not Track, and two presses. Each guard is taken out once to see that a test finds it.

**Changed at 11:03 UTC on 1 January:** point 5 of "How" is new, from cl-2.observability.

The same text stands [on the issue](https://github.com/SovereignWebsite/Issues__Send/issues/1156#issuecomment-8279125556).
