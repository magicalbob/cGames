const RELATIONSHIPS = new Set(["dad", "mum", "brother", "self"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_EVENTS = 100;

function json(data, status = 200, origin = "https://magicalbob.github.io") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "authorization, content-type, x-store-id",
      "access-control-max-age": "86400",
      "vary": "Origin",
    },
  });
}

function error(message, status, origin) {
  return json({ error: message }, status, origin);
}

async function tokenMatches(token, expectedHash) {
  if (typeof token !== "string" || !token || !/^[0-9a-f]{64}$/i.test(expectedHash || "")) return false;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)));
  const expected = Uint8Array.from(expectedHash.match(/.{2}/g), (byte) => parseInt(byte, 16));
  let difference = 0;
  for (let i = 0; i < digest.length; i++) difference |= digest[i] ^ expected[i];
  return difference === 0;
}

async function authorized(request, expectedHash) {
  const header = request.headers.get("authorization") || "";
  const match = /^Bearer ([^\s]+)$/.exec(header);
  return match ? tokenMatches(match[1], expectedHash) : false;
}

async function readJson(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 512 * 1024) throw new Error("Request is too large");
  return request.json();
}

function validEvent(event) {
  return event && typeof event === "object" && !Array.isArray(event) &&
    UUID.test(event.eventId || "") &&
    Number.isSafeInteger(event.sequence) && event.sequence > 0 &&
    typeof event.timestamp === "string" && Number.isFinite(Date.parse(event.timestamp)) &&
    event.game === "pairs-family" &&
    UUID.test(event.gameId || "") &&
    Number.isSafeInteger(event.turn) && event.turn > 0 &&
    [0, 1, 2].includes(event.pick) &&
    RELATIONSHIPS.has(event.relationship) &&
    Object.keys(event).every((key) => ["eventId", "sequence", "timestamp", "game", "gameId", "turn", "pick", "relationship"].includes(key));
}

async function currentStore(db) {
  const row = await db.prepare("SELECT store_id FROM mailbox_state WHERE singleton = 1").first();
  return row ? row.store_id : null;
}

function storeHeader(request) {
  const value = request.headers.get("x-store-id") || "";
  return UUID.test(value) ? value : null;
}

async function route(request, env, origin) {
  const url = new URL(request.url);
  const db = env.STATS;
  if (!db) return error("Mailbox is not configured", 503, origin);

  if (request.method === "OPTIONS") return new Response(null, {
    status: 204,
    headers: {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "authorization, content-type, x-store-id",
      "access-control-max-age": "86400",
      "vary": "Origin",
    },
  });

  if (url.pathname === "/events" && request.method === "POST") {
    if (!await authorized(request, env.WRITE_TOKEN_HASH)) return error("Unauthorized", 401, origin);
    let body;
    try { body = await readJson(request); } catch { return error("Invalid JSON request", 400, origin); }
    if (!body || Object.keys(body).some((key) => key !== "events") ||
        !Array.isArray(body.events) || body.events.length < 1 || body.events.length > MAX_EVENTS ||
        !body.events.every(validEvent)) return error("Invalid event batch", 400, origin);
    try {
      await db.batch(body.events.map((event) => db.prepare(
        "INSERT OR IGNORE INTO events (event_id, sequence_number, occurred_at, game, game_id, turn_number, pick, relationship) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
      ).bind(event.eventId, event.sequence, event.timestamp, event.game, event.gameId, event.turn, event.pick, event.relationship)));
    } catch {
      return error("Could not save event batch", 503, origin);
    }
    return json({ stored: body.events.length }, 200, origin);
  }

  if (url.pathname === "/claim" && request.method === "POST") {
    if (!await authorized(request, env.PARTNER_TOKEN_HASH)) return error("Unauthorized", 401, origin);
    let body;
    try { body = await readJson(request); } catch { return error("Invalid JSON request", 400, origin); }
    if (!body || !UUID.test(body.storeId || "") || Object.keys(body).some((key) => key !== "storeId")) {
      return error("Invalid store ID", 400, origin);
    }
    try {
      await db.prepare(
        "UPDATE mailbox_state SET store_id = ? WHERE singleton = 1 AND (store_id IS NULL OR store_id = ?)"
      ).bind(body.storeId, body.storeId).run();
      const storeId = await currentStore(db);
      if (storeId !== body.storeId) return error("Mailbox is already claimed by another store", 409, origin);
    } catch {
      return error("Could not claim mailbox", 503, origin);
    }
    return json({ claimed: true }, 200, origin);
  }

  if (url.pathname === "/events" && request.method === "GET") {
    if (!await authorized(request, env.PARTNER_TOKEN_HASH)) return error("Unauthorized", 401, origin);
    const storeId = storeHeader(request);
    if (!storeId) return error("A valid store ID is required", 400, origin);
    try {
      if (await currentStore(db) !== storeId) return error("Mailbox is not claimed by this store", 403, origin);
      const result = await db.prepare(
        "SELECT event_id, sequence_number, occurred_at, game, game_id, turn_number, pick, relationship FROM events ORDER BY sequence_number, event_id LIMIT ?"
      ).bind(MAX_EVENTS).all();
      const events = (result.results || []).map((row) => ({
        eventId: row.event_id,
        sequence: row.sequence_number,
        timestamp: row.occurred_at,
        game: row.game,
        gameId: row.game_id,
        turn: row.turn_number,
        pick: row.pick,
        relationship: row.relationship,
      }));
      return json({ events }, 200, origin);
    } catch {
      return error("Could not read mailbox", 503, origin);
    }
  }

  if (url.pathname === "/ack" && request.method === "POST") {
    if (!await authorized(request, env.PARTNER_TOKEN_HASH)) return error("Unauthorized", 401, origin);
    const storeId = storeHeader(request);
    if (!storeId) return error("A valid store ID is required", 400, origin);
    let body;
    try { body = await readJson(request); } catch { return error("Invalid JSON request", 400, origin); }
    if (!body || !Array.isArray(body.eventIds) || body.eventIds.length > MAX_EVENTS ||
        !body.eventIds.every((id) => UUID.test(id)) || Object.keys(body).some((key) => key !== "eventIds")) {
      return error("Invalid acknowledgement", 400, origin);
    }
    try {
      if (await currentStore(db) !== storeId) return error("Mailbox is not claimed by this store", 403, origin);
      if (body.eventIds.length) {
        const placeholders = body.eventIds.map(() => "?").join(",");
        await db.prepare("DELETE FROM events WHERE event_id IN (" + placeholders + ")")
          .bind(...body.eventIds).run();
      }
      return json({ acknowledged: body.eventIds.length }, 200, origin);
    } catch {
      return error("Could not acknowledge events", 503, origin);
    }
  }

  return error("Not found", 404, origin);
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "https://magicalbob.github.io";
    const origin = request.headers.get("origin");
    if (origin && origin !== allowedOrigin) return new Response(null, { status: 403 });
    try {
      return await route(request, env, allowedOrigin);
    } catch {
      return error("Unexpected mailbox error", 500, allowedOrigin);
    }
  },
};

export { validEvent };
