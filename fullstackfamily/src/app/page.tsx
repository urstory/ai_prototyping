import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const popularCourses = [
    {
      id: 1,
      title: 'React 완전정복 - 기초부터 실전까지',
      description: 'React의 기본 개념부터 고급 기술까지 체계적으로 학습하는 완전한 과정',
      image: 'https://placehold.co/300x200/35C5F0/FFFFFF/png?text=React+Complete',
      price: '₩128,000',
      rating: 4.8,
      reviewCount: 324,
    },
    {
      id: 2,
      title: 'Node.js 백엔드 개발 마스터',
      description: 'Express, MongoDB, JWT를 활용한 실전 백엔드 개발',
      image: 'https://placehold.co/300x200/00C73C/FFFFFF/png?text=Node.js+Backend',
      price: '₩95,000',
      rating: 4.9,
      reviewCount: 198,
    },
    {
      id: 3,
      title: 'Python 웹 개발 완전 가이드',
      description: 'Django와 Flask를 활용한 파이썬 웹 애플리케이션 개발',
      image: 'https://placehold.co/300x200/2F3438/FFFFFF/png?text=Python+Web',
      price: '₩110,000',
      rating: 4.7,
      reviewCount: 267,
    },
    {
      id: 4,
      title: 'JavaScript 심화 - 모던 웹 개발',
      description: 'ES6+, 비동기 프로그래밍, 모듈 시스템 완전 정복',
      image: 'https://placehold.co/300x200/757575/FFFFFF/png?text=JavaScript+Advanced',
      price: '₩89,000',
      rating: 4.8,
      reviewCount: 412,
    },
  ];

  const categories = [
    { name: '프론트엔드', count: 128, icon: '💻' },
    { name: '백엔드', count: 95, icon: '⚙️' },
    { name: '모바일', count: 67, icon: '📱' },
    { name: '데이터베이스', count: 42, icon: '🗄️' },
    { name: '클라우드', count: 38, icon: '☁️' },
    { name: 'DevOps', count: 29, icon: '🔧' },
  ];

  const instructors = [
    {
      id: 1,
      name: '김개발',
      role: '풀스택 개발자',
      image: 'https://placehold.co/120x120/35C5F0/FFFFFF/png?text=KIM',
      students: 12340,
      rating: 4.9,
    },
    {
      id: 2,
      name: '이프론트',
      role: 'React 전문가',
      image: 'https://placehold.co/120x120/00C73C/FFFFFF/png?text=LEE',
      students: 8750,
      rating: 4.8,
    },
    {
      id: 3,
      name: '박백엔드',
      role: 'Node.js 전문가',
      image: 'https://placehold.co/120x120/2F3438/FFFFFF/png?text=PARK',
      students: 6890,
      rating: 4.9,
    },
    {
      id: 4,
      name: '최데이터',
      role: '데이터 사이언티스트',
      image: 'https://placehold.co/120x120/757575/FFFFFF/png?text=CHOI',
      students: 4320,
      rating: 4.7,
    },
  ];

  const stats = [
    { number: '50,000+', label: '활성 사용자' },
    { number: '1,200+', label: '전문 강의' },
    { number: '98%', label: '수료율' },
    { number: '4.8', label: '평균 만족도' },
  ];

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="stars">
        {[...Array(5)].map((_, index) => (
          <span key={index}>
            {index < fullStars || (index === fullStars && hasHalfStar) ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  return (
    <MainLayout>
      {/* 히어로 섹션 */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">풀스택 개발자를 위한 학습 플랫폼</h1>
            <p className="hero-subtitle">전문 강사들과 함께하는 체계적인 풀스택 개발 교육으로 당신의 개발 목표를 달성하세요</p>
            <div className="hero-buttons">
              <Link href="/courses" className="btn btn-primary">강의 둘러보기</Link>
              <Link href="/signup" className="btn btn-secondary">무료 시작하기</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 인기 강의 */}
      <section className="popular-courses">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">인기 강의</h2>
            <p className="section-subtitle">가장 많은 개발자들이 선택한 강의를 확인하세요</p>
          </div>
          <div className="course-grid">
            {popularCourses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-image">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={300}
                    height={200}
                  />
                </div>
                <div className="course-info">
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  <div className="course-meta">
                    <span className="course-price">{course.price}</span>
                    <div className="course-rating">
                      {renderStars(course.rating)}
                      <span className="rating-text">{course.rating} ({course.reviewCount})</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 카테고리 */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">개발 분야별 학습</h2>
            <p className="section-subtitle">다양한 개발 분야에서 전문성을 키워보세요</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <div key={category.name} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count}개 강의</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 인기 강사 */}
      <section className="instructors">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">인기 강사</h2>
            <p className="section-subtitle">업계 전문가들과 함께 학습하세요</p>
          </div>
          <div className="instructor-grid">
            {instructors.map((instructor) => (
              <div key={instructor.id} className="instructor-card">
                <div className="instructor-avatar">
                  <Image
                    src={instructor.image}
                    alt={`${instructor.name} 강사`}
                    width={120}
                    height={120}
                  />
                </div>
                <h3 className="instructor-name">{instructor.name}</h3>
                <p className="instructor-role">{instructor.role}</p>
                <div className="instructor-stats">
                  <span>수강생 {instructor.students.toLocaleString()}명</span>
                  <span>평점 {instructor.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 학습 성과 */}
      <section className="achievements">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">함께 성장하는 개발자 커뮤니티</h2>
            <p className="section-subtitle">FullstackFamily와 함께한 개발자들의 성장</p>
          </div>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">지금 바로 시작하세요</h2>
            <p className="cta-subtitle">FullstackFamily에서 개발자로서의 새로운 여정을 시작해보세요</p>
            <Link href="/signup" className="btn btn-cta">무료로 시작하기</Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
