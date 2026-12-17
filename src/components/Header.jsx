import { useEffect, useRef, useState } from "react";
import AccountMenu from "./AccountMenu";

function Header({
  totalPosts,
  totalLikes,
  searchTerm,
  onSearchChange,
  activeTab,
  onTabChange,
  onOpenProfile,
  onResetData,
}) {
  const inputRef = useRef(null);
  const btnRef = useRef(null);
  const [modDown, setModDown] = useState(false);
  const [keyDown, setKeyDown] = useState(false);
  const [isAsk, setIsAsk] = useState(false);
  const [isHit, setIsHit] = useState(false);
  const [isPop, setIsPop] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [ripples, setRipples] = useState([]);

  const isMac =
    typeof navigator !== "undefined" &&
    /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent || "");

  function triggerRipple() {
    const id = Date.now();
    setRipples((prev) => [...prev, id]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r !== id));
    }, 800);

    setIsHit(true);
    setIsPop(true);
    setTimeout(() => setIsHit(false), 420);
    setTimeout(() => setIsPop(false), 580);
  }

  function focusSearch() {
    if (activeTab !== "feed") onTabChange("feed");
    inputRef.current?.focus();
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Meta" || e.key === "Control") {
        if (!e.repeat) {
          setModDown(true);
          setIsAsk(true);
        }
        return;
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K") && !e.altKey) {
        e.preventDefault();
        setIsAsk(false);
        setModDown(true);
        setKeyDown(true);
        triggerRipple();
        focusSearch();
        setTimeout(() => {
          setKeyDown(false);
          setModDown(false);
        }, 180);
      }
    }

    function handleKeyUp(e) {
      if (e.key === "Meta" || e.key === "Control") {
        setModDown(false);
        setIsAsk(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [activeTab]);

  return (
    <header className="fb-header">
      <div className="fb-header-left">
        <div
          className="fb-logo"
          style={{ cursor: "pointer" }}
          onClick={() => onTabChange("feed")}
        >
          L
        </div>

        {/* Nút tìm kiếm UX/UI Lucian #471 */}
        <div
          ref={btnRef}
          className={`u471-b ${isHit ? "is-hit" : ""} ${isPop ? "is-pop" : ""} ${
            isFocused ? "is-focus" : ""
          }`}
          onClick={() => {
            triggerRipple();
            focusSearch();
          }}
        >
          {ripples.map((id) => (
            <span key={id} className="u471-rp" />
          ))}

          <svg className="u471-ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 4.5 4.5" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            className="u471-input"
            placeholder="Tìm trên Letters..."
            value={searchTerm}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (activeTab !== "feed") onTabChange("feed");
            }}
          />

          {searchTerm ? (
            <button
              type="button"
              className="fb-clear-search"
              onClick={(e) => {
                e.stopPropagation();
                onSearchChange("");
                inputRef.current?.focus();
              }}
              title="Xóa tìm kiếm"
            >
              ×
            </button>
          ) : (
            <span className="u471-ks" aria-hidden="true">
              <kbd
                className={`u471-k ${!isMac ? "is-wide" : ""} ${
                  modDown ? "is-down" : ""
                }`}
              >
                <span className="u471-t">{isMac ? "⌘" : "Ctrl"}</span>
              </kbd>
              <kbd
                className={`u471-k ${keyDown ? "is-down" : ""} ${
                  isAsk ? "is-ask" : ""
                }`}
              >
                <span className="u471-t">K</span>
              </kbd>
            </span>
          )}
        </div>
      </div>

      <div className="fb-header-center">
        <div
          className={`fb-nav-tab ${activeTab === "feed" ? "active" : ""}`}
          title="Bảng tin"
          onClick={() => onTabChange("feed")}
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill={activeTab === "feed" ? "#0866FF" : "#65676B"}
          >
            <path d="M12 2.1L1 12h3v9h7v-6h2v6h7v-9h3L12 2.1z" />
          </svg>
        </div>

        <div
          className={`fb-nav-tab ${activeTab === "friends" ? "active" : ""}`}
          title="Bạn bè"
          onClick={() => onTabChange("friends")}
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill={activeTab === "friends" ? "#0866FF" : "#65676B"}
          >
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
          </svg>
        </div>
      </div>

      <div className="fb-header-right">
        <div className="fb-stat-badge" title="Tổng số bài viết">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="#0866FF">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
          </svg>
          <span>{totalPosts} bài</span>
        </div>

        <div className="fb-stat-badge" title="Tổng lượt thích">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="#0866FF">
            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
          </svg>
          <span>{totalLikes}</span>
        </div>
        <AccountMenu onOpenProfile={onOpenProfile} onResetData={onResetData} />
      </div>
    </header>
  );
}

export default Header;