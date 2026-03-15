'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchResponse, KeywordRankResult } from '@/types';

// 애니메이션 variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3 },
  },
};

// 아이콘 컴포넌트
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const XCircleIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// 로딩 스피너 컴포넌트
const LoadingSpinner = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <svg className={`animate-spin ${sizeClasses[size]}`} fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );
};

export default function Home() {
  const [keyword, setKeyword] = useState('');
  const [placeUrl, setPlaceUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!keyword.trim()) {
      alert('검색 키워드를 입력해주세요.');
      return;
    }

    if (!placeUrl.trim()) {
      alert('플레이스 URL 또는 Place ID를 입력해주세요.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keyword, placeUrl }),
      });

      const data: SearchResponse = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Search error:', error);
      setResult({
        success: false,
        message: '검색 중 오류가 발생했습니다.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* 헤더 */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-12 pb-8 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/40 shadow-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-naver-green animate-pulse" />
            <span className="text-sm font-medium text-gray-600">네이버 지도 실시간 연동</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            플레이스 랭크
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-600 mb-6"
          >
            네이버 지도에서 내 플레이스의 검색 순위를 확인하세요
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link
              href="/seo"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              <SparklesIcon />
              SEO 키워드 분석 바로가기
            </Link>
          </motion.div>
        </div>
      </motion.header>

      {/* 메인 컨텐츠 */}
      <main className="px-4 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl mx-auto"
        >
          {/* 검색 폼 카드 */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-3xl shadow-xl shadow-gray-200/50 p-8 mb-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 검색 키워드 입력 */}
              <div>
                <label htmlFor="keyword" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <SearchIcon />
                  검색 키워드
                </label>
                <textarea
                  id="keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="예: 강남 피부과, 강남역 피부과, 신논현 피부과"
                  rows={3}
                  className="w-full px-4 py-3.5 bg-white/80 border-2 border-gray-100 rounded-xl focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all duration-200 placeholder:text-gray-400 resize-none"
                  required
                />
                <p className="mt-2 text-xs text-gray-500">
                  여러 키워드를 쉼표(,)로 구분하여 입력하세요. 각 키워드별 순위를 확인합니다.
                </p>
              </div>

              {/* 플레이스 URL/ID 입력 */}
              <div>
                <label htmlFor="placeUrl" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <MapPinIcon />
                  플레이스 URL 또는 ID
                </label>
                <input
                  type="text"
                  id="placeUrl"
                  value={placeUrl}
                  onChange={(e) => setPlaceUrl(e.target.value)}
                  placeholder="예: 1234567890 또는 플레이스 URL"
                  className="w-full px-4 py-3.5 bg-white/80 border-2 border-gray-100 rounded-xl focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all duration-200 placeholder:text-gray-400"
                  required
                />
                <p className="mt-2 text-xs text-gray-500">
                  네이버 플레이스 URL을 붙여넣거나 숫자 ID만 입력하세요
                </p>
              </div>

              {/* 검색 버튼 */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full gradient-naver text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-naver-green/30 hover:shadow-xl hover:shadow-naver-green/40 focus:outline-none focus:ring-4 focus:ring-naver-green/30 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-lg"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <LoadingSpinner size="sm" />
                    검색 중...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <SearchIcon />
                    순위 확인하기
                  </span>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* 로딩 상태 */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass rounded-2xl p-6 mb-8"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <LoadingSpinner size="md" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">검색 중입니다...</p>
                    <p className="text-sm text-gray-500">네이버 지도에서 정보를 가져오고 있어요</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 결과 카드 */}
          <AnimatePresence mode="wait">
            {result && !loading && (
              <motion.div
                key="result"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={`rounded-3xl shadow-xl p-8 ${
                  result.success
                    ? 'bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200'
                    : 'bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200'
                }`}
              >
                {/* 결과 헤더 */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      result.success ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                    }`}
                  >
                    {result.success ? <CheckCircleIcon /> : <XCircleIcon />}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${result.success ? 'text-emerald-800' : 'text-red-800'}`}>
                      {result.success ? '순위 확인 완료!' : '순위 확인 실패'}
                    </h3>
                    <p className={`text-sm ${result.success ? 'text-emerald-600' : 'text-red-600'}`}>
                      {result.message}
                    </p>
                  </div>
                </div>

                {/* 결과 상세 */}
                {result.success && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-4"
                  >
                    {/* 플레이스 정보 */}
                    {result.placeName && (
                      <div className="bg-white/80 rounded-xl p-4">
                        <p className="text-xs font-medium text-gray-500 mb-1">플레이스 이름</p>
                        <p className="text-lg font-semibold text-gray-800">{result.placeName}</p>
                      </div>
                    )}

                    {/* 키워드별 순위 테이블 */}
                    {result.keywordRanks && result.keywordRanks.length > 0 && (
                      <div className="bg-white rounded-2xl p-4 shadow-sm">
                        <p className="text-sm font-medium text-gray-500 mb-3">키워드별 순위</p>
                        <div className="space-y-2">
                          {result.keywordRanks.map((kr, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + index * 0.1 }}
                              className={`flex items-center justify-between p-3 rounded-xl ${
                                kr.found
                                  ? 'bg-emerald-50 border border-emerald-200'
                                  : 'bg-gray-50 border border-gray-200'
                              }`}
                            >
                              <span className="font-medium text-gray-700">{kr.keyword}</span>
                              {kr.found ? (
                                <span className="text-2xl font-bold text-emerald-600">
                                  {kr.rank}<span className="text-sm font-normal">위</span>
                                </span>
                              ) : (
                                <span className="text-sm text-gray-400">순위권 외</span>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 기존 단일 순위 (하위 호환) */}
                    {result.rank && !result.keywordRanks && (
                      <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring' }}
                        className="bg-white rounded-2xl p-6 text-center shadow-sm"
                      >
                        <p className="text-sm font-medium text-gray-500 mb-2">검색 순위</p>
                        <p className="text-6xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                          {result.rank}
                          <span className="text-3xl">위</span>
                        </p>
                      </motion.div>
                    )}

                    {/* 키워드 태그 */}
                    {result.keywords && result.keywords.length > 0 && (
                      <div className="bg-white/80 rounded-xl p-4">
                        <p className="text-xs font-medium text-gray-500 mb-3">대표 키워드</p>
                        <div className="flex flex-wrap gap-2">
                          {result.keywords.map((kw, index) => (
                            <motion.span
                              key={index}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4 + index * 0.05 }}
                              className="px-3 py-1.5 bg-primary-100 text-primary-700 text-sm font-medium rounded-full"
                            >
                              {kw}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 실패해도 키워드 결과 있으면 표시 */}
                {!result.success && result.keywordRanks && result.keywordRanks.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4"
                  >
                    <div className="bg-white/50 rounded-xl p-4">
                      <p className="text-sm font-medium text-gray-500 mb-3">키워드별 검색 결과</p>
                      <div className="space-y-2">
                        {result.keywordRanks.map((kr, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-200"
                          >
                            <span className="font-medium text-gray-700">{kr.keyword}</span>
                            <span className="text-sm text-gray-400">
                              상위 {kr.totalResults}개 내 없음
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* 푸터 */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="py-8 text-center"
      >
        <p className="text-sm text-gray-500">
          네이버 지도 데이터를 실시간으로 분석합니다
        </p>
      </motion.footer>
    </div>
  );
}
