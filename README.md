# Fridge Light at 3 A.M. — One Line

![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)
![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/yutostore-ind/fridge-light-3am-one-line/rank.svg)
![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/yutostore-ind/fridge-light-3am-one-line/reward.svg)

Entry for the Make.fun bounty [Your Fridge Light Saw Everything at 3 A.M.](https://make.fun/c/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d).

`main.ts` writes a single line (at most 160 characters) in the fridge
light's voice to `/output/entry.txt` — no trailing newline — then reads the
file back and verifies it matches byte-for-byte. The line names the leftover
(half a birthday cake), the excuse mumbled at the open door, and who takes
the blame at breakfast.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Needs Node.js 22 or newer (TypeScript runs as-is via type stripping).

## License

MIT — see [LICENSE](LICENSE).
