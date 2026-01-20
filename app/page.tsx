'use client';

import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import ClipLoader from 'react-spinners/ClipLoader';
import { motion, AnimatePresence } from 'framer-motion';

// 🔴 [필수] 배포하신 Google Apps Script URL을 아래 따옴표 안에 넣어주세요!
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxGQcKJXouigCqd5M3nDVuYH3TP6p0kHG7Dj5Xm6MYfji_xsrTrVyvy7vZ__ToouCTJ/exec';

type Step =
  | 'INTRO'
  | 'NAME'
  | 'SIZE'
  | 'SATISFACTION'
  | 'PAIN'
  | 'PHONE'
  | 'SUCCESS'
  | 'EXIT_HAPPY';

export default function MediFitDiagnosticForm() {
  const [currentStep, setCurrentStep] = useState<Step>('INTRO');
  const [formData, setFormData] = useState({
    hospitalName: '',
    channelSize: '',
    satisfaction: '',
    painPoint: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  // 단계별 진행률 계산
  useEffect(() => {
    const steps = ['INTRO', 'NAME', 'SIZE', 'SATISFACTION', 'PAIN', 'PHONE'];
    const idx = steps.indexOf(currentStep);
    if (idx >= 0) {
      setProgress((idx / (steps.length - 1)) * 100);
    }
  }, [currentStep]);

  const updateData = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const submitForm = async (finalPhone: string) => {
    setIsSubmitting(true);
    const payload = { ...formData, phone: finalPhone };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setCurrentStep('SUCCESS');
      toast.success('리포트 신청이 완료되었습니다.');
    } catch (err) {
      console.error(err);
      toast.error('전송 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, nextStep: Step) => {
    if (e.key === 'Enter') setCurrentStep(nextStep);
  };

  const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  // 현재 단계 번호 표시 헬퍼
  const getStepNumber = () => {
    const steps = ['NAME', 'SIZE', 'SATISFACTION', 'PAIN', 'PHONE'];
    const idx = steps.indexOf(currentStep);
    return idx >= 0 ? idx + 1 : 0;
  };

  return (
    <>
      <style jsx global>{`
        @import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css");
        body { font-family: "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif; }
      `}</style>

      {/* 배경: 신뢰감을 주는 차분한 슬레이트 블루 톤 */}
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4">
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#fff',
              color: '#334155',
              fontWeight: '600',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            },
          }}
        />

        {/* 메인 카드 */}
        <div className="w-full max-w-md bg-white p-6 sm:p-10 rounded-[2rem] shadow-2xl shadow-slate-200 border border-slate-100 relative overflow-hidden flex flex-col min-h-[500px] justify-center">
          {/* 상단 프로그레스 바 */}
          {currentStep !== 'INTRO' &&
            currentStep !== 'SUCCESS' &&
            currentStep !== 'EXIT_HAPPY' && (
              <div className="absolute top-0 left-0 w-full p-6 pb-0">
                <div className="flex justify-between items-center mb-2 text-xs font-bold text-slate-400">
                  <span className="text-blue-600">진단 분석 중</span>
                  <span>{getStepNumber()} / 5</span>
                </div>
                <div className="h-1.5 bg-slate-100 w-full rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}

          <AnimatePresence mode="wait">
            {/* STEP 0: 인트로 */}
            {currentStep === 'INTRO' && (
              <motion.div
                key="intro"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-center space-y-6"
              >
                <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold rounded-full tracking-wide">
                  무료 마케팅 진단
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 leading-tight break-keep">
                  병원
                  <span className="text-[#FF0000]"> 유튜브</span>·
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
                    {' '}
                    인스타그램
                  </span>
                  <br />
                  <span className="text-slate-800">실속 진단하기</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed break-keep">
                  화려한 마케팅에 속지 마세요.
                  <br />
                  우리 병원의{' '}
                  <span className="font-bold text-slate-800 bg-blue-50 px-1">
                    실제 매출 기여도
                  </span>
                  를<br />
                  냉정하게 분석해 드립니다.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setCurrentStep('NAME')}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all text-lg shadow-lg shadow-blue-200 active:scale-[0.98]"
                  >
                    무료 진단 시작하기
                  </button>
                  <p className="text-xs text-slate-400 mt-3">
                    소요시간: 약 1분 • 별도 회원가입 없음
                  </p>
                </div>
              </motion.div>
            )}

            {/* STEP 1: 병원명 */}
            {currentStep === 'NAME' && (
              <motion.div
                key="name"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-8"
              >
                <label className="block text-2xl font-bold mb-8 text-slate-800 break-keep">
                  원장님의 <span className="text-blue-600">병원명</span>을<br />
                  알려주세요.
                </label>
                <input
                  autoFocus
                  type="text"
                  className="w-full bg-slate-50 border-b-2 border-slate-200 rounded-t-lg p-4 text-slate-900 text-xl placeholder-slate-300 focus:bg-white focus:border-blue-600 focus:outline-none transition-all"
                  placeholder="예: 메디핏 성형외과"
                  value={formData.hospitalName}
                  onChange={(e) => updateData('hospitalName', e.target.value)}
                  onKeyDown={(e) =>
                    formData.hospitalName && handleKeyDown(e, 'SIZE')
                  }
                />
                <button
                  disabled={!formData.hospitalName}
                  onClick={() => setCurrentStep('SIZE')}
                  className="mt-8 w-full py-4 bg-slate-900 hover:bg-slate-800 text-white disabled:bg-slate-200 disabled:text-slate-400 rounded-2xl font-bold transition-all text-lg"
                >
                  다음
                </button>
              </motion.div>
            )}

            {/* STEP 2: 채널 규모 */}
            {currentStep === 'SIZE' && (
              <motion.div
                key="size"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-8"
              >
                <h3 className="text-2xl font-bold mb-8 text-slate-800 leading-snug break-keep">
                  현재 운영 중인 채널의
                  <br />
                  <span className="text-blue-600">규모</span>는 어느 정도인가요?
                </h3>
                <div className="space-y-3">
                  {[
                    { label: '🐣 이제 막 시작 (1천 명 미만)', val: '1천미만' },
                    { label: '🏃 열심히 성장 중 (1천~5천 명)', val: '1천-5천' },
                    {
                      label: '👑 어느 정도 자리 잡음 (1만 명 이상)',
                      val: '1만이상',
                    },
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => {
                        updateData('channelSize', item.val);
                        setCurrentStep('SATISFACTION');
                      }}
                      className="w-full p-5 text-left bg-white border border-slate-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 text-slate-600 font-semibold transition-all shadow-sm active:scale-[0.98]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 3: 만족도 */}
            {currentStep === 'SATISFACTION' && (
              <motion.div
                key="satisfaction"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-8"
              >
                <h3 className="text-2xl font-bold mb-2 text-slate-800">
                  솔직한 답변이 필요합니다.
                </h3>
                <p className="text-slate-500 text-sm mb-8 break-keep">
                  노력 대비{' '}
                  <span className="font-bold text-slate-700 bg-slate-100 px-1">
                    '실제 매출(신환)'
                  </span>{' '}
                  만족도
                </p>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      updateData('satisfaction', '매우만족');
                      setCurrentStep('EXIT_HAPPY');
                    }}
                    className="w-full p-5 text-left bg-white border border-slate-200 rounded-2xl hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 text-slate-600 font-semibold transition-all shadow-sm"
                  >
                    😍 매우 만족 (이대로만 하면 됨)
                  </button>
                  <button
                    onClick={() => {
                      updateData('satisfaction', '글쎄요');
                      setCurrentStep('PAIN');
                    }}
                    className="w-full p-5 text-left bg-white border border-slate-200 rounded-2xl hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 font-semibold transition-all shadow-sm"
                  >
                    🤔 글쎄요 (매출 연결이 아쉬움)
                  </button>
                  <button
                    onClick={() => {
                      updateData('satisfaction', '불만족');
                      setCurrentStep('PAIN');
                    }}
                    className="w-full p-5 text-left bg-white border border-slate-200 rounded-2xl hover:border-red-400 hover:bg-red-50 hover:text-red-700 text-slate-600 font-semibold transition-all shadow-sm"
                  >
                    😡 불만족 (실속이 전혀 없음)
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: 답답한 점 */}
            {currentStep === 'PAIN' && (
              <motion.div
                key="pain"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-8"
              >
                <h3 className="text-2xl font-bold mb-8 text-slate-800 leading-snug break-keep">
                  현재 가장{' '}
                  <span className="text-slate-900 decoration-4 decoration-blue-200 underline underline-offset-4">
                    해결하고 싶은 과제
                  </span>
                  는?
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    '소재 고갈',
                    '영상 퀄리티',
                    '상위노출 안 됨',
                    '환자가 안 옴',
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        updateData('painPoint', item);
                        setCurrentStep('PHONE');
                      }}
                      className="aspect-square flex items-center justify-center bg-white border border-slate-200 rounded-2xl hover:bg-slate-800 hover:text-white hover:border-transparent text-slate-600 font-bold text-lg transition-all shadow-sm hover:shadow-lg hover:-translate-y-1"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 5: 연락처 (최종 수정: 신뢰/분석 중심) */}
            {currentStep === 'PHONE' && (
              <motion.div
                key="phone"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-8"
              >
                {/* 리포트 스타일의 안내 박스: 블루/그레이 톤으로 신뢰도 상승 */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl mb-8 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                  <h4 className="text-slate-800 font-bold text-lg mb-3 flex items-center gap-2">
                    📊 진단 결과:{' '}
                    <span className="text-blue-600">'매출 전환 정체기'</span>
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed break-keep">
                    채널은 성장했지만, 실제 구매 여정(Customer Journey) 설계가
                    느슨합니다.
                    <br />
                    <br />
                    <b>우리 병원에 지금 꼭 필요한 3가지 보완점</b>을 정리하여
                    문자로 보내드리겠습니다.
                  </p>
                </div>

                <label className="block text-md font-bold mb-3 text-slate-800">
                  분석 리포트를 받을 연락처
                </label>
                <input
                  autoFocus
                  type="tel"
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-5 text-slate-900 text-xl tracking-widest font-bold focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-50 focus:outline-none mb-6 transition-all"
                  placeholder="010-0000-0000"
                  value={formData.phone}
                  onChange={(e) => updateData('phone', e.target.value)}
                />

                <button
                  onClick={() => submitForm(formData.phone)}
                  disabled={isSubmitting || formData.phone.length < 10}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl text-xl hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <ClipLoader size={24} color="#ffffff" />
                  ) : (
                    '무료 진단 리포트 받기'
                  )}
                </button>
                <p className="text-xs text-slate-400 text-center mt-4">
                  *보내주신 정보는 진단 결과 발송 목적으로만 활용됩니다.
                </p>
              </motion.div>
            )}

            {/* FINAL: 제출 완료 */}
            {currentStep === 'SUCCESS' && (
              <motion.div
                key="success"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-center py-12"
              >
                <div className="text-7xl mb-6 animate-pulse">📋</div>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-4">
                  접수되었습니다.
                </h3>
                <p className="text-slate-500 text-lg leading-relaxed break-keep">
                  데이터를 바탕으로 한<br />
                  <span className="font-bold text-blue-600">
                    맞춤형 분석 리포트
                  </span>
                  를<br />
                  빠른 시일 내에 전달해 드리겠습니다.
                </p>
              </motion.div>
            )}

            {/* EXIT: 해피 엔딩 */}
            {currentStep === 'EXIT_HAPPY' && (
              <motion.div
                key="exit_happy"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-center py-12"
              >
                <div className="text-7xl mb-6">🎉</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  축하합니다!
                </h3>
                <p className="text-slate-500 leading-relaxed mb-8 break-keep">
                  이미 훌륭하게 채널을 운영하고 계시네요.
                  <br />
                  <span className="text-sm mt-2 block">
                    (저희 솔루션이 필요 없는 상위 1%이십니다 👍)
                  </span>
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 rounded-full bg-slate-100 text-slate-500 text-sm font-medium hover:bg-slate-200 transition-colors"
                >
                  처음으로 돌아가기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
