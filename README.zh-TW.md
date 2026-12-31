# AlphaZet

[English](README.md)

**一個 AI 額度用完，工作就停了；另一個寫好腳本，還要您自己拿去執行。** AlphaZet 是 Windows 原生的 IDE，把您已經在用的 AI 放進同一個視窗：額度用盡時由下一個接手，寫好的腳本交給您電腦上的軟體執行。

![描述零件、由本機模型撰寫、OpenSCAD 執行，額度用盡時由下一個 AI 接手](docs/img/demo.zh.gif)

- **完整的 IDE**：編輯器、終端機、Git、測試、偵錯、Jupyter 筆記本與 Open VSX 擴充。
- **多個 Agent 分工**：Claude Code、Codex、Antigravity、API 金鑰與本機模型（llama.cpp、Ollama）。
- **實際操作軟體**：Blender、FreeCAD、OpenSCAD、KiCad、Godot 等。執行前先徵求同意，出錯時自動交回修正。
- **Rust 原生，不用 Electron**：閒置時約 79 MB 記憶體，不在背景啟動程式。
- **資料留在您的電腦**：沒有伺服器、不需帳號、沒有遙測，搭配本機模型可離線使用。

**[下載 Windows 11 版](../../releases/latest)** · [網站與影片](https://hue-auo.github.io/AlphaZet/index.zh.html) · [討論區](../../discussions) · [Discord](https://discord.gg/Vv7RdPXV8Y) · [製作套件](template/開發指南.md)

非商業用途免費。本倉庫提供安裝程式、套件、套件範本與文件，主程式的原始碼不公開。

> 本軟體仍屬早期版本，可能出現不穩定或未預期的情況。使用前請備份重要資料，並歡迎回報問題。

## 主要功能

- **AI 對話**：使用自己的 API 金鑰、已安裝的命令列 AI，或在本機執行的模型。
- **開發環境**：編輯器、終端機、Git、語言伺服器、偵錯與 Open VSX 擴充。
- **影音**：生成圖片、影片、音樂與語音，成品可接續製作 3D 模型、角色或遊戲素材。
- **軟體串接**：AI 撰寫腳本，在您已安裝的工程、文書與遊戲軟體中執行並檢查結果。
- **工作流**：以流程圖安排多步驟工作，可排程，中斷後可繼續。

## 安裝

1. 系統需求：Windows 11（64 位元）。本機模型與影音生成建議配備獨立顯示卡。
2. 於 [Releases](../../releases/latest) 下載 `AlphaZet-Setup.exe`。
3. 核對 `SHA256SUMS.txt` 中的雜湊值：

   ```powershell
   Get-FileHash .\AlphaZet-Setup.exe -Algorithm SHA256
   ```

4. 執行安裝程式。目前的檔案沒有數位簽章，Windows 可能顯示提醒。

## 套件

套件在程式內的「延伸模組」安裝、關閉與移除；未安裝的套件不會載入。

| 套件 | 用途 |
|---|---|
| AlphaZet Ai Plus | 以流程圖安排多步驟工作並檢視架構 |
| AlphaZet 自動控制 | 讓 AI 撰寫並測試控制與自動化程式 |
| AlphaZet 機械製圖 | 讓 AI 操作已安裝的繪圖程式做零件與圖面 |
| AlphaZet 化工 | 讓 AI 執行流程模擬與物性計算 |
| AlphaZet 土木建築 | 讓 AI 以已安裝的程式分析結構與製圖 |
| AlphaZet AI CLI | 在一處管理已安裝的命令列 AI 工具 |
| AlphaZet 共編 | 多人即時編輯同一個專案 |
| AlphaZet 數值運算 | 讓 AI 進行計算、資料分析與繪圖 |
| AlphaZet 繪圖板 | 在編輯區手繪草圖，並交給 AI 參考 |
| AlphaZet 電子電路 | 讓 AI 以已安裝的程式模擬與分析電路 |
| AlphaZet 3D 列印與加工 | 讓 AI 準備切片設定與加工程式 |
| AlphaZet 角色與遊戲 | 讓 AI 以已安裝的程式製作角色與遊戲 |
| AlphaZet Gemini 網頁 | 在對話中使用您登入的 Gemini 網頁 |
| AlphaZet 影音 | 生成圖片、影片與音樂 |
| AlphaZet 本機模型 | 在這台電腦上下載並執行 AI 模型 |
| AlphaZet 3D 建模 | 讓 AI 用已安裝的建模程式建立 3D 模型 |
| AlphaZet 文書 | 讓 AI 操作 Office 製作文件 |
| AlphaZet 遠端控制 | 以手機或其他電腦操控這台電腦 |
| AlphaZet 遠端主機 | 處理遠端主機的檔案、傳輸與查看狀態 |
| AlphaZet 工程模擬 | 讓 AI 執行工程模擬並以圖表呈現結果 |
| AlphaZet VPN | 在外使用家中網路，或連線至其他 VPN |

套件開發說明位於 [template](template)。

## 更新

程式會顯示可用的新版本，由您決定是否安裝。套件可單獨更新，不需要重新安裝主程式。

## 隱私

說明見 [PRIVACY.md](PRIVACY.md)。

## 回報問題

程式內的「說明 → 回報問題」會帶入版本，或直接使用 [Issues](../../issues)；一般問題與想法請到 [討論區](../../discussions)。安全性問題請依 [SECURITY.md](SECURITY.md) 回報。

## AlphaBook

手寫筆記 AlphaBook 0.1.0 Beta 是第一個與 AlphaZet 搭配的自家程式，適用 Windows、Android、iPhone 與 iPad。下載與安裝步驟見[下載頁](https://hue-auo.github.io/AlphaZet/download.zh.html#book)。

## 授權

AlphaZet 可免費供非商業用途使用，著作權保留。第三方元件的授權見 [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt)；`template` 資料夾依其中的授權檔使用。各產品名稱為其擁有者的商標。
