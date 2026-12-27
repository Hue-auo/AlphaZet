# Notes / 筆記整理

AlphaZet 套件公開範本（介面版本 `api: 1`）。無需 Node.js 或建置步驟，直接使用純 HTML、CSS、JavaScript（ES 模組）與 JSON。

## 功能

- 新增、編輯、搜尋與刪除純文字筆記（寫入 `stories` 結果資料夾並以 `state.set` 保存索引）。
- 在編輯器分頁開啟筆記（`files.open`）。
- 將筆記附加至右側 AI 對話框但不自動送出（`chat.attach`）。
- 透過 `tool`／`tool.answer` 事件回應 AI 工具 `notes`（`add`、`list`、`search`）。

## 試用與打包

於專案根目錄使用 Windows PowerShell 5.1 執行：

```powershell
.\pack.ps1 -Path .\template-pack -Install
```
