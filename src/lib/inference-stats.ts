export interface InferenceStats {
  model: string;
  tokensPerSecond: number;
  promptTokensPerSecond: number;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  totalDuration: number;
  evalDuration: number;
  promptDuration: number;
  loadDuration: number;
}

const NANOSECONDS_PER_SECOND = 1_000_000_000;

function toNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : 0;
}

export function calculateInferenceStats(
  metadata?: Record<string, unknown> | null,
): InferenceStats | null {
  if (!metadata) return null;

  const inputTokens = toNumber(metadata.prompt_eval_count);
  const outputTokens = toNumber(metadata.eval_count);

  const evalDuration =
    toNumber(metadata.eval_duration) / NANOSECONDS_PER_SECOND;

  const promptDuration =
    toNumber(metadata.prompt_eval_duration) / NANOSECONDS_PER_SECOND;

  const totalDuration =
    toNumber(metadata.total_duration) / NANOSECONDS_PER_SECOND;

  const loadDuration =
    toNumber(metadata.load_duration) / NANOSECONDS_PER_SECOND;

  // 推論情報が存在しないメッセージは対象外
  if (evalDuration <= 0 || outputTokens <= 0) {
    return null;
  }

  return {
    model: String(metadata.model ?? metadata.model_name ?? "Unknown"),

    tokensPerSecond: outputTokens / evalDuration,

    promptTokensPerSecond:
      promptDuration > 0
        ? inputTokens / promptDuration
        : 0,

    inputTokens,
    outputTokens,
    totalTokens: inputTokens + outputTokens,

    totalDuration,
    evalDuration,
    promptDuration,
    loadDuration,
  };
}