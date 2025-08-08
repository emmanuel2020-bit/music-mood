# Mood Music & Quotes - Wellness App

A beautiful, wellness-focused web application that helps users feel better based on their current mood. Users can select their mood and receive personalized inspirational quotes and music playlist recommendations.

## 🌟 Features

- **Mood Selection**: Choose from 6 different moods (Happy, Sad, Calm, Motivated, Energetic, Relaxed)
- **Inspirational Quotes**: Get mood-specific motivational quotes from the Quotable API
- **Music Playlists**: Receive personalized Spotify playlist recommendations
- **Refresh Functionality**: Get new quotes and playlists with refresh buttons
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Wellness Focus**: Clean, calming interface designed for mental well-being

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Templating**: Pug
- **APIs**:
  - Quotable API (https://api.quotable.io)
  - Spotify API (via RapidAPI)
- **Styling**: Custom CSS with gradients, animations, and glassmorphism effects
- **Icons**: Font Awesome

## 📁 Project Structure

```
new api assignment/
├── components/
│   ├── spotifyAPI/
│   │   └── spotify.js
│   └── quotableAPI/
│       └── quotable.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── views/
│   └── index.pug
├── index.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd "new api assignment"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory with your API keys:

   ```env
   SPOTIFY_API_KEY=your_spotify_api_key_here
   QUOTABLE_API_URL=https://api.quotable.io
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3080`

## 🎯 How It Works

### Mood Selection

- Users click on one of six mood buttons
- Each mood has specific mappings for quote and playlist categories
- The app fetches both a quote and playlist simultaneously

### Quote Integration

- Uses the Quotable API to fetch inspirational quotes
- Quotes are filtered by mood-specific categories (happiness, sadness, peace, etc.)
- Handles different quote data structures gracefully
- Provides fallback quotes if API fails

### Music Integration

- Connects to Spotify API via RapidAPI
- Fetches mood-appropriate playlists
- Filters out null/undefined playlist items
- Returns random playlist URLs for variety

### User Experience

- Loading states with animated spinners
- Smooth animations and transitions
- Responsive design for all screen sizes
- Error handling with user-friendly fallbacks

## 🎨 Design Philosophy

The app follows a wellness-focused design approach:

- **Calming Colors**: Purple gradients and soft tones
- **Glassmorphism**: Modern glass-like card effects
- **Smooth Animations**: Subtle hover effects and transitions
- **Clean Typography**: Inter font family for readability
- **Intuitive Icons**: Font Awesome icons for clear mood representation

## 🔧 API Endpoints

### GET `/`

- Serves the main application page

### GET `/api/playlist?mood={mood}`

- Returns a Spotify playlist URL for the specified mood
- Parameters: `mood` (happy, sad, calm, motivated, energetic, relaxed)

### GET `/quote?mood={mood}`

- Returns inspirational quotes for the specified mood
- Parameters: `mood` (happiness, sadness, peace, motivation, energy, relaxation)

## 🎵 Mood Mappings

| Mood      | Quote Category | Playlist Category |
| --------- | -------------- | ----------------- |
| Happy     | happiness      | happy             |
| Sad       | sadness        | sad               |
| Calm      | peace          | calm              |
| Motivated | motivation     | motivated         |
| Energetic | energy         | energetic         |
| Relaxed   | relaxation     | relaxed           |

## 🚀 Future Enhancements

- [ ] User accounts and mood history
- [ ] Custom playlist creation
- [ ] Mood tracking over time
- [ ] Social sharing features
- [ ] Offline mode with cached quotes
- [ ] Dark/light theme toggle
- [ ] Voice mood selection
- [ ] Integration with more music platforms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is created for educational purposes as part of a Node.js API assignment.

## 🙏 Acknowledgments

- [Quotable API](https://api.quotable.io) for inspirational quotes
- [Spotify API](https://developer.spotify.com) for music playlists
- [Font Awesome](https://fontawesome.com) for beautiful icons
- [Google Fonts](https://fonts.google.com) for the Inter font family

---

