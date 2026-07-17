# NSB Middle School Science Quiz

A comprehensive quiz website for National Science Bowl (NSB) middle school students. Features category filtering, explanations for wrong answers with memory tips, and learning guides for each subject.

## Features

✅ **Quiz Mode**
- 171+ NSB questions across 6 science categories
- Filter by subject (Biology, Chemistry, Physics, Earth Science, General Science, Energy)
- Real-time score tracking
- Progress bar showing question count
- Immediate feedback on answers

✅ **Answer Feedback**
- Shows correct answers
- Provides detailed explanations
- Includes memory tips (mnemonics) to help retention

✅ **Learning Guides**
- Comprehensive study guides for each subject
- Key topics and concepts
- Easy-to-read, expandable content
- Study tips and best practices

✅ **Responsive Design**
- Works on desktop, tablet, and mobile
- Beautiful gradient UI with smooth animations

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone this repository:
```bash
cd nsb-quiz
git clone <your-repo-url> .
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Deploying to GitHub Pages

1. Add your GitHub username to `package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/nsb-quiz"
```

2. Deploy:
```bash
npm run deploy
```

Your site will be live at `https://YOUR_USERNAME.github.io/nsb-quiz`

## File Structure

```
nsb-quiz/
├── public/
│   ├── index.html
│   └── questions.json          # All quiz questions and learning guides
├── src/
│   ├── components/
│   │   ├── Quiz.js            # Quiz component
│   │   └── Learning.js        # Learning guides component
│   ├── styles/
│   │   ├── Quiz.css
│   │   └── Learning.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Adding More Questions

To add or modify questions, edit `public/questions.json`:

```json
{
  "id": "unique_id",
  "category": "Biology",
  "type": "Multiple Choice",
  "question": "Your question here?",
  "choices": {
    "W": "Option W",
    "X": "Option X",
    "Y": "Option Y",
    "Z": "Option Z"
  },
  "correctAnswer": "X",
  "explanation": "Why this answer is correct...",
  "mnemonic": "Memory trick to remember this..."
}
```

## Technologies Used

- React 18
- CSS3 with Flexbox and Grid
- JSON for data storage
- React Scripts (Create React App)

## Future Enhancements

- [ ] Export/import progress
- [ ] Spaced repetition system
- [ ] Question difficulty levels
- [ ] Timed practice rounds
- [ ] Category-specific performance analytics
- [ ] Dark mode
- [ ] Mobile app version

## Contributing

Feel free to submit pull requests or open issues for bugs and feature requests!

## License

MIT License - feel free to use this for your studying!

## Support

If you have questions or need help, please open an issue in the repository.

---

**Good luck with NSB! 🚀**
