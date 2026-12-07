import { z } from "zod";
import { instrument } from "./instrument";
import type { Responses } from "./types";

const KEY = `ro:diagnostic:${instrument.version}`;

const answerSchema = z.object({
  value: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal("na")]),
  evidence: z.boolean().optional(),
});
const stateSchema = z.object({
  orgName: z.string().max(120).default(""),
  responses: z.record(z.string(), answerSchema),
  updatedAt: z.string().optional(),
});
export interface DiagnosticState {
  orgName: string;
  responses: Responses;
  updatedAt?: string;
}

const validIds = new Set(instrument.questions.map((q) => q.id));

export function loadState(): DiagnosticState {
  const empty: DiagnosticState = { orgName: "", responses: {} };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = stateSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return empty;
    const responses: Responses = {};
    for (const [id, a] of Object.entries(parsed.data.responses)) if (validIds.has(id)) responses[id] = a;
    return { orgName: parsed.data.orgName, responses, updatedAt: parsed.data.updatedAt };
  } catch {
    return empty;
  }
}

export function saveState(state: DiagnosticState): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ orgName: state.orgName, responses: state.responses, updatedAt: new Date().toISOString() }));
    return true;
  } catch {
    return false;
  }
}

export function clearState() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* penyimpanan tidak tersedia */
  }
}
