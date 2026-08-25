
/* =========================================================
   NOTECRAFT
   Complete Notes App JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       STORAGE
    ===================================================== */

    const NOTES_KEY = "notecraft_notes";
    const THEME_KEY = "notecraft_theme";

    const TAGS_KEY = "notecraft_tags";

    let notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || [];
    let customTags = JSON.parse(localStorage.getItem(TAGS_KEY)) || [];

    let currentSection = "home";
    let currentNoteId = null;
    let editingNoteId = null;
    let selectedType = "note";
    let selectedColor = "yellow";
    let searchTerm = "";

    /* =====================================================
       DEFAULT NOTES
       First time user opens the app

    ===================================================== */

    if (notes.length === 0) {

        notes = [
            {
                id: generateId(),
                title: "Welcome to NOTECRAFT",
                content:
                    "Your second brain starts here.\n\n" +
                    "Write ideas, study notes, resources and code snippets. " +
                    "Pin important notes or mark them as favorites.",
                type: "note",
                category: "Personal",
                color: "purple",
                tags: ["welcome", "notecraft"],

                pinned: true,
                favorite: true,
                archived: false,
                trashed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },

            {
                id: generateId(),
                title: "JavaScript Objects",
                content:
                    "Objects store data using key-value pairs.\n\n" +
                    "Example:\n" +
                    "const user = {\n" +
                    "  name: 'Noura',\n" +
                    "  age: 20\n" +
                    "};",

                type: "code",
                category: "Programming",
                color: "blue",
                tags: ["javascript", "frontend", "objects"],
                pinned: true,
                favorite: false,
                archived: false,
                trashed: false,
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                updatedAt: new Date(Date.now() - 3600000).toISOString()
            },

            {
                id: generateId(),
                title: "Frontend Project Idea",
                content:
                    "Build a dashboard where students can organize their study materials, exams and useful resources.",
                type: "idea",
                category: "Ideas",
                color: "green",
                tags: ["idea", "frontend", "project"],
                pinned: false,
                favorite: true,
                archived: false,
                trashed: false,
                createdAt: new Date(Date.now() - 172800000).toISOString(),
                updatedAt: new Date(Date.now() - 7200000).toISOString()
            }
        ];

        saveNotes();
    }

    /* =====================================================
       DOM ELEMENTS
    ===================================================== */

    const sidebar = document.getElementById("sidebar");
    const openSidebar = document.getElementById("openSidebar");
    const closeSidebar = document.getElementById("closeSidebar");

    const themeToggle = document.getElementById("themeToggle");

    const searchInput = document.getElementById("searchInput");

    const quickCaptureInput =
        document.getElementById("quickCaptureInput");

    const quickCaptureBtn =
        document.getElementById("quickCaptureBtn");

    const mobileAddNote =
        document.getElementById("mobileAddNote");

    const noteModal =
        document.getElementById("noteModal");


    const detailsModal =
        document.getElementById("detailsModal");

    const rediscoverModal =
        document.getElementById("rediscoverModal");

    const commandPalette =
        document.getElementById("commandPalette");

    const noteForm =
        document.getElementById("noteForm");

    const noteTitle =

        document.getElementById("noteTitle");

    const noteContent =
        document.getElementById("noteContent");

    const noteCategory =
        document.getElementById("noteCategory");

    const noteTags =
        document.getElementById("noteTags");

    const noteType =
        document.getElementById("noteType");

    const characterCounter =
        document.getElementById("characterCounter");

    const modalTitle =
        document.getElementById("modalTitle");

    const saveNoteText =
        document.getElementById("saveNoteText");

    const toastContainer =
        document.getElementById("toastContainer");


    /* 

=====================================================
       HELPERS
    ===================================================== */

    function generateId() {
        return Date.now().toString() +
            Math.random().toString(36).substring(2, 9);
    }


    function saveNotes() {
        localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    }


    function saveTags() {

        localStorage.setItem(TAGS_KEY, JSON.stringify(customTags));
    }


    function getActiveNotes() {
        return notes.filter(note => !note.trashed);
    }


    function getVisibleNotes() {

        let result = [...notes];

        if (currentSection !== "trash") {
            result = result.filter(note => !note.trashed);
        }

        if (currentSection === "notes") {

            result = result.filter(note => !note.archived);
        }

        if (currentSection === "pinned") {
            result = result.filter(
                note => note.pinned && !note.archived
            );
        }

        if (currentSection === "favorites") {
            result = result.filter(
                note => note.favorite && !note.archived
            );
        }

        if (currentSection === "ideas") {
            result = result.filter(
                note => note.type === "idea" && !

note.archived
            );
        }

        if (currentSection === "resources") {
            result = result.filter(
                note => note.type === "resource" && !note.archived
            );
        }

        if (currentSection === "code") {
            result = result.filter(
                note => note.type === "code" && !note.archived
            );
        }

        if (currentSection === "archive") {
            result = result.filter(
                note => note.archived && !

note.trashed
            );
        }

        if (searchTerm.trim() !== "") {

            const term = searchTerm.toLowerCase();

            result = result.filter(note => {

                return (
                    note.title.toLowerCase().includes(term) ||
                    note.content.toLowerCase().includes(term) ||
                    note.category.toLowerCase().includes(term) ||
                    note.tags.some(tag =>

                        tag.toLowerCase().includes(term)
                    )
                );

            });
        }

        return result;
    }


    function escapeHTML(value = "") {

        return value
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }



    function formatDate(date) {

        const d = new Date(date);

        return d.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    }


    function timeAgo(date) {

        const now = new Date();
        const old = new Date(date);

        const seconds =
            Math.floor((now - old) / 1000);


        if (seconds < 60) {
            return "Just now";
        }

        const minutes =
            Math.floor(seconds / 60);

        if (minutes < 60) {
            return `${minutes}m ago`;
        }

        const hours =
            Math.floor(minutes / 60);

        if (hours < 24) {
            return `${hours}h ago`;
        }

        const days =
            Math.floor(hours / 24);


        if (days < 7) {
            return `${days}d ago`;
        }

        return formatDate(date);
    }


    function countWords(text) {

        if (!text.trim()) {
            return 0;
        }

        return text
            .trim()
            .split(/\s+/)
            .length;
    }


    function getTypeIcon(type) {

        const icons = {

            note:
                '<i class="fa-regular fa-note-sticky"></i>',

            idea:
                '<i class="fa-regular fa-lightbulb"></i>',

            resource:
                '<i class="fa-solid fa-link"></i>',

            code:
                '<i class="fa-solid fa-code"></i>',

            quote:
                '<i class="fa-solid fa-quote-left"></i>'
        };

        return icons[type] || icons.note;
    }


    function getTypeName(type) {

        const names = {
            note: "Note",
            idea: "Idea",
            resource: "Resource",
            code: "Code",
            quote: "Quote"
        };

        return names[type] || "Note";
    }

    /* =====================================================
       RENDER EVERYTHING
    ===================================================== */

    function renderApp() {

        renderPinnedNotes();
        renderRecentNotes();
        renderStats();
        renderTags();
        renderMostUsedTags();
        updateNotesCount();

        if (currentSection !== "home") {
            renderSectionPage();
        }
    }



    /* =====================================================
       PINNED NOTES
    ===================================================== */

    function renderPinnedNotes() {

        const container =
            document.getElementById("pinnedNotesContainer");

        const empty =
            document.getElementById("pinnedEmptyState");


        if (!container) return;

        const pinnedNotes = notes
            .filter(note =>
                note.pinned &&
                !note.trashed &&
                !note.archived
            )
            .sort((a, b) =>
                new Date(b.updatedAt) -
                new Date(a.updatedAt)
            )
            .slice(0, 6);

        container.innerHTML = "";

        if (pinnedNotes.length === 0) {

            empty?.classList.remove("hidden");

            return;
        }

        empty?.classList.add("hidden");

        pinnedNotes.forEach(note => {
            container.appendChild(createNoteCard(note));
        });
    }


    /* =====================================================
       RECENT NOTES
    ===================================================== */

    function renderRecentNotes() {

        const container =
            document.getElementById("recentNotesContainer");

        const empty =
            document.getElementById("recentEmptyState");

        if (!container) return;

        const recent = getActiveNotes()
            .filter(note => !note.archived)
            .sort((a, b) =>
                new Date(b.updatedAt) -
                new Date(a.updatedAt)
            )
            .slice(0, 6);


        container.innerHTML = "";

        if (recent.length === 0) {

            empty?.classList.remove("hidden");

            return;
        }

        empty?.classList.add("hidden");

        recent.forEach(note => {

            const item =
                document.createElement("div");

            item.className = "recent-note-item";

            item.innerHTML = `


                <div class="recent-note-icon ${note.color}">
                    ${getTypeIcon(note.type)}
                </div>

                <div class="recent-note-info">

                    <h3>
                        ${escapeHTML(note.title)}
                    </h3>

                    <span>
                        ${getTypeName(note.type)}
                        • ${escapeHTML(note.category)}
                    </span>

                </div>

                <span class="recent-note-time">

                    ${timeAgo(note.updatedAt)}
                </span>

            `;

            item.addEventListener("click", () => {
                openDetails(note.id);
            });

            container.appendChild(item);
        });
    }


    /* =====================================================
       NOTE CARD
    ===================================================== */

    
function createNoteCard(note) {

    const card = document.createElement("article");

    card.className = `note-card ${note.color}`;

    const tagsHTML = note.tags
        .slice(0, 4)
        .map(tag => `
            <span class="note-tag">
                #${escapeHTML(tag)}
            </span>
        `)
        .join("");

    let actionsHTML = "";

    if (note.trashed) {

        actionsHTML = `

            <button
                class="restore-card-btn"
                title="Restore"
            >
                <i class="fa-solid fa-rotate-left"></i>
            </button>

            <button
                class="permanent-delete-btn"
                title="Delete permanently"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;

    } else {

        actionsHTML = `

            <button
                class="favorite-card-btn ${note.favorite ? "active" : ""}"
                title="Favorite"
            >
                <i class="${
                    note.favorite
                        ? "fa-solid"
                        : "fa-regular"
                } fa-star"></i>
            </button>

            <button
                class="pin-card-btn ${note.pinned ? "active" : ""}"
                title="Pin"
            >
                <i class="fa-solid fa-thumbtack"></i>

            </button>

        `;
    }


    card.innerHTML = `

        <div class="note-card-top">

            <span class="note-card-type">
                ${getTypeIcon(note.type)}
                ${getTypeName(note.type)}
            </span>

            <div class="note-card-actions">
                ${actionsHTML}
            </div>

        </div>


        <h3>
            ${escapeHTML(note.title)}
        </h3>


        <p class="note-card-preview">
            ${escapeHTML(note.content)}
        </p>


        <div class="note-tags">
            ${tagsHTML}
        </div>


        <div class="note-card-footer">

            <span>
                ${timeAgo(note.updatedAt)}
            </span>


            ${
                note.trashed
                    ? `<span>
                        In Trash
                       </span>`
                    : note.pinned
                        ? `<span class="card-pin">
                            <i class="fa-solid fa-thumbtack"></i>
                           </span>`
                        : ""
            }

        </div>

    `;


    card.addEventListener("click", event => {

        if (
            event.target.closest(
                ".favorite-card-btn"
            ) ||
            event.target.closest(
                ".pin-card-btn"
            ) ||
            event.target.closest(
                ".restore-card-btn"
            ) ||
            event.target.closest(
                ".permanent-delete-btn"
            )
        ) {
            return;
        }

        openDetails(note.id);
    });

    if (note.trashed) {

        const restoreBtn =
            card.querySelector(
                ".restore-card-btn"
            );

        restoreBtn.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                restoreNote(note.id);
            }
        );


        const deleteBtn =
            card.querySelector(
                ".permanent-delete-btn"

            );

        deleteBtn.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                permanentlyDelete(note.id);
            }
        );

    } else {

        const favoriteBtn =
            card.querySelector(
                ".favorite-card-btn"
            );

        favoriteBtn.addEventListener(
            "click",

            event => {

                event.stopPropagation();

                toggleFavorite(note.id);
            }
        );


        const pinBtn =
            card.querySelector(
                ".pin-card-btn"
            );

        pinBtn.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                togglePin(note.id);

            }
        );
    }


    return card;
}


    /* =====================================================
       STATS
    ===================================================== */

    function renderStats() {

        const active =
            getActiveNotes();

        const setText = (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {
                element.textContent = value;
            }
        };

        setText(
            "totalNotesStat",
            active.length
        );

        setText(
            "totalIdeasStat",
            active.filter(
                note => note.type === "idea"
            ).length
        );


        setText(
            "totalResourcesStat",
            active.filter(
                note => note.type === "resource"
            ).length
        );

        setText(
            "totalCodeStat",
            active.filter(
                note => note.type === "code"
            ).length
        );

        setText(
            "totalStudyStat",
            active.filter(
                note => note.category === "Study"
            ).length

        );
    }


    function updateNotesCount() {

        const count =
            document.getElementById("allNotesCount");

        if (count) {
            count.textContent =
                getActiveNotes()
                    .filter(note => !note.archived)
                    .length;
        }
    }


    /* 

=====================================================
       TAGS
    ===================================================== */

    function getAllTags() {

        const tagMap = {};

        getActiveNotes().forEach(note => {

            note.tags.forEach(tag => {

                const normalized =
                    tag.trim().toLowerCase();

                if (normalized) {

                    tagMap[normalized] =

                        (tagMap[normalized] || 0) + 1;
                }
            });
        });

        return tagMap;
    }


    function renderTags() {

        const container =
            document.getElementById("tagsList");

        if (!container) return;

        const tagMap = getAllTags();

        const sorted =

            Object.entries(tagMap)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 8);

        container.innerHTML = "";

        if (sorted.length === 0) {

            container.innerHTML = `
                <span style="
                    color:#aaa;
                    font-size:10px;
                ">
                    No tags yet
                </span>
            `;

            return;
        }

        sorted.forEach(([tag, count]) => {


            const item =
                document.createElement("div");

            item.className = "tag-item";

            item.innerHTML = `

                <span class="tag-name">

                    <i class="fa-solid fa-hashtag"></i>

                    ${escapeHTML(tag)}

                </span>

                <span class="tag-count">
                    ${count}
                </span>

            `;

            item.addEventListener("click", () => {

                searchTerm = tag;

                searchInput.value = tag;

                currentSection = "notes";

                showSection("notes");

                renderSectionPage();

                showToast(
                    `Showing notes tagged #${tag}`,
                    "success"
                );
            });

            container.appendChild(item);
        });
    }


    function renderMostUsedTags() {

        const container =
            document.getElementById("mostUsedTags");

        if (!container) return;

        const tagMap = getAllTags();

        const sorted =
            Object.entries(tagMap)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 6);

        container.innerHTML = "";

        if (sorted.length === 0) {

            container.innerHTML = `
                <span style="
                    color:#aaa;
                    font-size:9px;
                ">
                    Start adding tags to your notes.
                </span>
            `;

            return;
        }

        sorted.forEach(([tag, count]) => {

            const row =
                document.createElement("div");

            row.className = "used-tag";

            row.innerHTML = `

                <span class="used-tag-name">
                    #${escapeHTML(tag)}
                </span>

                <span class="used-tag-count">
                    ${count} ${count === 1 ? "note" : "notes"}
                </span>

            `;

            container.appendChild(row);
        });
    }


    /* 

=====================================================
       SECTION NAVIGATION
    ===================================================== */

    function showSection(section) {

        currentSection = section;

        document
            .querySelectorAll(".nav-item")
            .forEach(item => {

                item.classList.toggle(
                    "active",
                    item.dataset.section === section
                );
            });


        document
            .querySelectorAll(".mobile-nav-item")
            .forEach(item => {

                if (item.dataset.section) {

                    item.classList.toggle(
                        "active",
                        item.dataset.section === section
                    );
                }
            });

        if (section !== "home") {

            renderSectionPage();

            window.scrollTo({

                top: 0,
                behavior: "smooth"
            });

        } else {

            location.reload();
        }

        sidebar?.classList.remove("open");
    }


    document
        .querySelectorAll("[data-section]")
        .forEach(item => {

            item.addEventListener("click", event => {

                event.preventDefault();


                const section =
                    item.dataset.section;

                if (!section) return;

                showSection(section);
            });
        });


    /* =====================================================
       SECTION PAGE
    ===================================================== */

    function renderSectionPage() {

        const page =
            document.querySelector(".page-content");

        if (!page) return;

        if (currentSection === "home") {
            return;
        }

        const notesArea =
            document.querySelector(".notes-area");

        if (!notesArea) return;

        const visible =
            getVisibleNotes();

        const titleMap = {

            notes: "All Notes",
            pinned: "Pinned Notes",
            favorites: "Favorite Notes",
            ideas: "Ideas",
            resources: "Resources",
            code: "Code Notes",
            archive: "Archived Notes",
            trash: "Trash"
        };

        const descriptionMap = {

            notes: "Everything you've saved.",
            pinned: "Your most important thoughts.",
            favorites: "Notes you don't want to lose.",
            ideas: "Your creative thoughts.",
            resources: "Useful links and resources.",
            code: "Code snippets and programming notes.",
            archive: "Notes you've archived.",
            trash: "Deleted notes."
        };


        notesArea.innerHTML = `

            <section class="content-section">

                <div class="section-header">

                    <div class="section-heading">

                        <span class="heading-icon recent-icon">
                            <i class="fa-regular fa-note-sticky"></i>
                        </span>

                        <div>


                            <h2>
                                ${titleMap[currentSection]}
                            </h2>

                            <p>
                                ${descriptionMap[currentSection]}
                            </p>

                        </div>

                    </div>

                    <button
                        class="primary-btn"
                        id="sectionCreateNote"
                    >
                        <i class="fa-solid fa-plus"></i>

                        New Note
                    </button>

                </div>


                <div
                    class="notes-grid"
                    id="sectionNotesGrid"
                ></div>

            </section>

        `;


        const grid =
            document.getElementById("sectionNotesGrid");


        if (visible.length === 0) {

            grid.innerHTML = `

                <div
                    class="empty-state"
                    style="grid-column:1/-1"
                >

                    <div class="empty-icon">

                        <i class="fa-regular fa-note-sticky"></i>

                    </div>

                    <h3>
                        No notes here
                    </h3>

                    <p>
                        Create a new note to get started.
                    </p>

                </div>

            `;

        } else {

            visible
                .sort((a, b) =>
                    new Date(b.updatedAt) -
                    new Date(a.updatedAt)
                )
                .forEach(note => {

                    grid.appendChild(
                        createNoteCard(note)
                    );

                });
        }


        document
            .getElementById("sectionCreateNote")
            ?.addEventListener(
                "click",
                () => openNoteModal()
            );
    }


    /* =====================================================
       CREATE NOTE MODAL
    ===================================================== */


    function openNoteModal(note = null) {

        editingNoteId =
            note ? note.id : null;

        if (note) {

            modalTitle.textContent =
                "Edit your note";

            saveNoteText.textContent =
                "Update Note";

            noteTitle.value =
                note.title;

            noteContent.value =
                note.content;

            noteCategory.value =

                note.category;

            noteTags.value =
                note.tags.join(", ");

            selectedType =
                note.type;

            selectedColor =
                note.color;

            noteType.value =
                note.type;

        } else {

            modalTitle.textContent =
                "Create a new note";

            saveNoteText.textContent =
                "Save Note";


            noteForm.reset();

            selectedType =
                "note";

            selectedColor =
                "yellow";

            noteType.value =
                "note";
        }


        updateTypeButtons();
        updateColorButtons();
        updateCharacterCounter();

        noteModal.classList.remove("hidden");

        setTimeout(() => {


            noteTitle.focus();

        }, 100);
    }


    function closeNoteModal() {

        noteModal.classList.add("hidden");

        editingNoteId = null;
    }


    document
        .getElementById("closeNoteModal")
        ?.addEventListener(
            "click",
            closeNoteModal
        );



    document
        .getElementById("cancelNote")
        ?.addEventListener(
            "click",
            closeNoteModal
        );


    /* =====================================================
       TYPE SELECTOR
    ===================================================== */

    document
        .querySelectorAll(".type-option")
        .forEach(button => {


            button.addEventListener(
                "click",
                () => {

                    selectedType =
                        button.dataset.type;

                    noteType.value =
                        selectedType;

                    updateTypeButtons();
                }
            );
        });


    document
        .querySelectorAll(".note-type-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(".note-type-btn")
                        .forEach(btn =>
                            btn.classList.remove("active")
                        );

                    button.classList.add("active");

                    selectedType =
                        button.dataset.type;
                }
            );
        });

    function updateTypeButtons() {

        document
            .querySelectorAll(".type-option")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.type === selectedType
                );
            });
    }


    /* =====================================================
       COLOR SELECTOR
    ==================================

=================== */

    document
        .querySelectorAll(".color-option")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    selectedColor =
                        button.dataset.color;

                    updateColorButtons();
                }
            );
        });


    function updateColorButtons() {

        document
            .querySelectorAll(".color-option")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.color === selectedColor
                );
            });
    }


    /* =====================================================
       CHARACTER COUNTER
    ===================================================== */

    noteContent?.addEventListener(
        "input",
        updateCharacterCounter
    );


    function updateCharacterCounter() {

        if (!characterCounter) return;

        const length =
            noteContent.value.length;

        characterCounter.textContent =
            `${length.toLocaleString()} characters`;
    }


    /* ==================================

===================
       SAVE NOTE
    ===================================================== */

    noteForm?.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const title =
                noteTitle.value.trim();

            const content =
                noteContent.value.trim();

            if (!title || !content) {

                showToast(

                    "Please enter a title and content.",
                    "error"
                );

                return;
            }


            const tags =
                noteTags.value
                    .split(",")
                    .map(tag =>
                        tag.trim().toLowerCase()
                    )
                    .filter(Boolean);


            if (editingNoteId) {

                const note =

                    notes.find(
                        item =>
                            item.id === editingNoteId
                    );

                if (note) {

                    note.title =
                        title;

                    note.content =
                        content;

                    note.type =
                        selectedType;

                    note.category =
                        noteCategory.value;

                    note.color =
                        selectedColor;


                    note.tags =
                        [...new Set(tags)];

                    note.updatedAt =
                        new Date().toISOString();
                }


                showToast(
                    "Note updated successfully.",
                    "success"
                );

            } else {

                const newNote = {

                    id: generateId(),

                    title,


                    content,

                    type: selectedType,

                    category:
                        noteCategory.value,

                    color:
                        selectedColor,

                    tags:
                        [...new Set(tags)],

                    pinned: false,

                    favorite: false,

                    archived: false,

                    trashed: false,


                    createdAt:
                        new Date().toISOString(),

                    updatedAt:
                        new Date().toISOString()
                };


                notes.unshift(newNote);

                showToast(
                    "New note created!",
                    "success"
                );
            }


            saveNotes();

            closeNoteModal();


            renderApp();


            if (currentSection !== "home") {
                renderSectionPage();
            }
        }
    );


    /* =====================================================
       QUICK CAPTURE
    ===================================================== */

    quickCaptureBtn?.addEventListener(
        "click",

        () => {

            const content =
                quickCaptureInput.value.trim();

            if (!content) {

                showToast(
                    "Write something first.",
                    "error"
                );

                quickCaptureInput.focus();

                return;
            }


            const type =
                selectedType || "note";


            const newNote = {

                id: generateId(),

                title:
                    createAutoTitle(content),

                content,

                type,

                category:
                    getCategoryFromType(type),

                color:
                    getColorFromType(type),

                tags: [],

                pinned: false,


                favorite: false,

                archived: false,

                trashed: false,

                createdAt:
                    new Date().toISOString(),

                updatedAt:
                    new Date().toISOString()
            };


            notes.unshift(newNote);

            saveNotes();

            quickCaptureInput.value = "";

            showToast(
                "Thought captured!",
                "success"
            );

            renderApp();
        }
    );


    function createAutoTitle(content) {

        const firstLine =
            content.split("\n")[0].trim();

        if (firstLine.length <= 40) {
            return firstLine || "Untitled Note";
        }

        return firstLine.substring(0, 40) + "...";
    }



    function getCategoryFromType(type) {

        const map = {

            idea: "Ideas",
            code: "Programming",
            resource: "Resources",
            quote: "Personal",
            note: "Personal"
        };

        return map[type] || "Personal";
    }


    function getColorFromType(type) {

        const map = {

            idea: "green",
            code: "blue",
            resource: "purple",
            quote: "pink",
            note: "yellow"
        };

        return map[type] || "yellow";
    }


    /* =====================================================
       DETAILS MODAL
    ===================================================== */

    function openDetails(id) {

        const note =
            notes.find(
                item => item.id === id
            );

        if (!note) return;

        currentNoteId = id;

        renderDetails(note);

        detailsModal.classList.remove("hidden");
    }


    function renderDetails(note) {

        document.getElementById(
            "detailsType"
        ).textContent =

            getTypeName(note.type);


        document.getElementById(
            "detailsDate"
        ).textContent =
            formatDate(note.updatedAt);


        document.getElementById(
            "detailsTitle"
        ).textContent =
            note.title;


        document.getElementById(
            "detailsBody"
        ).textContent =
            note.content;

        const tagsContainer =
            document.getElementById(
                "detailsTags"
            );

        tagsContainer.innerHTML =
            note.tags
                .map(tag => `
                    <span class="note-tag">
                        #${escapeHTML(tag)}
                    </span>
                `)
                .join("");


        document.getElementById(
            "detailsWordCount"
        ).textContent =
            `${countWords(note.content)} words`;


        document.getElementById(
            "detailsCharacterCount"
        ).textContent =
            `${note.content.length} characters`;


        const pinButton =
            document.getElementById(
                "detailsPinBtn"
            );

        const favoriteButton =
            document.getElementById(
                "detailsFavoriteBtn"
            );


        pinButton.classList.toggle(
            "active",

            note.pinned
        );


        favoriteButton.classList.toggle(
            "active",
            note.favorite
        );


        favoriteButton.innerHTML = `

            <i class="${
                note.favorite
                    ? "fa-solid"
                    : "fa-regular"
            } fa-star"></i>

        `;

        renderRelatedNotes(note);
    }


    /* =====================================================
       RELATED NOTES
    ===================================================== */

    function renderRelatedNotes(note) {

        const container =
            document.getElementById(
                "relatedNotesContainer"
            );

        const count =
            document.getElementById(

                "relatedCount"
            );

        if (!container) return;

        const related =
            getActiveNotes()
                .filter(item =>
                    item.id !== note.id
                )
                .map(item => {

                    const sharedTags =
                        item.tags.filter(tag =>
                            note.tags.includes(tag)
                        );

                    let score = sharedTags.length;

                    if (
                        item.category ===

                        note.category
                    ) {
                        score += 1;
                    }

                    if (
                        item.type ===
                        note.type
                    ) {
                        score += 1;
                    }

                    return {
                        note: item,
                        score
                    };
                })
                .filter(item =>
                    item.score > 0
                )
                .sort((a, b) =>

                    b.score - a.score
                )
                .slice(0, 5);


        count.textContent =
            `${related.length} related`;


        container.innerHTML = "";


        if (related.length === 0) {

            container.innerHTML = `

                <div style="
                    color:#aaa;
                    font-size:9px;
                    padding:10px 0;
                ">

                    No connected notes yet.
                </div>

            `;

            return;
        }


        related.forEach(item => {

            const element =
                document.createElement("div");

            element.className =
                "related-note";

            element.innerHTML = `

                <h4>
                    ${escapeHTML(item.note.title)}

                </h4>

                <span>
                    ${item.score}
                    connection${item.score > 1 ? "s" : ""}
                </span>

            `;

            element.addEventListener(
                "click",
                () => {

                    renderDetails(item.note);

                    currentNoteId =
                        item.note.id;
                }
            );

            container.appendChild(element);
        });
    }


    /* =====================================================
       DETAILS ACTIONS
    ===================================================== */

    document
        .getElementById("closeDetailsModal")
        ?.addEventListener(
            "click",
            () => {

                detailsModal.classList.add(
                    "hidden"

                );

                currentNoteId = null;
            }
        );


    document
        .getElementById("detailsPinBtn")
        ?.addEventListener(
            "click",
            () => {

                if (!currentNoteId) return;

                togglePin(currentNoteId);

                const note =
                    notes.find(
                        n => n.id === currentNoteId
                    );


                if (note) {
                    renderDetails(note);
                }
            }
        );


    document
        .getElementById("detailsFavoriteBtn")
        ?.addEventListener(
            "click",
            () => {

                if (!currentNoteId) return;

                toggleFavorite(currentNoteId);

                const note =
                    notes.find(
                        n => n.id === currentNoteId

                    );

                if (note) {
                    renderDetails(note);
                }
            }
        );


    document
        .getElementById("detailsEditBtn")
        ?.addEventListener(
            "click",
            () => {

                const note =
                    notes.find(
                        n => n.id === currentNoteId
                    );

                if (!note) return;


                detailsModal.classList.add(
                    "hidden"
                );

                openNoteModal(note);
            }
        );


    /* =====================================================
       PIN
    ===================================================== */

    function togglePin(id) {

        const note =

            notes.find(
                item => item.id === id
            );

        if (!note) return;

        note.pinned =
            !note.pinned;

        note.updatedAt =
            new Date().toISOString();

        saveNotes();

        showToast(
            note.pinned
                ? "Note pinned."
                : "Note unpinned.",
            "success"
        );

        renderApp();

        if (currentSection !== "home") {
            renderSectionPage();
        }
    }


    /* =====================================================
       FAVORITE
    ===================================================== */

    function toggleFavorite(id) {

        const note =
            notes.find(
                item => item.id === id

            );

        if (!note) return;

        note.favorite =
            !note.favorite;

        note.updatedAt =
            new Date().toISOString();

        saveNotes();

        showToast(
            note.favorite
                ? "Added to favorites."
                : "Removed from favorites.",
            "success"
        );

        renderApp();

        if (currentSection !== "home") {
            renderSectionPage();
        }
    }


    /* =====================================================
       ARCHIVE
    ===================================================== */

    function archiveNote(id) {

        const note =
            notes.find(
                item => item.id === id
            );

        if (!note) return;

        note.archived = true;

        note.updatedAt =
            new Date().toISOString();

        saveNotes();

        showToast(
            "Note archived.",
            "success"
        );

        renderApp();
    }


    /* =====================================================

       DELETE
    ===================================================== */

    function moveToTrash(id) {

        const note =
            notes.find(
                item => item.id === id
            );

        if (!note) return;

        note.trashed = true;
        note.archived = false;

        note.updatedAt =
            new Date().toISOString();

        saveNotes();


        detailsModal.classList.add(
            "hidden"
        );

        showToast(
            "Note moved to trash.",
            "success"
        );

        renderApp();

        if (currentSection !== "home") {
            renderSectionPage();
        }
    }


    function restoreNote(id) {

        const note =

            notes.find(
                item => item.id === id
            );

        if (!note) return;

        note.trashed = false;

        note.updatedAt =
            new Date().toISOString();

        saveNotes();

        showToast(
            "Note restored.",
            "success"
        );

        renderApp();

        if (currentSection !== "home") {

            renderSectionPage();
        }
    }


    function permanentlyDelete(id) {

        const confirmed =
            confirm(
                "Delete this note permanently?"
            );

        if (!confirmed) return;

        notes =
            notes.filter(
                note => note.id !== id
            );

        saveNotes();

        showToast(
            "Note permanently deleted.",
            "success"
        );

        renderApp();

        if (currentSection !== "home") {
            renderSectionPage();
        }
    }


    /* =====================================================
       SEARCH
    ===================================================== */

    searchInput?.addEventListener(
        "input",
        () => {

            searchTerm =
                searchInput.value.trim();

            if (searchTerm) {

                currentSection =
                    "notes";

                renderSectionPage();

            } else {

                if (currentSection === "notes") {
                    renderSectionPage();
                }
            }
        }

    );


    /* =====================================================
       SEARCH SHORTCUT CTRL + K
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                searchInput.focus();
            }
        }
    );


    /* =====================================================
       KEYBOARD SHORTCUTS
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (

                event.key.toLowerCase() === "n" &&
                !isTyping()
            ) {

                event.preventDefault();

                openNoteModal();
            }


            if (event.key === "Escape") {

                closeAllModals();
            }
        }
    );


    function isTyping() {

        const active =
            document.activeElement;

        if (!active) return false;

        return (
            active.tagName === "INPUT" ||
            active.tagName === "TEXTAREA" ||
            active.tagName === "SELECT"
        );
    }


    /* =====================================================
       THEME
    ===================================================== */

    function loadTheme() {

        const theme =
            localStorage.getItem(THEME_KEY);

        if (theme === "dark") {

            document.body.classList.add(
                "dark-mode"
            );

            updateThemeIcon(true);

        } else {

            updateThemeIcon(false);
        }
    }


    function toggleTheme() {


        const isDark =
            document.body.classList.toggle(
                "dark-mode"
            );

        localStorage.setItem(
            THEME_KEY,
            isDark ? "dark" : "light"
        );

        updateThemeIcon(isDark);

        showToast(
            isDark
                ? "Dark mode enabled."
                : "Light mode enabled.",
            "success"
        );
    }


    function updateThemeIcon(isDark) {

        if (!themeToggle) return;

        themeToggle.innerHTML = `

            <i class="${
                isDark
                    ? "fa-regular fa-sun"
                    : "fa-regular fa-moon"
            }"></i>

        `;
    }


    themeToggle?.addEventListener(
        "click",
        toggleTheme
    );



    /* =====================================================
       SIDEBAR MOBILE
    ===================================================== */

    openSidebar?.addEventListener(
        "click",
        () => {

            sidebar.classList.add("open");
        }
    );


    closeSidebar?.addEventListener(
        "click",

        () => {

            sidebar.classList.remove("open");
        }
    );


    /* =====================================================
       MOBILE ADD
    ===================================================== */

    mobileAddNote?.addEventListener(
        "click",
        () => {

            openNoteModal();
        }

    );


    /* =====================================================
       REDISCOVER
    ===================================================== */

    document
        .getElementById("rediscoverBtn")
        ?.addEventListener(
            "click",
            openRediscover
        );


    document
        .getElementById("anotherNoteBtn")

        ?.addEventListener(
            "click",
            showRandomNote
        );


    document
        .getElementById("closeRediscover")
        ?.addEventListener(
            "click",
            () => {

                rediscoverModal.classList.add(
                    "hidden"
                );
            }
        );


    function openRediscover() {

        if (getActiveNotes().length === 0) {

            showToast(
                "Create some notes first.",
                "error"
            );

            return;
        }

        showRandomNote();

        rediscoverModal.classList.remove(
            "hidden"
        );
    }


    function showRandomNote() {

        const active =

            getActiveNotes()
                .filter(note => !note.archived);

        if (active.length === 0) return;

        const random =
            active[
                Math.floor(
                    Math.random() *
                    active.length
                )
            ];


        const container =
            document.getElementById(
                "rediscoveredNote"
            );


        container.innerHTML = `


            <h3>
                ${escapeHTML(random.title)}
            </h3>

            <p>
                ${escapeHTML(random.content)}
            </p>

            <div class="note-tags">

                ${random.tags
                    .map(tag => `
                        <span class="note-tag">
                            #${escapeHTML(tag)}
                        </span>
                    `)
                    .join("")
                }

            </div>


        `;


        container.onclick = () => {

            rediscoverModal.classList.add(
                "hidden"
            );

            openDetails(random.id);
        };
    }


    /* =====================================================
       ADD TAG
    ==================================

=================== */

    document
        .getElementById("addTagBtn")
        ?.addEventListener(
            "click",
            () => {

                const tag =
                    prompt(
                        "Enter a new tag:"
                    );

                if (!tag) return;

                const clean =
                    tag
                        .trim()
                        .toLowerCase()
                        .replace(/^#/, "");


                if (!clean) return;


                if (
                    !customTags.includes(clean)
                ) {

                    customTags.push(clean);

                    saveTags();

                    showToast(
                        `Tag #${clean} added.`,
                        "success"
                    );

                    renderTags();
                }
            }
        );



    /* =====================================================
       COMMAND PALETTE
    ===================================================== */

    function openCommandPalette() {

        commandPalette.classList.remove(
            "hidden"
        );

        document
            .getElementById("commandInput")
            ?.focus();
    }


    function closeCommandPalette() {

        commandPalette.classList.add(
            "hidden"
        );
    }


    document.addEventListener(
        "keydown",
        event => {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                openCommandPalette();
            }
        }
    );


    document
        .querySelectorAll(".command-item")
        .forEach(item => {

            item.addEventListener(
                "click",
                () => {

                    const command =
                        item.dataset.command;

                    handleCommand(command);

                    closeCommandPalette();
                }

            );
        });


    function handleCommand(command) {

        switch (command) {

            case "create":

                openNoteModal();

                break;


            case "search":

                searchInput.focus();

                break;


            case "pinned":

                showSection("pinned");

                break;


            case "random":

                openRediscover();

                break;


            case "theme":

                toggleTheme();

                break;
        }

    }


    /* =====================================================
       COMMAND SEARCH
    ===================================================== */

    const commandInput =
        document.getElementById(
            "commandInput"
        );


    commandInput?.addEventListener(
        "input",
        () => {

            const term =
                commandInput.value
                    .toLowerCase()
                    .trim();


            document
                .querySelectorAll(".command-item")
                .forEach(item => {

                    const text =
                        item.textContent
                            .toLowerCase();

                    item.style.display =
                        text.includes(term)
                            ? "flex"
                            : "none";
                });
        }

    );


    /* =====================================================
       CLOSE MODALS
    ===================================================== */

    function closeAllModals() {

        noteModal?.classList.add(
            "hidden"
        );

        detailsModal?.classList.add(
            "hidden"
        );

        rediscoverModal?.classList.add(
            "hidden"
        );

        commandPalette?.classList.add(
            "hidden"
        );
    }


    /* =====================================================
       CLICK OUTSIDE MODALS
    ===================================================== */

    [
        noteModal,
        detailsModal,

        rediscoverModal
    ].forEach(modal => {

        modal?.addEventListener(
            "click",
            event => {

                if (
                    event.target === modal
                ) {

                    modal.classList.add(
                        "hidden"
                    );
                }
            }
        );
    });


    /* 

=====================================================
       TOAST
    ===================================================== */

    function showToast(
        message,
        type = "success"
    ) {

        if (!toastContainer) return;

        const toast =
            document.createElement("div");

        toast.className =
            `toast ${type}`;

        toast.innerHTML = `


            <i class="${
                type === "success"
                    ? "fa-solid fa-circle-check"
                    : "fa-solid fa-circle-exclamation"
            }"></i>

            <span>
                ${escapeHTML(message)}
            </span>

        `;


        toastContainer.appendChild(
            toast
        );


        setTimeout(() => {


            toast.classList.add(
                "removing"
            );

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 2500);
    }


    /* =====================================================
       NOTIFICATION BUTTON
    ==================================

=================== */

    document
        .querySelector(".notification-btn")
        ?.addEventListener(
            "click",
            () => {

                const activeCount =
                    getActiveNotes().length;

                showToast(
                    `You have ${activeCount} notes in your knowledge space.`,
                    "success"
                );
            }
        );


    /* 

=====================================================
       SETTINGS BUTTON
    ===================================================== */

    document
        .querySelector(".sidebar-setting")
        ?.addEventListener(
            "click",
            () => {

                showToast(
                    "Settings panel is ready for customization.",
                    "success"
                );
            }
        );


    /* =====================================================
       ARCHIVE / DELETE CONTROLS
       Added dynamically to details modal
    ===================================================== */

    const detailsActions =
        document.querySelector(
            ".details-actions"
        );


    if (detailsActions) {

        const archiveButton =
            document.createElement("button");

        archiveButton.className =
            "icon-action-btn";

        archiveButton.title =
            "Archive";

        archiveButton.innerHTML =
            '<i class="fa-solid fa-box-archive"></i>';


        archiveButton.addEventListener(
            "click",
            () => {

                if (!currentNoteId) return;

                archiveNote(
                    currentNoteId
                );

                detailsModal.classList.add(
                    "hidden"
                );
            }
        );


        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "icon-action-btn";

        deleteButton.title =
            "Move to Trash";

        deleteButton.innerHTML =
            '<i class="fa-regular fa-trash-can"></i>';

        deleteButton.addEventListener(
            "click",
            () => {

                if (!currentNoteId) return;

                moveToTrash(
                    currentNoteId
                );
            }
        );


        detailsActions.appendChild(
            archiveButton
        );

        detailsActions.appendChild(
            deleteButton
        );
    }



    /* =====================================================
       TRASH ACTIONS
       Override card for trash section
    ===================================================== */

    const originalCreateNoteCard =
        createNoteCard;


    /* =====================================================
       DOUBLE CLICK QUICK CAPTURE
    ==================================

=================== */

    quickCaptureInput?.addEventListener(
        "keydown",
        event => {

            if (
                event.ctrlKey &&
                event.key === "Enter"
            ) {

                quickCaptureBtn.click();
            }
        }
    );


    /* =====================================================
       INITIALIZE

    ===================================================== */

    loadTheme();

    renderApp();

});
