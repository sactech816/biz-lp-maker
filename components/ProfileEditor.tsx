'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

interface ProfileEditorProps {
  user: any;
  initialSlug?: string | null;
  setShowAuth: (show: boolean) => void;
  onBack: () => void;
  onSave?: (data: any) => void;
}

export default function ProfileEditor({ user, initialSlug, setShowAuth, onBack, onSave }: ProfileEditorProps) {
  const router = useRouter();

  // ログインしていない場合は認証モーダルを表示
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">ログインが必要です</h2>
          <p className="text-gray-600 mb-6">
            プロフィールLPを作成・編集するにはログインしてください。
          </p>
          <button
            onClick={() => setShowAuth(true)}
            className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-all mb-3"
          >
            ログイン / 新規登録
          </button>
          <button
            onClick={onBack}
            className="w-full text-gray-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all"
          >
            戻る
          </button>
        </div>
      </div>
    );
  }

  // プロフィールエディター機能は現在開発中
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">プロフィールLP エディター</h1>
          <button
            onClick={onBack}
            className="text-gray-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition-all"
          >
            ← 戻る
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white p-12 rounded-2xl shadow-lg max-w-2xl w-full text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-100 rounded-full mb-4">
              <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            プロフィールLP機能
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            この機能は現在開発中です。<br />
            ビジネスLP・チラシ作成機能をご利用ください。
          </p>

          <div className="space-y-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-all"
            >
              ダッシュボードに移動
            </button>
            <button
              onClick={onBack}
              className="w-full text-gray-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all"
            >
              戻る
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


