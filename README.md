# LINE Bot — LINE Messaging API 訊息機器人

以 Node.js + Express 打造的 LINE 聊天機器人後端，透過 [LINE Messaging API](https://developers.line.biz/en/docs/messaging-api/) 接收 webhook 事件並自動回覆訊息。

> 這是我串接 LINE Messaging API webhook 的實作專案，目前實作為文字訊息回覆（echo），架構已為後續擴充（指令、外部 API 串接）預留。

## 技術棧

- **Node.js** + **Express** — HTTP server 與路由
- **@line/bot-sdk** — LINE 官方 SDK（webhook middleware、訊息回覆）

## 功能

| 端點 | 說明 |
|------|------|
| `POST /webhook` | 接收 LINE 平台推送的事件；文字訊息以 `你說: {內容}` 回覆 |
| `GET /health` | 健康檢查端點，回傳 `{ status: "ok" }` |

- 使用 `@line/bot-sdk` 的 `middleware` 對 webhook 請求做**簽章驗證**（channel secret）
- 以 `Promise.all` 並行處理單次 webhook 內的多筆事件
- 具基本錯誤處理，例外時回傳 500

## 快速開始

### 1. 環境需求
- Node.js 18+

### 2. 安裝

```bash
npm install
```

### 3. 設定環境變數

於 LINE Developers Console 取得憑證後設定：

```ini
LINE_CHANNEL_ACCESS_TOKEN=your_channel_access_token
LINE_CHANNEL_SECRET=your_channel_secret
PORT=3000
```

### 4. 啟動

```bash
npm start
```

將 `/webhook` 設為 LINE Channel 的 Webhook URL（需 HTTPS，本地可用 ngrok 等工具轉發）即可開始收發訊息。

## 部署

專案含 `Dockerfile`，可容器化部署至任何支援 Docker 的平台。

## License

MIT
