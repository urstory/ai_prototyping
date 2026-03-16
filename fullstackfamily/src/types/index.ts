// 공통 컴포넌트 Props 타입
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// 강의 관련 타입
export interface Course {
  id: number;
  title: string;
  description: string;
  image: string;
  price: string;
  rating: number;
  reviewCount: number;
  instructor?: Instructor;
  category?: string;
  duration?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
}

// 강사 관련 타입
export interface Instructor {
  id: number;
  name: string;
  role: string;
  image: string;
  students: number;
  rating: number;
  bio?: string;
  expertise?: string[];
}

// 카테고리 관련 타입
export interface Category {
  id: string;
  name: string;
  count: number;
  icon: string;
  description?: string;
}

// 네비게이션 관련 타입
export interface NavMenuItem {
  id: string;
  label: string;
  href: string;
  children?: NavMenuItem[];
}

// 통계 관련 타입
export interface Stat {
  number: string;
  label: string;
  description?: string;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 페이지네이션 타입
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: Pagination;
} 