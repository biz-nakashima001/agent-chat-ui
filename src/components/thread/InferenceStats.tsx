"use client";

import { useState } from "react";
import {
  Gauge,
  Clock,
  ArrowDownToLine,
  ArrowUpFromLine,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { calculateInferenceStats } from "@/lib/inference-stats";

interface InferenceStatsProps {
  metadata?: Record<string, unknown> | null;
}

export function InferenceStats({
  metadata,
}: InferenceStatsProps) {
  const [expanded, setExpanded] = useState(false);

  const stats = calculateInferenceStats(metadata);

  if (!stats) return null;

  const details = [
    ["モデル", stats.model],
    ["生成速度", `${stats.tokensPerSecond.toFixed(2)} tok/s`],
    ["入力処理速度", `${stats.promptTokensPerSecond.toFixed(2)} tok/s`],
    ["入力トークン数", stats.inputTokens.toLocaleString()],
    ["生成トークン数", stats.outputTokens.toLocaleString()],
    ["合計トークン数", stats.totalTokens.toLocaleString()],
    ["生成処理時間", `${stats.evalDuration.toFixed(2)} 秒`],
    ["入力処理時間", `${stats.promptDuration.toFixed(2)} 秒`],
    ["モデルロード時間", `${(stats.loadDuration * 1000).toFixed(2)} ms`],
    ["総処理時間", `${stats.totalDuration.toFixed(2)} 秒`],
  ];

  return (
    <div className="my-2 w-full rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-500">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-label="推論パフォーマンスの詳細"
        className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-lg px-3 py-2 text-left hover:bg-gray-100"
      >
        {/* 生成速度 */}
        <span className="flex items-center gap-1 font-medium text-emerald-600">
          <Gauge className="size-4" />
          {stats.tokensPerSecond.toFixed(2)} tok/s
        </span>

        {/* 入力トークン数 */}
        <span
          title="入力トークン数"
          className="flex items-center gap-1"
        >
          <ArrowDownToLine className="size-3.5" />
          {stats.inputTokens.toLocaleString()}
        </span>

        {/* 生成トークン数 */}
        <span
          title="生成トークン数"
          className="flex items-center gap-1"
        >
          <ArrowUpFromLine className="size-3.5" />
          {stats.outputTokens.toLocaleString()}
        </span>

        {/* 総処理時間 */}
        <span className="flex items-center gap-1">
          <Clock className="size-3.5" />
          {stats.totalDuration.toFixed(2)} 秒
        </span>

        <span className="ml-auto">
          {expanded ? (
            <ChevronUp className="size-4" />
          ) : (
            <ChevronDown className="size-4" />
          )}
        </span>
      </button>

      {/* 詳細情報 */}
      {expanded && (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-gray-200 px-3 py-3">
          {details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-gray-500">
                {label}
              </dt>
              <dd className="text-right font-medium text-gray-700">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}