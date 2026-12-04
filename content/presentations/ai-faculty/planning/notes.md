# Talk Planning Notes

## Session Overview

**Title:** Meeting an AI-Integrated World Through Informed Use of Language Models

**Blurb:**

> AI language models may seem like a black box, but their behavior follows patterns that anyone can learn to anticipate. This session explains how language models generate text, why that differs from looking up facts, and how prompt structure and supplemental context shape what they produce. We will then demonstrate practical uses for teaching, learning, and professional work.

**Goals:** _TODO: locate these (check email)._

### Success Criteria

- The audience walks away feeling like LLMs are no longer a black box.
- The audience feels empowered to use AI in their professional and teaching work.

### Audience

- Higher education faculty, plus some administrators.
- Broad mix: nurses, administrators, English teachers, etc., with some engineers.
- Some sentiment that the audience has heard enough "shallow" tips on interacting with chatbots.
- Approach: treat them as capable adults who can handle the technical aspects. If first-year students can follow this material, non-technical instructors can too.

---

## Outline

1. Explain how LLMs predict words, and how this differs from looking up facts.
2. Show why certain prompting techniques produce certain types of results.
3. Demo practical use cases for professionals and learners.
4. Close with the broader AI landscape and trends, including how it is changing industry practices.

---

## Content Notes by Section

### 1. How LLMs Generate Text (vs. Looking Up Facts)

**Scope note:** Not covering attention mechanisms. The talk assumes a simple, naive prediction mechanism; state explicitly that real models are more sophisticated than this.

**Not a database**

- Models were not programmed; this is machine learning, not an expert system.
- Training data example: Reddit toaster forum.

**Prediction mechanics**

- Temperature and determinism.
- Semantic vector encoding: `V("king") - V("man") + V("woman") ≈ V("queen")`

**What influences a response** — create an Excalidraw diagram framed as the model's "thought":

> "Based on what I've seen in the training text (pre-training), social manners I've been taught (post-training), provided context, my system prompt, custom prompt, the existing conversation, and temperature... pick the next word."

/*Show my actual system prompt - put it as copy/paste text if they'd like to use it

> You are assisting an experienced software developer who both practices and works to develop courses and curriculum for higher education. Do not self-anthropomorphize, except in cases where language would be awkward without it. Limit speculation to those cases where you are instructed to do so. Avoid the following phrases: "red herring", "worth noting", "fair..." as an opener.

**Reasoning models**

- "Reasoning" uses a predictive scratchpad to produce intermediate results not shown to the user.
- The underlying predictive nature is unchanged.

#### Interpretability: Compressed Representations

- Models cannot fit all of their training data, so concepts must overlap.
- Analogy: JPEG compression leaving blurry artifacts. Show pixelation as a visual reference.
- Result: encoded concepts are not orthogonal; in a reduced-dimension space the model has to treat some input as "both this and that."
- Reference: [Toy Models of Superposition](https://transformer-circuits.pub/2022/toy_model/index.html)
- Demo idea: devise a prompt that shows this effect using the zero-temperature small model.
- Point out that the model is still generating tokens, not necessarily recalling text verbatim.
- Tool use mitigates much of this, but assuming non-cited information is correct remains a pitfall.

#### Limits and Failure Patterns

**"Capabilities gaslighting"**

- The model does not know how well it is doing.
- It may perform well on most things, then terribly on one task.
- Contrast: most humans have consistent error patterns and are not suddenly bad at a task.

**Language as proxy**

- Humans use language to think, but not exclusively; other systems are involved (emotions, spatial sense, etc.).
- Training on language captures these only as latent (hidden) information. The model does not directly experience the world.
- Multimodal models using vision are becoming more capable, but using text as a translation layer where possible can improve output.
  - Example: Markdown captures hierarchy syntactically, where a document would use visual cues (color, size, spacing).
- Demo (temperature zero, small model): _"What is the fifth letter of the fourth word in this sentence?"_
- How newer models work around this: they write and run a small script when a problem has a deterministic component (math, logical reasoning).

### 2. Prompting Techniques

I usually use Claude for this, but everyone at Ivy has access to copilot, so this is the best option: https://copilot.cloud.microsoft/

Open with privacy note: "Everything you include in context goes to the provider. Not just the stuff you type in the textbox! Don't include any information that could violate privacy policies!!!"

_No dedicated notes yet._ Related material from other sections:

- Response-influences diagram (Section 1)
- Markdown as a text translation layer (Section 1, Language as proxy)
- Tool use as mitigation for unreliable recall (Section 1, Interpretability)

### 3. Practical Demos

**Guiding principle:** The goal is not to teach any particular tool, since tools change quickly. The goal is to show strategies for working with agents effectively.

**Tooling constraint**

- The presenter's own stack is developer-oriented (Claude in terminal, Cursor with agent pane, etc.).
- Engineers in the audience will appreciate this, but most will not be able to follow it. Need friendly equivalents for:
  - Writing regular or markdown text alongside an agent: building lessons or assignments, converting formats, etc.
  - Giving access to a set of files as a temporary knowledge base (Claude Desktop?)
- When introducing the concept of a harness, use Claude Desktop rather than Claude Code (need to download it).

**Permissions and risk** (fits naturally with the harness demo)

- What can go wrong: disclosure of secrets or protected information.

**Skills** (undecided whether to include)

- Example skill: "Put this image into my notes and add alt text."

**Examples of vibe-coded learning tools**

- King Arthur's family tree from Tennyson's _Idylls of the King_ (need to find this)
- Wi-Fi spectrum visualizer
- Animated Turing machine
- Rubrics
- Case study ideas
- Adding events to Google Calendar
  - Currently more of a personal productivity gain, since most Ivy Tech staff lack Copilot integration in Outlook; worth keeping an eye on.

### 4. Landscape and Trends

_Conditional: include if covering "what should I expect in my field?"_

- Case study: software.
  - Hosted frontier LLMs are being used by other software (agents) to build software.
  - This positive feedback loop has accelerated the pace of development.
  - In other fields, adoption has been much more linear.
- Why it matters to a general audience: everyone depends on software, so technological acceleration affects everyone, even indirectly.

---

## Open Items

Where to put note on sensitive information? Should relate to the idea that _everything you send to an AI model goes to the cloud provider - it does not run on your machine_.

- [ ] Decide whether to include the trends section
  - No; not enough time to justify value
- [ ] Decide whether to cover AI skills
  - Need to look into what this is like for non-tech user tools
- [ ] Create Excalidraw diagram of response influences
- [ ] Develop a concept-overlap prompting example on the zero-temperature model
- [ ] Prepare JPEG pixelation visual
- [ ] Find the King Arthur family tree tool
- [ ] Choose non-technical tool equivalents for demos
- [ ] Download and set up Claude Desktop
- [ ] Fill in Section 2 (prompting techniques)

## Prompts

"Show me how to write a basic Hello World program in five different programming languages. This is meant to demonstrate differences in syntax between languages for new college students."

- This demo shows how some models do better than others (Copilot sucks at this task and can't display code well - Claude does great.)
