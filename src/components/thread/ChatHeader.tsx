"use client";

import { Button } from "../ui/button";
import { GitHubSVG } from "../icons/github";
import { TooltipIconButton } from "./tooltip-icon-button";
import {
  PanelRightOpen,
  PanelRightClose,
  SquarePen,
  Bot,
  Cpu,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

interface ChatHeaderProps {
  chatStarted: boolean;
  chatHistoryOpen: boolean;
  isLargeScreen: boolean;
  apiUrl: string;
  onToggleHistory: () => void;
  onNewChat: () => void;
}

function OpenGitHubRepo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href="https://github.com/langchain-ai/agent-chat-ui"
            target="_blank"
            className="flex items-center justify-center"
          >
            <GitHubSVG width="24" height="24" />
          </a>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>GitHubリポジトリを開く</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function ConnectedHost({ apiUrl }: { apiUrl: string }) {
  let host: string;

  try {
    host = new URL(apiUrl).host;
  } catch {
    host = apiUrl;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="text-muted-foreground hidden max-w-40 truncate text-xs sm:inline">
            {host}
          </span>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>Connected to {apiUrl}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function ChatHeader({
  chatHistoryOpen,
  isLargeScreen,
  apiUrl,
  onToggleHistory,
  onNewChat,
}: ChatHeaderProps) {
  return (
    <header className="relative z-10 flex flex-col border-b bg-white">

      {/* メインヘッダー */}
      <div className="flex items-center justify-between gap-3 px-4 py-3">

        <div className="flex min-w-0 items-center gap-3">

          {(!chatHistoryOpen || !isLargeScreen) && (
            <Button
              variant="ghost"
              onClick={onToggleHistory}
            >
              {chatHistoryOpen ? (
                <PanelRightOpen className="size-5" />
              ) : (
                <PanelRightClose className="size-5" />
              )}
            </Button>
          )}

          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <Bot className="size-6" />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight">
              My Agent Chat
            </span>
            <span className="text-xs text-gray-500">
              Personal AI Agent
            </span>
          </div>

        </div>

        <div className="flex items-center gap-3">
          <OpenGitHubRepo />

          <TooltipIconButton
            size="lg"
            variant="ghost"
            tooltip="新規チャット"
            onClick={onNewChat}
          >
            <SquarePen className="size-5" />
          </TooltipIconButton>
        </div>

      </div>

      {/* モデル情報バー */}
      <div className="flex items-center justify-between gap-3 border-t bg-gray-50 px-4 py-2">

        <div className="flex items-center gap-3">

          <div className="flex items-center gap-2 rounded-lg border bg-white px-3 py-1.5">
            <Cpu className="size-4 text-blue-600" />
            <span className="text-sm font-medium">
              Qwen3:8b
            </span>
          </div>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
            Local LLM
          </span>

        </div>

        <ConnectedHost apiUrl={apiUrl} />

      </div>

    </header>
  );
}