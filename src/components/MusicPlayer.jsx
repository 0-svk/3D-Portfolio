import { useEffect, useRef, useState } from "react";
import "./MusicPlayer.css";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

const DEFAULT_TRACKS = [
  {
    id: "d7R7q1lSZfs",
    title: "The Stranglers - Golden Brown",
    channel: "The Stranglers",
    thumbnail: "https://i.ytimg.com/vi/d7R7q1lSZfs/default.jpg"
  },
  {
    id: "4NRXx6U8ABQ",
    title: "The Weeknd - Blinding Lights",
    channel: "The Weeknd",
    thumbnail: "https://i.ytimg.com/vi/4NRXx6U8ABQ/default.jpg"
  },
  {
    id: "jfKfPfyJRdk",
    title: "lofi hip hop radio - beats to relax/study to",
    channel: "Lofi Girl",
    thumbnail: "https://i.ytimg.com/vi/jfKfPfyJRdk/default.jpg"
  },
  {
    id: "kTJczUoc26U",
    title: "The Kid LAROI, Justin Bieber - STAY",
    channel: "The Kid LAROI",
    thumbnail: "https://i.ytimg.com/vi/kTJczUoc26U/default.jpg"
  }
];

function decodeHtml(text) {
  const txt = document.createElement("textarea");
  txt.innerHTML = text;
  return txt.value;
}

export default function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHighlight, setShowHighlight] = useState(true);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(DEFAULT_TRACKS);
  const [currentTrack, setCurrentTrack] = useState(DEFAULT_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(65);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const wrapperRef = useRef(null);
  const playerRef = useRef(null);
  const isReadyRef = useRef(false);
  const userInteractedRef = useRef(false);
  const fallbackAttemptedRef = useRef(false);

  // Fallback if the default Golden Brown video blocks embedding
  const loadEmbeddableGoldenBrown = async () => {
    if (!API_KEY || fallbackAttemptedRef.current) return;
    fallbackAttemptedRef.current = true;

    try {
      const params = new URLSearchParams({
        part: "snippet",
        q: "Golden Brown The Stranglers audio",
        type: "video",
        videoEmbeddable: "true",
        maxResults: "1",
        key: API_KEY
      });
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?${params}`
      );
      const data = await res.json();
      const item = data.items?.[0];
      if (item && playerRef.current) {
        const track = {
          id: item.id.videoId,
          title: decodeHtml(item.snippet.title),
          channel: decodeHtml(item.snippet.channelTitle),
          thumbnail: item.snippet.thumbnails?.default?.url
        };
        setCurrentTrack(track);
        playerRef.current.loadVideoById(track.id);
        playerRef.current.playVideo();
      }
    } catch {
      // Ignore silent fallback error
    }
  };

  // Load YouTube IFrame Player API once
  useEffect(() => {
    const initPlayer = () => {
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player("yt-hidden-player", {
        height: "200",
        width: "200",
        videoId: DEFAULT_TRACKS[0].id,
        playerVars: {
          autoplay: 0,
          controls: 0,
          rel: 0,
          origin: window.location.origin
        },
        events: {
          onReady: (event) => {
            isReadyRef.current = true;
            event.target.setVolume(volume);
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
          onError: (event) => {
            // 101 / 150 = video owner disabled embedding
            if (event.data === 101 || event.data === 150) {
              loadEmbeddableGoldenBrown();
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.getElementById("yt-iframe-api");
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = initPlayer;
    }
  }, []);

  // Auto-start Golden Brown on the visitor's first click anywhere if they haven't searched/paused
  useEffect(() => {
    const handleFirstInteraction = (e) => {
      if (userInteractedRef.current) return;
      if (wrapperRef.current?.contains(e.target)) return;

      userInteractedRef.current = true;
      if (isReadyRef.current && playerRef.current) {
        playerRef.current.playVideo();
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    return () => window.removeEventListener("pointerdown", handleFirstInteraction);
  }, []);

  // Close dropdown when clicking outside the music bar
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const togglePlay = () => {
    userInteractedRef.current = true;
    setShowHighlight(false);
    if (!isReadyRef.current || !playerRef.current) return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const playTrack = (track) => {
    userInteractedRef.current = true;
    setShowHighlight(false);
    setCurrentTrack(track);
    setIsOpen(false);
    if (!isReadyRef.current || !playerRef.current) return;

    playerRef.current.loadVideoById(track.id);
    playerRef.current.playVideo();
    setIsPlaying(true);
  };

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    if (isReadyRef.current && playerRef.current) {
      playerRef.current.setVolume(val);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    userInteractedRef.current = true;
    setShowHighlight(false);
    setIsOpen(true);

    const trimmed = query.trim();
    if (!trimmed) {
      setResults(DEFAULT_TRACKS);
      setError("");
      return;
    }

    if (!API_KEY) {
      setError("Add VITE_YOUTUBE_API_KEY to your .env file.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        part: "snippet",
        q: `${trimmed} audio`,
        type: "video",
        videoEmbeddable: "true",
        maxResults: "6",
        key: API_KEY
      });

      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?${params}`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || "Search failed");
      }

      const tracks = (data.items || []).map((item) => ({
        id: item.id.videoId,
        title: decodeHtml(item.snippet.title),
        channel: decodeHtml(item.snippet.channelTitle),
        thumbnail: item.snippet.thumbnails?.default?.url
      }));

      setResults(tracks);
      if (tracks.length === 0) setError("No embeddable songs found.");
    } catch (err) {
      setError(err.message || "Could not search right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={wrapperRef} className="music-player-wrapper">
      {/* Offscreen YouTube player */}
      <div className="yt-offscreen">
        <div id="yt-hidden-player" />
      </div>

      {/* Top-Center YouTube-Style Search & Player Bar */}
      <div className={`music-header-bar ${showHighlight ? "highlighted" : ""}`}>
        <button
          type="button"
          className={`music-play-btn ${isPlaying ? "playing" : ""}`}
          onClick={togglePlay}
          title={isPlaying ? "Pause" : `Play ${currentTrack.title}`}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>

        <form className="music-bar-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="music-bar-input"
            placeholder={`Search any song... (${currentTrack.title})`}
            value={query}
            onFocus={() => {
              setIsOpen(true);
              setShowHighlight(false);
            }}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.stopPropagation()}
          />
          <button
            type="submit"
            className="music-bar-search-btn"
            disabled={loading}
            title="Search YouTube"
          >
            {loading ? "..." : "SEARCH"}
          </button>
        </form>

        <button
          type="button"
          className="music-bar-toggle"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setShowHighlight(false);
          }}
          title="Playlist & Volume"
          aria-label="Toggle playlist"
        >
          {isOpen ? "▴" : "▾"}
        </button>
      </div>

      {/* Subtle Now-Playing Indicator when playing & dropdown is closed */}
      {!isOpen && !showHighlight && (
        <div className="now-playing-caption">
          <span className={`eq-dot ${isPlaying ? "active" : ""}`} />
          <span className="now-playing-text">
            {isPlaying ? `Playing: ${currentTrack.title}` : `Default: ${currentTrack.title}`}
          </span>
        </div>
      )}

      {/* Homepage Feature Highlight Callout */}
      {showHighlight && !isOpen && (
        <div className="music-callout">
          <span className="callout-arrow" />
          <div className="callout-content">
            <span className="callout-badge">LIVE SOUNDTRACK</span>
            <p className="callout-text">
              Search any song to vibe while exploring — or hit play for{" "}
              <strong>Golden Brown</strong>.
            </p>
          </div>
          <button
            type="button"
            className="callout-dismiss"
            onClick={() => setShowHighlight(false)}
            aria-label="Dismiss tip"
          >
            ×
          </button>
        </div>
      )}

      {/* Dropdown Results & Volume Drawer */}
      {isOpen && (
        <div className="music-drawer">
          <div className="music-drawer-header">
            <span className="music-drawer-title">
              {query.trim() ? "SEARCH RESULTS" : "DEFAULT SOUNDTRACK"}
            </span>
            <button
              type="button"
              className="music-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close music drawer"
            >
              ×
            </button>
          </div>

          {error && <p className="music-error">{error}</p>}

          <div className="music-results">
            {results.map((track) => (
              <button
                key={track.id}
                type="button"
                className={`music-track-item ${
                  currentTrack?.id === track.id ? "active" : ""
                }`}
                onClick={() => playTrack(track)}
              >
                <img
                  src={track.thumbnail}
                  alt=""
                  className="music-track-thumb"
                />
                <div className="music-track-info">
                  <span className="music-track-name">{track.title}</span>
                  <span className="music-track-channel">{track.channel}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="music-volume-row">
            <span className="volume-label">VOL</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
          </div>
        </div>
      )}
    </div>
  );
}