# AI Engineering Lab

Explore AI system design through an interactive bookshelf. Nine volumes take you from Python and backend fundamentals to a production RAG project across 28 lessons.

## Run locally

With Python 3 installed, run this command from the repository root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in a browser. No package installation, API key or build step is required.

## Study workflow

1. Select a volume on the upper shelf and open a lesson below, or search the lesson index.
2. Check off individual concepts, try the practice task and answer the quiz.
3. Write notes and mark the lesson complete. You can undo completion at any time.

Notes and progress stay in local storage for the current browser and origin. Clearing site data removes them. The ChatGPT shortcut copies a question for you to paste manually.

## Project structure

| File | Role |
| --- | --- |
| index.html | Library and lesson reader |
| style.css | Responsive layouts, lighting and animations |
| room.js | Bookshelf interactions and Canvas illustrations |
| app.js | Quizzes, search, progress and notes |
| data.js | Curriculum, exercises and resources |

## Credits

The curriculum builds on the [AI system design roadmap](https://youtu.be/8XGcjk6BHqQ?t=679) with additional foundation lessons and exercises.
