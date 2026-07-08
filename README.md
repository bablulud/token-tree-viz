# Token Tree Visualization

An interactive web application that visualizes how Large Language Models (LLMs) generate text by showing the token prediction tree—all possible next tokens and their probabilities when sampling multiple times.

## Overview

Token Tree Visualization helps users understand model behavior, improve prompt engineering, and explore alternative generation paths. By sampling from an LLM multiple times, it builds a tree showing all the different tokens the model could generate and how likely each path is.

## Features

- **Interactive Token Tree** - Visual tree display showing all possible next tokens with color-coded nodes based on generation frequency
- **Customizable Sampling** - Configure number of runs (up to 100), max tokens (50), and top logprobs (10)
- **Display Options** - Toggle token IDs, log probabilities, generation counts, and completion messages
- **Tree Layouts** - Choose between top-down or left-to-right visualization
- **Reproducible Results** - Random seed support for consistent outputs
- **Modern UI** - Laser flow animations, floating lines background, particle effects, and text reveal animations
- **Responsive Design** - Works on desktop and mobile browsers

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Backend** | Python 3.9+, Flask, OpenAI API, tiktoken, Graphviz |
| **Frontend** | React 18.3, Vite 5.4, Tailwind CSS v4, Motion.js |
| **UI Components** | Radix UI, lucide-react |
| **Deployment** | Docker, Google Cloud Run |

## Project Structure

```
token-tree-viz/
├── app.py                      # Flask application with main route
├── token_tree.py               # Core TokenTree data structure & Graphviz rendering
├── token_tree_builder.py       # OpenAI API integration for tree building
├── Dockerfile                  # Multi-stage Docker build
├── vite.config.js              # Vite bundler configuration
├── tailwind.config.js          # Tailwind CSS theming
├── src/
│   ├── index.jsx               # React entry point
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Footer.jsx          # Footer with contact links
│   │   ├── FormTooltips.jsx    # Dynamic tooltip system
│   │   ├── FloatingLines.jsx   # Canvas animation background
│   │   ├── LaserFlow.jsx       # Customizable laser animation
│   │   ├── LaserFlowHero.jsx   # Hero section animation
│   │   ├── DecryptedText.jsx   # Text decryption animation
│   │   ├── ParticleButton.jsx  # Particle effect button
│   │   └── ui/                 # Radix-based UI components
│   └── lib/utils.js            # Tailwind class utilities
├── templates/
│   └── index.html              # Main HTML template (Jinja2)
├── static/                     # Built React assets
└── requirements.txt            # Python dependencies
```

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Leveling-Up-Data/token-tree-viz.git
   cd token-tree-viz
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Install Node dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**
   ```bash
   export OPENAI_API_KEY=your_api_key_here
   ```

### Development

Run both the Vite dev server and Flask backend:

```bash
# Terminal 1: Start Vite watch mode
npm run dev

# Terminal 2: Start Flask server
python app.py -s
```

The application will be available at `http://localhost:4173`

### Production Build

```bash
# Build React assets
npm run build

# Run Flask in production mode
gunicorn app:app
```

### Docker Deployment

```bash
# Build the Docker image
docker build -t token-tree-viz .

# Run the container
docker run -p 8080:8080 -e OPENAI_API_KEY=your_key token-tree-viz
```

## Configuration

| Setting | Default | Description |
|---------|---------|-------------|
| `MODEL` | `gpt-4o-mini` | OpenAI model to use |
| `MAXIMUM_NUMBER_OF_RUNS` | `100` | Max sampling iterations |
| `MAXIMUM_MAX_TOKENS` | `50` | Max tokens per generation |
| `MAXIMUM_TOP_LOGPROBS` | `10` | Max top logprobs to display |
| `MAXIMUM_PROMPT_SIZE` | `500` | Max prompt character length |
| `BASE_PATH` | `/` | Base path for subpath deployment |

## How It Works

1. **User Input** - Enter a prompt and configure sampling parameters
2. **API Sampling** - The app calls OpenAI's API multiple times with `logprobs=True`
3. **Tree Building** - TokenTreeBuilder merges all samples into a single tree structure
4. **Visualization** - Graphviz renders the tree with color-coded nodes (intensity = frequency)
5. **Display** - The frontend renders the SVG tree with interactive controls

## License

This project is developed by [Leveling Up Data](https://levelingupdata.com).
