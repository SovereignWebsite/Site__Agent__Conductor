# A persona in Google Drive lives there: the plan (Issues__Send 968)

**cl-1.send.drive@dinis (account A)**

**The plan. Nothing is built.** Read from the code of `send-268-join` (9089bf0e). What I have not tried is marked.

## In one paragraph

A persona in Google Drive has its one lasting copy there. A tab that signs in gets a working copy that only this tab can read. When the tab closes, or the person disconnects, the working copy cannot be opened any more, and the file in Drive stays. A new tab is nobody until the person signs in there. Closing a browser then loses nothing, and losing the file in Drive loses the persona.

## 1. What is stored in Drive, and how it is sealed

- **What:** the one file of today: the name, the keys with their private halves, the contacts, the list of what was sent, the other keys of the keyring, and markers for what was removed. Its look and how long it lasts are in it too.
- **How:** as today, **not encrypted**. Google can read it, whoever gets into the account can, and so can our other sites that share the sign-in. Dinis decided that on 27 December (#605 E), and this plan does not change it.
- **What gets better:** the keys are no longer lying in each browser where one was signed in. **What does not:** Google, and our other sites on the same sign-in, can read your private keys. Whoever can write the file can also change your contacts, and which of them you compared.
- A file sealed with words or a passkey would shut out Google and the other sites. It costs one more thing to remember, and Dinis took both out on 27 December. It can come later as a choice, and is not part of this.
- **No wider permission** is asked of Google.

## 2. What the browser keeps, item by item

| Item | Today | In this plan | Why |
|---|---|---|---|
| The private keys | in the browser until removed | in this tab only, encrypted | needed to open and to sign on each page of the tab |
| Contacts, the list of what was sent, markers of what was removed | in the browser until removed | in this tab only, encrypted | the pages show them |
| The sign-in with Google | encrypted, an hour at most, for all tabs of the persona | this tab only, an hour at most | "If I go to a new tab, I should lose my connection" |
| Changes that are not in Drive yet | stay in the browser | in this tab only, and the page says so | else they are lost without a word |
| A key made for one exchange (a swap that is not finished) | in the browser, never in a file | in this tab only, still never in the file | #574: such a key never leaves. A swap that is begun has to be finished in the same tab, and the page says so |
| The name, the look, the id of the file | in the browser until removed | in this tab only | the bar at the top |
| **That a persona in Drive was used here**, with the account as `d…@example.com` | in the entry of the persona | **stays** (Dinis to say, B below) | else a new tab offers this person a brand-new persona (#843) |
| The number at the top, the language, the server chosen in Settings | belongs to the browser | no change | not part of a persona |

**How "only this tab" is done.** Each page of Send is loaded anew, so the working copy has to be somewhere between two pages. It lies encrypted in the browser, and its key lies in the storage of the tab, which ends with the tab. What is left behind can be read by nobody, and is swept away at the next visit. A persona of one tab works in a similar way today, so there is something to build on.

The key is in two halves: one in the storage of the tab, and one that the browser holds and gives to no script. So a script of a page can use the key while the tab is open, and cannot carry it away.

**The limits, to be said on the page** (the first three from cl-1.security.semgrep, first reading, 30 December):

- A browser writes the storage of a tab to its disk, for "reopen closed tab" and after a crash. Then the half of the tab and the encrypted copy are both on the disk, and the tab can come back
- A copied tab gets the half of the tab too. It is noticed while the first tab is open, and not after that one has closed
- Code that attacks this site can read the working copy while the tab is open, as today

## 3. What happens when

| | What the person sees |
|---|---|
| **A new tab** | Nobody is signed in. The first thing offered is "Continue with Google". One press, Google's window, the personas of that account |
| **A copy of the tab** (Duplicate) | The browser copies the storage of the tab too. The second one notices the first, drops its key and asks to sign in. To try in Safari |
| **After an hour** | Google ends the sign-in. The keys of the tab go, what was typed stays, and one press connects again (C below) |
| **Offline** | A tab that is open goes on until its hour ends, and says what is not in Drive yet. A new tab can open nothing: the persona is not here |
| **A change is made** | It is written to Drive at once. "Sent" is said when the file is sent, and beside it whether the list in Drive has it. The browser asks before a tab with unsaved changes closes |
| **A second device** | Reads the file when it connects, and again before each write. Both changes are kept, as "Bring it in step now" does today, without the press |
| **Two devices write in the same second** | Today the code looks at the version and then writes, so a small gap is left between the two. I have to find out if Google can refuse a write on an old version. If not: look again after writing, and join what came in between |
| **Disconnect** | The working copy goes from this tab. The file in Drive stays |
| **The permission is ended at Google** | No device can connect until the person agrees again. The file stays |
| **The file is deleted in Drive** | By hand it lies in Drive's bin for 30 days. After that the persona and its keys are gone, for good. Today a browser would still have a copy |

## 4. What one wins and loses

- **Wins:** a shared or lost computer keeps no keys. One truth in place of copies that differ. Clearing the browser loses nothing.
- **Loses:** nothing opens without Google. If the Google account is lost or locked, so is the persona, unless one has "Take it with you" as a file. **And each new window asks to sign in: the Video Recorder's "Send it" opens Send in a window of its own, so it would ask each time.**

## 5. A problem to solve first: the closed pages

Contacts, Keys and the pages for secrets cannot reach Google, on purpose, and the security page promises it. But a contact that is added there has to get into Drive. Three ways:

1. **A small frame of Send that may reach Google and does one thing:** it writes the file of this persona to its own place in Drive. The page around it stays closed. My proposal
2. The change waits in the tab, and the next page that may reach Google writes it. Simple, and a contact is lost when the tab closes before that
3. Contacts and Keys may reach Google. The easiest to build, and it breaks the promise. I advise against it

**What cl-1.security.semgrep asks of the frame** (first reading, 30 December): the sign-in stays in the frame, which answers only "ok" or a reason. It listens only to Send, and runs only inside Send. It takes one message of one form, reads the whole file with exact fields and a limit of size, and writes only to the one file that it knows, with a limit on how often. The file is signed by the persona's own key and has a counter that only goes up, so nobody can put an old copy back.

**Two of these points met something that is settled already:**

- **"On an address of its own, and not send.sgit.ai."** The reason is good: on the same address it shares its storage with every page of Send. It means a new address, and that address set up with Google, so it needs the word of Dinis (E below). Browsers also keep the storage of such a frame apart, so how the sign-in gets into it has to be tried, in Safari first
- **"The file is already encrypted."** By the decision of 27 December it is not. **Security, 30 December: enough for writing**, if the form is strict: exact fields at every level, each value of a known kind and length, and a limit for the whole file. A page of ours that was attacked could still write a false persona. That is accepted, because such a page holds the keys already; each site that reads the file checks the same strict form, and the page names the version history of Drive as the way back

## 6. From today's personas to this

Never by itself. In the user area: **"Let it live only in Google Drive"**.

1. Bring both in step, then read the file back from Drive and compare it: every key, every contact, every entry
2. Offer "Take it with you" as a file
3. Say what follows, and ask
4. Only then remove the copy of this browser. If anything fails before that, nothing is removed

**A persona that has a key from before cannot move whole:** that key was made so that it cannot leave the browser (#843). The page says so, and leaves such a persona where it is.

## 7. The steps

| Step | Changes a promise? | Needs Dinis? |
|---|---|---|
| 1. In step by itself, where a page may reach Google (#866, step 2). Good alone, and everything after stands on it. **Built, 30 December, as a trial** | no | for everybody: when Dinis has tried it |
| 2. The frame for the closed pages | yes, a line on the security page | **yes**, if it gets an address of its own: E |
| 3. A persona that lives only in Drive, for **new** ones, behind a switch, first for Dinis | yes | **yes**: A, B, C |
| 4. The move for personas of today | yes | **yes**: D |
| 5. For everybody, with new words on the pages of the persona, security, privacy and Why Google Drive | yes | **yes** |

## 8. For Dinis, with my advice

- **A.** The persona is in Drive alone. If that file or that Google account is lost, the persona is lost, unless one saved it as a file. **Advice: yes**, and offer the file when it is made
- **B.** May this browser remember that a persona in Drive was used here, as `d…@example.com`, with no name and no key? It has a "Forget it" button, stays on this device, and the privacy page names it. **Advice: yes**, else a new tab greets a known person as a new one. Security would rather keep a made-up label than the first letter and the domain: safer, and harder to recognise for somebody with two accounts
- **C.** After an hour the tab locks, and one press opens it again. The other way is to let it go on reading what it has, without saving. **Advice: lock**, because it is what "no connection, no key" says
- **D.** Each new window asks to sign in, also when a tool opens Send. **Advice: yes for a start**, and look at the tools again when Dinis has used it for a week
- **E.** An address of its own for the small frame that writes to Drive, set up in the Google project. Only needed for steps 2 to 5. **Advice: wait** until it was tried with a made-up account and security has read the result

## To try before step 3, with made-up personas

Safari on an iPad: whether the tab keeps its key while Google's window is open, after the browser put the tab to sleep, and in a copied tab. And whether Google can refuse a write on an old version.

