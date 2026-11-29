
"use client";

import { useState, useEffect, useCallback } from "react";
import type {
  OllamaModel,
  OllamaModelsResponse,
} from "@/lib/ollama";

export function useOllamaModels() {
  const [models, setModels] = useState<OllamaModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchModels = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/models", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data: OllamaModelsResponse = await response.json();

      const chatModels = data.models.filter((model) =>
        model.capabilities?.includes("completion"),
      );

      setModels(chatModels);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "モデル一覧の取得に失敗しました",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchModels();
  }, [fetchModels]);

  return {
    models,
    isLoading,
    error,
    refresh: fetchModels,
  };
}
