"use client";

import type { FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import {
  ArrowUp,
  Paperclip,
  SlidersHorizontal,
  Square,
  Cpu,
} from "lucide-react";
import { ContentBlocksPreview } from "./ContentBlocksPreview";
import type { useFileUpload } from "@/hooks/use-file-upload";

type FileUpload = ReturnType<typeof useFileUpload>;

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  isLoading: boolean;
  hideToolCalls: boolean;
  setHideToolCalls: (value: boolean) => void;
  contentBlocks: FileUpload["contentBlocks"];
  removeBlock: FileUpload["removeBlock"];
  dropRef: FileUpload["dropRef"];
  dragOver: FileUpload["dragOver"];
  handlePaste: FileUpload["handlePaste"];
  handleFileUpload: FileUpload["handleFileUpload"];
  onSubmit: (e: FormEvent) => void;
  onStop: () => void;
  selectedModel: string;
}

export function ChatInput({
  input,
  setInput,
  isLoading,
  hideToolCalls,
  setHideToolCalls,
  contentBlocks,
  removeBlock,
  dropRef,
  dragOver,
  handlePaste,
  handleFileUpload,
  onSubmit,
  onStop,
  selectedModel,
}: ChatInputProps) {
    return (
    <div className="mx-auto mb-4 w-full max-w-3xl px-2">
      <div
        ref={dropRef}
        className={cn(
          "relative z-10 rounded-2xl border bg-white shadow-sm transition-all",
          dragOver
            ? "border-2 border-dotted border-blue-500"
            : "border-gray-200",
        )}
      >
        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-2 p-3"
        >
          <ContentBlocksPreview
            blocks={contentBlocks}
            onRemove={removeBlock}
          />

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.metaKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder="メッセージを入力してください..."
            className="field-sizing-content min-h-16 max-h-48 w-full resize-none overflow-y-auto border-none bg-transparent px-2 py-2 text-sm outline-none focus:ring-0 focus:outline-none"
          />

          <div className="flex items-center gap-2">

            {/* ファイル添付 */}
            <Label
              htmlFor="file-input"
              title="ファイルを添付"
              className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
            >
              <Paperclip className="size-5" />
              <span className="sr-only">
                ファイルを添付
              </span>
            </Label>

            <input
              id="file-input"
              type="file"
              onChange={handleFileUpload}
              multiple
              accept="image/jpeg,image/png,image/gif,image/webp,application/pdf"
              className="sr-only"
            />

            {/* ツール表示設定 */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title="ツール呼び出しを非表示"
              aria-label="ツール呼び出しを非表示"
              aria-pressed={hideToolCalls}
              onClick={() => setHideToolCalls(!hideToolCalls)}
              className={cn(
                "size-9 rounded-lg",
                hideToolCalls
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-500",
              )}
            >
              <SlidersHorizontal className="size-5" />
            </Button>

            <div className="flex-1" />

            {/* モデル名 */}
            <div className="hidden items-center gap-2 text-xs text-gray-500 sm:flex">
              <Cpu className="size-4" />
              <span>{selectedModel}</span>
            </div>

            {/* 送信・停止 */}
            {isLoading ? (
              <Button
                key="stop"
                type="button"
                size="icon"
                onClick={onStop}
                title="生成を停止"
                aria-label="生成を停止"
                className="size-9 rounded-lg bg-gray-800 text-white hover:bg-gray-700"
              >
                <Square className="size-4 fill-current" />
              </Button>
            ) : (
              <Button
                type="submit"
                size="icon"
                title="メッセージを送信"
                aria-label="メッセージを送信"
                disabled={
                  !input.trim() &&
                  contentBlocks.length === 0
                }
                className="size-9 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                <ArrowUp className="size-5" />
              </Button>
            )}
          </div>
        </form>
      </div>

      <p className="mt-2 hidden text-center text-xs text-gray-400 sm:block">
        Enterで送信・Shift + Enterで改行
      </p>
    </div>
  );
}