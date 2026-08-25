const STORAGE_KEY = "personalJournalEntries";

const journalText = document.getElementById("journalText");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");
const saveStatus = document.getElementById("saveStatus");
const charCount = document.getElementById("charCount");
const entriesList = document.getElementById("entriesList");
const entryCount = document.getElementById("entryCount");
const todayDate = document.getElementById("todayDate");

const viewerCard = document.getElementById("viewerCard");
const viewerTitle = document.getElementById("viewerTitle");
const viewerDate = document.getElementById("viewerDate");
const viewerContent = document.getElementById("viewerContent");
const closeViewerBtn = document.getElementById("closeViewerBtn");
const downloadBtn = document.getElementById("downloadBtn");
const deleteBtn = document.getElementById("deleteBtn");

let entries = loadEntries();
let selectedEntryId = null;

function formatDate(dateValue) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dateValue));
}

function formatToday() {
  todayDate.textContent = new Intl.DateTimeFormat(undefined, {
    dateStyle: "full"
  }).format(new Date());
}

function loadEntries() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function persistEntries() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type || ""}`;
}

function updateCharacterCount() {
  const count = journalText.value.length;
  charCount.textContent = `${count} character${count === 1 ? "" : "s"}`;
}

function saveEntry() {
  const content = journalText.value.trim();

  if (!content) {
    showMessage("Please write something before saving your journal entry.", "error");
    saveStatus.textContent = "Not saved";
    journalText.focus();
    return;
  }

  const entry = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    content
  };

  entries.unshift(entry);
  persistEntries();
  renderEntries();

  journalText.value = "";
  updateCharacterCount();
  saveStatus.textContent = "Saved";
  showMessage("Journal entry saved successfully.", "success");
}

function renderEntries() {
  entryCount.textContent = entries.length;

  if (!entries.length) {
    entriesList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✎</div>
        <p>No journal entries yet.</p>
        <span>Your saved entries will appear here.</span>
      </div>
    `;
    return;
  }

  entriesList.innerHTML = entries.map(entry => {
    const preview = entry.content.replace(/\s+/g, " ").slice(0, 90);
    return `
      <button class="entry-item" type="button" data-id="${entry.id}">
        <span class="entry-date">${formatDate(entry.createdAt)}</span>
        <span class="preview">${escapeHtml(preview)}${entry.content.length > 90 ? "…" : ""}</span>
      </button>
    `;
  }).join("");

  document.querySelectorAll(".entry-item").forEach(button => {
    button.addEventListener("click", () => openEntry(button.dataset.id));
  });
}

function openEntry(id) {
  const entry = entries.find(item => item.id === id);
  if (!entry) return;

  selectedEntryId = id;
  viewerTitle.textContent = "Journal Entry";
  viewerDate.textContent = formatDate(entry.createdAt);
  viewerContent.textContent = entry.content;
  viewerCard.classList.remove("hidden");
  viewerCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeViewer() {
  viewerCard.classList.add("hidden");
  selectedEntryId = null;
}

function deleteSelectedEntry() {
  if (!selectedEntryId) return;

  const entry = entries.find(item => item.id === selectedEntryId);
  if (!entry) return;

  const confirmed = window.confirm("Delete this journal entry?");
  if (!confirmed) return;

  entries = entries.filter(item => item.id !== selectedEntryId);
  persistEntries();
  renderEntries();
  closeViewer();
  showMessage("Journal entry deleted.", "success");
}

function downloadSelectedEntry() {
  const entry = entries.find(item => item.id === selectedEntryId);
  if (!entry) return;

  const text = `PERSONAL JOURNAL ENTRY\nDate and Time: ${formatDate(entry.createdAt)}\n\n${entry.content}\n`;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `journal-entry-${entry.id}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[character]));
}

saveBtn.addEventListener("click", saveEntry);

clearBtn.addEventListener("click", () => {
  journalText.value = "";
  updateCharacterCount();
  saveStatus.textContent = "Ready";
  showMessage("", "");
  journalText.focus();
});

journalText.addEventListener("input", updateCharacterCount);
closeViewerBtn.addEventListener("click", closeViewer);
deleteBtn.addEventListener("click", deleteSelectedEntry);
downloadBtn.addEventListener("click", downloadSelectedEntry);

formatToday();
updateCharacterCount();
renderEntries();
