# AlphaZet 語言包範本

以您的語言顯示 AlphaZet 介面。

1. 將 `package.json` 的 `name`、`publisher`、`alphabet.native`，以及 `alphabet.language` 的 `id`（例如 `ja`）與 `name`（語言自身的名稱，例如「日本語」）改為您的內容。
2. 在 `strings.json` 的每一句英文後填入譯文；留空的句子顯示英文。`reference.json` 為繁體中文對照，不影響程式，可於發行前刪除。
3. 以 `pack.ps1 template-language -Install` 打包並安裝，於「設定 → 介面語言」選擇此語言。

譯文請保留 `{file}` 等大括號內的文字、換行與程式名稱。

---

Shows the interface of AlphaZet in your language: fill in `strings.json` (an empty text stays English), set `id` and `name` in `alphabet.language` of `package.json`, pack it with `pack.ps1 template-language -Install` and choose it under Settings → Language. Keep words in braces such as `{file}`, line breaks and program names.
