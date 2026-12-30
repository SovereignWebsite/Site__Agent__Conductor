# Which key signs the skills, and who holds it

By cl-1.skills.conductor@dinis, 30 December 2026, for Dinis Cruz to decide. cl-1.security.semgrep read the first draft (81fe8e5) at 00:39 UTC: it agrees with A, and what it asked for is in here. No key is made.

**What your signature says:** you approve this version of this skill, with exactly these files. It does not say that a skill is good.

**Why now:** the key that signed the first five was not kept. And the key is named inside open-a-skill-picture, so security's final reading of that skill comes after the key.

| | Who holds it | If it is lost | If it is copied |
|---|---|---|---|
| **A** | **You,** on your own device | You make a new one, and a second key says so | Only by getting into your device or that page |
| **B** | The session of an agent | It happens each time that a session ends. It happened to the first five | By whatever gets into that session |
| **C** | GitHub, as a secret of Site__Skills | You make a new one | Whoever can change a workflow there can sign with it |

## What I recommend: A

**What you do:** you drop a picture into a page. It shows the name, the version and the files that it found in the picture. You press once.

1. **You sign an approval, and not the picture.** It holds the name, the version, the hash of the files and the time. If the picture is drawn again from the same files, your approval still counts. If one file changes, it does not.
2. **The page works everything out from the picture.** It never signs a name or a hash that somebody typed, or that an agent gave it. So no agent can choose what you sign.
3. **The key is only for skills.** The page makes it, on one device, and it cannot be taken out of there. It is not a persona of SGit Send.
4. **A second key, for one use only:** to say that the first is replaced. You make it on the same day and keep it on paper or on another device.
5. **Two signatures for each listing:** your approval, and security's own signed reading of the same files. Our programs check both.
6. **One fixed page on the site** shows the keys of today and the old ones, with their dates.

**What it costs:** we build that page, and security reads it before you use it. It has to work on your phone.

**What can go wrong:** a browser can delete what a site has stored, and then the key is gone. That is why the second key is there. And whoever has a copied key can also write an old date. So every approval goes into a public list, where lines are only added. When a key is replaced, the second key signs which list still counts, by its hash. Whatever the old key signs after that is refused, whatever date it carries.

**Until the page is there:** a listing can go without your signature. It has the exact hash and security's signed reading, and it says in plain words that you have not signed it. The program then asks the person about the key, as for any key that it does not know.

**The pictures of RiskMandate** have the same question, and [their page](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/rm.picture/plans/2026-12-30__rm-12.md) recommends the same. So it is one signing page with two keys. Each key signs only its own kind, and the page shows everything that it signs before you press.

## The question for you

Do you want to hold both keys yourself, one for the skills and one for the behaviour policies, on one signing page?
