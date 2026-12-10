'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '@/lib/tools';
import ThemeToggle from '@/components/ThemeToggle';

// Primary nav — mirrors the classic Home / Blog / About / Contact pattern.
// The quiz sections (#quiz, #seasons, #harmony, #undertone-test) only exist on
// the homepage, so anchor links are rooted at "/" and work correctly from
// any page (navigates home, then jumps to the section). Blog/About/Contact/
// FAQ are real standalone pages, not homepage anchors. Seasons/Harmony stay
// reachable by scrolling the homepage itself (and from the in-page stepper)
// rather than crowding the top bar.
const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#season-types', label: 'Seasons' },
  { href: '/guides', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

// Tools dropdown: photo-style cards. Each thumbnail is a set of swatches from
// that tool's own results, so the menu needs no image downloads.
const MENU_CARDS = [
  { href: '/#quiz', title: 'Color Analysis', sub: 'Your season and palette', bg: '#fdf2f8', swatches: ['#E8A87C', '#C38D9E', '#41B3A3', '#85A1C1', '#E27D60', '#8E6C88'] },
  { href: '/skin-tone-analyzer', title: 'Skin Tone Analyzer', sub: 'Depth and undertone', bg: '#fff7ed', swatches: ['#F3D7C2', '#E6BC98', '#C99369', '#A0693F', '#6F4529', '#3E2418'] },
  { href: '/undertone-test', title: 'Undertone Test', sub: 'Warm, cool or neutral', bg: '#f0f9ff', swatches: ['#E9B872', '#D98E54', '#C8A2C8', '#7B9ACC', '#B9B5A8', '#8A8F7A'] },
  { href: '/lipstick-color-finder', title: 'Lipstick Finder', sub: 'Nude to bold shades', bg: '#fff1f2', swatches: ['#D9967E', '#E2725B', '#D87093', '#B03A5B', '#9B2335', '#C21E3A'] },
  { href: '/hair-color-finder', title: 'Hair Color Finder', sub: 'Shades for your skin', bg: '#fefce8', swatches: ['#E5C07B', '#C9934E', '#8B4A2B', '#8C8279', '#4A2E1F', '#1F1A17'] },
  { href: '/foundation-undertone-finder', title: 'Foundation Finder', sub: 'Match undertone and depth', bg: '#faf5ff', swatches: ['#F5DCC8', '#EBC7A6', '#D9A982', '#BE8A62', '#8F5E3C', '#5C3A24'] },
  { href: '/contrast-test', title: 'Contrast Test', sub: 'Low, medium or high', bg: '#f8fafc', swatches: ['#F8F5F0', '#D8C3A5', '#A39E93', '#6E5A4B', '#3A2E28', '#111111'] },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const navRef = useRef(null);
  const burgerRef = useRef(null);
  const toolsRef = useRef(null);
  const toolsBtnRef = useRef(null);

  function closeAll() {
    setOpen(false);
    setToolsOpen(false);
  }

  useEffect(() => {
    function onKeydown(e) {
      if (e.key !== 'Escape') return;
      if (toolsOpen) {
        setToolsOpen(false);
        toolsBtnRef.current?.focus();
      } else if (open) {
        setOpen(false);
        burgerRef.current?.focus();
      }
    }
    function onClickOutside(e) {
      if (toolsOpen && toolsRef.current && !toolsRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
      if (
        open &&
        navRef.current &&
        !navRef.current.contains(e.target) &&
        !burgerRef.current?.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('click', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeydown);
      document.removeEventListener('click', onClickOutside);
    };
  }, [open, toolsOpen]);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-mark" src="/logo-mark.png" alt="" width="34" height="34" />
          <span>
            Color Analyzer Quiz
            <small>Free Color Season Analysis</small>
          </span>
        </Link>
        <nav
          className={`main-nav${open ? ' open' : ''}`}
          id="mainNav"
          aria-label="Primary"
          ref={navRef}
        >
          {NAV_LINKS.slice(0, 1).map((link) => (
            <Link key={link.href} href={link.href} onClick={closeAll}>
              {link.label}
            </Link>
          ))}
          <div className={`nav-tools${toolsOpen ? ' is-open' : ''}`} ref={toolsRef}>
            <button
              type="button"
              className="nav-tools-btn"
              ref={toolsBtnRef}
              aria-expanded={toolsOpen}
              aria-controls="toolsMenu"
              onClick={() => setToolsOpen((v) => !v)}
            >
              Tools
              <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
                <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-tools-menu nav-mega" id="toolsMenu" hidden={!toolsOpen}>
              <ul className="nm-cards">
                {MENU_CARDS.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="nm-card" onClick={closeAll}>
                      <span className="nm-thumb" style={{ background: c.bg }} aria-hidden="true">
                        {c.swatches.map((hex) => (
                          <span key={hex} style={{ background: hex }} />
                        ))}
                      </span>
                      <span className="nm-title">{c.title}</span>
                      <span className="nm-sub">{c.sub}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="nm-foot">
                <Link href="/#quiz" className="btn btn-primary btn-sm nm-cta" onClick={closeAll}>
                  Find my color season
                </Link>
                <Link href="/tools" className="nm-all" onClick={closeAll}>
                  See all {TOOLS.filter((t) => t.href !== '/embed-widget').length} free tools →
                </Link>
              </div>
            </div>
          </div>
          {NAV_LINKS.slice(1).map((link) => (
            <Link key={link.href} href={link.href} onClick={closeAll}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/#quiz" className="btn btn-primary btn-sm">
            Start Free Quiz
          </Link>
          <button
            className="hamburger"
            id="hamburgerBtn"
            ref={burgerRef}
            aria-expanded={open}
            aria-controls="mainNav"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
