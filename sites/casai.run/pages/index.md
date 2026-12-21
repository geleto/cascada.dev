---
layout: layouts/base.njk
templateEngineOverride: njk,md
title: Casai - AI orchestration for JavaScript and TypeScript
home: true
simpleMatrix: true
description: Build AI workflows in JavaScript and TypeScript. Run independent steps concurrently, stream results between agents and process audio in the browser or Node.js.
---
<section class="hero" aria-labelledby="hero-title">
<div class="container">

# Casai {id="hero-title"}

**AI orchestration<br class="desktop-break"> for JavaScript and TypeScript**
{.tagline}

<div class="home-actions"><a class="home-button" href="#get-started">Get started <span aria-hidden="true">↓</span></a></div>

**Casai is in active development.** APIs and syntax may change. [Feedback](https://github.com/geleto/casai/issues) and contributions are welcome.
{.development-note}

</div>
</section>

<section class="why" aria-labelledby="why-title">
<div class="container">

## Why Casai? {id="why-title"}

<div class="why-copy">

**AI agents spend much of their time waiting** for models, tools and APIs. Casai runs independent calls concurrently, even when you write them one after another.

Define agents and tools in JavaScript or TypeScript. Write your workflow in [CascadaScript](https://cascada.dev/cascada-script/) using familiar loops and conditions, without `async` or `await`. [See a workflow in action ↓](#concurrency)

</div>
</div>
</section>

<section id="orchestration" class="feature" aria-labelledby="orchestration-title">
<div class="container feature-grid">
<div class="feature-copy">

## Write the workflow.<br> Let Cascada handle the concurrency. {id="orchestration-title"}

Define components in JavaScript or TypeScript. Combine them with your own APIs and libraries in [CascadaScript](https://cascada.dev/cascada-script/).
{.lead}

Graph and state-machine frameworks already make you learn a new language - just one where loops, conditionals, state, and fan-out are wired up through verbose API calls. [CascadaScript](https://cascada.dev/cascada-script/) gives you real, familiar code instead.

The example is plain sequential code. Specs, reviews and price don’t depend on each other, so [Cascada](https://cascada.dev), the runtime behind [CascadaScript](https://cascada.dev/cascada-script/), fetches them concurrently. The summary starts as soon as all three are ready.

</div>
<figure class="code-panel">
<figcaption><span><a href="https://cascada.dev/cascada-script/">CascadaScript</a> · product summary</span><button class="copy-button" type="button" aria-label="Copy product summary example" hidden>Copy</button></figcaption>

```cascada {tabindex="0" aria-label="Product summary example" data-language="cascada"}
// The runtime runs these independent lookups concurrently.
var specs = fetchSpecs(product)
var reviews = fetchReviews(product)
var price = fetchPrice(product)

// Summarizing starts as soon as all three results are ready.
return summarizeProduct({
  product: product,
  specs: specs,
  reviews: reviews,
  price: price
}).output
```

</figure>
</div>
</section>

<section id="components" class="feature feature-tinted" aria-labelledby="components-title">
<div class="container">
<div class="feature-copy component-intro">

## Many components. Different capabilities.<br> One consistent interface. {id="components-title"}

Configure once. Call with new inputs. Reuse across workflows.
{.lead}

Use AI agents, templates, scripts and your own functions through one familiar interface. A template, script or function can turn your data into the prompts and inputs each component needs.

Choose from the [providers supported by the Vercel AI SDK](https://ai-sdk.dev/providers/ai-sdk-providers). Share models, tools and defaults with [`Config`](/documentation/reference/config/#component-factories), then customize each component. Keep inputs and returned values compatible, and you can swap an implementation without rewriting the workflow.

</div>
{{ casaiSimpleMatrix | safe }}
</div>
</section>

<section id="tools" class="feature" aria-labelledby="tools-title">
<div class="container feature-grid">
<div class="feature-copy">

## Turn almost any component into a tool {id="tools-title"}

Let an agent delegate work to other agents, templates, scripts, functions, and more.
{.lead}

Add [`.asTool`](/documentation/reference/llmagent_withtemplate_astool/#component-factories), describe its task and declare its arguments with [`inputSchema`](/documentation/reference/llmagent_withtemplate_astool/?options=withTemplate%2CasTool&view=config#property-inputSchema). A [template](https://cascada.dev/cascada-template/), script or function turns those arguments into the prompt or other input the component needs. It remains callable directly from your code.

Here, a research agent calls a page summarizer and receives a short summary, keeping the full page text out of its conversation.

Use these tools alongside [AI SDK tools](https://ai-sdk.dev/docs/ai-sdk-core/tools-and-tool-calling) and [MCP tools](https://ai-sdk.dev/docs/ai-sdk-core/mcp-tools) in [`LLMAgent`](/documentation/reference/llmagent/#component-factories), [`Template`](/documentation/reference/template/#component-factories), [`Script`](/documentation/reference/script/#component-factories), [`Function`](/documentation/reference/function/#component-factories) and [`VoiceAgentBackend`](/documentation/reference/voiceagentbackend/#component-factories), or while preparing another component's inputs.

[Explore components and tools →](/documentation/reference/)

</div>

{% codeExample "page-summary.ts", "TypeScript · an agent with a summary tool", "Agent with a reusable page summary tool", "page-summary-code" %}

</div>
</section>

<section id="streaming" class="feature feature-tinted feature-reversed" aria-labelledby="streaming-title">
<div class="container feature-grid">
<div class="feature-copy">

## Start sooner.<br> Use results as they arrive. {id="streaming-title"}

Streaming lets the next step start before the current one finishes.
{.lead}

Turn meeting notes into a checklist. Show the first task while the agent writes the rest.

One request gives you both [live updates](/documentation/reference/llmagent_asstream/#component-factories) and the finished checklist.

People can read an answer or [listen to it](/documentation/reference/#guide-streaming-speech) while the agent is still writing.

**In development**<br>
[Stream a report section by section](/documentation/reference/#guide-streaming-through-templates-and-scripts). Readers can start with the introduction while agents finish the rest.

[Explore streaming →](/documentation/reference/#guide-streaming)

</div>

{% codeExample "stream-tasks.ts", "TypeScript · stream action items", "Stream action items from meeting notes", "stream-tasks-code" %}

</div>
</section>

<section id="concurrency" class="feature" aria-labelledby="concurrency-title">
<div class="container feature-grid">
<div class="feature-copy">

## Combine streaming<br> and concurrency. {id="concurrency-title"}

A regular `for` loop in [CascadaScript](https://cascada.dev/cascada-script/) can process a stream. Independent iterations run concurrently.
{.lead}

<div class="workflow-explanation">

1. ### Start with the first suggestion

   An agent recommends four headphone models. Your app starts looking up the first one while the agent is still suggesting the others.

2. ### Fetch details and summarize

   Your APIs fetch specs, reviews and prices concurrently across products. A second agent starts each summary as soon as its own inputs are ready.

3. ### Keep the original order

   The fourth summary can finish first. It still appears fourth in the comparison.
{.workflow-steps}

</div>

The animation shows the timing. Open the code tabs to see where your product APIs fit in.
{.example-note}

</div>
<div class="example-tabs casai-examples">
<div class="example-tablist" role="tablist" aria-label="Headphones workflow example" hidden>
<button id="workflow-tab" class="example-tab" type="button" role="tab" aria-controls="workflow-panel" aria-selected="true">Workflow</button>
<button id="script-tab" class="example-tab" type="button" role="tab" aria-controls="script-panel" aria-selected="false" tabindex="-1">CascadaScript</button>
<button id="components-tab" class="example-tab" type="button" role="tab" aria-controls="components-panel" aria-selected="false" tabindex="-1">Components</button>
</div>
<div id="workflow-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="workflow-tab" tabindex="0">
<figure class="animation-panel">
<iframe id="casai-demo" src="/demos/headphones-workflow.html?embedded=1" title="Headphones workflow: concurrent processing with results in the original order" loading="lazy" height="560"></iframe>
</figure>
</div>
<div id="script-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="script-tab" tabindex="0" hidden>

{% codeExample "headphones.cas", "CascadaScript · headphones.cas", "Headphones orchestration example", "headphones-code" %}

</div>
<div id="components-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="components-tab" tabindex="0" hidden>

{% codeExample "headphones.ts", "TypeScript · headphones.ts", "Casai components example", "casai-components-code" %}

</div>
</div>
</div>
</section>

<section id="media" class="feature feature-tinted feature-reversed" aria-labelledby="media-title">
<div class="container feature-grid">
<div class="feature-copy">

## Audio, images and video.<br> In the browser and Node.js. {id="media-title"}

Stream audio as you record. [Transcribe speech](/documentation/reference/#guide-streaming-transcription) or [translate it](/documentation/reference/#guide-translator) on the fly.
{.lead}

[Talk to an agent](/documentation/reference/#guide-browser-voice-sessions) in real time. Or combine models so one can [read the first sentence aloud](/documentation/reference/#guide-streaming-speech) while another writes the next.

Casai handles [audio conversion](/documentation/reference/#guide-recorded-audio-and-optional-codecs) when needed. To transcribe a video, your browser can send just the audio.

Ask an agent about a [photo or screenshot](/documentation/reference/#guide-images-and-files-in-llmagent-messages). [Create and edit images](/documentation/reference/#guide-imagegenerator) by describing what you want.

**In development**<br>
[Casai’s own browser client for voice chat](/documentation/reference/#guide-browser-voice-sessions-planned) and [video generation from text and images](/documentation/reference/#guide-video-generation-planned).

[Explore media →](/documentation/reference/#guide-media)

</div>
<div class="example-tabs casai-examples">
<div class="example-tablist" role="tablist" aria-label="Media examples" hidden>
<button id="captions-tab" class="example-tab" type="button" role="tab" aria-controls="captions-panel" aria-selected="true">Live captions</button>
<button id="video-tab" class="example-tab" type="button" role="tab" aria-controls="video-panel" aria-selected="false" tabindex="-1">Video to text</button>
<button id="summary-tab" class="example-tab" type="button" role="tab" aria-controls="summary-panel" aria-selected="false" tabindex="-1">Spoken summary</button>
</div>
<div id="captions-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="captions-tab" tabindex="0">

{% codeExample "live-captions.ts", "TypeScript · stream audio from the browser", "Show live captions from a browser recording", "live-captions-code" %}

</div>
<div id="video-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="video-tab" tabindex="0" hidden>

{% codeExample "transcribe-video.ts", "TypeScript · extract audio in the browser", "Transcribe the audio from a video in the browser", "transcribe-video-code" %}

</div>
<div id="summary-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="summary-tab" tabindex="0" hidden>

{% codeExample "spoken-summary.ts", "TypeScript · use a streaming speech model", "Turn a recording into a spoken summary", "spoken-summary-code" %}

</div>
</div>
</div>
</section>

<section id="get-started" class="feature" aria-labelledby="start-title">
<div class="container feature-grid">
<div class="feature-copy">

## Build your first workflow. {id="start-title"}

Start with one component. Add the next when you need it.
{.lead}

Install Casai and a model provider. This example uses [OpenAI](https://ai-sdk.dev/providers/ai-sdk-providers/openai); set `OPENAI_API_KEY` in your environment before running it.

<figure class="code-panel install-command">
<figcaption><span>Install</span><button class="copy-button" type="button" aria-label="Copy Casai install command" hidden>Copy</button></figcaption>

```sh {tabindex="0" aria-label="Install Casai and the OpenAI provider"}
npm install casai ai@7 zod@4
npm install @ai-sdk/openai@4
```

</figure>

This component turns a document into a one-sentence summary. Reuse it in [CascadaScript](https://cascada.dev/cascada-script/), combine it with your APIs, or expose it as a tool.

<div class="home-actions"><a class="home-button" href="/documentation/reference/#guide-first-workflow">Continue in the documentation <span aria-hidden="true">↗</span></a></div>

</div>

{% codeExample "casai-start.ts", "TypeScript · your first component", "Casai getting started example" %}

</div>
</section>
