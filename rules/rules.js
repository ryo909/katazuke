export function categoryRule(book, shelf) {
    if (book.category === shelf.id) {
        return { ok: true, reason: "category" };
    }
    return { ok: false, reason: "category_mismatch" };
}

/**
 * ルール配列を上から評価し、最初のNGがあればNGを返す。
 * 将来ここに例外ルールを追加する。
 */
export function evaluateDrop({ book, shelf, rules, context }) {
    for (const rule of rules) {
        const r = rule(book, shelf, context);
        if (!r.ok) return r;
    }
    return { ok: true, reason: "ok" };
}
