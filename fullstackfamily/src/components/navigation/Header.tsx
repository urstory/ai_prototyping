'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [activeGnbMenu, setActiveGnbMenu] = useState('courses');
  const [activeCategory, setActiveCategory] = useState('courses');
  const pathname = usePathname();

  const toggleSideNav = () => {
    setIsSideNavOpen(!isSideNavOpen);
  };

  const closeSideNav = () => {
    setIsSideNavOpen(false);
  };

  const toggleCategory = (category: string) => {
    setActiveCategory(activeCategory === category ? '' : category);
  };

  const handleGnbHover = (menu: string) => {
    setActiveGnbMenu(menu);
  };

  const handleLnbLeave = () => {
    setActiveGnbMenu('courses');
  };

  const gnbMenus = [
    { id: 'courses', label: '강의', href: '/courses' },
    { id: 'instructors', label: '강사', href: '/instructors' },
    { id: 'learning', label: '학습', href: '/learning' },
    { id: 'community', label: '커뮤니티', href: '/community' },
  ];

  const lnbMenus = {
    courses: [
      { label: '전체 강의', href: '/courses/all' },
      { label: '신규 강의', href: '/courses/new' },
      { label: '인기 강의', href: '/courses/popular' },
      { label: '무료 강의', href: '/courses/free' },
      { label: 'React', href: '/courses/react' },
      { label: 'Node.js', href: '/courses/nodejs' },
      { label: 'Python', href: '/courses/python' },
      { label: 'JavaScript', href: '/courses/javascript' },
    ],
    instructors: [
      { label: '인기 강사', href: '/instructors/popular' },
      { label: '신규 강사', href: '/instructors/new' },
      { label: '강사 지원', href: '/instructors/apply' },
      { label: '강사 가이드', href: '/instructors/guide' },
    ],
    learning: [
      { label: '내 강의실', href: '/learning/dashboard' },
      { label: '진도 관리', href: '/learning/progress' },
      { label: '수료증', href: '/learning/certificate' },
      { label: '학습 통계', href: '/learning/statistics' },
    ],
    community: [
      { label: '질문 & 답변', href: '/community/qna' },
      { label: '스터디 모집', href: '/community/study' },
      { label: '강의 후기', href: '/community/review' },
      { label: '자유 게시판', href: '/community/free' },
    ],
  };

  const sideNavCategories = [
    {
      id: 'courses',
      title: '강의',
      links: [
        { label: '전체 강의', href: '/courses/all' },
        { label: 'React', href: '/courses/react' },
        { label: 'Node.js', href: '/courses/nodejs' },
        { label: 'Python', href: '/courses/python' },
        { label: 'JavaScript', href: '/courses/javascript' },
        { label: '데이터베이스', href: '/courses/database' },
        { label: 'DevOps', href: '/courses/devops' },
      ],
    },
    {
      id: 'instructors',
      title: '강사',
      links: [
        { label: '인기 강사', href: '/instructors' },
        { label: '강사 지원', href: '/instructors/apply' },
      ],
    },
    {
      id: 'learning',
      title: '학습',
      links: [
        { label: '학습 대시보드', href: '/learning/dashboard' },
        { label: '진도 관리', href: '/learning/progress' },
        { label: '수료증', href: '/learning/certificate' },
      ],
    },
    {
      id: 'community',
      title: '커뮤니티',
      links: [
        { label: '질문 & 답변', href: '/community/qna' },
        { label: '스터디 모집', href: '/community/study' },
        { label: '강의 후기', href: '/community/review' },
      ],
    },
  ];

  const categoryIcons = [
    { id: 'programming', label: '개발', icon: '💻', href: '/courses/programming' },
    { id: 'design', label: '디자인', icon: '🎨', href: '/courses/design' },
    { id: 'marketing', label: '마케팅', icon: '📊', href: '/courses/marketing' },
    { id: 'business', label: '비즈니스', icon: '💼', href: '/courses/business' },
    { id: 'language', label: '언어', icon: '🗣️', href: '/courses/language' },
    { id: 'music', label: '음악', icon: '🎵', href: '/courses/music' },
    { id: 'data', label: '데이터', icon: '📈', href: '/courses/data' },
    { id: 'ai', label: 'AI', icon: '🤖', href: '/courses/ai' },
  ];

  const rankingKeywords = ['React', 'Python', 'JavaScript', '디자인'];

  // 키보드 이벤트 핸들러
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSideNavOpen) {
        closeSideNav();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSideNavOpen]);

  return (
    <>
      {/* 사이드 네비게이션 오버레이 */}
      <div 
        className={`side-nav-overlay ${isSideNavOpen ? 'active' : ''}`}
        onClick={closeSideNav}
      />
      
      {/* 사이드 네비게이션 */}
      <div className={`side-nav ${isSideNavOpen ? 'active' : ''}`}>
        <div className="side-nav-header">
          <div className="side-nav-logo">
            <Link href="/" onClick={closeSideNav}>
              <span className="logo-fullstack">Fullstack</span>
              <span className="logo-family">Family</span>
            </Link>
          </div>
          <button className="side-nav-close" onClick={closeSideNav}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div className="side-nav-auth">
          <Link href="/login" className="side-nav-login" onClick={closeSideNav}>
            로그인
          </Link>
          <Link href="/signup" className="side-nav-signup" onClick={closeSideNav}>
            회원가입
          </Link>
        </div>
        
        <nav className="side-nav-menu">
          {sideNavCategories.map((category) => (
            <div 
              key={category.id} 
              className={`side-nav-category ${activeCategory === category.id ? 'active' : ''}`}
            >
              <div 
                className="side-nav-category-header" 
                onClick={() => toggleCategory(category.id)}
              >
                <h3 className="side-nav-category-title">{category.title}</h3>
                <svg 
                  className="side-nav-category-icon" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  style={{ 
                    transform: activeCategory === category.id ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                  }}
                >
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              </div>
              <ul className="side-nav-links">
                {category.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={closeSideNav}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* PC GNB (Global Navigation Bar) */}
      <div className="pc-gnb">
        <div className="container">
          <div className="gnb-left">
            <Link href="/" className="logo">
              <span className="logo-fullstack">Fullstack</span>
              <span className="logo-family">Family</span>
            </Link>
            <nav className="gnb-menu">
              {gnbMenus.map((menu) => (
                <Link
                  key={menu.id}
                  href={menu.href}
                  className={`gnb-link ${activeGnbMenu === menu.id ? 'active' : ''}`}
                  data-menu={menu.id}
                  onMouseEnter={() => handleGnbHover(menu.id)}
                  onClick={(e) => e.preventDefault()}
                >
                  {menu.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="gnb-right">
            <div className="search-box">
              <input 
                type="text" 
                placeholder="원하는 강의를 검색하세요" 
                className="search-input"
              />
              <button className="search-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </button>
            </div>
            <Link href="/login" className="login-btn">로그인</Link>
            <Link href="/signup" className="signup-btn">회원가입</Link>
          </div>
        </div>
      </div>

      {/* PC LNB (Local Navigation Bar) */}
      <div className="pc-lnb" onMouseLeave={handleLnbLeave}>
        <div className="container">
          <div className="lnb-left">
            {Object.entries(lnbMenus).map(([menuId, links]) => (
              <nav 
                key={menuId}
                className={`lnb-menu ${activeGnbMenu !== menuId ? 'hidden' : ''}`}
                id={`lnb-${menuId}`}
              >
                {links.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`lnb-link ${index === 0 ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>

          <div className="lnb-right">
            <div className="ranking-keywords">
              <span className="ranking-label">인기 검색어</span>
              <div className="ranking-list">
                {rankingKeywords.map((keyword) => (
                  <span key={keyword} className="ranking-item">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 모바일 GNB */}
      <div className="mobile-gnb">
        <div className="container">
          <button className="hamburger-btn" onClick={toggleSideNav}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div className="mobile-spacer"></div>
          <Link href="/" className="logo">
            <span className="logo-fullstack">Fullstack</span>
            <span className="logo-family">Family</span>
          </Link>
          <div className="mobile-spacer"></div>
          <button className="mobile-search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
          <button className="mobile-notification-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>
        </div>
      </div>
      
      {/* 카테고리 아이콘 메뉴 (LNB 아래) */}
      <div className="category-icons pc-only">
        <div className="container">
          <div className="category-icon-grid">
            {categoryIcons.map((category) => (
              <Link key={category.id} href={category.href} className="category-icon-item">
                <div className="category-icon-image">{category.icon}</div>
                <span className="category-icon-label">{category.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header; 