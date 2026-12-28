export const title = 'Durable Execution for AI Agents in TypeScript and Next.js: Crash-Resistant Harnesses with Inngest (2026)'
export const excerpt = 'Long-running agents die when the process restarts. This production guide shows how to wrap model calls and tool calls in durable steps with Inngest so TypeScript and Next.js agents resume exactly where they left off, with human approval gates, idempotent tools, and clean recovery.'
export const date = '2026-12-27'
export const readTime = '16 min read'
export const category = 'AI & Full-Stack'
export const author = 'Mussawar Hayat'
export const keywords = [
  'durable execution AI agents TypeScript',
  'Inngest durable agents Next.js',
  'crash-resistant agent harness',
  'step.run agent loop',
  'AI agent retry checkpointing',
  'production AI agents durable workflows',
  'human in the loop agents Inngest',
  'Temporal vs Inngest agents',
  'agent tool call idempotency',
  'long-running agent reliability 2026',
]
export const content = `<div class="intro-section"><h2>Why Durable Execution Is Now Table Stakes for Production Agents</h2><p class="lead-paragraph">The dominant signal on X this week is simple: the model is no longer the bottleneck. Teams are discovering that agents fail when the process dies, a deploy lands, a tool times out, or a human approval is needed hours later. Without durable execution, every restart throws away completed model calls and tool results and forces the agent to start over.</p><p>Durable execution solves this by checkpointing every meaningful step. When the worker crashes or is replaced, the agent resumes from the last successful step instead of re-executing finished work. For TypeScript and Next.js teams this is practical with Inngest’s step model; Temporal provides a heavier, enterprise-grade alternative.</p><div class="key-highlights"><h3>What you will build</h3><ul><li>An agent loop where every model call and tool call is a durable step</li><li>Automatic retries that never re-run completed steps</li><li>Human approval gates that can wait hours or days without holding a worker</li><li>Idempotent tools so side effects are safe to retry</li><li>Next.js App Router integration and production guardrails</li><li>Clear comparison with Temporal for when you need a dedicated cluster</li></ul></div></div><div class="technical-section"><h2>1. The problem durable execution solves</h2><p>A typical agent is a loop: call the model → decide to use tools → execute tools → feed results back → repeat. If the Node process dies on the sixth tool call, a naïve implementation restarts the entire loop. You pay again for the first five model calls, re-execute tools that may have already mutated external systems, and lose any intermediate reasoning.</p><p>Durable execution changes the contract:</p><ul><li>Each model call and each tool call becomes a named step.</li><li>Completed steps return their saved result on resume.</li><li>Only the failed step is retried.</li><li>The agent can wait for external events (approvals, webhooks) without consuming compute.</li></ul><p>This is the difference between a demo that works in a terminal and a system that survives production traffic, deploys, and human review cycles. Official Inngest documentation describes the model precisely: “A durable agent keeps its progress when anything goes wrong. Each call runs as a step. Inngest saves every completed step, retries only the step that failed, and resumes the agent after a crash, a deploy, or a wait of days.”</p></div><div class="onpage-section"><h2>2. Core pattern: step-level checkpointing</h2><p>Install the SDK and create a client:</p><pre><code>npm install inngest
# lib/inngest.ts
import { Inngest } from 'inngest';

export const inngest = new Inngest({ id: 'my-nextjs-app' });</code></pre><p>Then define an agent function. The critical rule is that every non-deterministic or side-effecting operation lives inside <code>step.run()</code>:</p><pre><code>// lib/inngest/agents.ts
import Anthropic from '@anthropic-ai/sdk';
import { inngest } from '../inngest';

const anthropic = new Anthropic();

export const codingAgent = inngest.createFunction(
  { id: 'coding-agent', triggers: { event: 'agent/task.started' } },
  async ({ event, step }) => {
    const messages = [
      { role: 'user' as const, content: event.data.task },
    ];

    for (let i = 0; i < 12; i++) {
      const response = await step.run(\`think-\${i}\`, async () => {
        return anthropic.messages.create({
          model: 'claude-sonnet-4-5-20250929',
          max_tokens: 4096,
          system: 'You are a careful coding agent. Use tools only when necessary.',
          messages,
          tools: event.data.tools, // your tool definitions
        });
      });

      const toolUses = response.content.filter((b) => b.type === 'tool_use');

      if (toolUses.length === 0) {
        const text = response.content.find((b) => b.type === 'text');
        return { answer: text?.text ?? '', iterations: i + 1 };
      }

      messages.push({ role: 'assistant', content: response.content });

      const results = [];
      for (const call of toolUses) {
        const output = await step.run(\`tool-\${call.name}-\${i}\`, async () => {
          return executeTool(call.name, call.input, event.data.context);
        });
        results.push({
          type: 'tool_result' as const,
          tool_use_id: call.id,
          content: output,
        });
      }

      messages.push({ role: 'user', content: results });
    }

    return { answer: 'Iteration limit reached', iterations: 12 };
  }
);

async function executeTool(name: string, input: unknown, context: unknown) {
  // Implement your tools here. Keep them pure or idempotent.
  // Example: read file, run tests, call an internal API.
  switch (name) {
    case 'read_file':
      // safe read
      return 'file contents';
    default:
      throw new Error(\`Unknown tool: \${name}\`);
  }
}</code></pre><p>When the function resumes, Inngest re-enters your code and returns the previously saved result for every completed <code>step.run()</code>. The model sees the same tool results it saw before the crash, so the trajectory continues correctly. Keep random values, current time, and external calls inside steps so replay is deterministic.</p></div><div class="content-strategy-section"><h2>3. Human approval gates that cost nothing while waiting</h2><p>Some tools must not run autonomously. Use <code>step.waitForEvent()</code> to pause until a matching event arrives:</p><pre><code>const approval = await step.waitForEvent('wait-for-approval', {
  event: 'agent/approval.response',
  if: 'async.data.approvalId == event.data.approvalId',
  timeout: '24h',
});

if (!approval?.data.approved) {
  return { status: approval ? 'rejected' : 'timed_out' };
}

// Continue with the approved action as a new step
const result = await step.run('execute-approved-action', async () => {
  return performPrivilegedAction(approval.data.payload);
});</code></pre><p>While waiting, the run holds no worker and no connection. Your Next.js app simply sends the approval event when a reviewer clicks a button. Always handle the three outcomes: approved, rejected, and timeout. This pattern is documented in Inngest’s human-in-the-loop guide for durable agents.</p></div><div class="local-seo-section"><h2>4. Next.js App Router integration</h2><p>Serve the functions from a Route Handler:</p><pre><code>// app/api/inngest/route.ts
import { serve } from 'inngest/next';
import { inngest } from '@/lib/inngest';
import { codingAgent } from '@/lib/inngest/agents';

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [codingAgent],
});</code></pre><p>Trigger a run from another Route Handler or Server Action after authentication and rate limiting:</p><pre><code>// app/api/agents/start/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { inngest } from '@/lib/inngest';

const Body = z.object({
  task: z.string().min(10).max(2000),
  projectId: z.string().uuid(),
});

export async function POST(req: Request) {
  // Require session + ownership check in production
  const json = await req.json();
  const { task, projectId } = Body.parse(json);

  await inngest.send({
    name: 'agent/task.started',
    data: { task, projectId, tools: [] }, // attach allowed tools
  });

  return NextResponse.json({ status: 'queued' });
}</code></pre><p>Store run metadata (Inngest run ID, status, cost estimate) in Postgres via Prisma so a dashboard can show progress without polling the agent itself.</p></div><div class="analytics-section"><h2>5. Security and production guardrails</h2><ul><li><strong>Least-privilege tools</strong> — never give the agent a generic “execute arbitrary shell” tool. Expose narrow, purpose-built tools with allowlisted paths and commands.</li><li><strong>Idempotency</strong> — any tool that writes (database, email, payment, file) must accept an idempotency key derived from the step ID or a caller-supplied key so retries do not double-apply side effects.</li><li><strong>Secrets</strong> — inject credentials only inside the tool implementation that needs them. Do not place API keys in the prompt or in step results that get logged.</li><li><strong>Sandbox for code execution</strong> — if the agent writes and runs code, execute that step inside an isolated environment (Inngest Sandboxes or your own container). Pause the sandbox during long waits so you do not pay for idle compute.</li><li><strong>Iteration and token budgets</strong> — hard-cap the loop. Track token usage inside steps and stop early if the budget is exhausted.</li><li><strong>Failure handlers</strong> — use the function’s <code>onFailure</code> option to notify operators or clean up partial work when all retries are exhausted.</li><li><strong>Observability</strong> — named steps appear automatically in Inngest traces. Add your own structured logging for tool arguments (hashed) and results.</li></ul><p>These controls belong in the harness, not only in the model’s system prompt. A prompt can be ignored; a step that never receives the dangerous tool cannot be abused.</p></div><div class="performance-section"><h2>6. Performance and cost notes</h2><ul><li>Completed steps are never re-executed, so a crash on step 15 does not re-bill the first 14 model calls.</li><li>Waits are free. A 12-hour approval pause consumes no worker time.</li><li>Keep step payloads small. Large tool results should return references (file IDs, S3 keys) rather than full content when possible.</li><li>Prune conversation history inside a step when the context window grows; store the summary as the next step’s input.</li><li>Use concurrency and throttle controls on the function definition to protect downstream APIs and databases.</li></ul></div><div class="use-cases-section"><h2>7. When to choose Temporal instead</h2><p>Inngest is the lowest-friction choice for most Next.js and TypeScript teams: event-driven, serverless-friendly, and requires no separate workers. Choose Temporal when you need:</p><ul><li>A dedicated, polyglot cluster that already serves other languages</li><li>Strict workflow determinism guarantees across very long-lived processes</li><li>The Temporal Agent Kit (early access) that wraps existing agent SDKs (OpenAI Agents SDK, etc.) as durable workflows</li><li>Enterprise operational tooling and multi-region replication</li></ul><p>Both systems share the same mental model: memoize completed work and replay from the journal. The difference is operational surface area. Start with Inngest for most product teams; move specific high-value agent workflows to Temporal only when the operational investment is justified.</p></div><div class="performance-section"><h2>8. Common mistakes</h2><ul><li>Putting non-deterministic code (Date.now(), Math.random(), external fetches) outside <code>step.run()</code>, so replay produces different decisions.</li><li>Using the same step ID for different logical work, causing incorrect memoization.</li><li>Making tools non-idempotent, so a retry after a partial success creates duplicate side effects.</li><li>Holding large conversation histories in memory instead of rebuilding them from step results.</li><li>Forgetting to set iteration and token limits, allowing a confused model to loop until budget exhaustion.</li><li>Treating the agent as a single long HTTP request instead of an asynchronous durable function.</li></ul></div><div class="faq-section"><h2>9. FAQ</h2><div class="faq-item"><h3>Do I still need a session harness or feature list?</h3><p>Yes for multi-session coding work. Durable execution protects a single run. The Anthropic-style initializer + progress-file pattern protects across fresh context windows. Use both: durable steps inside each session, and on-disk handoff between sessions.</p></div><div class="faq-item"><h3>Can I use the Vercel AI SDK or OpenAI Agents SDK inside steps?</h3><p>Yes. Wrap any model call in <code>step.run()</code> (or use Inngest’s <code>step.ai.wrap</code> helpers where available). The outer durable function provides the checkpointing regardless of which SDK you use inside the step.</p></div><div class="faq-item"><h3>What happens if a tool call succeeds but the step result is not saved?</h3><p>The tool may have performed a side effect. This is why tools must be idempotent. On retry the same step runs again; the tool must detect that the work was already done and return the previous result.</p></div><div class="faq-item"><h3>How do I cancel a runaway agent?</h3><p>Use Inngest’s cancellation events or the dashboard. You can also define <code>cancelOn</code> rules that listen for a specific event (for example, “user cancelled task”) and stop the run cleanly.</p></div></div><div class="conclusion-section"><h2>10. Summary</h2><p>Durable execution turns fragile agent loops into systems that survive process death, deploys, and human review. By placing every model call and tool call inside a named, checkpointed step, you eliminate wasted re-execution and make retries safe. Inngest gives TypeScript and Next.js teams this capability with minimal operational overhead; Temporal is the alternative when you already run a dedicated workflow cluster or need its Agent Kit.</p><div class="final-takeaway"><h3>Key takeaway</h3><p><em>The model decides. The harness remembers. Checkpoint every step so a crash never forces the agent to start over.</em></p></div><hr><div class="cta-section"><h3>Need durable agent infrastructure on a Next.js / TypeScript stack?</h3><p>I design crash-resistant agent loops, approval gates, MCP servers, and evaluation pipelines for teams moving from demos to production. <a href="/contact" style="color: #39FF14;">Get in touch</a> or explore <a href="/services" style="color: #39FF14;">full-stack and AI development services</a>.</p><p>Related reading: <a href="/blog/long-running-ai-agent-harness-typescript-nextjs-2026">Build a Production Long-Running AI Agent Harness</a> and <a href="/blog/coding-agent-evals-typescript-nextjs-production-2026">Production Evals for Coding Agents</a>.</p></div></div>`
export const seoTitle = "Durable Execution for AI Agents: Next.js and Inngest"
export const sources = [
  { title: "Inngest documentation", url: 'https://www.inngest.com/docs' },
  { title: "Inngest docs: Steps and primitives", url: 'https://www.inngest.com/docs/durable-execution/primitives' },
]
