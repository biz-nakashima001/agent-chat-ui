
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

export function buildInferenceContext(
  model: string,
  settings: InferenceSettings,
): Record<string, unknown> {
  return {
    model,
    temperature: settings.temperature,

    ...(settings.top_p !== null && {
      top_p: settings.top_p,
    }),

    ...(settings.reasoning !== null && {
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
