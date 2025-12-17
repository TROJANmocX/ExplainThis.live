# ExplainThis.live

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue)
![Gemini API](https://img.shields.io/badge/AI-Gemini_Flash-orange)
![License](https://img.shields.io/badge/License-MIT-green)

A clarity engine for the modern internet.

![Application Screenshot](https://via.placeholder.com/1200x600/18181b/ffffff?text=ExplainThis.live+Interface)
*(Screenshot placeholder - replaces with actual application UI)*

## The Premise

We live in an age of information abundance and comprehension scarcity. Legal documents, research papers, and technical documentation are frequently written in a dialect best described as "Hostile Professional."

**ExplainThis.live** acts as a translation layer. It ingests complex text and outputs understanding, tailored to the reader's specific context—whether that requires the simplicity of a storybook or the brevity of an executive summary.

## Technical Architecture

This application acts as a conduit between user confusion and large language model reasoning.

| Component | Technology | Rationale |
|-----------|------------|-----------|
| **Framework** | Next.js 16 (App Router) | Server-side stability and dynamic rendering capabilities. |
| **Styling** | Tailwind CSS v4 | Semantic transparency; "glass" aesthetic without heavy runtime costs. |
| **Intelligence** | Gemini Flash API | High-throughput semantic processing with low latency. |
| **State** | React Hooks | Ephemeral, privacy-first state management. |

## Key Features

- [x] **Polymorphic Explanations**: Converts hostile text into 5 distinct comprehension levels (10yo, Beginner, Expert, Gossip, etc.).
- [x] **Perceived Latency Optimization**: Deterministic "thinking" heuristics bridge the gap between user expectation and API inference time.
- [x] **Stateless Privacy**: No database. No local storage. Input data is ephemeral by design.

## Quick Start

To inspect the mechanism locally:

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/explainthis.live.git

# 2. Enter diameter
cd explainthis.live

# 3. Install dependencies
npm install

# 4. Configure environment
# Create .env.local and add: GEMINI_API_KEY=your_key_here

# 5. Initialize engine
npm run dev
```

## Contributing

We welcome pull requests that increase clarity or reduce entropy. Please ensure all commits are devoid of emojis and adhere to the project's minimalist philosophy.

## License

MIT. You are free to fork this project to interpret your own codebases.
