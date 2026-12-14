[![make.fun · u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb) [![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/syarifuddin14okt-svg/make-fun-late-excuse-zesty-01/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/leaderboard) [![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/syarifuddin14okt-svg/make-fun-late-excuse-zesty-01/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

# The Funniest One-Line Late Excuse

> Sorry I'm late — I was in the shower rehearsing this excuse, and my inner director kept yelling 'again, but sadder.'

116 characters, one sentence.

## Why

The excuse indicts itself: the lateness was caused by preparing the excuse, which is both an admission and a performance review. It avoids the worn-out traffic and alarm-clock clichés and lands deadpan, with the punchline saved for the last three words.

### Revision note

The first draft read: "Sorry I'm late, I was in the shower practicing this excuse and it took a few takes." It tested fine (83/160 characters) but the ending was vague — "a few takes" explains the delay without a joke. The revision gives the delay a culprit (an inner director), swaps the flat "practicing" for "rehearsing" to set up the theatre image, and ends on the specific, self-incriminating direction "again, but sadder" instead of a summary. Same premise, sharper payoff.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-zesty2 node main.ts
cat /tmp/out-zesty2/entry.txt
```

`main.ts` validates that the entry is a single line of 1–160 characters, writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), and logs the line with its character count. Requires Node 24, which runs TypeScript directly.

## License

MIT — see [LICENSE](LICENSE).
