import { BusinessProject } from '@/lib/types'
import { FileText, CheckCircle, Zap, Monitor, ArrowRight } from 'lucide-react'

// データが空の時のダミーデータ
const DUMMY_DATA = {
  hero: {
    main: 'あなたのアイデアを、\nシステム開発で形にしませんか？',
    sub: 'アイデアの「試作品（プロトタイプ）」を\n【完全無料】で作成します。',
  },
  problem: [
    { title: '作り方がわからない', desc: '何から手をつければいいか分からない' },
    { title: '開発コストが高い', desc: '見積もりが数百万円で踏み出せない' },
    { title: '技術者がいない', desc: '信頼できるエンジニアが見つからない' },
  ],
  solution: {
    main: '私たちが、あなたの「技術パートナー」になります。',
    features: [
      { title: '試作品(MVP)を無料作成', detail: '最短1週間で動くものを提供します' },
      { title: 'アジャイル開発', detail: '仕様変更に強い柔軟な開発スタイル' },
    ]
  }
}

export default function FlyerPreview({ data }: { data: BusinessProject | null }) {
  // データがあればそれを使用、なければダミーを表示
  const d = data || {} as any
  const hero = d.hero_section || {}
  const problems = d.problem_section?.length ? d.problem_section : DUMMY_DATA.problem
  const solutions = d.solution_section || {}
  const solutionList = solutions.features?.length ? solutions.features : DUMMY_DATA.solution.features

  return (
    <div className="w-[210mm] h-[297mm] bg-white text-slate-800 shadow-lg overflow-hidden relative mx-auto flex flex-col">
      {/* --- ヘッダーエリア --- */}
      <div className="bg-gradient-to-br from-[#1e1b4b] via-[#4338ca] to-[#06b6d4] text-white p-12 text-center relative shrink-0">
        <div className="relative z-10">
          <h1 className="text-4xl font-black mb-4 leading-tight whitespace-pre-wrap">
            {hero.catch_copy_main || DUMMY_DATA.hero.main}
          </h1>
          <p className="text-xl font-bold text-yellow-300 border-b-2 border-yellow-300 inline-block pb-1 mb-0 whitespace-pre-wrap">
            {hero.catch_copy_sub || DUMMY_DATA.hero.sub}
          </p>
        </div>
        {/* 背景装飾 */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
      </div>

      {/* --- コンテンツエリア --- */}
      <div className="p-8 flex-1 flex flex-col gap-8">
        
        {/* 課題セクション */}
        <div className="text-center">
          <h2 className="text-lg font-bold text-slate-700 mb-6 flex items-center justify-center gap-2">
            <span className="w-12 h-1 bg-slate-300"></span>
            こんなお悩みありませんか？
            <span className="w-12 h-1 bg-slate-300"></span>
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {problems.map((p: any, i: number) => (
              <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="bg-red-100 text-red-500 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FileText size={20} />
                </div>
                <h3 className="font-bold text-sm mb-1">{p.title}</h3>
                <p className="text-xs text-slate-500 leading-tight">{p.description || p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 解決策セクション */}
        <div className="border-2 border-indigo-600 rounded-2xl p-6 relative mt-4">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-1 rounded-full text-sm font-bold">
            OUR SOLUTION
          </div>
          <h2 className="text-xl font-bold text-center text-indigo-900 mb-6">
            {solutions.main_message || DUMMY_DATA.solution.main}
          </h2>
          
          <div className="space-y-4">
            {solutionList.map((f: any, i: number) => (
              <div key={i} className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded text-indigo-600 shrink-0">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">{f.title}</h3>
                  <p className="text-sm text-slate-500">{f.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 流れセクション（簡易版） */}
        <div className="mt-auto">
          <h2 className="text-sm font-bold text-center mb-4">サービスの流れ</h2>
          <div className="flex justify-between items-center text-xs text-center">
            <div className="bg-slate-800 text-white px-4 py-2 rounded-lg w-1/3 mx-1">ヒアリング</div>
            <ArrowRight className="text-slate-300" />
            <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg w-1/3 mx-1 font-bold">無料試作</div>
            <ArrowRight className="text-slate-300" />
            <div className="border border-slate-300 px-4 py-2 rounded-lg w-1/3 mx-1">本開発</div>
          </div>
        </div>

      </div>

      {/* --- フッター --- */}
      <div className="bg-slate-900 text-white p-6 flex justify-between items-center shrink-0">
        <div>
          <p className="text-sm opacity-70 mb-1">まずは無料相談から</p>
          <p className="font-bold text-xl text-yellow-400">無料で試作品を依頼する</p>
        </div>
        <div className="bg-white p-1 rounded">
          {/* QRコードダミー */}
          <div className="w-16 h-16 bg-slate-200"></div>
        </div>
      </div>
    </div>
  )
}