import { Button } from "@/components/ui/button";
import { useThreads } from "@/providers/Thread";
import { Thread } from "@langchain/langgraph-sdk";
import { useEffect } from "react";

import { getContentString } from "../utils";
import { useQueryState, parseAsBoolean } from "nuqs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  PanelRightOpen,
  PanelRightClose,
  Bot,
  Plus,
  MessageSquare,
  Network,
  CalendarClock,
  BookOpen,
  Brain,
  Activity,
  Settings,
} from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface WorkspaceNavigationProps {
  onNewChat: () => void;
}

function WorkspaceNavigation({
  onNewChat,
}: WorkspaceNavigationProps) {
  const menuItems = [
    { label: "チャット", icon: MessageSquare, enabled: true },
    { label: "エージェント", icon: Network, enabled: false },
    { label: "定期タスク", icon: CalendarClock, enabled: false },
    { label: "スキル", icon: BookOpen, enabled: false },
    { label: "メモリ", icon: Brain, enabled: false },
    { label: "実行モニター", icon: Activity, enabled: false },
    { label: "設定", icon: Settings, enabled: false },
  ];

  return (
    <nav className="flex w-full flex-col gap-1 px-3">
      <Button
        className="mb-3 w-full justify-start gap-2 bg-blue-600 text-white hover:bg-blue-700"
        onClick={onNewChat}
      >
        <Plus className="size-4" />
        新規チャット
      </Button>

      {menuItems.map((item) => (
        <Button
          key={item.label}
          variant="ghost"
          disabled={!item.enabled}
          className={`w-full justify-start gap-3 ${item.enabled
              ? "bg-blue-50 text-blue-700"
              : "text-gray-500"
            }`}
        >
          <item.icon className="size-4" />

          <span>{item.label}</span>

          {!item.enabled && (
            <span className="ml-auto text-xs">
              予定
            </span>
          )}
        </Button>
      ))}
    </nav>
  );
}

function ThreadList({
  threads,
  onThreadClick,
}: {
  threads: Thread[];
  onThreadClick?: (threadId: string) => void;
}) {
  const [threadId, setThreadId] = useQueryState("threadId");

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col items-stretch justify-start gap-1 overflow-y-auto px-2">
      {threads.map((t) => {
        let itemText = t.thread_id;
        if (
          typeof t.values === "object" &&
          t.values &&
          "messages" in t.values &&
          Array.isArray(t.values.messages) &&
          t.values.messages?.length > 0
        ) {
          const firstMessage = t.values.messages[0];
          itemText = getContentString(firstMessage.content);
        }
        return (
          <div
            key={t.thread_id}
            className="w-full shrink-0"
          >
            <Button
              variant="ghost"
              className={`h-9 w-full min-w-0 shrink-0 justify-start overflow-hidden px-3 text-left font-normal ${t.thread_id === threadId
                  ? "bg-blue-50 text-blue-700"
                  : "hover:bg-gray-100"
                }`}
              onClick={(e) => {
                e.preventDefault();
                onThreadClick?.(t.thread_id);
                if (t.thread_id === threadId) return;
                setThreadId(t.thread_id);
              }}
            >
              <p className="min-w-0 flex-1 truncate text-left">
                {itemText}
              </p>
            </Button>
          </div>
        );
      })}
    </div>
  );
}

function ThreadHistoryLoading() {
  return (
    <div className="flex min-h-0 flex-1 w-full flex-col items-start justify-start gap-2 overflow-y-scroll [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent">
      {Array.from({ length: 30 }).map((_, i) => (
        <Skeleton
          key={`skeleton-${i}`}
          className="h-10 w-[280px]"
        />
      ))}
    </div>
  );
}

interface ThreadHistoryProps {
  onNewChat: () => void;
}

export default function ThreadHistory({
  onNewChat,
}: ThreadHistoryProps) {
  const isLargeScreen = useMediaQuery("(min-width: 1024px)");
  const [chatHistoryOpen, setChatHistoryOpen] = useQueryState(
    "chatHistoryOpen",
    parseAsBoolean.withDefault(false),
  );

  const { getThreads, threads, setThreads, threadsLoading, setThreadsLoading } =
    useThreads();

  useEffect(() => {
    if (typeof window === "undefined") return;
    setThreadsLoading(true);
    getThreads()
      .then(setThreads)
      .catch(console.error)
      .finally(() => setThreadsLoading(false));
  }, []);

  return (
    <>
      <div className="shadow-inner-right hidden h-screen w-[300px] shrink-0 flex-col items-start justify-start gap-6 border-r-[1px] border-slate-300 lg:flex">
        <div className="flex w-full items-center justify-between px-4 pt-1.5">
          <Button
            className="hover:bg-gray-100"
            variant="ghost"
            onClick={() => setChatHistoryOpen((p) => !p)}
          >
            {chatHistoryOpen ? (
              <PanelRightOpen className="size-5" />
            ) : (
              <PanelRightClose className="size-5" />
            )}
          </Button>
          <h1 className="text-lg font-semibold tracking-tight">
            ワークスペース
          </h1>
        </div>
        <WorkspaceNavigation onNewChat={onNewChat} />

        <div className="w-full border-t px-4 pt-3">
          <p className="text-xs font-semibold text-gray-500">
            チャット履歴
          </p>
        </div>
        {threadsLoading ? (
          <ThreadHistoryLoading />
        ) : (
          <ThreadList threads={threads} />
        )}
      </div>
      <div className="lg:hidden">
        <Sheet
          open={!!chatHistoryOpen && !isLargeScreen}
          onOpenChange={(open) => {
            if (isLargeScreen) return;
            setChatHistoryOpen(open);
          }}
        >
          <SheetContent
            side="left"
            className="flex h-full w-[300px] flex-col gap-4 lg:hidden"
          >
            <SheetHeader>
              <SheetTitle>ワークスペース</SheetTitle>
            </SheetHeader>

            <WorkspaceNavigation
              onNewChat={() => {
                onNewChat();
                setChatHistoryOpen(false);
              }}
            />

            <div className="w-full border-t px-4 pt-3">
              <p className="text-xs font-semibold text-gray-500">
                チャット履歴
              </p>
            </div>

            {threadsLoading ? (
              <ThreadHistoryLoading />
            ) : (
              <ThreadList
                threads={threads}
                onThreadClick={() => setChatHistoryOpen(false)}
              />
            )}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
