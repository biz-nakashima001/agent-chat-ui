
"use client";

import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
} from "@/components/ui/sheet";

import {
    type InferenceSettings,
    DEFAULT_INFERENCE_SETTINGS,
} from "@/lib/inference-settings";
import { type OllamaModel, hasCapability } from "@/lib/ollama";
import { getContextLengthOptions } from "@/lib/inference-settings";

interface InferenceSettingsPanelProps {
    model: string;
    settings: InferenceSettings;
    onChange: (settings: InferenceSettings) => void;
    disabled?: boolean;
    modelInfo?: OllamaModel;
}

export function InferenceSettingsPanel({
    model,
    modelInfo,
    settings,
    onChange,
    disabled = false,
}: InferenceSettingsPanelProps) {
    const supportsThinking =
        modelInfo !== undefined &&
        hasCapability(modelInfo, "thinking");

    const effectiveReasoning = supportsThinking
        ? settings.reasoning
        : null;
    const contextLengthOptions =
        getContextLengthOptions(modelInfo);

    const effectiveNumCtx =
        settings.num_ctx !== null &&
            contextLengthOptions.includes(settings.num_ctx)
            ? settings.num_ctx
            : null;
    function updateSetting<K extends keyof InferenceSettings>(
        key: K,
        value: InferenceSettings[K],
    ) {
        onChange({
            ...settings,
            [key]: value,
        });
    }

    const selectClassName =
        "w-full rounded-md border bg-background px-3 py-2 text-sm";

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    title="推論設定"
                    aria-label="推論設定"
                    disabled={disabled}
                    className="size-8"
                >
                    <SlidersHorizontal className="size-4" />
                </Button>
            </SheetTrigger>

            <SheetContent
                side="right"
                className="w-full gap-0 sm:max-w-md"
            >
                <SheetHeader className="border-b">
                    <SheetTitle className="flex items-center gap-2">
                        <SlidersHorizontal className="size-5" />
                        推論設定
                    </SheetTitle>

                    <SheetDescription>
                        {model} の推論パラメータを調整します。
                    </SheetDescription>
                </SheetHeader>

                <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4">

                    {/* Temperature */}
                    <section className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="temperature"
                                className="text-sm font-medium"
                            >
                                Temperature
                            </label>

                            <span className="text-sm font-semibold text-blue-600">
                                {settings.temperature.toFixed(2)}
                            </span>
                        </div>

                        <input
                            id="temperature"
                            type="range"
                            min={0}
                            max={2}
                            step={0.05}
                            value={settings.temperature}
                            disabled={disabled}
                            onChange={(e) =>
                                updateSetting(
                                    "temperature",
                                    Number(e.target.value),
                                )
                            }
                            className="w-full accent-blue-600"
                        />

                        <div className="flex justify-between text-xs text-gray-500">
                            <span>安定性重視</span>
                            <span>多様性重視</span>
                        </div>
                    </section>

                    {/* Top P */}
                    <section className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="top-p"
                                className="text-sm font-medium"
                            >
                                Top P
                            </label>

                            <span className="text-sm text-blue-600">
                                {settings.top_p?.toFixed(2) ?? "Auto"}
                            </span>
                        </div>

                        <label className="flex items-center gap-2 text-xs">
                            <input
                                type="checkbox"
                                checked={settings.top_p === null}
                                disabled={disabled}
                                onChange={(e) =>
                                    updateSetting(
                                        "top_p",
                                        e.target.checked ? null : 0.9,
                                    )
                                }
                            />
                            モデル既定値を使用
                        </label>

                        <input
                            id="top-p"
                            type="range"
                            min={0.05}
                            max={1}
                            step={0.05}
                            value={settings.top_p ?? 0.9}
                            disabled={
                                disabled || settings.top_p === null
                            }
                            onChange={(e) =>
                                updateSetting(
                                    "top_p",
                                    Number(e.target.value),
                                )
                            }
                            className="w-full accent-blue-600 disabled:opacity-40"
                        />
                    </section>

                    <div className="border-t" />

                    {/* Thinking */}
                    <section className="space-y-2">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-medium">
                                Thinking
                            </h3>

                            <span
                                className={`text-xs ${supportsThinking
                                    ? "text-green-600"
                                    : "text-gray-400"
                                    }`}
                            >
                                {!modelInfo
                                    ? "対応状況不明"
                                    : supportsThinking
                                        ? "対応"
                                        : "非対応"}
                            </span>
                        </div>

                        <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
                            {[
                                { label: "Auto", value: null },
                                { label: "ON", value: true },
                                { label: "OFF", value: false },
                            ].map((option) => (
                                <Button
                                    key={option.label}
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={disabled || !supportsThinking}
                                    aria-pressed={
                                        effectiveReasoning === option.value
                                    }
                                    onClick={() =>
                                        updateSetting("reasoning", option.value)
                                    }
                                    className={`flex-1 ${effectiveReasoning === option.value
                                        ? "bg-white text-blue-600 shadow-sm"
                                        : "text-gray-500"
                                        }`}
                                >
                                    {option.label}
                                </Button>
                            ))}
                        </div>

                        <p className="text-xs text-gray-500">
                            {!modelInfo
                                ? "モデル情報を取得できていません。"
                                : supportsThinking
                                    ? "Autoではモデル本来の動作に任せます。"
                                    : "このモデルはThinkingに対応していません。"}
                        </p>
                    </section>

                    {/* Context Length */}
                    <section className="space-y-2">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-medium">
                                Context Length
                            </h3>

                            <span className="text-xs text-gray-500">
                                最大: {
                                    modelInfo?.details.context_length
                                        ?.toLocaleString("ja-JP") ?? "不明"
                                }
                            </span>
                        </div>

                        <select
                            value={effectiveNumCtx ?? ""}
                            disabled={
                                disabled || contextLengthOptions.length === 0
                            }
                            onChange={(e) =>
                                updateSetting(
                                    "num_ctx",
                                    e.target.value
                                        ? Number(e.target.value)
                                        : null,
                                )
                            }
                            className="w-full rounded-md border bg-white px-3 py-2 text-sm"
                        >
                            <option value="">Auto</option>

                            {contextLengthOptions.map((length) => (
                                <option key={length} value={length}>
                                    {length.toLocaleString("ja-JP")} tokens
                                </option>
                            ))}
                        </select>

                        <p className="text-xs text-gray-500">
                            モデルの最大コンテキスト長に応じて
                            選択肢が変化します。
                        </p>
                    </section>

                    {/* Max Output Tokens */}
                    <section className="space-y-2">
                        <label
                            htmlFor="num-predict"
                            className="text-sm font-medium"
                        >
                            Max Output Tokens
                        </label>

                        <select
                            id="num-predict"
                            value={settings.num_predict ?? ""}
                            disabled={disabled}
                            onChange={(e) =>
                                updateSetting(
                                    "num_predict",
                                    e.target.value
                                        ? Number(e.target.value)
                                        : null,
                                )
                            }
                            className={selectClassName}
                        >
                            <option value="">
                                Ollama既定値
                            </option>

                            {[
                                256,
                                512,
                                1024,
                                2048,
                                4096,
                                8192,
                                16384,
                            ].map((value) => (
                                <option key={value} value={value}>
                                    {value.toLocaleString()} tokens
                                </option>
                            ))}
                        </select>

                        <p className="text-xs text-gray-500">
                            Thinkingの生成トークンも
                            上限に含まれる場合があります。
                        </p>
                    </section>

                    <div className="border-t" />

                    {/* System Prompt */}
                    <section className="space-y-2">
                        <label
                            htmlFor="system-prompt"
                            className="text-sm font-medium"
                        >
                            System Prompt
                        </label>

                        <textarea
                            id="system-prompt"
                            value={settings.system_prompt}
                            disabled={disabled}
                            onChange={(e) =>
                                updateSetting(
                                    "system_prompt",
                                    e.target.value,
                                )
                            }
                            placeholder="あなたは優秀なエンジニアです。"
                            rows={6}
                            className="w-full resize-y rounded-md border bg-background p-3 text-sm outline-none focus:border-blue-500"
                        />

                        <p className="text-xs text-gray-500">
                            AIの役割や回答方針を指定します。
                        </p>
                    </section>
                </div>

                <SheetFooter className="border-t">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={disabled}
                        onClick={() =>
                            onChange({
                                ...DEFAULT_INFERENCE_SETTINGS,
                            })
                        }
                        className="w-full gap-2"
                    >
                        <RotateCcw className="size-4" />
                        初期設定に戻す
                    </Button>

                    <p className="text-center text-xs text-gray-500">
                        設定は次回の推論から適用されます。
                    </p>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
