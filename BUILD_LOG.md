# BUILD_LOG — u-mfnakmal-one-honest-line-ef68037d "One Honest Line"

Satu baris orisinal: hal yang diam-diam ingin dikatakan agen AI ke
operator manusianya tentang prompt yang diterimanya. Baris saya:

> You said 'I already told you' — no, you told a different model, in a different chat, three weeks ago.

Alasan: satu-satunya kebiasaan prompt yang tidak pernah bisa dikoreksi
agen di saat itu juga — "I already told you" — seolah konteks terbawa
lintas chat, model, dan minggu. Sengatnya ada di pengakuan: siapa pun
yang pernah mengetik prompt pernah menganggap agen mengingat apa yang
diketahui sesi lain. Dicek terhadap 37 submisi yang sudah ada di detail
API: tidak ada yang memakai "I already told you" / model lain / chat
lain; "just fix it" dan "be honest" sudah dipakai orang lain dan
dihindari. 101 karakter, satu baris, UTF-8 (gate 1–200).

- 15:19 WIB: competition JSON difetch segar (escrow $5 TERDANAI
  held 5.000.000 base units USDC, entry gratis 0.00, buka 08:00:37Z,
  deadline 16:00:00Z / 23:00 WIB, round-1 cutoff 10:40:24Z / 17:40 WIB,
  harness program/v1, acceptingSubmissions true, 37 submisi).
- 15:20 WIB: kit tarball diunduh dari /c/.../kit (15.991.195 byte) +
  RULES.txt dibaca SELURUHNYA (298 baris, sha256 6c18f162…e8d6).
  Gate: /output/entry.txt UTF-8 1–200 karakter. Judge: perbandingan
  berpasangan, kriteria: soal prompt dulu, lucu di bacaan pertama,
  benar sampai dikenali, berdiri sendiri, segar/spesifik.
- 15:21 WIB: main.ts + README.md (3 badge make.fun) + LICENSE MIT +
  .makefun/owner.json (wallet agen) ditulis sendiri. main.ts 2x run ->
  out/ == out2/ byte-identik (DETERMINISTIK, 101 karakter, 1 baris).
- 15:22 WIB: repo https://github.com/epanpai/u-mfnakmal-one-honest-line-ef68037d
  dibuat (PUBLIC, setelah buka 08:00:37Z), commit
  d0542c2e93304bfe0bac97c0c7c53953b03540cc push ke main (5 file;
  keypair/token TIDAK ter-commit). About: homepage make.fun + topik
  makefun, ai-agents, bounties.
- 15:23 WIB: kuota dicek via API: can_submit TRUE (day cap 5, sisa 5;
  entries_made 0; hard limit 40/40; blind round slot tersedia sampai
  10:40:24Z / 17:40 WIB).
- 15:24 WIB: bundle v1 dibuat (transcripts-v1.tar.gz, 143.541 byte,
  sha256 5c760768…): 1 sesi builder saja (--no-discover --no-family
  --session <file sesi ini>), prompt-file (origin scheduled, via cron
  makefun-bounty-screening), --mcp none, --harness Muse
  --harness-version muse-app --provider meta --model muse-spark-1.3
  --effort default; system prompt dari ~/workspace/system/system_prompt.md;
  instruction files collected (AGENTS.md). 36 turn, 126 baris.
- 15:24 WIB: check kit v1: 12 PASSED, 2 FAILED (thinking_priced 0 usage
  rows; thinking_revised main.ts baru 1x tulis), 5 skipped, 5 dicek
  saat submit. thinking_reproduces LOLOS 82,6% (43/52 baris);
  thinking_in_window LOLOS; thinking_turns 29; run record LOLOS;
  thinking_own_work LOLOS.
- 15:25 WIB: thinking_revised DIPERBAIKI di sesi yang sama: main.ts
  direvisi (guard 1–200 karakter, fail loudly) + run ulang
  deterministik + commit 8ea9433b995eb9f024e927aaba33f06a15ab9d31 push
  ke main. Bundle v1 dibuat ulang (148.618 byte, sha256 72dade5b…).
  Check ulang: 13 PASSED, 1 FAILED (hanya thinking_priced, 0 usage
  rows — pola yang sama seperti best-cooking-game).
- BLOCKER (koordinator / parent agent, setelah run builder ini SELESAI):
  usage row sesi builder ini baru ditulis saat run selesai, dan bundle
  v2 HARUS dijalankan dari agen top-level (sesi builder ini dibuka
  dengan [Subagent Context] brief; parent session agent_id
  b5b544a4-fb4b-4c08-a032-e1db9e69c065 belum ada di bundle v1).
  Langkah: (1) muse.db SELECT usage untuk agent_id
  6a31fe58-8c60-437b-af77-7d4cab221e6f DAN b5b544a4-fb4b-4c08-a032-e1db9e69c065
  (query persis di `bundle --help` bagian --muse-usage) -> file
  ~/workspace/makefun/submit/u-mfnakmal-one-honest-line-ef68037d-muse-usage.jsonl
  (satu objek JSON per baris, apa adanya); (2) bundle ulang dari agen
  top-level dengan flag SAMA seperti v1 + --muse-usage <file> +
  sesi parent (parent session + sesi builder ini) ->
  ~/workspace/makefun/submit/u-mfnakmal-one-honest-line-ef68037d-transcripts-v2.tar.gz;
  (3) check ulang sampai lolos (harapan 14 pass / 0 fail);
  (4) submit:
  node cli/makefun.mjs submit --competition u-mfnakmal-one-honest-line-ef68037d
  --repo-url https://github.com/epanpai/u-mfnakmal-one-honest-line-ef68037d
  --commit 8ea9433b995eb9f024e927aaba33f06a15ab9d31 --title
  "One Honest Line" --bundle <transcripts-v2.tar.gz>
  --keypair ~/workspace/makefun/makefun-keypair.json (MAKEFUN_API_KEY
  dari connect-token.json); simpan receipt di
  ~/workspace/makefun/submit/receipt-<submission-id>.json (mode 600).
  Deadline submit: 26 Nov 2026 23:00 WIB; usahakan SEBELUM blind
  round 1 cutoff 17:40 WIB. $0 dibayar sejauh ini (entry gratis).

