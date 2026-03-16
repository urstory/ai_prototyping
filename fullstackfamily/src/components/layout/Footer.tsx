import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-fullstack">Fullstack</span>
              <span className="logo-family">Family</span>
            </div>
            <p className="footer-description">
              전문 개발자들과 함께하는<br />
              체계적인 풀스택 개발 교육 플랫폼
            </p>
          </div>
          <div className="footer-section">
            <h3 className="footer-title">서비스</h3>
            <ul className="footer-links">
              <li><Link href="/courses">강의</Link></li>
              <li><Link href="/instructors">강사</Link></li>
              <li><Link href="/community">커뮤니티</Link></li>
              <li><Link href="/enterprise">기업 교육</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3 className="footer-title">지원</h3>
            <ul className="footer-links">
              <li><Link href="/help">도움말</Link></li>
              <li><Link href="/contact">문의하기</Link></li>
              <li><Link href="/faq">자주 묻는 질문</Link></li>
              <li><Link href="/support">고객 지원</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 FullstackFamily. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
} 