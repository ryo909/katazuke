import { BOOKS } from "./data/books.js";
import { categoryRule, evaluateDrop } from "./rules/rules.js";

const SHELVES = [
    { id: "文学", label: "文学", sub: "小説・詩・エッセイ" },
    { id: "ビジネス", label: "ビジネス", sub: "戦略・仕事術" },
    { id: "マンガ", label: "マンガ", sub: "シリーズもここ" },
    { id: "雑誌", label: "雑誌", sub: "月刊・週刊" },
];

const QUEUE_SIZE = 3;
const GAME_SECONDS = 60;

const el = (id) => document.getElementById(id);

const state = {
    running: false,
    timeLeft: GAME_SECONDS,
    timerId: null,

    score: 0,
    combo: 0,
    maxCombo: 0,
    miss: 0,
    correct: 0,

    hi: Number(localStorage.getItem("librarian_hi") || "0"),

    // pool & queue
    pool: [],
    queue: [],

    // tap mode
    tapMode: false,
    selectedBookId: null,

    // scoring time
    spawnedAt: new Map(), // bookId -> timestamp
};

const ui = {
    time: el("time"),
    score: el("score"),
    combo: el("combo"),
    mult: el("mult"),
    miss: el("miss"),
    log: el("log"),
    queueList: el("queueList"),
    shelfGrid: el("shelfGrid"),
    startOverlay: el("startOverlay"),
    resultOverlay: el("resultOverlay"),
    tapHint: el("tapHint"),

    startBtn: el("startBtn"),
    retryBtn: el("retryBtn"),
    backBtn: el("backBtn"),

    rScore: el("rScore"),
    rCorrect: el("rCorrect"),
    rMiss: el("rMiss"),
    rMaxCombo: el("rMaxCombo"),
    rHi: el("rHi"),
};

function detectTapMode() {
    // 指太い環境ならタップ投入を案内（DnDも残す）
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    state.tapMode = !!coarse;
    ui.tapHint.hidden = !state.tapMode;
}

function resetGame() {
    state.running = false;
    state.timeLeft = GAME_SECONDS;
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.miss = 0;
    state.correct = 0;

    state.pool = shuffle([...BOOKS]);
    state.queue = [];
    state.selectedBookId = null;
    state.spawnedAt.clear();

    clearInterval(state.timerId);
    state.timerId = null;

    renderHud();
    refillQueue();
    renderQueue();
    renderShelves();
    log("準備完了。スタート！");
}

function startGame() {
    resetGame();
    state.running = true;
    ui.startOverlay.classList.remove("show");
    tickTimer(); // immediately render
    state.timerId = setInterval(() => {
        state.timeLeft -= 1;
        tickTimer();
        if (state.timeLeft <= 0) endGame();
    }, 1000);
    log("スタート！ 仕分け開始。");
}

function endGame() {
    state.running = false;
    clearInterval(state.timerId);
    state.timerId = null;

    if (state.score > state.hi) {
        state.hi = state.score;
        localStorage.setItem("librarian_hi", String(state.hi));
    }

    ui.rScore.textContent = state.score;
    ui.rCorrect.textContent = state.correct;
    ui.rMiss.textContent = state.miss;
    ui.rMaxCombo.textContent = state.maxCombo;
    ui.rHi.textContent = state.hi;

    ui.resultOverlay.classList.add("show");
}

function backToTitle() {
    ui.resultOverlay.classList.remove("show");
    ui.startOverlay.classList.add("show");
    resetGame();
}

function tickTimer() {
    ui.time.textContent = String(Math.max(0, state.timeLeft));
    renderHud();
}

function renderHud() {
    ui.score.textContent = String(state.score);
    ui.combo.textContent = String(state.combo);
    ui.miss.textContent = String(state.miss);

    const mult = comboMultiplier(state.combo);
    ui.mult.textContent = `x${mult.toFixed(1)}`;
}

function renderShelves() {
    ui.shelfGrid.innerHTML = "";
    for (const shelf of SHELVES) {
        const box = document.createElement("div");
        box.className = "shelf";
        box.dataset.shelf = shelf.id;

        box.innerHTML = `
      <div class="shelfHeader">
        <div class="shelfTitle">${escapeHtml(shelf.label)}</div>
        <div class="shelfSub">${escapeHtml(shelf.sub)}</div>
      </div>
      <div class="dropHint">ここに入れる</div>
    `;

        // DnD
        box.addEventListener("dragover", (e) => {
            e.preventDefault();
            box.classList.add("dragOver");
        });
        box.addEventListener("dragleave", () => box.classList.remove("dragOver"));
        box.addEventListener("drop", (e) => {
            e.preventDefault();
            box.classList.remove("dragOver");
            if (!state.running) return;

            const bookId = e.dataTransfer.getData("text/plain");
            if (!bookId) return;
            handleDrop(bookId, shelf.id);
        });

        // tap mode: shelf tap to place selected
        box.addEventListener("click", () => {
            if (!state.running) return;
            if (!state.tapMode) return;
            if (!state.selectedBookId) return;
            handleDrop(state.selectedBookId, shelf.id);
        });

        ui.shelfGrid.appendChild(box);
    }
    highlightSelectedTarget(false);
}

function renderQueue() {
    ui.queueList.innerHTML = "";
    for (const book of state.queue) {
        const card = document.createElement("div");
        card.className = "book";
        card.draggable = true;
        card.dataset.book = book.id;
        card.style.background = `linear-gradient(180deg, ${book.spineColor}55, rgba(255,255,255,.06))`;

        const meta = [book.category, book.size].filter(Boolean).join(" · ");
        card.innerHTML = `
      <div class="bookTitle">${escapeHtml(book.title)}</div>
      <div>
        <div class="bookAuthor">${escapeHtml(book.author)}</div>
        <div class="bookMeta">${escapeHtml(meta)}</div>
      </div>
    `;

        // DnD
        card.addEventListener("dragstart", (e) => {
            if (!state.running) { e.preventDefault(); return; }
            e.dataTransfer.setData("text/plain", book.id);
        });

        // tap select
        card.addEventListener("click", () => {
            if (!state.running) return;
            if (!state.tapMode) return;
            state.selectedBookId = (state.selectedBookId === book.id) ? null : book.id;
            renderQueueSelection();
            highlightSelectedTarget(!!state.selectedBookId);
        });

        ui.queueList.appendChild(card);
    }
    renderQueueSelection();
}

function renderQueueSelection() {
    const nodes = ui.queueList.querySelectorAll(".book");
    nodes.forEach((n) => {
        const id = n.dataset.book;
        n.classList.toggle("selected", state.tapMode && state.selectedBookId === id);
    });
}

function highlightSelectedTarget(on) {
    const shelves = ui.shelfGrid.querySelectorAll(".shelf");
    shelves.forEach((s) => s.classList.toggle("selectedTarget", on));
}

function refillQueue() {
    while (state.queue.length < QUEUE_SIZE) {
        const next = state.pool.pop();
        if (!next) break;
        state.queue.push(next);
        state.spawnedAt.set(next.id, Date.now());
    }
}

function handleDrop(bookId, shelfId) {
    const idx = state.queue.findIndex((b) => b.id === bookId);
    if (idx < 0) return;

    const book = state.queue[idx];
    const shelf = SHELVES.find((s) => s.id === shelfId);

    // MVP: CategoryRuleのみ
    const rules = [(b, sh) => categoryRule(b, sh)];

    const result = evaluateDrop({ book, shelf, rules, context: {} });

    if (result.ok) onCorrect(book);
    else onMiss(book);

    // remove from queue and refill
    state.queue.splice(idx, 1);
    state.spawnedAt.delete(book.id);
    state.selectedBookId = null;

    refillQueue();
    renderQueue();
    renderHud();
}

function onCorrect(book) {
    state.correct += 1;
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);

    const mult = comboMultiplier(state.combo);

    const t0 = state.spawnedAt.get(book.id) || Date.now();
    const dt = Date.now() - t0;
    const speedBonus = speedBonusFromMs(dt);

    const add = Math.round((100 + speedBonus) * mult);
    state.score += add;

    log(`ナイス！ ${book.category} +${add}（ボーナス${speedBonus} / x${mult.toFixed(1)}）`, "good");
}

function onMiss(book) {
    state.miss += 1;
    state.combo = 0;
    state.score -= 50;
    log(`違う棚！ -50（${book.title}）`, "bad");
}

function comboMultiplier(combo) {
    if (combo >= 20) return 2.0;
    if (combo >= 12) return 1.7;
    if (combo >= 7) return 1.4;
    if (combo >= 3) return 1.2;
    return 1.0;
}

function speedBonusFromMs(ms) {
    // 0〜3秒が美味しい。3秒超は徐々に下がって0へ。
    const s = ms / 1000;
    if (s <= 0.6) return 50;
    if (s <= 1.2) return 40;
    if (s <= 2.0) return 30;
    if (s <= 3.0) return 20;
    if (s <= 5.0) return 10;
    return 0;
}

function log(msg, tone = "") {
    ui.log.textContent = msg;
    ui.log.style.color = tone === "good" ? "rgba(98,255,181,.95)"
        : tone === "bad" ? "rgba(255,107,107,.95)"
            : "rgba(233,236,241,.82)";
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function escapeHtml(s) {
    return String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

// events
ui.startBtn.addEventListener("click", startGame);
ui.retryBtn.addEventListener("click", () => {
    ui.resultOverlay.classList.remove("show");
    startGame();
});
ui.backBtn.addEventListener("click", backToTitle);

detectTapMode();
window.addEventListener("resize", detectTapMode);

// initial render
renderShelves();
resetGame();
