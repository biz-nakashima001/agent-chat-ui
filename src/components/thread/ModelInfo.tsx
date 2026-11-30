
"use client";

import { Info, Cpu, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  type OllamaModel,
  formatModelSize,
  formatContextLength,
  MODEL_CAPABILITIES,
  hasCapability,
} from "@/lib/ollama";

interface ModelInfoProps {
  model: OllamaModel;
}

export function ModelInfo({ model }: ModelInfoProps) {
  const details = [
    {
      label: "Family",
      value: model.details.family,
    },
    {
      label: "Parameters",
      value: model.details.parameter_size,
    },
    {
      label: "Size",
      value: formatModelSize(model.size),
    },
    {
      label: "Quantization",
      value: model.details.quantization_level,
    },
    {
      label: "Format",
      value: model.details.format,
    },
    {
      label: "Context Length",
      value: formatContextLength(
        model.details.context_length,
      ),
    },
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="モデル情報"
          aria-label="モデル情報"
          className="size-7 text-gray-500 hover:text-blue-600"
        >
          <Info className="size-4" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2rem)] p-4"
      >
        {/* モデル名 */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Cpu className="size-5" />
          </div>

          <div className="min-w-0">
            <h3 className="break-all text-sm font-semibold">
              {model.name}
            </h3>
            <p className="text-xs text-gray-500">
              Ollama / Local LLM
            </p>
          </div>
        </div>

        {/* モデル詳細 */}
        <div className="my-4 border-t" />

        <dl className="space-y-2">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 text-xs"
            >
              <dt className="text-gray-500">
                {item.label}
              </dt>
              <dd className="text-right font-medium">
                {item.value || "不明"}
              </dd>
            </div>
          ))}
        </dl>

        {/* Capabilities */}
        <div className="my-4 border-t" />

        <h4 className="mb-3 text-xs font-semibold">
          Capabilities
        </h4>

        <div className="space-y-2">
          {MODEL_CAPABILITIES.map((capability) => {
            const supported = hasCapability(
              model,
              capability.key,
            );

            return (
              <div
                key={capability.key}
                className="flex items-center gap-2 text-xs"
              >
                {supported ? (
                  <Check className="size-4 text-green-600" />
                ) : (
                  <X className="size-4 text-gray-400" />
                )}

                <span
                  className={
                    supported
                      ? "text-gray-800"
                      : "text-gray-400"
                  }
                >
                  {capability.label}
                </span>

                <span className="ml-auto text-gray-400">
                  {supported ? "対応" : "非対応"}
                </span>
              </div>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
