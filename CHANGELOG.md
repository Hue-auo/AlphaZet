# Changelog / 版本紀錄

## 1.0.0（2027-01-02）

**新增 / Added**

- AI 技能頁：所有 AI 共用，可上傳、從 GitHub 安裝、請 AI 撰寫，並一次管理多個。套件也能自帶技能。 / A page of AI skills shared by all AIs: upload, install from GitHub, let an AI write one, manage several at once. Packages can bring skills.
- AlphaConnect Windows 版，兩台電腦共用剪貼簿，並可開啟 SSH 主機與套件提供的終端機。 / AlphaConnect for Windows with one clipboard for both computers, SSH hosts and terminals offered by packages.
- AI 工作途中可繼續輸入訊息。 / Messages can be written while the AI works.

**修正 / Fixed**

- 支援更多模型的工具呼叫格式；服務忙碌或沒有回覆時自動重試，額度較小時自動縮減內容。 / More kinds of tool calls are understood; busy or silent services are asked again, and requests fit small quotas.
- 在編輯區打字後，AI 會繼續寫入並保留您的修改。 / The AI goes on writing after you type in the editor and keeps your changes.
- 遠端桌面不再每 45 秒斷線。 / The remote desktop no longer closes every 45 seconds.

## 1.0.0 Final（2027-01-01）

**新增 / Added**

- 工作語言改以英文為主；介面語言以選單切換，並可由語言包加入其他語言。 / English first; the language is chosen from a menu, and packages can add more.
- 影音工作室：圖片、影片、音樂與語音，局部重繪、放大、參考素材與分鏡。 / Media studio with repainting, enlarging, references and storyboards.
- 軟體串接：3D 建模、機械製圖、3D 列印與加工、數值運算、電子電路、工程模擬、土木建築、化工、自動控制、文書、角色與遊戲。 / Connected programs in eleven fields.
- 「下一步」：成品可接續為影片、3D 模型、角色或遊戲素材。 / Next step carries a result on.
- 工作流排程、從中斷處繼續，以及成品來源清單。 / Schedules, going on after a stop, and a list of origins.
- 繪圖板、連線視窗、可自訂的備援順序與 Gemini 網頁套件。 / Drawing board, connections window, backup order, Gemini web package.
- 手機遠端操控、裝置直連 VPN 與共同編輯套件，安裝後提供導覽。 / Packages for remote control from a phone, a direct VPN and co-editing, each with a guide after installation.
- 套件開發模板。 / Template for packages.
- 編輯器支援 Arduino、Verilog、SystemVerilog 與 VHDL。 / Arduino, Verilog, SystemVerilog and VHDL in the editor.
- 3D 檢視顯示貼圖、材質與頂點顏色。 / The 3D view shows textures, materials and corner colours.
- 零件分離成多塊時會提醒 AI 修正。 / The AI is told when a part comes out in separate pieces.
- 「說明」選單加入回報問題與社群討論。 / Report a problem and Community in the Help menu.
- 從 GitHub 安裝技能（SKILL.md）：在延伸模組的搜尋框貼上網址，看過內容與授權後安裝，於訊息框輸入「/名稱」使用。 / Skills (SKILL.md) from GitHub: paste the address into the search field of the extensions panel, read the text and licence, install, and use with “/name” in the message box.

**修正 / Fixed**

- 略過開場影片或在播放時關閉視窗，不再可能使程式結束。 / Skipping the opening video or closing the window while it plays can no longer end the program.

**變更 / Changed**

- 模型頁改為先安裝引擎，再搜尋或依硬體推薦模型。 / The model page starts with the engine, then search or recommendations.
- 首次啟動預設為對話模式。 / A new user begins in chat mode.
- 安裝程式不再附帶 Ollama；需要時才安裝。 / Ollama is no longer part of the installer.
