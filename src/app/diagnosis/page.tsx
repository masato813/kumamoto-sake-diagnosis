'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions, calculateResult, CharacterType } from '@/lib/data';

export default function DiagnosisPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<CharacterType, number>>({
    kiyomasa: 0,
    amakusa: 0,
    musashi: 0,
    garasha: 0,
    soseki: 0,
    shibasaburo: 0,
  });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswer = (answerIndex: number) => {
    const answer = currentQuestion.answers[answerIndex];
    
    // スコアを更新
    const newScores = { ...scores };
    Object.entries(answer.scores).forEach(([character, score]) => {
      newScores[character as CharacterType] += score;
    });
    setScores(newScores);

    // 次の質問へ
    if (currentQuestionIndex < questions.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      // 最後の質問の場合、結果を計算して結果ページへ
      const result = calculateResult(newScores);
      router.push(`/result/${result}`);
    }
  };

  const goBack = () => {
    if (currentQuestionIndex > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
      {/* 装飾的な背景要素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-gold-200 to-gold-300 rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-primary-200 to-primary-300 rounded-full opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-8 min-h-screen">
        {/* ヘッダー */}
        <header className="text-center mb-12">
          <div className="inline-block p-2 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full mb-4 animate-glow">
            <div className="text-2xl">🍶</div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-800 mb-3 bg-gradient-to-r from-primary-700 via-gold-600 to-primary-800 bg-clip-text text-transparent">
            くまもと推し酒診断
          </h1>
          <p className="text-lg text-secondary-600 font-medium">
            質問 {currentQuestionIndex + 1} / {questions.length}
          </p>
        </header>

        {/* プログレスバー */}
        <div className="w-full max-w-3xl mb-12">
          <div className="bg-white/60 backdrop-blur-sm rounded-full h-4 shadow-inner border border-white/20">
            <div
              className="bg-gradient-to-r from-primary-500 via-gold-500 to-secondary-500 h-4 rounded-full transition-all duration-700 ease-out shadow-lg relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
          <div className="flex justify-between text-sm text-secondary-600 mt-3 font-medium">
            <span>開始</span>
            <span className="text-primary-600 font-bold">{Math.round(progress)}%</span>
            <span>完了</span>
          </div>
        </div>

        {/* 質問カード */}
        <div className={`w-full max-w-4xl transition-all duration-500 ${
          isTransitioning ? 'opacity-0 transform translate-x-8 scale-95' : 'opacity-100 transform translate-x-0 scale-100'
        }`}>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-10 border border-white/20">
            <h2 className="text-lg sm:text-xl lg:text-3xl font-bold text-gray-800 mb-6 sm:mb-10 text-center leading-relaxed font-serif">
              {currentQuestion.text}
            </h2>

            {/* 回答選択肢 */}
            <div className="space-y-4 sm:space-y-6">
              {currentQuestion.answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="group w-full p-4 sm:p-6 text-left bg-gradient-to-r from-gray-50 to-white hover:from-primary-50 hover:to-primary-100 border-2 border-transparent hover:border-primary-300 rounded-xl sm:rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-105 transform"
                >
                  <span className="text-gray-800 font-medium leading-relaxed text-base sm:text-lg group-hover:text-primary-700 transition-colors duration-300">
                    {answer.text}
                  </span>
                  <div className="mt-2 sm:mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-full h-1 bg-gradient-to-r from-primary-200 to-gold-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary-400 to-gold-400 rounded-full animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.6), transparent)', backgroundSize: '200% 100%' }}></div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 戻るボタン */}
        {currentQuestionIndex > 0 && (
          <button
            onClick={goBack}
            className="mt-10 px-8 py-4 text-secondary-600 hover:text-primary-600 transition-all duration-300 font-medium hover:scale-105 transform"
          >
            ← 前の質問に戻る
          </button>
        )}

        {/* フッター */}
        <footer className="mt-16 text-center text-secondary-500 text-sm">
          <p>お酒は20歳になってから。飲酒運転は法律で禁止されています。</p>
        </footer>
      </div>
    </div>
  );
} 