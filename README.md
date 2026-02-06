# DSA Instructor ���

An AI-powered chatbot for learning Data Structures and Algorithms with step-by-step explanations and code examples in C++, Java, and Python.

## Features

- ��� **Interactive Chat Interface** - Ask questions about DSA concepts
- ��� **AI-Powered Explanations** - Powered by Google Generative AI (Gemini)
- ��� **Code Examples** - Get examples in C++, Java, and Python
- ⚡ **Quick Presets** - Common DSA questions with one click
- ��� **Complexity Analysis** - Time and space complexity breakdowns
- ��� **Modern UI** - Beautiful gradient design with responsive layout
- ✨ **Syntax Highlighting** - Code blocks with Prism highlighting

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google API Key for Generative AI

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Shivampratap001/Dsa-instructor.git
cd Dsa-instructor
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```
GOOGLE_API_KEY=your_google_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

## Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS
- **AI:** Google Generative AI (Gemini 2.0 Flash)
- **Markdown:** React Markdown with GFM and syntax highlighting
- **Styling:** Tailwind CSS v4
- **Utilities:** nanoid for unique IDs

## Project Structure

```
my-app/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.js          # Chat API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.js                 # Root layout
│   └── page.jsx                  # Home page
├── components/
│   ├── Chat/
│   │   ├── ChatWindow.jsx        # Main chat interface
│   │   └── Message.jsx           # Message component with markdown
│   └── Sidebar.jsx               # Quick presets sidebar
└── package.json
```

## Usage

1. Type your DSA question in the input field
2. Press Enter or click Send
3. Get instant AI-powered explanations with code examples
4. Use preset questions from the sidebar for common topics
5. Clear chat history with the Clear button

## Example Questions

- "Explain QuickSort, give time complexity and a C++ example"
- "What is two-pointer technique? Give an example problem"
- "How to find missing number in range 1..n efficiently?"
- "Explain time and space complexity with examples"

## API Endpoints

### POST /api/chat
Send a message and get a response from the AI instructor.

**Request:**
```json
{
  "prompt": "Explain binary search",
  "history": [
    { "role": "user", "text": "previous message" },
    { "role": "assistant", "text": "previous response" }
  ]
}
```

**Response:**
```json
{
  "text": "AI generated explanation with code examples"
}
```

## Environment Variables

- `GOOGLE_API_KEY` - Your Google Generative AI API key (required)

## Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Contributing

Feel free to open issues and submit pull requests to improve this project.

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Powered by [Google Generative AI](https://ai.google.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Syntax highlighting with [Prism](https://prismjs.com)

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.

---

Made with ❤️ for DSA learners
