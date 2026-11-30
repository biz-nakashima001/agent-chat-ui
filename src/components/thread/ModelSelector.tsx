
"use client";

import { Cpu, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { useOllamaModels } from "@/hooks/useOllamaModels";
import { ModelInfo } from "./ModelInfo";

interface ModelSelectorProps {
    selectedModel: string;
    onModelChange: (model: string) => void;
    disabled?: boolean;
    ollamaModels: ReturnType<typeof useOllamaModels>;
}

export function ModelSelector({
    selectedModel,
    onModelChange,
    disabled = false,
    ollamaModels,
}: ModelSelectorProps) {
    const { models, isLoading, error, refresh } =
        ollamaModels;

    const currentModel = models.find(
        (model) => model.name === selectedModel,
    );

    return (
        <div className="flex items-center gap-2">
            <Cpu className="size-4 text-gray-500" />

            <select
                value={selectedModel}
                onChange={(e) => onModelChange(e.target.value)}
                disabled={disabled || isLoading || !!error}
                className="max-w-64 rounded-md border border-gray-200 bg-white px-2 py-1 text-sm outline-none"
            >
                {!models.some((model) => model.name === selectedModel) && (
                    <option value={selectedModel}>
                        {selectedModel}
                    </option>
                )}

                {models.map((model) => (
                    <option key={model.name} value={model.name}>
                        {model.name}
                    </option>
                ))}
            </select>

            {currentModel && (
                <ModelInfo model={currentModel} />
            )}

            <Button
                type="button"
                variant="ghost"
                size="icon"
                title="モデル一覧を更新"
                aria-label="モデル一覧を更新"
                disabled={disabled || isLoading}
                onClick={() => void refresh()}
                className="size-7"
            >
                <RefreshCw
                    className={`size-3.5 ${isLoading ? "animate-spin" : ""
                        }`}
                />
            </Button>

            {error && (
                <span className="text-xs text-red-500">
                    取得失敗
                </span>
            )}
        </div>
    );
}
