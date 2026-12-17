import { useEffect, useRef, useState } from "react";
import avatarImg from "../assets/avatar.jpg";

function AccountMenu({ onOpenProfile, onResetData }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("pointerdown", handleOutside, true);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("pointerdown", handleOutside, true);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`u408 ${isOpen ? "is-open" : ""}`}>
      <button
        type="button"
        className="u408-av"
        aria-label="Mở menu tài khoản"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        style={{ padding: 0, overflow: "hidden" }}
      >
        <img src={avatarImg} alt="HĐ" className="u408-av-img" />
      </button>
      <span className="u408-dot" aria-hidden="true" />

      <div className="u408-m" role="menu" aria-label="Account menu">
        <div className="u408-hd" style={{ "--i": 0 }}>
          <b>Phạm Nguyễn Hoàng Đức</b>
          <span>501250503@stu.itc.edu.vn</span>
        </div>

        <button
          type="button"
          className="u408-it"
          role="menuitem"
          style={{ "--i": 1 }}
          onClick={() => {
            setIsOpen(false);
            onOpenProfile();
          }}
        >
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="9" cy="6.2" r="3.2" />
            <path d="M3 16c.6-3.2 3-5 6-5s5.4 1.8 6 5" />
          </svg>
          <span>Profile</span>
        </button>

        <button
          type="button"
          className="u408-it"
          role="menuitem"
          style={{ "--i": 2 }}
          onClick={() => {
            setIsOpen(false);
            alert(
              "Letters Social Mini - Bài kiểm tra giữa kỳ môn Ứng dụng Web (React + Vite)."
            );
          }}
        >
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="9" cy="9" r="7" />
            <path d="M7 7a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.4" />
            <path d="M9 12.8v.1" />
          </svg>
          <span>Help</span>
        </button>

        <div className="u408-hr" role="separator" style={{ "--i": 3 }} />

        <button
          type="button"
          className="u408-it is-out"
          role="menuitem"
          style={{ "--i": 4 }}
          onClick={() => {
            setIsOpen(false);
            if (onResetData) onResetData();
          }}
        >
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7" />
            <path d="M11.5 12.5 15 9l-3.5-3.5M15 9H7.5" />
          </svg>
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}

export default AccountMenu;