import React, { useState } from 'react';
import { Bell, LogOut, Mail, Moon, Search, Shield, Sun, User, X } from 'lucide-react';
import { Avatar } from '../common/HireloopUI';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNotify: (msg: string) => void;
  userEmail: string;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Header({
  isDark,
  onToggleTheme,
  onNotify,
  userEmail,
  onLogout,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [showProfile, setShowProfile] = useState(false);
  const displayName = userEmail.split('@')[0] || 'Recruiter';

  return (
    <header className="top" style={{ position: 'relative' }}>
      <div className="sr">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search candidates, jobs…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="sp" />
      <button type="button" className="ib" onClick={onToggleTheme} aria-label="Toggle theme">
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <button
        type="button"
        className="ib"
        onClick={() => onNotify('3 new notifications')}
        aria-label="Notifications"
      >
        <Bell size={18} />
      </button>
      <button
        type="button"
        className="ib"
        onClick={onLogout}
        title={`Sign out (${userEmail})`}
        aria-label="Sign out"
      >
        <LogOut size={18} />
      </button>
      <button
        type="button"
        onClick={() => setShowProfile((prev) => !prev)}
        aria-label="Open profile details"
        title="View profile"
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          borderRadius: '50%',
          display: 'inline-flex',
        }}
      >
        <Avatar name={displayName} index={0} size={42} />
      </button>

      {showProfile && (
        <div
          className="cd"
          role="dialog"
          aria-label="Profile details"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            width: 280,
            zIndex: 50,
            padding: 18,
            display: 'grid',
            gap: 12,
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.22)',
          }}
        >
          <div className="row">
            <Avatar name={displayName} index={0} size={44} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: 'block', textTransform: 'capitalize' }}>{displayName}</b>
              <span className="mu" style={{ fontSize: 12 }}>
                Talent Acquisition Lead
              </span>
            </div>
            <div className="sp" />
            <button
              type="button"
              className="ib"
              onClick={() => setShowProfile(false)}
              aria-label="Close profile"
              style={{ width: 28, height: 28 }}
            >
              <X size={14} />
            </button>
          </div>
          <div style={{ borderTop: '1px solid var(--bd)', paddingTop: 10, display: 'grid', gap: 8, fontSize: 13 }}>
            <div className="row" style={{ gap: 8 }}>
              <Mail size={14} className="mu" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{userEmail}</span>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <User size={14} className="mu" />
              <span>Pro workspace · Active</span>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <Shield size={14} className="mu" />
              <span>Role: Admin Recruiter</span>
            </div>
          </div>
          <button
            type="button"
            className="bt"
            onClick={() => {
              setShowProfile(false);
              onLogout();
            }}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      )}
    </header>
  );
}
