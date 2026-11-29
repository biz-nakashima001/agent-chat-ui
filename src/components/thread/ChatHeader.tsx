"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LangGraphLogoSVG } from "../icons/langgraph";
import { GitHubSVG } from "../icons/github";
import { TooltipIconButton } from "./tooltip-icon-button";
import {
  PanelRightOpen,
  PanelRightClose,
  SquarePen,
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
  chatStarted,
  chatHistoryOpen,
  isLargeScreen,
  apiUrl,
  onToggleHistory,
  onNewChat,
}: ChatHeaderProps) {

  const historyButton = (
    <Button
      className="hover:bg-gray-100"
      variant="ghost"
      onClick={onToggleHistory}
    >
      {chatHistoryOpen ? (
        <PanelRightOpen className="size-5" />
      ) : (
        <PanelRightClose className="size-5" />
      )}
    </Button>
  );

  if (!chatStarted) {
    return (
      <div className="absolute top-0 left-0 z-10 flex w-full items-center justify-between gap-3 p-2 pl-4">
        <div>
          {(!chatHistoryOpen || !isLargeScreen) &&
            historyButton}
        </div>

        <div className="absolute top-2 right-4 flex items-center">
          <OpenGitHubRepo />
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex items-center justify-between gap-3 p-2">
      <div className="relative flex items-center justify-start gap-2">
        <div className="absolute left-0 z-10">
          {(!chatHistoryOpen || !isLargeScreen) &&
            historyButton}
        </div>

        <motion.button
          className="flex cursor-pointer items-center gap-2"
          onClick={onNewChat}
          animate={{
            marginLeft: !chatHistoryOpen ? 48 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        >
          <LangGraphLogoSVG width={32} height={32} />

          <span className="text-xl font-bold tracking-tight text-blue-600">
            My Agent Chat
          </span>
        </motion.button>

        <ConnectedHost apiUrl={apiUrl} />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center">
          <OpenGitHubRepo />
        </div>

        <TooltipIconButton
          size="lg"
          className="p-4"
          tooltip="新規チャット"
          variant="ghost"
          onClick={onNewChat}
        >
          <SquarePen className="size-5" />
        </TooltipIconButton>
      </div>

      <div className="from-background to-background/0 absolute inset-x-0 top-full h-5 bg-gradient-to-b" />
    </div>
  );
}