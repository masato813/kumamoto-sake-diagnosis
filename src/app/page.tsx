'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
      {/* 装飾的な背景要素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-gold-200 to-gold-300 rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-primary-200 to-primary-300 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-8 min-h-screen">
        {/* ヘッダー */}
        <header className="text-center mb-16">
          <div className="inline-block p-3 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full mb-6 animate-glow">
            <div className="text-5xl">🍶</div>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-primary-700 via-gold-600 to-primary-800 bg-clip-text text-transparent font-serif">
            くまもと推し酒診断
          </h1>
          <p className="text-lg md:text-2xl text-secondary-700 max-w-3xl mx-auto animate-slide-up leading-relaxed">
            あなたの性格から、熊本の歴史的偉人になぞらえた
            <span className="text-primary-600 font-semibold">推し酒タイプ</span>
            を見つけよう
          </p>
        </header>

        {/* メインコンテンツ */}
        <main className="text-center max-w-6xl mx-auto mb-16">
                  {/* キャラクター紹介 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {[
            { name: '加藤清正', title: '論理の城主', color: 'from-primary-500 to-primary-700', icon: '🏰' },
            { name: '天草四郎', title: '閃光の革命家', color: 'from-gold-500 to-gold-700', icon: '⚡' },
            { name: '宮本武蔵', title: '孤高の求道者', color: 'from-secondary-600 to-secondary-800', icon: '⚔️' },
            { name: '細川ガラシャ', title: '慈愛の貴婦人', color: 'from-accent-500 to-accent-700', icon: '🌸' },
            { name: '夏目漱石', title: '知性の文豪', color: 'from-blue-500 to-blue-700', icon: '📚' },
            { name: '北里柴三郎', title: '未来を拓く科学者', color: 'from-green-500 to-green-700', icon: '🔬' },
          ].map((character, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${character.color} text-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl transform hover:scale-105 transition-all duration-500 animate-scale-in group cursor-pointer`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                {character.icon}
              </div>
              <h3 className="font-bold text-base sm:text-lg lg:text-xl mb-1 sm:mb-2">{character.name}</h3>
              <p className="text-xs sm:text-sm opacity-90 font-medium">{character.title}</p>
              <div className="mt-3 sm:mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white/60 rounded-full animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)', backgroundSize: '200% 100%' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>

          {/* 診断の特徴 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-10 mb-12 sm:mb-16 border border-white/20">
            <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 bg-gradient-to-r from-primary-600 to-gold-600 bg-clip-text text-transparent">
              診断の特徴
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl sm:text-3xl">🎯</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 sm:mb-3 text-base sm:text-lg">10個の質問</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  あなたの性格や好みを深く理解するための質問に答えていきます
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl sm:text-3xl">🏛️</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 sm:mb-3 text-base sm:text-lg">歴史的偉人</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  熊本ゆかりの偉人になぞらえて、あなたの推し酒タイプを診断
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-accent-100 to-accent-200 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl sm:text-3xl">🍶</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 sm:mb-3 text-base sm:text-lg">おすすめ酒</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  あなたのタイプにぴったりの熊本県産酒を3銘柄ご紹介
                </p>
              </div>
            </div>
          </div>

          {/* 診断開始ボタン */}
          <div className="text-center">
            <Link
              href="/diagnosis"
              className={`group inline-block px-8 sm:px-16 py-6 sm:py-8 text-lg sm:text-2xl font-bold text-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl transform transition-all duration-500 animate-bounce-in relative overflow-hidden ${
                isHovered
                  ? 'scale-110 shadow-3xl'
                  : 'scale-100'
              } bg-gradient-to-r from-primary-600 to-gold-600 hover:from-primary-700 hover:to-gold-700`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span className="relative z-10">診断をはじめる</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-400 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="block text-xs sm:text-sm font-normal mt-1 sm:mt-2 opacity-90 relative z-10">
                約3-4分で完了
              </span>
            </Link>
          </div>
        </main>

        {/* フッター */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>© 2024 くまもと推し酒診断. All rights reserved.</p>
          <p className="mt-2">
            お酒は20歳になってから。飲酒運転は法律で禁止されています。
          </p>
        </footer>
      </div>
    </div>
  );
} 