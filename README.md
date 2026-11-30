# My Agent Chat

ローカルLLMを活用した、個人向けAIエージェントの開発プロジェクトです。

[Agent Chat UI](https://github.com/langchain-ai/agent-chat-ui) をベースに、チャット機能からファイル操作、プログラム開発、タスクの自律実行へと段階的に拡張します。

## 開発目的

- Next.js・React・TypeScriptを用いたフロントエンド開発の習得
- LangChain・LangGraph・Deep Agentsを用いたAIエージェント開発の習得
- OllamaによるローカルLLMの活用
- クラウドAIサービスへの依存を抑えた個人向けAIエージェント環境の構築

## 実装済み機能

- AIチャット、チャット履歴、回答の再生成、生成停止
- レスポンシブ対応のチャット画面とサイドバー
- Ollamaのモデル一覧取得と動的なモデル切り替え
- モデルの仕様・対応機能の表示
- 推論速度（tokens/sec）、トークン数、処理時間の表示
- Temperature、Top P、Thinking、Context Length、最大出力トークン数、システムプロンプトの設定
- モデルの対応機能に応じた推論設定の制御

## システム構成

```mermaid
flowchart TD
    A[ブラウザ] --> B[Next.js / Agent Chat UI]
    A --> C[Python / LangGraph API]
    B -->|モデル一覧取得| D[Ollama]
    C -->|推論リクエスト| D
    D --> E[ローカルLLM]
```

開発環境ではブラウザからLangGraph APIへ直接接続し、モデル一覧はNext.jsのAPI経由で取得します。

## 使用技術

| 分類 | 技術 |
| --- | --- |
| フロントエンド | Next.js、React、TypeScript、Tailwind CSS、shadcn/ui |
| バックエンド | Python、LangChain、LangGraph、langchain-ollama |
| 推論基盤 | Ollama |
| パッケージ管理 | pnpm、pip |
| バージョン管理 | Git、GitHub |

## 関連リポジトリ

本プロジェクトは、フロントエンドとバックエンドを
独立したリポジトリで管理しています。

| リポジトリ | 役割 | 使用技術 |
|---|---|---|
| [agent-chat-ui](https://github.com/biz-nakashima001/agent-chat-ui) | フロントエンド | Next.js / React / TypeScript |
| [agent-chat-backend](https://github.com/biz-nakashima001/agent-chat-backend) | バックエンド | Python / LangGraph / Ollama |

## セットアップ

### 前提条件

- Node.js、pnpm、Git
- Python 3.14
- 起動済みのOllamaサーバー
- Ollamaにインストール済みのチャット対応モデル

### 1. バックエンドの準備

```bash
git clone https://github.com/biz-nakashima001/agent-chat-backend.git
cd agent-chat-backend

python3 -m venv .venv
source .venv/bin/activate

pip install -r requirements.txt

cp .env.example .env
```

`.env` を編集し、Ollamaの接続先とデフォルトモデルを設定します。

```dotenv
OLLAMA_BASE_URL=http://localhost:11434
DEFAULT_MODEL=qwen3:8b
```

バックエンドを起動します。

```bash
langgraph dev --port 2024
```

詳細は[バックエンドのREADME](https://github.com/biz-nakashima001/agent-chat-backend)を参照してください。

### 2. フロントエンドの準備

別のターミナルを開き、バックエンドと同じ親ディレクトリに
フロントエンドを取得します。

```bash
git clone https://github.com/biz-nakashima001/agent-chat-ui.git
cd agent-chat-ui

pnpm install --frozen-lockfile
```

### 3. 環境変数の設定

プロジェクト直下に `.env.local` を作成します。

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:2024
NEXT_PUBLIC_ASSISTANT_ID=agent
OLLAMA_BASE_URL=http://127.0.0.1:11434
```

| 環境変数 | 説明 |
|---|---|
| `NEXT_PUBLIC_API_URL` | LangGraph APIの接続先 |
| `NEXT_PUBLIC_ASSISTANT_ID` | 使用するグラフID |
| `OLLAMA_BASE_URL` | Next.jsサーバーから接続するOllamaのURL |

Ollamaを別のマシンで稼働させる場合は、
フロントエンドとバックエンドの両方で接続先を変更してください。

### 4. フロントエンドの起動

```bash
pnpm dev
```

ターミナルに表示されたURL
（通常は `http://localhost:3000`）をブラウザで開きます。

### 5. 型チェック・ビルド

```bash
pnpm exec tsc --noEmit
pnpm build
```

## 開発ロードマップ

### Phase 1：AIチャット基盤（実装・回帰テスト完了）

- [x] 開発環境の構築とローカルLLM連携
- [x] 既存ソースコードの調査
- [x] チャットUIの改良と推論性能の可視化
- [x] モデル選択と推論設定の実装

### Phase 2：AIエージェント構築（予定）

- [ ] Deep AgentsとOllamaの連携
- [ ] ファイルの読み込み・生成・編集
- [ ] コマンド実行とサンドボックス・承認制御
- [ ] 自律的なコーディング・テスト・修正
- [ ] エージェントの実行状況とストリーミングの可視化
- [ ] ファイルツリー・エディター・差分表示
- [ ] Codex CLI・MCP・サブエージェント連携

### Phase 3：自律型・常駐型エージェント構築（予定）

- [ ] エージェント管理
- [ ] メモリ・RAG
- [ ] スキル管理
- [ ] スケジュール実行・バックグラウンド処理
- [ ] 実行監視・障害復旧
- [ ] デスクトップアプリ化の検討

## 既知の課題

- 画像・PDF添付のバックエンド対応
- チャット履歴に一時的にUUIDが表示される問題
- 生成開始時のアニメーション改善
- バックエンド側の推論パラメータ検証
- 推論設定の永続化

モデルの最大コンテキスト長は理論上の上限であり、実際に利用可能な長さはGPUメモリなどの実行環境に依存します。また、モデルが対応する機能と本アプリで実装済みの機能は必ずしも一致しません。

## セキュリティ上の注意

本プロジェクトは現時点では個人利用・ローカル開発を想定しています。認証やアクセス制御を整備せずにLangGraph API、Ollama、APIプロキシをインターネットへ公開しないでください。APIキーなどの秘密情報はGitに登録しないでください。

## フォーク元・参考資料

- [Agent Chat UI（フォーク元）](https://github.com/langchain-ai/agent-chat-ui)
- [フォーク元のオリジナルREADME](README.upstream.md)
- [LangChain / LangGraph ドキュメント](https://docs.langchain.com/)
- [Deep Agents](https://github.com/langchain-ai/deepagents)
- [Ollama](https://ollama.com/)

## ライセンス

フォーク元のライセンスおよび著作権表示を維持します。詳細は [LICENSE](LICENSE) を参照してください。
