import {
  sendLifecycleEventToGa4,
  validateLifecycleUpdate,
} from "../../lib/leadLifecycle.mjs";

function authorized(req) {
  const configured = process.env.RESPONDIO_WEBHOOK_SECRET;
  const received = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  return Boolean(configured && received && received === configured);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!authorized(req)) return res.status(401).json({ error: "Unauthorized" });

  const update = validateLifecycleUpdate(req.body);
  if (!update) return res.status(400).json({ error: "Invalid lifecycle update" });

  const analytics = await sendLifecycleEventToGa4({ env: process.env, update, fetchImpl: fetch });
  return res.status(202).json({ accepted: true, stage: update.stage, analytics: analytics.status });
}
