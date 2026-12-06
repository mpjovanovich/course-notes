# Preliminary Outline

Based on [notes.md](notes.md). **Reuse** points to existing INFM109 content; **New** still needs to be made.

Practical note: I'll be using presentation mode, which treats every h1 or h2, along with its children, as a "slide". Slides can be as long as they need to, but it's useful to keep most of them fitting on screen.

Present from my teaching VM - this will be guaranteed to be up in the state that I need it, and I have access to my drawing tools. I'll need to VPN into it though.

## 1. How LLMs Generate Text

### Prediction, not lookup

- Models learn patterns from data; nobody programs in the answers.
  - **Reuse:** [What is AI? > Classical vs Modern AI](../../../INFM109/what_is_ai.md#classical-vs-modern-ai-a-paradigm-shift)
- An LLM predicts the next word. It does not retrieve stored facts.
  - **Reuse:** [Large Language Models > LLMs Are Not Databases](../../../INFM109/large_language_models.md#llms-are-not-databases)
  - **New:** Reddit microwave forum example (see image)
- The same prompt can produce different responses.
  - **New:** temperature and determinism
- Words are represented by meaning.
  - **New:** king/queen vector example

### What influences a response

- Model selection (straighforward note showing that in some interfaces like Claude you can select the model that you want)
- Training: [Pre-training](../../../INFM109/large_language_models.md#pre-training) and [Post-training](../../../INFM109/large_language_models.md#post-training-fine-tuning)
- Instructions and conversation: [The System Prompt](../../../INFM109/large_language_models.md#the-system-prompt) and [Context Window](../../../INFM109/large_language_models.md#context-window) (skip the model size table)
- **New:** Excalidraw diagram that ties these together
- **New:** reasoning models use a scratchpad, but are still predicting

### Why they fail

- **New:** compressed concepts overlap (JPEG visual, small-model demo)
- **New:** uneven capabilities; the model does not know how well it is doing
- **New:** language as a proxy for experience (fifth-letter demo)
- **New:** how tool use and scripts work around some of these limits

## 2. Prompting Techniques

Demo in [Copilot](https://copilot.cloud.microsoft/), since everyone at Ivy Tech has access.

Maybe... Copilot kind of sucks for most of these.

- Open with the privacy note: everything in context goes to the provider.
  - **Reuse:** [Embedded AI > Best Practices for Tool Use](../../../INFM109/embedded_ai.md#best-practices-for-tool-use) (Privacy Protection)
- The model only has its training and what you give it.
  - **Reuse:** [Prompting and Context > Context](../../../INFM109/prompting_and_context.md#context-what-the-model-can-and-cant-know)
- Techniques, each explained by how prediction works:

| Technique                                                                                                  | Why it works                                              |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| [Start a new chat](../../../INFM109/prompting_and_context.md#start-a-new-chat-for-new-tasks)               | Removes unrelated text that would influence the next word |
| [Set the role or context](../../../INFM109/prompting_and_context.md#set-the-role-or-context)               | Moves the response away from the "average user" default   |
| [Specify the output format](../../../INFM109/prompting_and_context.md#specify-the-output-format)           | Narrows what a likely response looks like                 |
| [Use examples](../../../INFM109/prompting_and_context.md#use-examples)                                     | Gives the model a pattern to continue                     |
| [Request step-by-step reasoning](../../../INFM109/prompting_and_context.md#request-step-by-step-reasoning) | Intermediate results become context for the answer        |
| [Break large tasks into pieces](../../../INFM109/prompting_and_context.md#break-large-tasks-into-pieces)   | Catches a wrong assumption before the model builds on it  |

- **New:** Markdown as a way to give the model structure it can read as text

## 3. Practical Demos

Note that the purpose of this is not to provide recipes; the technologies are changing so rapidly that things might look completely different in a year. Providers will often provide templates like "lesson planning" (which is available in Copilot). I'd advise not being reliant on any of the provider's templates. Once you understand the fundamentals there's much more speed and flexibility if you develop your own workflow.

The purpose is to provide inspiration and show what's currently possible.

### Working with files and tools

- **New:** use a set of files as a temporary knowledge base for planning and iteration
  - Claude project - prefer Copilot equivalent if possible
  - Have the files ready, have the prompts ready
- **New:** build a lesson or assignment alongside an agent
  - Building a syllabus based on an assignment
- A harness lets the model act on files, with permission.
  - **Reuse:** [Embedded AI > Computer Access and Tool Integration](../../../INFM109/embedded_ai.md#computer-access-and-tool-integration) (folder-creation demo)
  - **New:** redo the demo in Claude Desktop instead of Claude Code
  - Note that this functionality is already present or is coming to most office productivity software

### Rich Interactive Learning Devices

- "Rich Interactive Learning Devices"
  - [x] King Arthur family tree (images folder)
    - Exact prompt: "Please determine an appropriate way, based on your capabilities, to show the family tree showing King Arthur's purported lineage as it is described by Tennyson."
    - Note: it goofed this up the first time; put a parent under a child and added a relative that didn't belong in the tree, inconsistent titles. It's still somewhat inconsistent - always double check.
  - It's now feasible to create content that would have previously taken a designer or a software team. I use this to create self-contained html applications.
  - [x] [Wi-Fi spectrum visualizer](../demos/wifi-interference.html)
  - [x] [Animated Turing machine](../demos/turing-machine.html)
    - Include image that I was teaching from prior to this - the scanned page from the book. This shows the drastic contrast ("old" vs "new").

### Quick teaching uses

- **New:** rubrics and case study ideas

## 4. Close

- Use AI to support thinking, not replace it.
  - **Reuse:** [Professional Impact of AI > AI in a Learning Setting](../../../INFM109/professional_impact_of_ai.md#ai-in-a-learning-setting)
- Return to the opening idea: knowing how the model predicts helps you decide how to use it and when to check it.

The trends section is left out, per the decision in the notes.
