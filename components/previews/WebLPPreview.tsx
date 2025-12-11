import { BusinessProject } from '@/lib/types'
import { FileText, CheckCircle, Zap, Monitor, ArrowRight, Menu } from 'lucide-react'

export default function WebLPPreview({ data }: { data: BusinessProject | null }) {
  const d = data || {} as any
  const hero = d.hero_section || {}
  
  // ダミーデータ（入力がない時用）
  const problems = d.problem_section?.length ? d.problem_section : [
    { title: '課題がまだ入力されていません', description: 'エディタで課題を追加してください', icon: 'alert' }
  ]
  const solutions = d.solution_section || {}
  const solutionList = solutions.features?.length ? solutions.features : [
    { title: '解決策がまだ入力されていません', detail: 'エディタで解決策を追加してください' }
  ]

  return (
    <div className="w-full h-full bg-slate-50 text-slate-800 overflow-y-auto">
      {/* --- ヘッダー（ナビゲーション） --- */}
      <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-50 py-3 px-6 flex justify-between items-center">
        <div className="font-bold text-xl text-slate-800 flex items-center gap-2">
          <span className="bg-indigo-600 text-white p-1 rounded"><Zap size={16} /></span>
          {d.title || 'Service Name'}
        </div>
        <div className="hidden md:flex gap-4 text-sm font-bold text-slate-500">
          <span>特徴</span>
          <span>流れ</span>
          <span>よくある質問</span>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/30">
          無料で相談する
        </button>
      </header>

      {/* --- ヒーローセクション --- */}
      <section className="bg-gradient-to-br from-[#1e1b4b] via-[#4338ca] to-[#06b6d4] text-white py-20 px-6 text-center relative overflow-hidden">
        {/* 背景装飾 */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block bg-white/10 backdrop-blur border border-white/20 px-3 py-1 rounded-full text-xs font-bold mb-6 text-cyan-300">
            First Step
          </span>
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight whitespace-pre-wrap">
            {hero.catch_copy_main || 'キャッチコピーを入力してください'}
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto whitespace-pre-wrap">
            {hero.catch_copy_sub || 'サブキャッチコピーを入力してください'}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-indigo-700 font-bold py-4 px-8 rounded-xl shadow-xl hover:bg-indigo-50 transition">
              {hero.cta_text || 'お問い合わせ'}
            </button>
          </div>
        </div>
      </section>

      {/* --- 課題セクション --- */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12 text-slate-800">
          こんなお悩みありませんか？
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p: any, i: number) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition">
              <div className="bg-red-50 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-red-500">
                <FileText size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- 解決策セクション --- */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <span className="text-cyan-400 font-bold text-sm tracking-wider">SOLUTION</span>
            <h2 className="text-3xl font-bold mt-2 mb-6">
              {solutions.main_message || '解決策のメッセージ'}
            </h2>
            <div className="space-y-6">
              {solutionList.map((f: any, i: number) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-indigo-500/20 p-2 rounded-lg h-fit text-cyan-400">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{f.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">{f.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 bg-white/5 backdrop-blur p-8 rounded-2xl border border-white/10">
             <div className="text-center py-12 text-slate-400">
                <Monitor size={48} className="mx-auto mb-4 opacity-50" />
                <p>サービスイメージ画像</p>
             </div>
          </div>
        </div>
      </section>

      {/* --- フッター --- */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6 text-center text-sm">
        &copy; {new Date().getFullYear()} {d.title || 'Your Company'}. All Rights Reserved.
      </footer>
    </div>
  )
}