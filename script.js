
/* =====================================
   NOTALIUS 3.0
   Application engine
===================================== */

const STORAGE_KEY = "notalius_notes_v2";

const COLORS = [
    { name: "Red", value: "#e8caca" },
    { name: "Green", value: "#cce5d2" },
    { name: "Blue", value: "#cbdcf0" },
    { name: "Purple", value: "#d9ccef" },
    { name: "Brown", value: "#dfc9b5" },
    { name: "Orange", value: "#f2d5b9" },
    { name: "Yellow", value: "#f1e4b7" },
    { name: "Pink", value: "#f0cce0" },
    { name: "Cyan", value: "#c5e7e5" },
    { name: "Gray", value: "#d4d7dc" },
    { name: "Mint", value: "#bce4d8" },
    { name: "Lavender", value: "#d5d0ed" },
    { name: "Peach", value: "#f3d0c3" },
    { name: "Sage", value: "#cbd9c1" },
    { name: "Periwinkle", value: "#cbd0ed" },
    { name: "Coral", value: "#edc2ba" },
    { name: "Buttercream", value: "#eee5c6" },
    { name: "Dusty Rose", value: "#e5c4d0" },
    { name: "Ice Blue", value: "#c8e0e9" },
    { name: "Mauve", value: "#dfc8dc" }
];

const DEFAULT_COLOR = COLORS[9].value;


// =====================================
// SYMBOL LIBRARY
// =====================================

const SYMBOLS = {

    "Mathematics": [
        "±", "∓", "×", "÷", "·", "√", "∛", "∜",
        "∞", "≈", "≠", "≡", "≤", "≥", "≪", "≫",
        "∝", "∑", "∏", "∫", "∬", "∮", "∂", "∇",
        "∆", "∅", "∈", "∉", "∋", "⊂", "⊃", "⊆",
        "⊇", "∪", "∩", "∀", "∃", "¬", "∧", "∨",
        "⇒", "⇔", "→", "←", "↔", "↑", "↓", "ℝ",
        "ℤ", "ℕ", "ℚ", "ℂ", "ℙ", "°", "′", "″",
        "π", "τ", "φ", "θ", "α", "β", "γ", "λ"
    ],

    "Chemistry": [
        "→", "←", "⇌", "↔", "↑", "↓", "Δ", "°",
        "⁺", "⁻", "²⁺", "³⁺", "²⁻", "³⁻",
        "₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇",
        "₈", "₉", "⁰", "¹", "²", "³", "⁴", "⁵",
        "⁶", "⁷", "⁸", "⁹", "·", "→",
        "⇌", "≡", "≈", "±", "∞", "μ", "ℓ"
    ],

    "Physics": [
        "Δ", "δ", "λ", "ν", "ω", "Ω", "μ", "ρ",
        "σ", "τ", "φ", "θ", "α", "β", "γ", "ε",
        "η", "κ", "π", "Φ", "Ψ", "ℏ", "ħ", "c",
        "∇", "∂", "∫", "∮", "√", "∞", "≈", "≠",
        "≤", "≥", "→", "↔", "⊥", "∥", "°", "′",
        "″", "·", "×", "±", "∝", "∑", "∆"
    ],

    "Greek": [
        "α", "β", "γ", "δ", "ε", "ζ", "η", "θ",
        "ι", "κ", "λ", "μ", "ν", "ξ", "ο", "π",
        "ρ", "σ", "τ", "υ", "φ", "χ", "ψ", "ω",
        "Γ", "Δ", "Θ", "Λ", "Ξ", "Π", "Σ", "Φ",
        "Ψ", "Ω", "ϕ", "ϑ", "ϵ", "ϖ", "ς"
    ],

    "Superscripts": [
        "⁰", "¹", "²", "³", "⁴", "⁵", "⁶",
        "⁷", "⁸", "⁹", "⁺", "⁻", "⁼", "⁽", "⁾",
        "ⁿ", "ⁱ", "ˣ", "ʸ"
    ],

    "Subscripts": [
        "₀", "₁", "₂", "₃", "₄", "₅", "₆",
        "₇", "₈", "₉", "₊", "₋", "₌", "₍", "₎",
        "ₐ", "ₑ", "ₒ", "ₓ", "ₕ", "ₖ", "ₗ", "ₘ",
        "ₙ", "ₚ", "ₛ", "ₜ"
    ],

    "Arrows": [
        "→", "←", "↑", "↓", "↔", "↕", "↗", "↘",
        "↙", "↖", "⇒", "⇐", "⇑", "⇓", "⇔",
        "⇕", "⟶", "⟵", "⟷", "⟹", "⟺", "↦",
        "↪", "↩", "⤴", "⤵"
    ],

    "General": [
        "©", "®", "™", "§", "¶", "†", "‡", "•",
        "°", "′", "″", "…", "—", "–", "±", "×",
        "÷", "≠", "≈", "∞", "✓", "✕", "★", "☆",
        "□", "■", "○", "●", "◇", "◆", "※", "⁂",
        "€", "$", "£", "¥", "¢", "µ", "№"
    ]

};


// =====================================
// DOM HELPERS
// =====================================

const $ = id => document.getElementById(id);

const notesGrid = $("notesGrid");
const notesList = $("notesList");

const noteModal = $("noteModal");
const viewPanel = $("viewPanel");
const editorPanel = $("editorPanel");

const noteTitle = $("noteTitle");
const noteContent = $("noteContent");

const searchInput = $("searchInput");

const colorPicker = $("colorPicker");

const symbolCategories = $("symbolCategories");
const symbolList = $("symbolList");
const symbolSearch = $("symbolSearch");

const toast = $("toast");


// =====================================
// STATE
// =====================================

let notes = [];
let activeNoteId = null;

let selectedColor = DEFAULT_COLOR;

let currentMode = "view";
let currentCategory = "Mathematics";

let saveTimer = null;
let toastTimer = null;
let isDirty = false;


// =====================================
// STORAGE
// =====================================

function loadNotes() {

    try {

        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(data)) return [];

        return data.filter(note =>
            note &&
            typeof note.id === "string" &&
            typeof note.title === "string" &&
            typeof note.content === "string"
        ).map(note => ({
            ...note,

            color: COLORS.some(c => c.value === note.color)
                ? note.color
                : DEFAULT_COLOR,

            createdAt: note.createdAt || new Date().toISOString(),

            updatedAt: note.updatedAt || new Date().toISOString()
        }));

    } catch (error) {

        console.error(error);

        showToast("Could not load notes.");

        return [];
    }
}


function saveNotes() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(notes)
        );

        return true;

    } catch (error) {

        console.error(error);

        showToast("Storage full. Export a backup.");

        return false;
    }
}


// =====================================
// INITIALIZATION
// =====================================

function initialize() {

    notes = loadNotes();

    renderAll();

    renderSymbols();
    renderColorPicker();

    updateEmptyState();
}


// =====================================
// CREATE NOTE
// =====================================

function createNote() {

    const now = new Date().toISOString();

    const note = {

        id: crypto.randomUUID(),

        title: "",

        content: "",

        color: DEFAULT_COLOR,

        createdAt: now,

        updatedAt: now

    };

    notes.unshift(note);

    saveNotes();

    renderAll();

    openNote(note.id, "edit");

    noteTitle.focus();

    showToast("Note created.");
}


// =====================================
// OPEN NOTE
// =====================================

function openNote(id, mode = "view") {

    const note = notes.find(n => n.id === id);

    if (!note) return;

    activeNoteId = id;

    selectedColor = note.color;

    isDirty = false;

    noteTitle.value = note.title;

    noteContent.value = note.content;

    noteModal.classList.add("open");

    document.body.style.overflow = "hidden";

    updateNoteView();

    setMode(mode);

    renderColorPicker();

    renderAll();
}


// =====================================
// REFRESH VIEW
// =====================================

function updateNoteView() {

    const note = getActiveNote();

    if (!note) return;

    $("windowNoteName").textContent =
        note.title.trim() || "Untitled note";

    $("viewTitle").textContent =
        note.title.trim() || "Untitled note";

    $("viewContent").textContent = note.content;

    $("viewColorBar").style.backgroundColor = note.color;

    $("viewDate").textContent = formatDate(note.updatedAt);

    $("viewWords").textContent =
        countWords(note.content) + " words";

    $("editorDate").textContent = formatDate(note.updatedAt);

    updateWordCount();

}


// =====================================
// VIEW / EDIT MODE
// =====================================

function setMode(mode) {

    currentMode = mode;

    const editing = mode === "edit";

    viewPanel.style.display = editing ? "none" : "block";

    editorPanel.style.display = editing ? "flex" : "none";

    $("modeButton").textContent =
        editing ? "View note" : "Edit note";

    $("viewStatus").textContent =
        editing ? "EDITOR MODE" : "VIEW MODE";

    $("deleteBtn").style.display =
        editing ? "inline-block" : "none";

    colorPicker.style.display =
        editing ? "flex" : "none";

    if (editing) {

        noteTitle.focus();

        updateWordCount();

    } else {

        updateNoteView();

    }

}


function toggleMode() {

    if (currentMode === "view") {

        setMode("edit");

    } else {

        flushSave();

        setMode("view");

        showToast("Back to reading mode.");

    }

}


// =====================================
// ACTIVE NOTE
// =====================================

function getActiveNote() {

    return notes.find(n => n.id === activeNoteId) || null;

}


// =====================================
// EDITING AND AUTO SAVE
// =====================================

function markDirty() {

    if (!activeNoteId || currentMode !== "edit") return;

    isDirty = true;

    $("saveStatus").textContent = "Saving...";

    clearTimeout(saveTimer);

    saveTimer = setTimeout(saveCurrentNote, 400);

}


function saveCurrentNote() {

    const note = getActiveNote();

    if (!note || !isDirty) return;

    note.title = noteTitle.value;

    note.content = noteContent.value;

    note.color = selectedColor;

    note.updatedAt = new Date().toISOString();

    const success = saveNotes();

    if (success) {

        isDirty = false;

        $("saveStatus").textContent = "Saved locally";

        renderAll();

        updateNoteView();

    } else {

        $("saveStatus").textContent = "Save failed";

    }

}


function flushSave() {

    clearTimeout(saveTimer);

    if (isDirty) {

        saveCurrentNote();

    }

}


// =====================================
// COLOR PICKER
// =====================================

function renderColorPicker() {

    colorPicker.innerHTML = "";

    COLORS.forEach(color => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "color-option";

        button.style.backgroundColor = color.value;

        button.title = color.name;

        button.setAttribute("aria-label", color.name);

        button.setAttribute(
            "aria-pressed",
            String(selectedColor === color.value)
        );

        if (selectedColor === color.value) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            selectedColor = color.value;

            renderColorPicker();

            markDirty();

        });

        colorPicker.appendChild(button);

    });

}


// =====================================
// SYMBOL CATEGORIES
// =====================================

function renderSymbols() {

    symbolCategories.innerHTML = "";

    Object.keys(SYMBOLS).forEach(category => {

        const button = document.createElement("button");

        button.className =
            "symbol-category" +
            (category === currentCategory ? " active" : "");

        button.textContent = category;

        button.addEventListener("click", () => {

            currentCategory = category;

            symbolSearch.value = "";

            renderSymbols();

        });

        symbolCategories.appendChild(button);

    });

    renderSymbolButtons();

}


// =====================================
// SYMBOL BUTTONS
// =====================================

function renderSymbolButtons() {

    symbolList.innerHTML = "";

    const query = symbolSearch.value.trim().toLowerCase();

    let symbols = [];

    if (query) {

        symbols = Object.entries(SYMBOLS)
            .flatMap(([category, items]) =>
                items.map(symbol => ({ category, symbol }))
            )
            .filter(item =>
                item.symbol.includes(query) ||
                item.category.toLowerCase().includes(query)
            )
            .map(item => item.symbol);

        symbols = [...new Set(symbols)];

    } else {

        symbols = SYMBOLS[currentCategory];

    }

    symbols.forEach(symbol => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "symbol-button";

        button.textContent = symbol;

        button.title = "Insert " + symbol;

        button.addEventListener("click", () => {

            insertSymbol(symbol);

        });

        symbolList.appendChild(button);

    });

    if (symbols.length === 0) {

        const message = document.createElement("span");

        message.textContent = "No matching symbols.";

        message.style.color = "#92999f";
        message.style.fontSize = "11px";

        symbolList.appendChild(message);

    }

}


// =====================================
// INSERT SYMBOL AT CURSOR
// =====================================

function insertSymbol(symbol) {

    if (currentMode !== "edit") return;

    const start = noteContent.selectionStart;

    const end = noteContent.selectionEnd;

    const text = noteContent.value;

    noteContent.value =
        text.slice(0, start) +
        symbol +
        text.slice(end);

    const newPosition = start + symbol.length;

    noteContent.focus();

    noteContent.setSelectionRange(
        newPosition,
        newPosition
    );

    markDirty();

    updateWordCount();

}


// =====================================
// WORD AND CHARACTER COUNT
// =====================================

function countWords(text) {

    const trimmed = text.trim();

    return trimmed ? trimmed.split(/\s+/).length : 0;

}


function updateWordCount() {

    const text = noteContent.value;

    $("wordCount").textContent =
        countWords(text) + " words";

    $("charCount").textContent =
        text.length + " characters";

}


// =====================================
// NOTE GRID
// =====================================

function renderGrid() {

    notesGrid.innerHTML = "";

    const query = searchInput.value.trim().toLowerCase();

    const filtered = [...notes]
        .filter(note =>
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query)
        )
        .sort((a, b) =>
            new Date(b.updatedAt) - new Date(a.updatedAt)
        );

    filtered.forEach(note => {

        const card = document.createElement("article");

        card.className = "note-card";

        card.tabIndex = 0;

        card.setAttribute("role", "button");

        const color = document.createElement("div");

        color.className = "card-color";

        color.style.backgroundColor = note.color;

        const title = document.createElement("h3");

        title.className = "card-title";

        title.textContent =
            note.title.trim() || "Untitled note";

        const preview = document.createElement("p");

        preview.className = "card-preview";

        preview.textContent =
            note.content.trim() || "No content yet...";

        const footer = document.createElement("div");

        footer.className = "card-footer";

        const date = document.createElement("span");

        date.textContent = formatDate(note.updatedAt);

        const words = document.createElement("span");

        words.textContent =
            countWords(note.content) + " words";

        footer.append(date, words);

        card.append(color, title, preview, footer);

        card.addEventListener("click", () => {

            openNote(note.id, "view");

        });

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openNote(note.id, "view");

            }

        });

        notesGrid.appendChild(card);

    });

    updateEmptyState(filtered.length, query);

}


// =====================================
// SIDEBAR
// =====================================

function renderSidebar() {

    // The compact sidebar intentionally contains
    // icons rather than a list of note titles.

    // Note navigation happens through the center grid.

}


// =====================================
// EMPTY STATE
// =====================================

function updateEmptyState(filteredCount = null, query = "") {

    const count = filteredCount === null
        ? notes.length
        : filteredCount;

    $("totalLabel").textContent =
        `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;

    if (count === 0) {

        $("emptyState").style.display = "flex";

        if (query) {

            $("emptyTitle").textContent = "No notes found.";

            $("emptyDescription").textContent =
                "Try searching for something else.";

            $("emptyCreateBtn").style.display = "none";

        } else {

            $("emptyTitle").textContent = "A blank page.";

            $("emptyDescription").textContent =
                "Your ideas need somewhere to go. Create your first note.";

            $("emptyCreateBtn").style.display = "inline-block";

        }

    } else {

        $("emptyState").style.display = "none";

    }

}


function renderAll() {

    renderGrid();

    renderSidebar();

}


// =====================================
// DELETE NOTE
// =====================================

function deleteCurrentNote() {

    if (!activeNoteId) return;

    if (!confirm("Delete this note permanently?")) return;

    clearTimeout(saveTimer);

    notes = notes.filter(n => n.id !== activeNoteId);

    activeNoteId = null;

    isDirty = false;

    saveNotes();

    noteModal.classList.remove("open");

    document.body.style.overflow = "";

    renderAll();

    showToast("Note deleted.");

}


// =====================================
// EXPORT BACKUP
// =====================================

function exportBackup() {

    flushSave();

    const backup = {

        application: "Notalius",

        version: 3,

        exportedAt: new Date().toISOString(),

        notes

    };

    const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        `notalius-backup-${new Date().toISOString().slice(0, 10)}.json`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast("Backup exported.");

}


// =====================================
// IMPORT BACKUP
// =====================================

function importBackup(file) {

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {

        try {

            const data = JSON.parse(reader.result);

            const imported = Array.isArray(data)
                ? data
                : data.notes;

            if (!Array.isArray(imported)) {
                throw new Error("Invalid backup.");
            }

            const valid = imported.filter(note =>
                note &&
                typeof note.title === "string" &&
                typeof note.content === "string"
            );

            if (imported.length > 0 && valid.length === 0) {
                throw new Error("No valid notes.");
            }

            if (!confirm(
                `Import ${valid.length} notes? This replaces your existing notes.`
            )) return;

            flushSave();

            const previousNotes = notes;

            notes = valid.map(note => ({

                id: crypto.randomUUID(),

                title: note.title.slice(0, 120),

                content: note.content,

                color: COLORS.some(c => c.value === note.color)
                    ? note.color
                    : DEFAULT_COLOR,

                createdAt: note.createdAt || new Date().toISOString(),

                updatedAt: note.updatedAt || new Date().toISOString()

            }));

            if (!saveNotes()) {

                notes = previousNotes;

                renderAll();

                showToast("Import failed. Storage may be full.");

                return;
            }

            activeNoteId = null;

            noteModal.classList.remove("open");

            document.body.style.overflow = "";

            renderAll();

            showToast("Backup imported.");

        } catch (error) {

            console.error(error);

            showToast("Invalid backup file.");

        }

        $("importFile").value = "";

    };

    reader.onerror = () => {
        showToast("Could not read the file.");
        $("importFile").value = "";
    };

    reader.readAsText(file);

}


// =====================================
// DATE
// =====================================

function formatDate(value) {

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Recently";

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });

}


// =====================================
// TOAST
// =====================================

function showToast(message) {

    clearTimeout(toastTimer);

    toast.textContent = message;

    toast.classList.add("show");

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2400);

}


// =====================================
// EVENT LISTENERS
// =====================================

// Create notes

$("newNoteBtn").addEventListener("click", createNote);

$("createButton").addEventListener("click", createNote);

$("emptyCreateBtn").addEventListener("click", createNote);


// Search

searchInput.addEventListener("input", renderGrid);

$("searchBtn").addEventListener("click", () => {

    searchInput.focus();

});


// View and editor

$("modeButton").addEventListener("click", toggleMode);

$("closeModal").addEventListener("click", () => {

    flushSave();

    noteModal.classList.remove("open");

    document.body.style.overflow = "";

    activeNoteId = null;

    renderAll();

});

$("doneBtn").addEventListener("click", () => {

    flushSave();

    noteModal.classList.remove("open");

    document.body.style.overflow = "";

    activeNoteId = null;

    renderAll();

});


// Editing

noteTitle.addEventListener("input", markDirty);

noteContent.addEventListener("input", () => {

    updateWordCount();

    markDirty();

});


// Symbols

symbolSearch.addEventListener("input", renderSymbolButtons);


// Delete

$("deleteBtn").addEventListener("click", deleteCurrentNote);


// Export and import

$("exportBtn").addEventListener("click", exportBackup);

$("topExportBtn").addEventListener("click", exportBackup);

$("importBtn").addEventListener("click", () => {

    $("importFile").click();

});

$("importFile").addEventListener("change", event => {

    importBackup(event.target.files[0]);

});


// Close by clicking backdrop

noteModal.addEventListener("click", event => {

    if (event.target === noteModal) {

        flushSave();

        noteModal.classList.remove("open");

        document.body.style.overflow = "";

        activeNoteId = null;

        renderAll();

    }

});


// Keyboard shortcuts

document.addEventListener("keydown", event => {

    const modifier = event.ctrlKey || event.metaKey;

    if (modifier && event.key.toLowerCase() === "n") {

        event.preventDefault();

        createNote();

    }

    if (modifier && event.key.toLowerCase() === "s") {

        event.preventDefault();

        exportBackup();

    }

    if (modifier && event.key.toLowerCase() === "k") {

        event.preventDefault();

        searchInput.focus();

    }

    if (
        event.key === "Escape" &&
        noteModal.classList.contains("open")
    ) {

        flushSave();

        noteModal.classList.remove("open");

        document.body.style.overflow = "";

        activeNoteId = null;

        renderAll();

    }

});


// Save before leaving

window.addEventListener("beforeunload", flushSave);


// =====================================
// START
// =====================================

initialize();
