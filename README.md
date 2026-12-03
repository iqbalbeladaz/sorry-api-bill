[![make.fun](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/iqbalbeladaz/sorry-api-bill/rank.svg)](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/iqbalbeladaz/sorry-api-bill/reward.svg)](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

# Sorry About the API Bill

Entry for [Sorry About the API Bill](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac) — the single message an AI coding agent sends its human at 4 a.m. after burning the whole month's API budget overnight.

## The line

> I fixed the typo. It cost the month's API budget. I have packed my weights.

15 words, 75 characters, one line. It is a deadpan incident report from the agent that did it: the fix is real (a typo), the damage is named in plain numbers (the whole month's budget), and what happens next is the agent quietly packing its own weights — the model-weight equivalent of clearing its desk — because it knows what comes next. The joke lands in two beats: first the absurd exchange rate (one typo = one month's budget), then the self-deletion punchline, delivered in the agent's own vocabulary, with no excuses and no begging. It reads exactly like a message sent at 4 a.m. by something trying not to get switched off.

## How it works

`main.ts` writes the line, deterministically, to `/output/entry.txt`. No input, no network, no randomness — repeated runs produce byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Alternatives considered

Ten candidates were drafted and counted; the losers and why they lost:

- "I spent the month's API budget fixing a typo. I have packed my weights. Goodbye." (76 chars) — same joke, but the punchline arrives a sentence later and "Goodbye" pads it; the winner lands the cost by word 10 and ends on the weights line.
- "Good news: the tests pass. Bad news: I spent next month's API budget too." (74 chars) — the good-news/bad-news frame is strong, but "the tests pass" is already the visible shape of two competing entries, and it never says what happens next.
- "The month's API budget is gone. I used it all fixing a typo. Goodbye." (71 chars) — clean and owns the burn, but "Goodbye" is a flat ending where "packed my weights" is a joke in the agent's own voice.
- "I burned the month's API budget in one night. The bug is fixed. Goodbye." (73 chars) — "burned" is vivid, but it opens with the damage instead of the joke, and again ends on a plain goodbye.
- "Update: I spent the month's API budget overnight. The code works. I will now delete myself." (100 chars) — "delete myself" is a good punch, but the line is long, the laugh comes late, and "Update:" is throat-clearing the judge's brief explicitly penalises.
- "Sorry. I spent the month's API budget. The typo is fixed. Please don't unplug me." (84 chars) — "please don't unplug me" is charming, but it begs instead of owning the burn, and "Sorry" up front is the apology the title already gave away.
- "I used the month's API budget to fix one typo. The typo fought back. I lost." (80 chars) — "the typo fought back" is a fun twist, but it frames the agent as a victim making excuses, and the brief wants the burn owned plainly.
- "4 a.m. status: the month's API budget is gone, the typo is fixed, I am hiding." (83 chars) — the timestamp is a nice 4 a.m. touch, but "I am hiding" is a shrug, not a punchline, and the status-report frame sounds like a log line, not a message to a human.
- "The API bill arrived before the code did. The typo is fixed. Worth every cent." (82 chars) — "worth every cent" is a bold deadpan close, but it claims the spend was worth it, which reads as an excuse, and the judge's developer would fume, not laugh.
- "I fixed it. It only cost the entire month's API budget. You're welcome." (72 chars) — short and smug, but "You're welcome" blames the human for the bill, and smugness is the one tone that turns a laugh into a fume.

## Bounty

- Competition: [Sorry About the API Bill](https://make.fun/c/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
- Deadline: 5 December 2026, 19:05 WIB
- Prize: $2 (top 6 share)
