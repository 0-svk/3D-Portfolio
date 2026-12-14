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

function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export default function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHighlight, setShowHighlight] = useState(true);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(DEFAULT_TRACKS);
  const [currentTrack, setCurrentTrack] = useState(DEFAULT_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(65);
  const [isMuted, setIsMuted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const playerRef = useRef(null);
  const isReadyRef = useRef(false);
  const userInteractedRef = useRef(false);
  const fallbackAttemptedRef = useRef(false);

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
      // Silent fallback
    }
  };

  // Initialize hidden YouTube IFrame player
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
            setDuration(event.target.getDuration() || 0);
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setDuration(event.target.getDuration() || 0);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
          onError: (event) => {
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

  // Poll playback progress for the Spotify-style seek bar
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      if (isReadyRef.current && playerRef.current) {
        const curr = playerRef.current.getCurrentTime?.() || 0;
        const dur = playerRef.current.getDuration?.() || 0;
        setCurrentTime(curr);
        if (dur) setDuration(dur);
      }
    }, 500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Auto-start Golden Brown on first page click if user hasn't interacted with player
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

  // Auto-focus search input when popup opens & close on Escape
  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 60);

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc, true);
    return () => window.removeEventListener("keydown", handleEsc, true);
  }, [isOpen]);

  const togglePlay = (e) => {
    e?.stopPropagation();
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
    setCurrentTime(0);
    setIsOpen(false); // Immediately return to the 3D view once selected

    if (!isReadyRef.current || !playerRef.current) return;
    playerRef.current.loadVideoById(track.id);
    playerRef.current.playVideo();
    setIsPlaying(true);
  };

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (isReadyRef.current && playerRef.current) {
      playerRef.current.seekTo(newTime, true);
    }
  };

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (isReadyRef.current && playerRef.current) {
      playerRef.current.setVolume(val);
      if (val > 0) playerRef.current.unMute?.();
    }
  };

  const toggleMute = () => {
    if (!isReadyRef.current || !playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute?.();
      playerRef.current.setVolume(volume || 50);
      setIsMuted(false);
    } else {
      playerRef.current.mute?.();
      setIsMuted(true);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    userInteractedRef.current = true;
    setShowHighlight(false);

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

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div ref={wrapperRef} className="music-root">
      {/* Hidden YouTube Player */}
      <div className="yt-offscreen">
        <div id="yt-hidden-player" />
      </div>

      {/* Top-Center Compact Pill with Scrolling Song Name */}
      <div className={`music-header-pill ${showHighlight ? "highlighted" : ""}`}>
        <button
          type="button"
          className="music-play-btn"
          onClick={togglePlay}
          title={isPlaying ? "Pause" : `Play ${currentTrack.title}`}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>

        <button
          type="button"
          className="music-marquee-trigger"
          onClick={() => {
            setIsOpen(true);
            setShowHighlight(false);
          }}
          title="Click to search songs & open player"
        >
          <span className={`eq-bars ${isPlaying ? "active" : ""}`}>
            <i />
            <i />
            <i />
          </span>

          <div className="marquee-viewport">
            <div className="marquee-track">
              <span>
                {showHighlight
                  ? `Search any song • Default: ${currentTrack.title}`
                  : `${currentTrack.title} — ${currentTrack.channel}`}
              </span>
              <span aria-hidden="true">
                {showHighlight
                  ? `Search any song • Default: ${currentTrack.title}`
                  : `${currentTrack.title} — ${currentTrack.channel}`}
              </span>
            </div>
          </div>
        </button>

        <button
          type="button"
          className="music-open-btn"
          onClick={() => {
            setIsOpen(true);
            setShowHighlight(false);
          }}
        >
          SEARCH
        </button>
      </div>
      {/* Homepage Feature Highlight Callout */}
      {showHighlight && !isOpen && (
        <div className="music-callout">
          <span className="callout-arrow" />
          <div className="callout-content">
            <span className="callout-badge">LIVE SOUNDTRACK</span>
            <p className="callout-text">
              Click above to search any song — or hit play for{" "}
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
      {/* Spotify-Style Popup Modal */}
      {isOpen && (
        <div
          className="spotify-backdrop"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="spotify-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="spotify-header">
              <div className="spotify-title-group">
                <span className="spotify-dot" />
                <span className="spotify-heading">SOUNDTRACK PLAYER</span>
              </div>
              <button
                type="button"
                className="spotify-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close player"
              >
                ×
              </button>
            </div>

            {/* Search Form */}
            <form className="spotify-search-form" onSubmit={handleSearch}>
              <input
                ref={inputRef}
                type="text"
                className="spotify-search-input"
                placeholder="What do you want to listen to?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
              />
              <button
                type="submit"
                className="spotify-search-submit"
                disabled={loading}
              >
                {loading ? "..." : "SEARCH"}
              </button>
            </form>

            {error && <p className="spotify-error">{error}</p>}

            {/* Results List */}
            <div className="spotify-results-label">
              {query.trim() ? "SEARCH RESULTS" : "RECOMMENDED TRACKS"}
            </div>

            <div className="spotify-results">
              {results.map((track) => {
                const isCurrent = currentTrack?.id === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    className={`spotify-track-row ${isCurrent ? "active" : ""}`}
                    onClick={() => playTrack(track)}
                  >
                    <img
                      src={track.thumbnail}
                      alt=""
                      className="spotify-thumb"
                    />
                    <div className="spotify-track-meta">
                      <span className="spotify-track-title">{track.title}</span>
                      <span className="spotify-track-artist">
                        {track.channel}
                      </span>
                    </div>
                    <span className="spotify-row-badge">
                      {isCurrent && isPlaying ? "PLAYING" : "PLAY"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Spotify-Style Bottom Player Bar (Duration + Controls + Volume) */}
            <div className="spotify-player-bar">
              <div className="spotify-now-playing">
                <img
                  src={currentTrack.thumbnail}
                  alt=""
                  className="spotify-mini-thumb"
                />
                <div className="spotify-mini-meta">
                  <span className="spotify-mini-title">
                    {currentTrack.title}
                  </span>
                  <span className="spotify-mini-artist">
                    {currentTrack.channel}
                  </span>
                </div>
              </div>

              {/* Seek / Duration Bar */}
              <div className="spotify-seek-row">
                <span className="time-label">{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  step="1"
                  value={currentTime}
                  onChange={handleSeek}
                  className="spotify-slider seek-slider"
                  style={{ "--progress": `${progressPercent}%` }}
                />
                <span className="time-label">{formatTime(duration)}</span>
              </div>

              {/* Play/Pause & Volume Row */}
              <div className="spotify-controls-row">
                <button
                  type="button"
                  className="spotify-main-play"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? "❚❚" : "▶"}
                </button>

                <div className="spotify-volume-group">
                  <button
                    type="button"
                    className="volume-mute-btn"
                    onClick={toggleMute}
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted || volume === 0 ? "MUTE" : "VOL"}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="spotify-slider volume-slider"
                    style={{ "--progress": `${isMuted ? 0 : volume}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    
  );
}