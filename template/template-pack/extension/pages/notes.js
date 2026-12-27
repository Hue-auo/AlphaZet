const STATE_NOTES = "notes_index";
const STATE_DRAFT = "notes_draft";

const els = {
  searchLabel: document.getElementById("search-label"),
  searchInput: document.getElementById("search-input"),
  newBtn: document.getElementById("new-btn"),
  status: document.getElementById("status"),
  listHeading: document.getElementById("list-heading"),
  noteList: document.getElementById("note-list"),
  emptyHint: document.getElementById("empty-hint"),
  editorHeading: document.getElementById("editor-heading"),
  titleLabel: document.getElementById("title-label"),
  titleInput: document.getElementById("title-input"),
  bodyLabel: document.getElementById("body-label"),
  bodyInput: document.getElementById("body-input"),
  saveBtn: document.getElementById("save-btn"),
  openBtn: document.getElementById("open-btn"),
  aiBtn: document.getElementById("ai-btn"),
  deleteBtn: document.getElementById("delete-btn"),
  confirmBar: document.getElementById("confirm-bar"),
  confirmText: document.getElementById("confirm-text"),
  confirmYes: document.getElementById("confirm-yes"),
  confirmNo: document.getElementById("confirm-no"),
};

let notes = [];
let selectedId = null;
let searchQuery = "";
let isShown = true;
let dirtyRender = false;
let pendingDelete = false;

function t(zh, en) {
  return az.t(zh, en);
}

function setStatus(text, warn = false) {
  els.status.textContent = text;
  els.status.dataset.warn = warn ? "true" : "false";
}

function makeId() {
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `n-${stamp}-${rand}`;
}

function safeFileName(id) {
  return `notes/${id.replace(/[^a-z0-9_-]/gi, "")}.txt`;
}

function applyLabels() {
  document.title = t("筆記整理", "Notes");
  els.searchLabel.textContent = t("搜尋筆記", "Search notes");
  els.searchInput.placeholder = t("搜尋標題或內容…", "Search title or body...");
  els.newBtn.textContent = t("新增筆記", "New note");
  els.listHeading.textContent = t("筆記清單", "Notes");
  els.emptyHint.textContent = t("尚無符合的筆記。", "No matching notes.");
  els.editorHeading.textContent = t("內容", "Editor");
  els.titleLabel.textContent = t("標題", "Title");
  els.titleInput.placeholder = t("輸入筆記標題", "Enter note title");
  els.bodyLabel.textContent = t("正文", "Body");
  els.bodyInput.placeholder = t("輸入純文字筆記內容", "Enter plain-text note");
  els.saveBtn.textContent = t("儲存", "Save");
  els.openBtn.textContent = t("在編輯器開啟", "Open in editor");
  els.aiBtn.textContent = t("交給 AI", "Send to AI");
  els.deleteBtn.textContent = t("刪除", "Delete");
  els.confirmText.textContent = t("確定將此筆記移至資源回收筒？", "Move this note to the recycle bin?");
  els.confirmYes.textContent = t("確認刪除", "Confirm delete");
  els.confirmNo.textContent = t("取消", "Cancel");
}

function filteredNotes() {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return notes;
  return notes.filter((n) => {
    const title = (n.title || "").toLowerCase();
    const body = (n.body || "").toLowerCase();
    return title.includes(q) || body.includes(q);
  });
}

function currentNote() {
  return notes.find((n) => n.id === selectedId) || null;
}

function render() {
  if (!isShown) {
    dirtyRender = true;
    return;
  }
  dirtyRender = false;

  const list = filteredNotes();
  els.noteList.textContent = "";
  els.emptyHint.hidden = list.length > 0;

  for (const item of list) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "note-item";
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", item.id === selectedId ? "true" : "false");
    btn.dataset.id = item.id;

    const titleEl = document.createElement("span");
    titleEl.className = "note-item-title";
    titleEl.textContent = item.title || t("（無標題）", "(Untitled)");

    const metaEl = document.createElement("span");
    metaEl.className = "note-item-meta";
    metaEl.textContent = (item.body || "").replace(/\s+/g, " ").slice(0, 60);

    btn.append(titleEl, metaEl);
    btn.addEventListener("click", () => selectNote(item.id));
    li.append(btn);
    els.noteList.append(li);
  }

  const active = currentNote();
  const hasSaved = Boolean(active);
  els.openBtn.disabled = !hasSaved;
  els.aiBtn.disabled = !hasSaved;
  els.deleteBtn.disabled = !hasSaved;
  els.confirmBar.hidden = !pendingDelete || !hasSaved;
}

function selectNote(id) {
  selectedId = id;
  pendingDelete = false;
  const note = currentNote();
  if (note) {
    els.titleInput.value = note.title || "";
    els.bodyInput.value = note.body || "";
  }
  render();
}

async function persistIndex() {
  await az.call("state.set", { key: STATE_NOTES, value: notes });
}

async function persistDraft() {
  await az.call("state.set", {
    key: STATE_DRAFT,
    value: {
      selectedId,
      searchQuery,
      title: els.titleInput.value,
      body: els.bodyInput.value,
    },
  });
}

async function writeNoteFile(note) {
  const content = `${note.title}\n\n${note.body}\n`;
  const res = await az.call("files.write", {
    folder: "stories",
    name: safeFileName(note.id),
    text: content,
  });
  note.path = res.path;
}

async function saveCurrentNote() {
  const title = els.titleInput.value.trim();
  const body = els.bodyInput.value.trim();
  if (!title && !body) {
    setStatus(t("請先輸入標題或內容。", "Enter a title or body first."), true);
    return null;
  }

  let note = currentNote();
  const now = new Date().toISOString();
  if (note) {
    note.title = title || t("未命名筆記", "Untitled");
    note.body = body;
    note.updated = now;
  } else {
    note = {
      id: makeId(),
      title: title || t("未命名筆記", "Untitled"),
      body,
      updated: now,
      path: "",
    };
    notes.unshift(note);
    selectedId = note.id;
  }

  try {
    await writeNoteFile(note);
    await persistIndex();
    await persistDraft();
    pendingDelete = false;
    setStatus(t("已儲存筆記。", "Note saved."));
    render();
    return note;
  } catch (err) {
    setStatus(err && err.text ? err.text : t("儲存失敗。", "Save failed."), true);
    return null;
  }
}

async function openInEditor() {
  const note = currentNote();
  if (!note) return;
  try {
    if (!note.path) {
      await writeNoteFile(note);
      await persistIndex();
    }
    await az.call("files.open", { path: note.path });
    setStatus(t("已在編輯器開啟。", "Opened in editor."));
  } catch (err) {
    setStatus(err && err.text ? err.text : t("無法開啟檔案。", "Could not open file."), true);
  }
}

async function sendToAI() {
  const note = currentNote();
  if (!note) return;
  try {
    if (!note.path) {
      await writeNoteFile(note);
      await persistIndex();
    }
    await az.call("chat.attach", {
      paths: [note.path],
      text: t(`請協助整理這份筆記：${note.title}`, `Please help organize this note: ${note.title}`),
    });
    setStatus(t("已附加至 AI 對話框（尚未送出）。", "Attached to AI chat box (not sent)."));
  } catch (err) {
    setStatus(err && err.text ? err.text : t("附加失敗。", "Attach failed."), true);
  }
}

async function confirmDeleteNote() {
  const note = currentNote();
  if (!note) return;
  try {
    if (note.path) {
      await az.call("files.bin", { path: note.path });
    }
    notes = notes.filter((n) => n.id !== note.id);
    selectedId = notes.length > 0 ? notes[0].id : null;
    pendingDelete = false;
    await persistIndex();
    const next = currentNote();
    els.titleInput.value = next ? next.title : "";
    els.bodyInput.value = next ? next.body : "";
    await persistDraft();
    setStatus(t("已移至資源回收筒。", "Moved to recycle bin."));
    render();
  } catch (err) {
    setStatus(err && err.text ? err.text : t("刪除失敗。", "Delete failed."), true);
  }
}

function startNewNote() {
  selectedId = null;
  pendingDelete = false;
  els.titleInput.value = "";
  els.bodyInput.value = "";
  render();
  els.titleInput.focus();
  persistDraft().catch(() => {});
}

// Every call of the AI gets exactly one answer: a text, and the files it is about.
function answer(msg, value, files = []) {
  return az.call("tool.answer", { call: msg.call, text: typeof value === "string" ? value : JSON.stringify(value), files });
}

function refuse(msg, text) {
  return az.call("tool.answer", { call: msg.call, text, failed: true });
}

async function handleToolEvent(msg) {
  if (!msg || msg.name !== "notes") return;
  let payload = msg.body;
  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload);
    } catch {
      await refuse(msg, "Invalid JSON body.");
      return;
    }
  }
  payload = payload || {};
  const action = payload.do;

  try {
    if (action === "add") {
      const title = String(payload.title || "").trim();
      const body = String(payload.body || "").trim();
      if (!title && !body) {
        await refuse(msg, "Provide title or body.");
        return;
      }
      const note = {
        id: makeId(),
        title: title || t("未命名筆記", "Untitled"),
        body,
        updated: new Date().toISOString(),
        path: "",
      };
      await writeNoteFile(note);
      notes.unshift(note);
      selectedId = note.id;
      await persistIndex();
      els.titleInput.value = note.title;
      els.bodyInput.value = note.body;
      render();
      await answer(msg, { id: note.id, title: note.title, path: note.path });
      return;
    }

    if (action === "list") {
      await answer(msg, notes.map((n) => ({
          id: n.id,
          title: n.title,
          updated: n.updated,
          path: n.path,
        })));
      return;
    }

    if (action === "search") {
      const q = String(payload.query || "").trim().toLowerCase();
      const hits = notes.filter(
        (n) =>
          (n.title || "").toLowerCase().includes(q) ||
          (n.body || "").toLowerCase().includes(q)
      );
      await answer(msg, hits.map((n) => ({
          id: n.id,
          title: n.title,
          body: n.body,
          path: n.path,
        })));
      return;
    }

    await refuse(msg, `Unknown action: ${String(action || "")}`);
  } catch (err) {
    await refuse(msg, err && err.text ? err.text : "Tool execution failed.");
  }
}

function bindEvents() {
  els.searchInput.addEventListener("input", () => {
    searchQuery = els.searchInput.value;
    render();
    persistDraft().catch(() => {});
  });

  els.newBtn.addEventListener("click", startNewNote);
  els.saveBtn.addEventListener("click", () => {
    saveCurrentNote();
  });
  els.openBtn.addEventListener("click", () => {
    openInEditor();
  });
  els.aiBtn.addEventListener("click", () => {
    sendToAI();
  });
  els.deleteBtn.addEventListener("click", () => {
    if (!currentNote()) return;
    pendingDelete = true;
    render();
    els.confirmNo.focus();
  });
  els.confirmYes.addEventListener("click", () => {
    confirmDeleteNote();
  });
  els.confirmNo.addEventListener("click", () => {
    pendingDelete = false;
    render();
    els.deleteBtn.focus();
  });

  els.titleInput.addEventListener("input", () => {
    persistDraft().catch(() => {});
  });
  els.bodyInput.addEventListener("input", () => {
    persistDraft().catch(() => {});
  });

  document.addEventListener("keydown", (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s") {
      ev.preventDefault();
      saveCurrentNote();
    } else if (ev.key === "Escape" && pendingDelete) {
      pendingDelete = false;
      render();
      els.deleteBtn.focus();
    }
  });

  az.on("shown", (visible) => {
    isShown = Boolean(visible);
    document.body.dataset.hidden = isShown ? "false" : "true";
    if (isShown && dirtyRender) {
      render();
    }
  });

  az.on("close", () => {
    persistDraft().catch(() => {});
  });

  az.on("tool", (msg) => {
    handleToolEvent(msg);
  });
}

async function init() {
  await az.ready;
  applyLabels();
  bindEvents();

  try {
    const saved = await az.call("state.get", { key: STATE_NOTES });
    if (Array.isArray(saved)) {
      notes = saved;
    }
    const draft = await az.call("state.get", { key: STATE_DRAFT });
    if (draft && typeof draft === "object") {
      selectedId = draft.selectedId || null;
      searchQuery = draft.searchQuery || "";
      els.searchInput.value = searchQuery;
      els.titleInput.value = draft.title || "";
      els.bodyInput.value = draft.body || "";
    } else if (notes.length > 0) {
      selectNote(notes[0].id);
    }
  } catch (err) {
    setStatus(err && err.text ? err.text : t("讀取狀態失敗。", "Failed to load state."), true);
  }

  render();
}

init();
