export const MODEL_CAPABILITIES = [
  {
    key: "completion",
    label: "テキスト生成",
  },
  {
    key: "thinking",
    label: "Thinking",
  },
  {
    key: "tools",
    label: "Tool Calling",
  },
  {
    key: "vision",
    label: "画像認識",
  },
  {
    key: "audio",
    label: "音声処理",
  },
  {
    key: "embedding",
    label: "Embedding",
  },
] as const;

export interface OllamaModelDetails {
  parent_model: string;
  format: string;
  family: string;
  families: string[];
  parameter_size: string;
  quantization_level: string;
  context_length?: number;
  embedding_length?: number;
}

export interface OllamaModel {
  name: string;
  model: string;
  modified_at: string;
  size: number;
  digest: string;
  details: OllamaModelDetails;
  capabilities: string[];
}

export interface OllamaModelsResponse {
  models: OllamaModel[];
}

export function formatModelSize(bytes: number): string {
  const gb = bytes / 1_000_000_000;

  if (gb >= 1) {
    return `${gb.toFixed(2)} GB`;
  }

  const mb = bytes / 1_000_000;

  return `${mb.toFixed(2)} MB`;
}

export function formatContextLength(
  length?: number,
): string {
  if (length === undefined || length <= 0) {
    return "不明";
  }

  return `${length.toLocaleString("ja-JP")} tokens`;
}

export function hasCapability(
  model: OllamaModel,
  capability: string,
): boolean {
  return model.capabilities?.includes(capability) ?? false;
}
