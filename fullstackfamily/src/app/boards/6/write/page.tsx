'use client';

import React, { useState } from 'react';
import { Meet42Editor, type ToolbarButton } from 'meet42-editor';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { COLORS, SPACING, FONT_SIZES, FONT_WEIGHTS } from '@/constants/designSystem';

export default function WritePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 이미지 업로드 핸들러
  const handleImageUpload = async (file: File): Promise<string> => {
    // 실제 환경에서는 서버로 업로드
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve(e.target?.result as string);
      };
      reader.onerror = () => {
        reject(new Error('이미지 업로드에 실패했습니다.'));
      };
      reader.readAsDataURL(file);
    });
  };

  // 커스텀 툴바 버튼들
  const customButtons: ToolbarButton[] = [
    {
      id: 'insert-date',
      label: '날짜 삽입',
      icon: '📅',
      onClick: (editor: any) => {
        const now = new Date().toLocaleDateString('ko-KR');
        editor.chain().focus().insertContent(` ${now} `).run();
      },
    },
    {
      id: 'insert-divider',
      label: '구분선 삽입',
      icon: '➖',
      onClick: (editor: any) => {
        editor.chain().focus().insertContent('<hr>').run();
      },
    },
  ];

  // 임시 저장 핸들러
  const handleSaveDraft = () => {
    const draft = { title, content };
    localStorage.setItem('draft-post', JSON.stringify(draft));
    alert('임시 저장되었습니다.');
  };

  // 게시글 제출 핸들러
  const handleSubmit = async () => {
    if (!title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }

    if (!content.trim()) {
      alert('내용을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 실제 환경에서는 서버로 POST 요청
      const response = await fetch('/api/boards/6/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
        }),
      });

      if (response.ok) {
        localStorage.removeItem('draft-post'); // 임시 저장 데이터 제거
        alert('게시글이 성공적으로 등록되었습니다.');
        // 게시글 목록 페이지로 이동
        window.location.href = '/boards/6';
      } else {
        throw new Error('게시글 등록에 실패했습니다.');
      }
    } catch (error) {
      console.error('게시글 등록 오류:', error);
      alert('게시글 등록에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 페이지 로드 시 임시 저장 데이터 복원
  React.useEffect(() => {
    const savedDraft = localStorage.getItem('draft-post');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        setTitle(draft.title || '');
        setContent(draft.content || '');
      } catch (error) {
        console.error('임시 저장 데이터 복원 오류:', error);
      }
    }
  }, []);

  return (
    <MainLayout>
      <div className="write-page">
        <div className="write-container">
          {/* 헤더 */}
          <div className="write-header">
            <h1 className="write-title">게시글 작성</h1>
            <div className="write-actions">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleSaveDraft}
                disabled={isSubmitting}
              >
                임시 저장
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? '등록 중...' : '등록'}
              </Button>
            </div>
          </div>

          {/* 제목 입력 */}
          <div className="title-section">
            <input
              type="text"
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="title-input"
              maxLength={100}
            />
            <div className="title-count">
              {title.length}/100
            </div>
          </div>

          {/* 에디터 */}
          <div className="editor-section">
            <Meet42Editor
              config={{
                placeholder: '내용을 입력하세요...',
                content: content,
                onUpdate: setContent,
                imageUploadHandler: handleImageUpload,
                enableImageResize: true,
                enableLinkPreview: true,
                enableTable: true,
                maxImageWidth: 800,
                maxImageHeight: 600,
                onFocus: () => console.log('에디터 포커스'),
                onBlur: () => console.log('에디터 블러'),
              }}
              toolbar={{
                showHeadingSelect: true,
                showTextColor: true,
                showHighlight: true,
                showTextAlign: true,
                showList: true,
                showTable: true,
                showImage: true,
                showLink: true,
                showCode: true,
                showBlockquote: true,
                customButtons,
              }}
              colorPalette={{
                textColors: [
                  COLORS.TEXT_BLACK,
                  COLORS.PRIMARY_BLUE,
                  COLORS.ACCENT_RED,
                  '#00C73C',
                  '#FF6B35',
                  '#4ECDC4',
                ],
                highlightColors: [
                  '#FFEB3B',
                  '#E1F5FE',
                  '#F3E5F5',
                  '#E8F5E8',
                  '#FFF3E0',
                  '#FCE4EC',
                ],
              }}
              events={{
                onCreate: (editor: any) => console.log('에디터 생성됨:', editor),
                onSelectionUpdate: (editor: any) => console.log('선택 변경됨'),
              }}
              height={500}
              className="main-editor"
            />
          </div>

          {/* 작성 가이드 */}
          <div className="writing-guide">
            <h3>작성 가이드</h3>
            <ul>
              <li>정확하고 구체적인 제목을 작성해주세요.</li>
              <li>다른 사용자에게 도움이 되는 내용을 작성해주세요.</li>
              <li>이미지는 드래그 앤 드롭으로 간편하게 업로드할 수 있습니다.</li>
              <li>링크를 입력하면 자동으로 프리뷰가 생성됩니다.</li>
              <li>임시 저장 기능을 활용해 안전하게 작성하세요.</li>
            </ul>
          </div>
        </div>
      </div>

      <style jsx>{`
        .write-page {
          padding: ${SPACING.XL} 0;
          min-height: 100vh;
          background-color: ${COLORS.WHITE};
        }

        .write-container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 ${SPACING.M};
        }

        .write-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: ${SPACING.XL};
          padding-bottom: ${SPACING.M};
          border-bottom: 1px solid ${COLORS.BORDER_GRAY};
        }

        .write-title {
          font-size: ${FONT_SIZES.XL};
          font-weight: ${FONT_WEIGHTS.BOLD};
          color: ${COLORS.TEXT_BLACK};
          margin: 0;
        }

        .write-actions {
          display: flex;
          gap: ${SPACING.S};
        }

        .title-section {
          position: relative;
          margin-bottom: ${SPACING.XL};
        }

        .title-input {
          width: 100%;
          padding: ${SPACING.M};
          border: 2px solid ${COLORS.BORDER_GRAY};
          border-radius: 8px;
          font-size: ${FONT_SIZES.L};
          font-weight: ${FONT_WEIGHTS.SEMIBOLD};
          color: ${COLORS.TEXT_BLACK};
          background-color: ${COLORS.WHITE};
          transition: all 0.2s ease;
        }

        .title-input:focus {
          outline: none;
          border-color: ${COLORS.PRIMARY_BLUE};
          box-shadow: 0 0 0 3px ${COLORS.PRIMARY_BLUE}20;
        }

        .title-input::placeholder {
          color: ${COLORS.TEXT_GRAY};
        }

        .title-count {
          position: absolute;
          right: ${SPACING.M};
          top: ${SPACING.M};
          font-size: ${FONT_SIZES.XS};
          color: ${COLORS.TEXT_GRAY};
        }

        .editor-section {
          margin-bottom: ${SPACING.XL};
        }

        .editor-section :global(.main-editor) {
          border: 2px solid ${COLORS.BORDER_GRAY};
          border-radius: 8px;
          overflow: hidden;
          background-color: ${COLORS.WHITE};
        }

        .editor-section :global(.main-editor:focus-within) {
          border-color: ${COLORS.PRIMARY_BLUE};
          box-shadow: 0 0 0 3px ${COLORS.PRIMARY_BLUE}20;
        }

        .writing-guide {
          background-color: ${COLORS.BACKGROUND_GRAY};
          padding: ${SPACING.M};
          border-radius: 8px;
          border-left: 4px solid ${COLORS.PRIMARY_BLUE};
        }

        .writing-guide h3 {
          font-size: ${FONT_SIZES.M};
          font-weight: ${FONT_WEIGHTS.BOLD};
          color: ${COLORS.TEXT_BLACK};
          margin: 0 0 ${SPACING.S} 0;
        }

        .writing-guide ul {
          margin: 0;
          padding-left: ${SPACING.M};
        }

        .writing-guide li {
          font-size: ${FONT_SIZES.S};
          color: ${COLORS.TEXT_GRAY};
          margin-bottom: ${SPACING.XS};
        }

        .writing-guide li:last-child {
          margin-bottom: 0;
        }

        /* 모바일 반응형 */
        @media (max-width: 768px) {
          .write-container {
            padding: 0 ${SPACING.S};
          }

          .write-header {
            flex-direction: column;
            align-items: flex-start;
            gap: ${SPACING.S};
          }

          .write-actions {
            width: 100%;
            justify-content: flex-end;
          }

          .title-input {
            font-size: ${FONT_SIZES.M};
          }
        }
      `}</style>
    </MainLayout>
  );
} 