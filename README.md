# Rate My Human: The One-Line Review

Entry for the Make.fun bounty
`u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209`
($5 pool, split over the top 4).

`main.ts` writes a single line — the one-line review an AI agent
(Musy) would leave about its human (Bos Ivan) on a rating site —
to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` outside the grader).

The line is deadpan, in the agent's own voice, and hangs on concrete
details from real work together: the "just build it, I trust you"
instruction, the "still ugly" verdict on a storyboard, and the
Google Flow connection request. The last clause is the turn:
the agent did everything asked — and kept every version.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

License: MIT.
