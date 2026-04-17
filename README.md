# VibeClip AI

VibeClip AI is a Chinese-first interactive prototype for an AI video workflow copilot. It demonstrates the full MVP loop for creators:

`选择视频 -> AI 分析 -> 搜索片段 -> 选择高光 -> 生成创作者内容包 -> 风险检查 -> 模拟导出`

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local mock data only

## Routes

- `/` Landing
- `/demo` Demo video selection
- `/workspace/[videoId]` AI workflow progress + analysis dashboard
- `/search/[videoId]` Video Q&A / Moment Search
- `/clip/[videoId]/[momentId]` Clip Studio / Creator Pack

## Commands

Use `npm.cmd` instead of `npm` in PowerShell if script execution is restricted.

```bash
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

## Notes

- No backend API is required for the MVP.
- All AI outputs are simulated through mock data and front-end service functions.
- The interfaces are structured to support future temporal grounding APIs.

