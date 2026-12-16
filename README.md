🏎️ 3D Interactive Developer Portfolio

An interactive 3D developer portfolio built with React, Three.js, and React Three Fiber, showcasing my work around a real-time 3D Bugatti model with smooth camera transitions, a Free Roam car customizer, and a built-in YouTube soundtrack player.

🔗 Live Demo: https://3-d-portfolio-six-liard.vercel.app/

✨ Key Features

Interactive 3D Showroom: Clickable 3D hotspots mounted directly on the Bugatti smoothly glide the camera to About, Skills, Experience, Projects, and Contact sections—with full keyboard navigation (←, →, Esc).

Free Roam & Bugatti Customizer: Switch into Free Roam sandbox mode to hide the UI and hotspots, unlock full 360° orbit/zoom/pan, repaint the car body, switch paint finishes (Stock, Gloss, Matte, Metallic), customize rim colors, toggle neon underglow, and snap a downloadable PNG screenshot of your build.

Built-In YouTube Soundtrack Player: A non-overlapping glassmorphic header bar with an animated equalizer, scrolling track marquee, and a Spotify-style drawer powered by the YouTube Data API v3 and YouTube IFrame Player API (featuring live song search, seek bar, volume controls, and Golden Brown queued by default).

Responsive Across All Aspect Ratios: Aspect-ratio-aware 3D camera framing (CameraController) adapts seamlessly to ultrawide monitors, standard desktops, tablets, and landscape smartphones—complete with a sleek portrait-mode rotation prompt on mobile devices.

🛠️ Tech Stack

Frontend: React, Vite, CSS3 (Glassmorphism & Responsive Media Queries)

3D Graphics: Three.js, @react-three/fiber, @react-three/drei (CameraControls, Stage, Html, useGLTF)

Music Integration: YouTube Data API v3 & YouTube IFrame Player API

Deployment: Vercel

📁 Project Structure

├── public/
│   └── models/
│       └── car/            # 3D Bugatti GLTF model & textures
├── src/
│   ├── components/
│   │   ├── CameraController.jsx   # Aspect-ratio-aware 3D camera & section presets
│   │   ├── Car.jsx                # 3D model, hotspots, paint/rim customizer & underglow
│   │   ├── CarCustomizer.jsx      # Free Roam garage UI & screenshot trigger
│   │   ├── MusicPlayer.jsx        # Top-bar player, marquee & Spotify-style search modal
│   │   ├── Navigation.jsx         # Bottom orbit/reset controls & Free Roam toggle
│   │   ├── PortfolioSections.jsx  # Resume content panels & section navigation
│   │   ├── PortfolioUI.jsx        # Brand header, hero overlay & footer
│   │   └── Scene.jsx              # R3F Canvas, studio lighting & ScreenshotBridge
│   ├── App.jsx                    # Core state & layout orchestration
│   └── main.jsx
├── .env                           # Local environment variables (not committed)
└── package.json


🚀 Getting Started

Prerequisites

Node.js (v18+ recommended)

A YouTube Data API v3 key from Google Cloud Console (for live music search)

1. Clone the Repository

git clone https://github.com/0-svk/<your-repo-name>.git
cd <your-repo-name>


2. Install Dependencies

npm install


3. Configure Environment Variables

Create a .env file in the root directory and add your YouTube API key:

VITE_YOUTUBE_API_KEY=your_youtube_data_api_v3_key_here


4. Run Locally

npm run dev


Open http://localhost:5173 in your browser.

5. Build for Production

npm run build
npm run preview


🌐 Deployment (Vercel)

Push your repository to GitHub (ensure .env is in .gitignore).

Import the repository on Vercel.

Add VITE_YOUTUBE_API_KEY under Project Settings → Environment Variables.

Click Deploy.

👨‍💻 Author

S Venkata Krishna — Full Stack & Generative AI Software Engineer

LinkedIn: linkedin.com/in/vkrishnasama

GitHub: github.com/0-svk

Email: svkseducation@gmail.com

