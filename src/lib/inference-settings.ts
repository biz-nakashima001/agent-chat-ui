import { type OllamaModel, hasCapability } from "@/lib/ollama";

export interface InferenceSettings {
  temperature: number;
  top_p: number | null;
  reasoning: boolean | null;
  num_ctx: number | null;
  num_predict: number | null;
  system_prompt: string;
}

export const DEFAULT_INFERENCE_SETTINGS: InferenceSettings = {
  temperature: 0.3,
  top_p: null,
  reasoning: null,
  num_ctx: null,
  num_predict: null,
  system_prompt: "",
};

export const CONTEXT_LENGTH_OPTIONS = [
  2048,
  4096,
  8192,
  16384,
  32768,
  65536,
  131072,
  262144,
];

export function getContextLengthOptions(
  modelInfo?: OllamaModel,
): number[] {
  const maxContextLength =
    modelInfo?.details.context_length;

  if (!maxContextLength || maxContextLength <= 0) {
    return [];
  }

  return [
    ...new Set([
      ...CONTEXT_LENGTH_OPTIONS.filter(
        (length) => length <= maxContextLength,
      ),
      maxContextLength,
    ]),
  ].sort((a, b) => a - b);
}

export function buildInferenceContext(
  model: string,
  settings: InferenceSettings,
  modelInfo?: OllamaModel,
): Record<string, unknown> {

  const supportsThinking =
    modelInfo !== undefined &&
    hasCapability(modelInfo, "thinking");

  return {
    model,
    temperature: settings.temperature,

    ...(settings.top_p !== null && {
      top_p: settings.top_p,
    }),

    ...(supportsThinking &&
      settings.reasoning !== null && {
        reasoning: settings.reasoning,
      }),

    ...(settings.num_ctx !== null && {
      num_ctx: settings.num_ctx,
    }),

    ...(settings.num_predict !== null && {
      num_predict: settings.num_predict,
    }),

    ...(settings.system_prompt.trim() && {
      system_prompt: settings.system_prompt,
    }),
  };
}
