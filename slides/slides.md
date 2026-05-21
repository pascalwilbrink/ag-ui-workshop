---
theme: default
title: Building Intelligent UIs with AG-UI
transition: slide-left
colorSchema: dark
layout: image
image: https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80
---

# Building Intelligent UIs with AG-UI

<p>Agentic User Interfaces · Rabobank</p>

<div class="taupe-blob" />

<!--
Welcome everyone. Today we're going to explore how to build intelligent, responsive UIs that connect directly to AI agents in real time. By the end of this workshop you'll have a working app that streams agent output, shows tool calls, and supports human-in-the-loop interactions. Let's get started.
-->

---
layout: image
image: https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80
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

<!--
We'll move through four blocks. First we build a shared mental model of AI and LLMs — even experienced engineers benefit from aligning on vocabulary. Then we cover the ecosystem: tools and the MCP standard. Next we dive into AG-UI, the protocol that connects agents to UIs. And finally we spend the majority of the time building.

Feel free to ask questions at any point. We'll also have dedicated Q&A during the hands-on exercises.
-->

---
layout: image
image: /ai_concept.png
---

# Types of AI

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

<!--
Traditional software is a set of explicit rules — if this, then that. AI flips that: you show it examples and it figures out the rules itself.

Machine Learning is the broad field. Deep Learning is a subset that uses layered neural networks — this is what made the current wave possible. Generative AI produces new content: text, images, code. Agentic AI goes one step further — it doesn't just generate, it acts: browsing the web, calling APIs, writing files.

Today we're firmly in the Agentic AI space.
-->

---
layout: image
image: https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1920&q=80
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

<!--
An LLM is fundamentally a next-token predictor. It was trained on an enormous corpus of text and learned the statistical patterns of language. At inference time, you give it a prompt and it predicts, one token at a time, what should come next.

The key insight for developers: it's stateless. Every API call is independent — the model has no memory of previous calls unless you include that history in the prompt yourself. This is why conversation history management matters.

The models listed here are the ones you'll encounter most in the ecosystem. Claude is our primary model in this workshop.
-->

---
layout: image
image: https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80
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

<!--
There are three entry points. Consumer apps like claude.ai are great for personal use but give you no programmatic control. CLIs like Claude Code are a developer productivity tool. The SDK is where you build products — it gives you full control over prompts, context, tool definitions, and streaming.

In this workshop we use the SDK directly, so we can wire up AG-UI events to our frontend in exactly the way we choose. Nothing is hidden behind a chat widget.
-->

---
layout: image
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80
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

<!--
You don't need to understand transformers deeply to use LLMs effectively, but knowing the basics helps you reason about behaviour.

Text is split into tokens — roughly word pieces. Each token becomes a vector in high-dimensional space. Self-attention lets every token "look at" every other token in the context, building up a rich representation. The final layer produces a probability distribution over the vocabulary, and we sample from it.

The context window is how much text the model can consider at once. Claude's 200k-token window is about 150,000 words — roughly a full novel. This is what enables long document analysis and extended conversations.
-->

---
layout: image
image: https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80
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

<!--
LLMs shine wherever the task is fundamentally about understanding or generating language. Summarisation, translation, classification — all strong. Code generation is particularly powerful because code has well-defined structure, and models were trained on enormous amounts of it.

Tool use is the capability we'll exploit most today. Modern LLMs are trained to recognise when a user request requires external information or an action, and to emit a structured tool call instead of guessing. This is the foundation of agentic behaviour.
-->

---
layout: image
image: https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80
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

<!--
These are important limitations to know before you ship anything to production.

Hallucination is the most dangerous: the model will produce confident-sounding text that is simply wrong. It optimises for what sounds plausible given the training data, not for factual accuracy.

Knowledge cutoff means the model knows nothing about events after its training date — you need to inject current data via tools or context.

No memory means you're responsible for maintaining conversation state and passing it back on every call.

The solution to all of these is the same: give the model tools. Let it look things up instead of guessing. That's exactly what we're building today.
-->

---
layout: image
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80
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

<!--
These are the four building blocks of every LLM-powered application.

Context: you shape what the model knows by crafting the prompt — system instructions, user data, retrieved documents.

Tools: you extend what the model can do by giving it functions it can call.

Orchestration: most useful tasks require multiple LLM calls in a loop. The model reasons, acts, observes the result, and continues. This is the agent loop.

UI: this is where AG-UI comes in. How do you show a user what's happening inside that loop in real time? That's the question we answer for the rest of this workshop.
-->

---
layout: image
image: https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80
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

<!--
A tool is just a JSON schema — a name, a description, and a parameters definition. You send this schema to the model alongside the prompt. The model reads the description and decides when to call it.

The key thing to understand: the model doesn't execute the tool. It emits a structured request — a tool call — and your code is responsible for executing it and returning the result. The model then continues generation with the result in its context.

This separation is what makes tools safe and auditable. You control what actually runs.
-->

---
layout: image
image: https://images.unsplash.com/photo-1496096265110-f83ad7f96608?auto=format&fit=crop&w=1920&q=80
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

<!--
Walk through this with the audience step by step.

The user asks a question. The LLM doesn't guess the weather — it recognises it needs current data and emits a tool call. Your application receives that call, executes get_weather, and appends the result to the conversation. The LLM now has the information it needs and generates the final response.

This loop can repeat many times. A complex research task might involve ten tool calls before the model is confident it has enough information to answer. That's a standard agent run.

Notice that the UI is completely absent from this diagram — that's the gap AG-UI fills. How do you surface each step of this loop to the user in real time?
-->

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

<!--
Before MCP, every AI framework invented its own way to connect tools to models. LangChain had one format, LlamaIndex had another, each model provider had their own. This was fragmented and expensive to maintain.

MCP is Anthropic's answer: an open, model-agnostic protocol for exposing tools, data sources, and prompt templates over a standardised interface. Think of it as USB for AI integrations.

MCP servers can expose three kinds of capabilities: Tools (functions), Resources (data — like reading a file or querying a DB), and Prompts (reusable templates that can be parameterised).

Because it's open, the ecosystem is growing rapidly. There are already hundreds of community-built MCP servers.
-->

---
layout: image
image: https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1920&q=80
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

<!--
Portability: you write an MCP server once and it works with Claude, GPT-4o, Gemini — any model that supports the protocol. No vendor lock-in at the tool layer.

Ecosystem: you don't have to build everything from scratch. There are production-ready MCP servers for GitHub, Slack, Postgres, browser automation, and much more. You plug them in and the model gains those capabilities immediately.

Security: tool execution happens in your infrastructure. The model never has direct access to your database or APIs — it can only request an action, and your code decides whether to allow it.

Composability: a single agent run can pull from multiple MCP servers simultaneously. An agent might search the web, query your database, and post a Slack message all in one task.
-->

---
layout: center
---

# MCP in one sentence.

<p class="glow" style="font-size:1.5rem; font-weight:600; margin-top:1.5rem; color:var(--purple-soft); font-family:var(--font-display); max-width: 640px; margin-inline: auto">
  A standard plug that lets any AI model connect to any tool — without custom wiring.
</p>

<!--
If someone asks you tomorrow what MCP is, this is your answer. A standard plug. The model on one side, your tools on the other, no custom adapter needed.

Pause here for a moment. Does anyone have questions about tools or MCP before we move to AG-UI?
-->

---
layout: image
image: https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80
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

<!--
MCP solves the agent-to-tool connection. AG-UI solves a different, complementary problem: the agent-to-user connection.

When an agent is running — calling tools, reasoning, streaming text — how does your UI know what's happening? How do you render progress without polling? How do you pause mid-run to ask the user a question?

AG-UI is the protocol that answers these questions. Same philosophy as MCP: open, transport-agnostic, and designed to work with any agent framework.
-->

---
layout: image
image: https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1920&q=80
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

<!--
AG-UI defines a typed event stream. Every meaningful thing an agent does — starts generating text, calls a tool, updates shared state, needs user input — is represented as a typed event. Your frontend subscribes to these events and updates the UI accordingly.

Transport-agnostic means it works over HTTP/SSE, WebSockets, or any other streaming mechanism. The event types are the same regardless of how they travel.

The compatible frameworks list is important: you're not locked into a specific agent framework. If you already use LangGraph or CrewAI, you can add AG-UI as the frontend interface without rewriting your agent logic.
-->

---
layout: image
image: https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80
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

<!--
AG-UI is built on five primitives. We'll spend the next section going deep on each one.

At a high level: the Agent is your entry point — you instantiate it with an endpoint and it manages the connection. Events are the signals it emits as it runs. State is shared data that the agent can push to the frontend. Messages form the conversation history. Middleware lets you tap into and transform the event stream.

Together, these five primitives give you everything you need to build a production-grade agent UI. Let's look at each one.
-->

---
layout: image
image: https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80
---

# 01 · Agent

<!--
First primitive: the Agent. This is where every run starts.
-->

---
layout: image
image: https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80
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

<!--
The HttpAgent is your client-side representation of an agent backend. You give it the URL of your agent endpoint and any auth headers. That's it for setup.

runAgent starts a run. Under the hood it opens an SSE connection to your backend, which streams back AG-UI events as the agent works. The promise resolves when the run completes, and result.newMessages gives you the full conversation output.

abortRun is important for UX — users should always be able to cancel a long-running agent. One call, and the stream closes.

Note the runId: you control this identifier. It lets you reconnect to an interrupted run or correlate logs.
-->

---
layout: image
image: https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80
---

# 02 · Event

<!--
Second primitive: Events. This is the core of what makes AG-UI useful.
-->

---
layout: image
image: https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1920&q=80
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

<!--
The event subscription model is the heart of AG-UI. Instead of waiting for the agent to finish and then rendering everything, you handle each event as it arrives and update the UI incrementally.

TEXT_MESSAGE_CONTENT arrives token by token — each event has a delta field containing the next chunk of text. Append these deltas and you get streaming text.

TOOL_CALL_START fires the moment the agent decides to call a tool — before the tool has even executed. This lets you show a spinner immediately, making the UI feel responsive.

RUN_FINISHED tells you the agent is done. At this point you can hide loading states and show final results.

The typed EventType enum means TypeScript will catch any typos at compile time.
-->

---
layout: image
image: https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80
---

# 03 · State

<!--
Third primitive: State. This is how the agent drives UI behaviour beyond just text.
-->

---
layout: image
image: https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80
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

<!--
State is how the agent communicates structured data to the frontend — not just text, but arbitrary JSON.

STATE_SNAPSHOT replaces your entire local state in one shot. This typically happens at the start of a run, or after a page reload when you need to resync.

STATE_DELTA uses JSON Patch — RFC 6902 — to apply incremental updates. Only the changed fields are sent, which is efficient for large state objects.

The "survives page reloads" point is key for UX. The agent can store its state server-side. When the user reloads the page, you start a new run and the agent immediately sends a STATE_SNAPSHOT to restore where they were. No data loss.

We'll use this in Exercise 4 — the state sync exercise.
-->

---
layout: image
image: https://images.unsplash.com/photo-1496096265110-f83ad7f96608?auto=format&fit=crop&w=1920&q=80
---

# 04 · Message

<!--
Fourth primitive: Messages. These are the conversation history you pass to the agent.
-->

---
layout: image
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80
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

<!--
Remember: LLMs are stateless. The message array is how you give the model the conversation history on every call. You're responsible for building and maintaining this array.

Three roles: user messages are inputs from the human. Assistant messages are the model's previous responses. Tool messages are the results of tool calls, linked back to the specific call via toolCallId.

AG-UI returns newMessages at the end of each run, which you append to your existing messages array before the next run. This is how multi-turn conversations work.

The typed message classes from @ag-ui/core mean TypeScript enforces the right shape for each role.
-->

---
layout: image
image: https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1920&q=80
---

# 05 · Middleware

<!--
Fifth and final primitive: Middleware. This is where you extend and customise the event pipeline.
-->

---
layout: image
image: https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80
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

<!--
Middleware follows the classic pipeline pattern — each piece sits between the agent stream and your event handlers. It receives events, can do something with them, and passes them forward via next.

The rxjs-based API means you have the full power of observables: filtering, buffering, transforming, merging streams. The logger here is the simplest possible example — tap logs each event without modifying it.

Practical uses: log events to your analytics platform, filter out internal events before they reach the UI, enrich events with additional context, or implement retry logic for failed tool calls.

Middleware chains are composable — agent.use() accepts multiple middlewares that execute in order.
-->

---
layout: image
image: https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80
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

<!--
These four patterns cover the vast majority of what you'll build with AG-UI. And conveniently, they map directly to our four exercises.

Streaming chat is the baseline — every agent UI needs this. Tool visibility turns the black box into a glass box, building user trust. Generative UI lets the agent actively control the layout, going beyond simple chat. Human-in-the-loop is the pattern that makes agents safe to deploy in production — the user stays in control at critical decision points.

We'll implement each of these in the exercises. Let's look at each pattern in a bit more detail first.
-->

---
layout: image
image: https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80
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

<!--
Streaming chat is three events: start, content, end.

TEXT_MESSAGE_START tells you a new message is beginning — reset your buffer. TEXT_MESSAGE_CONTENT gives you the next delta — append it. TEXT_MESSAGE_END signals completion.

The pattern is simple but the UX impact is significant. Users see text appear token by token, just like in Claude or ChatGPT. Perceived latency drops dramatically because the user sees progress immediately, even if the full response takes ten seconds.

Note crypto.randomUUID() for the runId — you want a unique ID per run so you can distinguish sessions in your backend logs.

Exercise 1 is all about this pattern. You'll have streaming chat working within 15 minutes.
-->

---
layout: image
image: https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80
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

<!--
Tool visibility is one of the most impactful UX improvements you can make to an agent UI. Without it, users stare at a spinner and have no idea what's happening. With it, they can see "searching the web… querying the database… formatting results…" in real time.

TOOL_CALL_ARGS events stream the arguments as the model generates them — you can show partial arguments before the tool even executes. This is especially useful for long-running tools where the user wants reassurance that the agent is on the right track.

Each tool call has a unique toolCallId, so you can track multiple parallel tool calls independently.

Exercise 2 covers this pattern.
-->

---
layout: image
image: https://images.unsplash.com/photo-1496096265110-f83ad7f96608?auto=format&fit=crop&w=1920&q=80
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

<!--
Generative UI is a step beyond chat. Instead of the agent just writing text, it writes to a shared state object that your frontend uses to decide what to render.

Imagine a mortgage advisor agent. Depending on the conversation, it might set uiState.view to 'amortisation-table', 'affordability-chart', or 'document-checklist' — and your frontend switches components automatically. The agent controls the experience, the frontend stays declarative.

The key insight: you don't need custom event types for this. Standard STATE_SNAPSHOT and STATE_DELTA events carry arbitrary JSON. Define a schema for your UI state and the agent populates it.

This pattern also scales well: adding a new UI component just means teaching the agent a new state shape and adding the component to your render switch.
-->

---
layout: image
image: https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1920&q=80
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

<!--
Human-in-the-loop is the safety valve for agentic systems. Before the agent takes a destructive or irreversible action — sending an email, submitting a form, executing a trade — it pauses and asks the user to confirm.

The INTERRUPT event carries a message from the agent explaining what it needs. Your UI surfaces this however makes sense — a modal, an inline prompt, a form. The user responds, you resume the run with their answer as a new user message.

The run resumes from exactly where it left off. The agent receives the user's answer and continues. No state is lost.

This pattern is what separates a toy agent from a production one. Users trust agents that ask before acting. We'll implement this in Exercise 3.
-->

---
layout: image
image: https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80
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

<!--
This is an important distinction that trips up developers new to AG-UI.

Backend tools are your traditional tool-calling setup: the agent decides to call a tool, your server executes it, the result goes back to the agent. The frontend observes this via TOOL_CALL_START and TOOL_CALL_END events but doesn't execute anything.

Frontend tools are different: they're defined in the browser and executed in the browser. The agent emits a tool call, AG-UI intercepts it client-side, runs your execute function locally, and sends the result back to the agent. No backend route needed.

The critical insight: the agent doesn't know or care where a tool runs. It just emits a tool call. AG-UI and your application code decide whether to handle it server-side or client-side.

This opens up powerful patterns: the agent can call renderChart and your browser mounts a chart component — no roundtrip to the server.
-->

---
layout: image
image: https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80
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

<!--
When you have existing backend tools — database queries, API calls, MCP server tools — you don't need to change any of that code to get visibility in the UI. You just subscribe to the tool lifecycle events.

The pattern shown here builds a live list of tool calls in the UI. Each call gets a card that shows its name and status. As the agent streams arguments, the card updates. When the call completes, the card resolves.

This is zero extra backend work. The events are emitted by the AG-UI framework automatically as the agent runs. You're just subscribing and rendering.

For MCP tools specifically, the tool name maps directly to the MCP tool name — so your UI can show "Searching GitHub…" or "Querying Postgres…" with no additional configuration.
-->

---
layout: image
image: https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1920&q=80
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

<!--
Frontend tools give the agent direct access to browser capabilities — showing dialogs, updating the DOM, reading form values, accessing local storage.

The tool definition looks identical to a backend tool: name, description, parameters. The only difference is the execute function, which runs in the browser. The AG-UI client intercepts the tool call, runs execute, and sends the JSON return value back to the agent as the tool result.

The confirmAction example here is a natural human-in-the-loop pattern: the agent decides it needs confirmation, calls the tool, and waits. Your execute function shows a dialog and returns whether the user confirmed. The agent receives that result and decides what to do next.

Because execute is just an async function, you can do anything the browser allows: mount components, call local APIs, read cookies — whatever you need.
-->

---
layout: image
image: https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80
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

<!--
Render tools are the most powerful frontend tool pattern. Instead of the agent just writing text, it actively mounts UI components.

Think about a financial assistant at Rabobank. Instead of describing a loan offer in text, the agent calls renderLoanCard with the offer details. Your execute function mounts a ProductCard component with those props. The user sees a rich, interactive card — not a wall of text.

The agent decides when and what to render based on context. The frontend just declares the available render tools. This is clean separation of concerns: the agent owns the logic, the frontend owns the presentation.

This is arguably the most exciting AG-UI pattern for product teams. It means designers can build components and agents can use them without any additional API design work.
-->

---
layout: image
image: https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1920&q=80
---

# Hands-on
## Let's build it

<!--
Theory is done. Now we build.

Open your laptops, make sure you've cloned the workshop repo and run npm install. The exercises are in the labs/mortgage directory.

We'll work through four exercises together. I'll demo each one first, then give you time to implement it. I'll be walking around to help. Don't hesitate to ask questions — that's what we're here for.
-->

---
layout: image
image: https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=1920&q=80
---

# What We'll Build

<div class="grid gap-4 mt-6" style="grid-template-columns: 1fr 1fr">
<div class="card" v-click>
  <span class="eyebrow">Exercise 1</span>
  <strong>Connect</strong> — stream text from an agent in real time
</div>
<div class="card" v-click>
  <span class="eyebrow">Exercise 2</span>
  <strong>Tools</strong> — display tool calls as they happen
</div>
<div class="card" v-click>
  <span class="eyebrow">Exercise 3</span>
  <strong>Human-in-the-loop</strong> — pause, confirm, resume
</div>
<div class="card" v-click>
  <span class="eyebrow">Exercise 4</span>
  <strong>State sync</strong> — persist across page reloads
</div>
</div>

<!--
Four exercises, roughly 80 minutes of hands-on time total. Each one builds on the last.

Exercise 1: Connect an HttpAgent, subscribe to events, stream text. This is your foundation — make sure this works before moving on.

Exercise 2: Add tool call visibility. You'll see the agent searching for mortgage rates and eligibility data in real time.

Exercise 3: Implement the human-in-the-loop interrupt flow. The agent will ask for confirmation before submitting a mortgage pre-approval.

Exercise 4: Add state sync so the mortgage conversation survives a page reload.

Each exercise has a README with step-by-step instructions and a solution branch if you get stuck. But try to solve it yourself first — the struggle is where the learning happens.
-->

---
layout: image
image: https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&w=1920&q=80
---

# Let's build something.

<p style="font-family: var(--font-mono); font-size: 0.9rem; letter-spacing: 0.1em; color: var(--taupe-light); margin-top: 1rem">
  AG-UI Workshop · Rabobank · 2026
</p>

<!--
You now have everything you need: a solid understanding of LLMs, tools, MCP, and the five AG-UI primitives. And four exercises to put it into practice.

One last thing before we start: if you finish all four exercises early, there's a bonus challenge in the repo — build your own render tool that mounts a mortgage comparison table. No instructions, just a blank file and a component to work with.

Good luck. Let's build.
-->
