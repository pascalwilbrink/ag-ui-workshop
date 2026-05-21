---
theme: default
title: Building Intelligent UIs with AG-UI
transition: slide-left
colorSchema: dark
---

# Building Intelligent UIs with AG-UI

<p>Agentic User Interfaces · Rabobank</p>

<div class="taupe-blob" />

---
layout: default
---

# Agenda

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div class="card" v-click>
  <span class="eyebrow">Foundation</span>
  <strong>AI & LLMs</strong>
</div>
<div class="card" v-click>
  <span class="eyebrow">Ecosystem</span>
  <strong>Tools & MCP</strong>
</div>
<div class="card" v-click>
  <span class="eyebrow">Protocol</span>
  <strong>AG-UI</strong>
</div>
<div class="card" v-click>
  <span class="eyebrow">Hands-on</span>
  <strong>Build</strong>
</div>
</div>

---
layout: image
image: /ai_concept.png
---

# What is AI?

Software that **learns from data** instead of being explicitly programmed.

<div class="grid gap-4 mt-6" style="grid-template-columns: repeat(4, 1fr)">
<div class="card" v-click>
  <span class="eyebrow">Machine Learning</span>
  Learns from examples
</div>
<div class="card" v-click>
  <span class="eyebrow">Deep Learning</span>
  Neural networks at scale
</div>
<div class="card" v-click>
  <span class="eyebrow">Generative AI</span>
  Creates new content
</div>
<div class="card" v-click>
  <span class="eyebrow">Agentic AI</span>
  Takes autonomous actions
</div>
</div>

---
layout: default
---

# What are LLMs?

A neural network trained to **predict the next token** — one word-piece at a time.

<div class="grid gap-6 mt-6" style="grid-template-columns: 1fr 1fr">
<div>

- Trained on billions of tokens of text
- Takes a **prompt** as input
- Returns a **completion** as output
- Stateless between calls

</div>
<div class="card card-accent">
  <span class="eyebrow">Key models</span>
  GPT-4o · Claude 3.5 · Gemini 1.5 · Llama 3
</div>
</div>

---
layout: default
---

# How Do You Access an LLM?

<div class="grid gap-4 mt-6" style="grid-template-columns: repeat(3, 1fr)">
<div class="card" v-click>
  <span class="eyebrow">App / Web</span>
  <strong>Chat interface</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">claude.ai · chatgpt.com</p>
</div>
<div class="card" v-click>
  <span class="eyebrow">CLI</span>
  <strong>Terminal</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">Claude Code · Codex</p>
</div>
<div class="card card-accent" v-click>
  <span class="eyebrow">SDK</span>
  <strong>Code</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">TypeScript · Java · Python</p>
</div>
</div>

<div v-click class="card" style="margin-top:1rem">
  <span class="eyebrow">This workshop</span>
  We work at the <strong>SDK level</strong> — giving us full control over what the model does and how the UI responds.
</div>

---
layout: default
---

# How LLMs Work

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1.2fr">
<div>

1. Text → **tokens**
2. Tokens → vectors
3. **Self-attention** across the full context
4. Softmax over the vocabulary
5. Sample the next token
6. Repeat

</div>
<div>

```
"The cat sat on the ___"

        ↓ attention ↓

  "mat"   p = 0.41
  "floor" p = 0.18
  "roof"  p = 0.04
```

<div class="card" style="margin-top:1rem">
  <span class="eyebrow">Context window</span>
  GPT-4o: 128k tokens · Claude: 200k
</div>

</div>
</div>

---
layout: default
---

# What LLMs Are Good At

<div class="grid gap-4 mt-6" style="grid-template-columns: repeat(3, 1fr)">
<div class="card" v-click>
  <span class="eyebrow">Language</span>
  Summarise, translate, draft, classify
</div>
<div class="card" v-click>
  <span class="eyebrow">Code</span>
  Write, explain, refactor, debug
</div>
<div class="card" v-click>
  <span class="eyebrow">Reasoning</span>
  Step-by-step problem breakdown
</div>
<div class="card" v-click>
  <span class="eyebrow">Extraction</span>
  Pull structure from unstructured text
</div>
<div class="card" v-click>
  <span class="eyebrow">Conversation</span>
  Multi-turn context and tone adaption
</div>
<div class="card" v-click>
  <span class="eyebrow">Tool use</span>
  Decide when and how to call functions
</div>
</div>

---
layout: default
---

# Where LLMs Struggle

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div class="card" v-click style="border-color: rgba(255,100,100,0.3)">
  <span class="eyebrow" style="color:#f87171">Hallucination</span>
  Confident but wrong — optimises for plausibility, not truth
</div>
<div class="card" v-click style="border-color: rgba(255,100,100,0.3)">
  <span class="eyebrow" style="color:#f87171">Knowledge cutoff</span>
  No awareness of events after training
</div>
<div class="card" v-click style="border-color: rgba(255,100,100,0.3)">
  <span class="eyebrow" style="color:#f87171">No memory</span>
  Every call starts fresh
</div>
<div class="card" v-click style="border-color: rgba(255,100,100,0.3)">
  <span class="eyebrow" style="color:#f87171">Exact computation</span>
  Unreliable at arithmetic and deterministic logic
</div>
</div>

<div v-click class="card card-accent" style="margin-top:1rem">
  <span class="eyebrow">The fix</span>
  Give the model <strong>tools</strong>
</div>

---
layout: default
---

# From LLMs to Applications

<div class="grid gap-4 mt-6" style="grid-template-columns: repeat(4, 1fr)">
<div class="card" v-click>
  <span class="eyebrow">Context</span>
  Inject relevant data into the prompt
</div>
<div class="card" v-click>
  <span class="eyebrow">Tools</span>
  Let the model call external functions
</div>
<div class="card" v-click>
  <span class="eyebrow">Orchestration</span>
  Loop: run → observe → continue
</div>
<div class="card" v-click>
  <span class="eyebrow">UI</span>
  Stream progress, keep users in control
</div>
</div>

---
layout: default
---

# What are Tools in LLMs?

Functions the model can **request to execute** mid-generation.

<div class="grid gap-6 mt-6" style="grid-template-columns: 1fr 1fr">
<div>

```json
{
  "name": "search_web",
  "description": "Search for current info",
  "parameters": {
    "query": { "type": "string" }
  }
}
```

</div>
<div class="card card-accent" style="align-self:start">
  <span class="eyebrow">Examples</span>

  - Web search
  - Database queries
  - File read / write
  - API calls
  - Code execution
</div>
</div>

---
layout: default
---

# Tool Calling Flow

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1.2fr">
<div>

1. User sends a message
2. LLM emits a `tool_call`
3. Your code executes it
4. Result is appended to context
5. LLM continues reasoning
6. Repeat until done

</div>
<div>

```
User: "Weather in Amsterdam?"
      ↓
LLM:  tool_call → get_weather("Amsterdam")
      ↓
App:  { temp: "18°C", cloudy }
      ↓
LLM:  "It's 18°C and cloudy."
```

</div>
</div>

---
layout: image
image: /mcp_concept.png
---

# What is MCP?

**Model Context Protocol** — an open standard for connecting LLMs to tools and data sources.

<div class="grid gap-4 mt-6" style="grid-template-columns: repeat(3, 1fr)">
<div class="card" v-click>
  <span class="eyebrow">Tools</span>
  Functions the model can call
</div>
<div class="card" v-click>
  <span class="eyebrow">Resources</span>
  Data the model can read
</div>
<div class="card" v-click>
  <span class="eyebrow">Prompts</span>
  Reusable prompt templates
</div>
</div>

<div v-click class="card card-accent" style="margin-top:1rem">
  Build a tool server once. Use it with any MCP-compatible model or framework.
</div>

---
layout: default
---

# Why MCP Matters

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div class="card" v-click>
  <span class="eyebrow">Portability</span>
  One server, any model
</div>
<div class="card" v-click>
  <span class="eyebrow">Ecosystem</span>
  Pre-built servers for GitHub, Slack, DBs, browsers
</div>
<div class="card" v-click>
  <span class="eyebrow">Security</span>
  Tools run in your infra, not inside the model
</div>
<div class="card" v-click>
  <span class="eyebrow">Composability</span>
  Chain multiple servers in a single agent run
</div>
</div>

---
layout: center
---

# MCP in one sentence.

<p class="glow" style="font-size:1.5rem; font-weight:600; margin-top:1.5rem; color:var(--purple-soft); font-family:var(--font-display); max-width: 640px; margin-inline: auto">
  A standard plug that lets any AI model connect to any tool — without custom wiring.
</p>

---
layout: default
---

# Bridge to AG-UI

<div class="grid gap-6 mt-8" style="grid-template-columns: 1fr 1fr">
<div class="card">
  <span class="eyebrow">MCP</span>
  <strong>Agent ↔ Tools</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">
    How agents connect to the world
  </p>
</div>
<div class="card card-accent">
  <span class="eyebrow">AG-UI</span>
  <strong>Agent ↔ UI</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">
    How agents connect to users
  </p>
</div>
</div>

---
layout: default
---

# What is AG-UI?

An open protocol that standardises how AI agents **stream events to a frontend** in real time.

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div>

- Typed event stream
- Transport-agnostic
- State synchronisation
- Human-in-the-loop hooks

</div>
<div class="card card-accent">
  <span class="eyebrow">Compatible with</span>
  LangGraph · CrewAI · LlamaIndex · Custom agents
</div>
</div>

---
layout: default
---

# AG-UI Primitives

<div class="grid gap-3 mt-6" style="grid-template-columns: repeat(5, 1fr)">

<div class="card" v-click style="padding: 1.6rem 1.2rem; display:flex; flex-direction:column; gap:0.75rem">
  <div style="font-size:2rem;font-weight:800;font-family:var(--font-display);background:linear-gradient(135deg,var(--purple-glow),var(--purple-soft));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1">01</div>
  <div style="font-weight:700;font-size:1.05rem;color:var(--text-primary)">Agent</div>
  <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5">Receives input, emits events, returns output</div>
</div>

<div class="card" v-click style="padding: 1.6rem 1.2rem; display:flex; flex-direction:column; gap:0.75rem">
  <div style="font-size:2rem;font-weight:800;font-family:var(--font-display);background:linear-gradient(135deg,var(--purple-glow),var(--purple-soft));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1">02</div>
  <div style="font-weight:700;font-size:1.05rem;color:var(--text-primary)">Event</div>
  <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5">A typed signal streamed as the agent works</div>
</div>

<div class="card" v-click style="padding: 1.6rem 1.2rem; display:flex; flex-direction:column; gap:0.75rem">
  <div style="font-size:2rem;font-weight:800;font-family:var(--font-display);background:linear-gradient(135deg,var(--purple-glow),var(--purple-soft));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1">03</div>
  <div style="font-weight:700;font-size:1.05rem;color:var(--text-primary)">State</div>
  <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5">Shared data synced via snapshots and deltas</div>
</div>

<div class="card" v-click style="padding: 1.6rem 1.2rem; display:flex; flex-direction:column; gap:0.75rem">
  <div style="font-size:2rem;font-weight:800;font-family:var(--font-display);background:linear-gradient(135deg,var(--purple-glow),var(--purple-soft));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1">04</div>
  <div style="font-weight:700;font-size:1.05rem;color:var(--text-primary)">Message</div>
  <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5">A conversation turn — user, assistant, or tool</div>
</div>

<div class="card card-accent" v-click style="padding: 1.6rem 1.2rem; display:flex; flex-direction:column; gap:0.75rem">
  <div style="font-size:2rem;font-weight:800;font-family:var(--font-display);background:linear-gradient(135deg,var(--taupe-light),var(--purple-soft));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1">05</div>
  <div style="font-weight:700;font-size:1.05rem;color:var(--text-primary)">Middleware</div>
  <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5">Intercepts the stream to transform or extend</div>
</div>

</div>

---
layout: section
---

# 01 · Agent

---
layout: default
---

# Agent

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

The **Agent** is the entry point — a class you instantiate with an endpoint URL. It manages the connection and exposes the run lifecycle.

- Connects to your backend over HTTP/SSE
- Emits typed events as it runs
- Cancelable at any point

</div>
<div>

```typescript
import { HttpAgent } from '@ag-ui/client'

const agent = new HttpAgent({
  url: 'https://api.example.com/agent',
  headers: { Authorization: 'Bearer my-key' },
})

// Start a run
const result = await agent.runAgent({ runId: 'run-1' })
console.log(result.newMessages)

// Abort mid-run
agent.abortRun()
```

</div>
</div>

---
layout: section
---

# 02 · Event

---
layout: default
---

# Event

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

**Events** are the signals the agent streams to your UI. Every change — a new text chunk, a tool call, a state update — arrives as a typed event.

- Subscribe per event type
- Handle them as they arrive
- Build UI incrementally

</div>
<div>

```typescript
import { EventType } from '@ag-ui/core'

agent.subscribe({
  onEvent: (event) => {
    if (event.type === EventType.TEXT_MESSAGE_CONTENT) {
      appendText(event.delta)
    }
    if (event.type === EventType.TOOL_CALL_START) {
      showToolSpinner(event.toolName)
    }
    if (event.type === EventType.RUN_FINISHED) {
      hideSpinner()
    }
  },
  onError: (err) => console.error(err),
})
```

</div>
</div>

---
layout: section
---

# 03 · State

---
layout: default
---

# State

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

**State** is shared data kept in sync between agent and UI. The agent sends a full snapshot on connect, then incremental patches as things change.

- `STATE_SNAPSHOT` — full replace
- `STATE_DELTA` — JSON Patch update
- Survives page reloads

</div>
<div>

```typescript
import { applyPatch } from 'fast-json-patch'
import { EventType } from '@ag-ui/core'

let state = {}

agent.subscribe({
  onEvent: (event) => {
    if (event.type === EventType.STATE_SNAPSHOT) {
      state = event.snapshot
      render(state)
    }
    if (event.type === EventType.STATE_DELTA) {
      state = applyPatch(state, event.delta).newDocument
      render(state)
    }
  },
})
```

</div>
</div>

---
layout: section
---

# 04 · Message

---
layout: default
---

# Message

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

**Messages** form the conversation history passed to the agent on each run. Every turn — user input, assistant reply, tool result — is a typed message.

- `role` — `user` · `assistant` · `tool`
- `content` — text or structured data
- `toolCallId` — links tool results to calls

</div>
<div>

```typescript
import { UserMessage, AssistantMessage, ToolMessage } from '@ag-ui/core'

const messages = [
  {
    id: '1',
    role: 'user',
    content: 'Summarise this document',
  } as UserMessage,
  {
    id: '2',
    role: 'assistant',
    content: 'Sure! Here is a summary…',
  } as AssistantMessage,
  {
    id: '3',
    role: 'tool',
    toolCallId: 'call_abc',
    content: JSON.stringify(result),
  } as ToolMessage,
]
```

</div>
</div>

---
layout: section
---

# 05 · Middleware

---
layout: default
---

# Middleware

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

**Middleware** sits in the event pipeline. Each middleware receives an event, can inspect or transform it, then calls `next` to pass it along.

- Logging & analytics
- Error handling
- Event filtering or enrichment

</div>
<div>

```typescript
import { MiddlewareFunction } from '@ag-ui/client'
import { tap } from 'rxjs/operators'

const logger: MiddlewareFunction = (input, next) => {
  return next.run(input).pipe(
    tap((event) => console.log(`[${event.type}]`, event))
  )
}

const agent = new HttpAgent({ url: '...' })

// Register via .use()
agent.use(logger)

// Or chain multiple
agent.use(logger, new FilterToolCallsMiddleware({
  allowedToolCalls: ['search', 'summarize'],
}))
```

</div>
</div>

---
layout: default
---

# What Can You Build with AG-UI?

<div class="grid gap-4 mt-6" style="grid-template-columns: repeat(2, 1fr)">
<div class="card" v-click>
  <span class="eyebrow">Streaming Chat</span>
  Text arrives token-by-token as the agent generates it
</div>
<div class="card" v-click>
  <span class="eyebrow">Tool Visibility</span>
  Show exactly what the agent is doing in real time
</div>
<div class="card" v-click>
  <span class="eyebrow">Generative UI</span>
  Agent pushes state that drives which components render
</div>
<div class="card card-accent" v-click>
  <span class="eyebrow">Human-in-the-Loop</span>
  Pause, ask the user, then resume — all in the stream
</div>
</div>

---
layout: default
---

# Streaming Chat

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

Each token arrives as a `TEXT_MESSAGE_CONTENT` event with a `delta`. Append deltas to build the message progressively — no polling required.

- `TEXT_MESSAGE_START` — new message begins
- `TEXT_MESSAGE_CONTENT` — next chunk of text
- `TEXT_MESSAGE_END` — message is complete

</div>
<div>

```typescript
import { HttpAgent } from '@ag-ui/client'
import { EventType } from '@ag-ui/core'

const agent = new HttpAgent({ url: '/api/agent' })
let text = ''

agent.subscribe({
  onEvent: (event) => {
    if (event.type === EventType.TEXT_MESSAGE_START) {
      text = ''
      renderMessage(text)
    }
    if (event.type === EventType.TEXT_MESSAGE_CONTENT) {
      text += event.delta
      renderMessage(text)
    }
  },
})

await agent.runAgent({ runId: crypto.randomUUID() })
```

</div>
</div>

---
layout: default
---

# Tool Visibility

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

Show users what the agent is doing while it works. `TOOL_CALL_START` fires when a tool is invoked; `TOOL_CALL_END` fires when the result is back.

- Display a spinner per active tool call
- Show arguments as the agent streams them
- Reveal results when the call completes

</div>
<div>

```typescript
agent.subscribe({
  onEvent: (event) => {
    if (event.type === EventType.TOOL_CALL_START) {
      showToolCard({
        id: event.toolCallId,
        name: event.toolName,
        status: 'running',
      })
    }
    if (event.type === EventType.TOOL_CALL_ARGS) {
      updateToolArgs(event.toolCallId, event.delta)
    }
    if (event.type === EventType.TOOL_CALL_END) {
      markToolDone(event.toolCallId)
    }
  },
})
```

</div>
</div>

---
layout: default
---

# Generative UI

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

The agent can drive which UI components render by writing to shared state. The frontend listens for `STATE_SNAPSHOT` and `STATE_DELTA` and re-renders accordingly — no custom events needed.

- Agent decides what to show
- Frontend stays declarative
- Works with any component library

</div>
<div>

```typescript
import { applyPatch } from 'fast-json-patch'
import { EventType } from '@ag-ui/core'

let uiState = {}

agent.subscribe({
  onEvent: (event) => {
    if (event.type === EventType.STATE_SNAPSHOT) {
      uiState = event.snapshot
    }
    if (event.type === EventType.STATE_DELTA) {
      uiState = applyPatch(
        uiState,
        event.delta
      ).newDocument
    }
    // uiState might be:
    // { view: 'table', rows: [...] }
    // { view: 'chart', data: {...} }
    renderView(uiState)
  },
})
```

</div>
</div>

---
layout: default
---

# Human-in-the-Loop

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

The agent can pause mid-run and ask the user to decide before continuing. The frontend receives an `INTERRUPT` event, collects input, then resumes the run with the user's response.

- `INTERRUPT` — agent is waiting
- User resolves the prompt
- Resume the same run with new messages

</div>
<div>

```typescript
agent.subscribe({
  onEvent: async (event) => {
    if (event.type === EventType.INTERRUPT) {
      // Surface a dialog, form, or confirmation
      const answer = await showPrompt(event.message)

      // Resume the run with the user's answer
      await agent.runAgent({
        runId: event.runId,
        messages: [
          ...previousMessages,
          {
            role: 'user',
            content: answer,
          },
        ],
      })
    }
  },
})
```

</div>
</div>

---
layout: default
---

# Frontend vs Backend Tools

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div class="card" v-click>
  <span class="eyebrow">Backend Tools</span>
  <strong>Executed by the agent</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">
    Database queries · API calls · MCP tools<br/>
    The frontend <em>observes</em> these via events
  </p>
</div>
<div class="card card-accent" v-click>
  <span class="eyebrow">Frontend Tools</span>
  <strong>Executed in the browser</strong>
  <p style="font-size:0.9rem;margin-top:0.5rem;color:var(--text-secondary)">
    Render components · Show modals · Update UI<br/>
    Defined client-side, called by the agent
  </p>
</div>
</div>

<div v-click class="card" style="margin-top:1rem">
  The agent decides <em>what</em> to call — the protocol decides <em>where</em> it runs
</div>

---
layout: default
---

# Backend Tools — Observe Calls

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

Backend tools run on the server. The frontend doesn't execute them — it **observes** the tool lifecycle through events and can surface progress, arguments, and results to the user.

- Agent calls the tool server-side
- Frontend receives `TOOL_CALL_START` / `TOOL_CALL_END`
- Show progress without any extra plumbing

</div>
<div>

```typescript
agent.subscribe({
  onEvent: (event) => {
    if (event.type === EventType.TOOL_CALL_START) {
      ui.addToolCall({
        id: event.toolCallId,
        name: event.toolName,
        status: 'running',
        args: '',
      })
    }
    if (event.type === EventType.TOOL_CALL_ARGS) {
      ui.appendToolArgs(event.toolCallId, event.delta)
    }
    if (event.type === EventType.TOOL_CALL_END) {
      ui.resolveToolCall(event.toolCallId)
    }
  },
})
```

</div>
</div>

---
layout: default
---

# Frontend Tools — Execute in the Browser

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

Frontend tools are passed to `runAgent` with an `execute` function. The AG-UI client intercepts the agent's tool call, runs `execute` locally, and returns the result — no extra backend route needed.

- Defined on the client
- Executed in the browser
- Result sent back to the agent automatically

</div>
<div>

```typescript
await agent.runAgent({
  runId: crypto.randomUUID(),
  tools: [
    {
      name: 'confirmAction',
      description: 'Ask the user to confirm before proceeding',
      parameters: {
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
        required: ['message'],
      },
      execute: async ({ message }) => {
        const ok = await showConfirmDialog(message)
        return { confirmed: ok }
      },
    },
  ],
})
```

</div>
</div>

---
layout: default
---

# Render Tools

<div class="grid gap-6 mt-4" style="grid-template-columns: 1fr 1fr">
<div>

A **render tool** is a frontend tool whose `execute` function mounts a UI component. The agent decides what to show and when — the frontend just declares how to render it.

- Agent calls `renderChart`, `renderTable`, `renderForm`…
- `execute` injects the component into the page
- Enables fully agent-driven layouts

</div>
<div>

```typescript
await agent.runAgent({
  runId: crypto.randomUUID(),
  tools: [
    {
      name: 'renderProductCard',
      description: 'Render a product card in the UI',
      parameters: {
        type: 'object',
        properties: {
          productId: { type: 'string' },
          name:      { type: 'string' },
          price:     { type: 'number' },
        },
        required: ['productId', 'name', 'price'],
      },
      execute: async (props) => {
        mountComponent('ProductCard', props)
        return { rendered: true }
      },
    },
  ],
})
```

</div>
</div>

---
layout: section
---

# Hands-on
## Let's build it

---
layout: default
---

# What We'll Build

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div class="card" v-click>
  <span class="eyebrow">Exercise 1 · ~15 min</span>
  <strong>Connect</strong> — stream text from an agent in real time
</div>
<div class="card" v-click>
  <span class="eyebrow">Exercise 2 · ~20 min</span>
  <strong>Tools</strong> — display tool calls as they happen
</div>
<div class="card" v-click>
  <span class="eyebrow">Exercise 3 · ~25 min</span>
  <strong>Human-in-the-loop</strong> — pause, confirm, resume
</div>
<div class="card" v-click>
  <span class="eyebrow">Exercise 4 · ~20 min</span>
  <strong>State sync</strong> — persist across page reloads
</div>
</div>

---
layout: center
---

# Let's build something.

<p style="font-family: var(--font-mono); font-size: 0.9rem; letter-spacing: 0.1em; color: var(--taupe-light); margin-top: 1rem">
  AG-UI Workshop · Rabobank · 2026
</p>
