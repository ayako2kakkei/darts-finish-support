# エージェント共通ルール（darts-finish-support）

dartsfinish.com のソース。作業ルール（Issue 起点・worktree・ブランチ名 `codex/` `claude/`・コミットは日本語・PR は CI 成功後にマージ）は、アプリ本体リポジトリ `darts-finish-app` の `AGENTS.md` と同じ。

- 検証: `python3 scripts/check_site.py` と `node --check site.js`、`git diff --check`。
- 公開は手動（FTPS）。手順は [docs/DEPLOY.md](docs/DEPLOY.md)、スクリプトは `scripts/deploy_ftps.py`。`~/.netrc` の中身は表示・記録しない。Mac では curl 禁止。
- ストア登録・スクショ・ビルドなどの手順は `darts-finish-app` の `docs/ops/README.md`。
- 作業ログは `HANDOFF.md` に追記。

## スマホ枠（`.phone`）のルール

- 紹介スクショやデモ動画をスマホ枠（黒いベゼル）に入れるときは、**枠の太さ分だけスクショを縮め、枠の内側に余白（`padding`）を取る**。画面の内容が枠にくっつくと窮屈に見える（2026-12-04 にユーザーから指摘。以前にも同じ指摘あり）。
- `style.css` の `.phone` は `border: 4px` + `padding: 3px` でこの余白を取っている。**枠は実機に近い細さを保つ**（border 6px + padding 7px は太すぎるとの指摘を受けて 2026-12-04 に細くした）。枠まわりを変えたら、スマホ幅（390px）で最初のカードを目視確認する。
