# DailyClaw

A personal AI memory hub that helps you capture, organize, and create content from your daily life. DailyClaw combines long-term and short-term memory to understand your life journey, and helps you transform your memories into compelling content.

## Features

### 1. Memory Management
- **Smart Ingestion**: Automatically capture text, voice, and other inputs
- **Memory Processing**: AI-powered organization and categorization
- **Memory Retrieval**: Natural language search and timeline views
- **Memory Visualization**: Understand patterns and connections in your life

### 2. Content Creation
- **Blog Writing**: Transform memories into blog posts
- **Social Media Posts**: Create engaging content for various platforms
- **Idea Expansion**: Develop ideas from scattered notes into full pieces
- **Theme Integration**: Combine past memories with current themes

## Architecture

### Memory System
- Long-term memory for stable knowledge
- Short-term memory for recent inputs
- Contextual memory for specific situations
- Vector database for semantic search
- RAG (Retrieval-Augmented Generation) for context-aware responses

### AI Integration
- OpenAI GPT-4 / Claude 3.5 for content generation
- Vector embeddings for semantic understanding
- RAG pipeline for memory-informed generation

## Project Structure

```
dailyclaw/
├── client/           # Frontend application
├── server/           # Backend API
├── ai/              # AI utilities and models
├── memory/          # Memory system implementation
├── docs/            # Documentation
└── packages/        # Shared packages
```

## Getting Started

### Prerequisites
- Node.js 18+
- OpenAI API key or Anthropic API key
- A vector database (Pinecone, Weaviate, Chroma, etc.)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/dailyclaw.git
cd dailyclaw
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

## Development

### Project Setup
```bash
# Install all dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

### Adding Features

1. **Memory System**: Implemented in `memory/` directory
2. **AI Integration**: Located in `ai/` directory
3. **Frontend**: Built with Next.js in `client/` directory
4. **Backend**: Node.js API in `server/` directory

## Future Features

- [ ] Voice recording and transcription
- [ ] Image analysis and tagging
- [ ] Video content extraction
- [ ] Multi-platform publishing
- [ ] Cross-device sync
- [ ] Offline mode

## License

MIT

## Acknowledgments

Inspired by OpenAgents, NarrowChat, and various AI memory systems.
