'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { characters, CharacterType } from '@/lib/data';
import { useState } from 'react';

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const characterId = params.characterId as CharacterType;
  const character = characters[characterId];
  const [isSharing, setIsSharing] = useState(false);

  if (!character) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            キャラクターが見つかりません
          </h1>
          <Link href="/" className="text-primary-600 hover:underline">
            トップページに戻る
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async (platform: string) => {
    setIsSharing(true);
    
    try {
      const shareData = {
        title: `くまもと推し酒診断 - ${character.title} ${character.name}タイプ`,
        text: `私は${character.title} ${character.name}タイプでした！あなたも診断してみませんか？`,
        url: window.location.href,
      };

      if (navigator.share && platform === 'native') {
        await navigator.share(shareData);
      } else if (platform === 'twitter') {
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`;
        window.open(twitterUrl, '_blank');
      } else if (platform === 'line') {
        const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(shareData.url)}`;
        window.open(lineUrl, '_blank');
      }
    } catch (error) {
      console.error('シェアに失敗しました:', error);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden py-8 px-4">
      {/* 装飾的な背景要素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-gold-200 to-gold-300 rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-primary-200 to-primary-300 rounded-full opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* ヘッダー */}
        <header className="text-center mb-16">
          <div className="inline-block p-3 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full mb-6 animate-glow">
            <div className="text-4xl">🎉</div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-800 mb-4 bg-gradient-to-r from-primary-700 via-gold-600 to-primary-800 bg-clip-text text-transparent">
            診断結果
          </h1>
          <p className="text-lg text-secondary-600 font-medium">
            あなたの推し酒タイプが判明しました！
          </p>
        </header>

        {/* 結果カード */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 mb-16 border border-white/20">
          {/* キャラクター情報 */}
          <div className="text-center mb-10">
            <div className="w-40 h-40 rounded-full mx-auto mb-8 animate-scale-in shadow-2xl overflow-hidden border-4 border-white">
              <img
                src={character.imageUrl}
                alt={`${character.name}の画像`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // 画像が読み込めない場合のフォールバック
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* フォールバック用の文字表示 */}
              <div 
                className="w-full h-full bg-gradient-to-br from-primary-500 via-gold-500 to-secondary-500 flex items-center justify-center"
                style={{ display: 'none' }}
              >
                <span className="text-6xl text-white font-bold">
                  {character.name.charAt(0)}
                </span>
              </div>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-primary-600 to-gold-600 bg-clip-text text-transparent">
              【{character.title}】{character.name} タイプ
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-lg">
              {character.description}
            </p>
          </div>

          {/* あなたに響く一杯 */}
          <div className="bg-gradient-to-r from-primary-50 via-gold-50 to-secondary-50 rounded-3xl p-8 mb-10 border border-primary-100">
            <h3 className="text-xl font-bold text-primary-800 mb-6 text-center font-serif">
              {character.catchphrase}
            </h3>
            <p className="text-gray-700 text-center leading-relaxed text-lg">
              {character.conclusion}
            </p>
          </div>

          {/* おすすめの方向性 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
              おすすめの方向性
            </h3>
            <p className="text-gray-700 leading-relaxed text-center text-lg">
              {character.direction}
            </p>
          </div>
        </div>

        {/* おすすめ県産酒 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-10 mb-12 sm:mb-16 border border-white/20">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center bg-gradient-to-r from-primary-600 to-gold-600 bg-clip-text text-transparent">
            おすすめ県産酒
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {character.recommendedSake.map((sake, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 transform group">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg overflow-hidden border-2 border-gray-200">
                     <img
                       src={sake.imageUrl}
                       alt={`${sake.name}の画像`}
                       className="w-full h-full object-cover"
                       onError={(e) => {
                         // 画像が読み込めない場合のフォールバック
                         const target = e.target as HTMLImageElement;
                         target.style.display = 'none';
                         const fallback = target.nextElementSibling as HTMLElement;
                         if (fallback) fallback.style.display = 'flex';
                       }}
                     />
                     {/* フォールバック用のアイコン表示 */}
                     <div 
                       className="w-full h-full bg-gradient-to-br from-primary-400 via-gold-400 to-secondary-400 flex items-center justify-center"
                       style={{ display: 'none' }}
                     >
                       <span className="text-3xl">🍶</span>
                     </div>
                   </div>
                <h4 className="font-bold text-gray-800 mb-3 text-lg">{sake.name}</h4>
                <p className="text-sm text-gray-600 mb-4 font-medium">{sake.brewery}</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {sake.reason}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* KUMA MIXアイデア */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            KUMA MIXアイデア
          </h3>
          <div className="bg-gradient-to-r from-accent-50 to-primary-50 rounded-2xl p-6 text-center">
            <h4 className="text-xl font-bold text-accent-800 mb-4">
              {character.kumaMix.name}
            </h4>
            <p className="text-gray-700 leading-relaxed">
              {character.kumaMix.recipe}
            </p>
          </div>
        </div>

        {/* アクションボタン */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16">
          <button
            onClick={() => handleShare('twitter')}
            disabled={isSharing}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base"
          >
            <span className="text-lg sm:text-xl">🐦</span>
            Xでシェア
          </button>
          <button
            onClick={() => handleShare('line')}
            disabled={isSharing}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base"
          >
            <span className="text-lg sm:text-xl">💬</span>
            LINEでシェア
          </button>
          <button
            onClick={() => handleShare('native')}
            disabled={isSharing}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary-500 to-gold-500 hover:from-primary-600 hover:to-gold-600 text-white font-bold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base"
          >
            <span className="text-lg sm:text-xl">📱</span>
            シェア
          </button>
        </div>

        {/* もう一度診断ボタン */}
        <div className="text-center mb-8 sm:mb-12">
          <Link
            href="/diagnosis"
            className="inline-block px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl font-bold text-white bg-gradient-to-r from-primary-600 to-gold-600 hover:from-primary-700 hover:to-gold-700 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
          >
            もう一度診断する
          </Link>
        </div>

        {/* トップページに戻る */}
        <div className="text-center">
          <Link
            href="/"
            className="text-primary-600 hover:text-primary-800 transition-colors duration-300 font-medium hover:scale-105 transform inline-block"
          >
            ← トップページに戻る
          </Link>
        </div>
      </div>

      {/* フッター */}
      <footer className="mt-20 text-center text-secondary-500 text-sm">
        <p>お酒は20歳になってから。飲酒運転は法律で禁止されています。</p>
      </footer>
    </div>
  );
} 