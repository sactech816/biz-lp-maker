"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isResetMode, setIsResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const supabase = createClient();

  // useEffect(() => {
  //   // 既にログインしている場合はダッシュボードにリダイレクト
  //   const checkUser = async () => {
  //     if (!supabase) return;
  //     const { data: { session } } = await supabase.auth.getSession();
  //     if (session?.user) {
  //       router.push('/dashboard');
  //     }
  //   };
  //   checkUser();
  // }, [router]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
      const redirectUrl = `${currentOrigin}/dashboard`;

      const { data, error } = isLogin 
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ 
            email, 
            password,
            options: { emailRedirectTo: redirectUrl }
          });

      console.log('Auth response:', { data, error });

      if (error) {
        if (!isLogin && (
          error.message.includes('already registered') || 
          error.message.includes('User already registered')
        )) {
          const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({ 
            email, 
            password 
          });
          
          if (!loginError && loginData.user) {
            alert('このメールアドレスは既に登録されています。\n\n自動的にログインしました。');
            window.location.href = '/dashboard';
            return;
          } else {
            alert('このメールアドレスは既に登録されています。\n\nログイン画面に切り替えます。');
            setIsLogin(true);
            setPassword('');
            setLoading(false);
            return;
          }
        }
        throw error;
      }

      if (isLogin && data.user) {
        // ログイン成功後、ページをリロードしてサーバー側のセッションを更新
        window.location.href = '/dashboard';
      } else if (!isLogin && data.user) {
        if (!data.session) {
          alert('確認メールを送信しました。メール内のリンクをクリックして認証を完了させてください。');
        } else {
          window.location.href = '/dashboard';
        }
      }
    } catch (e: any) {
      let errorMessage = 'エラー';
      
      if (e.message.includes('Invalid login credentials') || 
          e.message.includes('Invalid email or password')) {
        errorMessage = isLogin 
          ? 'メールアドレスまたはパスワードが正しくありません。'
          : 'メールアドレスまたはパスワードが正しくありません。';
      } else if (e.message.includes('Email not confirmed')) {
        errorMessage = 'メールアドレスが確認されていません。\n\n確認メールをご確認ください。';
      } else {
        errorMessage = 'エラー: ' + e.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert('メールアドレスを入力してください。');
      return;
    }
    
    setLoading(true);
    try {
      const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
      const redirectUrl = `${currentOrigin}/dashboard`;

      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl
      });
      
      setResetSent(true);
    } catch (e) {
      console.error('Password reset error:', e);
      setResetSent(true);
    } finally {
      setLoading(false);
    }
  };

  if (isResetMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">パスワードリセット</h2>
          {resetSent ? (
            <div className="text-center space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800 font-bold">
                  パスワードリセット用のメールを送信しました。
                </p>
              </div>
              <button 
                onClick={() => { setIsResetMode(false); setResetSent(false); setEmail(''); }}
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                ログイン画面に戻る
              </button>
            </div>
          ) : (
            <form onSubmit={handlePasswordReset} className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                登録済みのメールアドレスを入力してください。<br/>
                パスワードリセット用のリンクを送信します。
              </p>
              <input 
                type="email" 
                required 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                className="w-full border border-gray-300 p-3 rounded-lg bg-gray-50 text-gray-900" 
                placeholder="登録済みのメールアドレス" 
              />
              <button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400"
              >
                {loading ? '送信中...' : 'リセットメールを送信'}
              </button>
              <button 
                type="button"
                onClick={() => { setIsResetMode(false); setEmail(''); }} 
                className="w-full text-center text-sm text-gray-600 font-bold underline hover:text-gray-800"
              >
                ログイン画面に戻る
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">
          {isLogin ? 'ログイン' : '新規登録'}
        </h2>
        <form onSubmit={handleAuth} className="space-y-4">
          <input 
            type="email" 
            required 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            className="w-full border border-gray-300 p-3 rounded-lg bg-gray-50 text-gray-900" 
            placeholder="Email" 
          />
          
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full border border-gray-300 p-3 pr-12 rounded-lg bg-gray-50 text-gray-900" 
              placeholder="Password" 
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          {isLogin && (
            <button 
              type="button"
              onClick={() => setIsResetMode(true)} 
              className="w-full text-right text-xs text-indigo-600 font-bold underline"
            >
              パスワードを忘れた方
            </button>
          )}
          
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400"
          >
            {loading ? '処理中...' : (isLogin ? 'ログイン' : '登録する')}
          </button>
        </form>
        
        <button 
          onClick={() => setIsLogin(!isLogin)} 
          className="w-full text-center mt-4 text-sm text-indigo-600 font-bold underline"
        >
          {isLogin ? 'アカウントをお持ちでない方はこちら' : 'すでにアカウントをお持ちの方はこちら'}
        </button>
        
        <button 
          onClick={() => router.push('/')} 
          className="w-full text-center mt-4 text-sm text-gray-600 underline"
        >
          トップページに戻る
        </button>
      </div>
    </div>
  );
}


