'use client'

import { useState } from 'react'
import { BusinessProject } from '@/lib/types'
import { saveBusinessProject } from '@/app/actions/business-projects'
import { useRouter } from 'next/navigation'
import FlyerPreview from '@/components/previews/FlyerPreview'
import WebLPPreview from '@/components/previews/WebLPPreview' // 追加
import { Save, Loader2 } from 'lucide-react'
import { Save, Loader2, Sparkles } from 'lucide-react' // Sparklesを追加

interface EditorProps {
  initialData?: BusinessProject | null
  userId: string
}

// 初期データのひな形（データがない時用）
const DEFAULT_DATA: Partial<BusinessProject> = {
  title: '新規プロジェクト',
  hero_section: {
    catch_copy_main: 'あなたのサービスで\n世界を変えませんか？',
    catch_copy_sub: 'ここにサブキャッチコピーが入ります',
    cta_text: 'お問い合わせはこちら',
    background_style: 'gradient_blue'
  },
  problem_section: [
    { id: '1', icon: 'frown', title: '悩み1', description: 'ここにお客様の悩みを書きます' },
    { id: '2', icon: 'alert-triangle', title: '悩み2', description: 'ここにお客様の悩みを書きます' },
    { id: '3', icon: 'help-circle', title: '悩み3', description: 'ここにお客様の悩みを書きます' },
  ],
  solution_section: {
    main_message: '私たちがその課題を解決します',
    features: []
  }
}

export default function BusinessLPEditor({ initialData, userId }: EditorProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  // プレビューモード管理 ('flyer' | 'lp')
  const [previewMode, setPreviewMode] = useState<'flyer' | 'lp'>('flyer')

  // 編集中のデータを管理する状態変数
  const [data, setData] = useState<Partial<BusinessProject>>({
    ...DEFAULT_DATA,
    ...initialData, // DBにデータがあれば上書き
    hero_section: { ...DEFAULT_DATA.hero_section, ...initialData?.hero_section },
  })

  // データを更新する関数（汎用）
  const updateData = (key: keyof BusinessProject, value: any) => {
    setData(prev => ({ ...prev, [key]: value }))
  }

  // ネストされたデータを更新する関数（hero_sectionなど用）
  const updateHero = (key: string, value: string) => {
    setData(prev => ({
      ...prev,
      hero_section: {
        ...prev.hero_section!,
        [key]: value
      }
    }))
  }

// AI生成処理
const handleGenerateFlyer = async () => {
  if (!confirm('現在のLPの内容を元に、チラシの内容をAIで自動生成しますか？\n（現在入力されているチラシ内容は上書きされます）')) {
    return
  }

  setLoading(true)
  try {
    const res = await fetch('/api/generate-flyer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lpData: data }),
    })

    const json = await res.json()

    if (json.success) {
      // チラシデータだけを上書き更新
      setData(prev => ({
        ...prev,
        // AIが作ったデータをマージ
        ...json.flyerData
      }))
      // プレビューをチラシモードに切り替え
      setPreviewMode('flyer')
      alert('✨ チラシを生成しました！')
    } else {
      alert('エラー: ' + json.error)
    }
  } catch (e) {
    console.error(e)
    alert('AI生成に失敗しました')
  } finally {
    setLoading(false)
  }
}


  // 保存処理
  const handleSave = async () => {
    setLoading(true)
    try {
      const result = await saveBusinessProject({
        ...data,
        id: initialData?.id, // IDがあれば更新
      })

      if (result.success) {
        alert('保存しました！')
        router.refresh()
      } else {
        alert('エラー: ' + result.error)
      }
    } catch (e) {
      console.error(e)
      alert('保存に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen bg-gray-100 flex overflow-hidden">
      
      {/* --- 左サイドバー: 入力エリア --- */}
      <div className="w-[450px] flex-shrink-0 bg-white border-r border-gray-200 flex flex-col h-full shadow-xl z-10">
        
{/* ヘッダー */}
<div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white sticky top-0 z-10">
          <h1 className="font-bold text-slate-800 flex items-center gap-2">
            <span className="bg-indigo-600 text-white text-xs px-2 py-1 rounded">Editor</span>
            LP・チラシ作成
          </h1>
          
          <div className="flex gap-2">
            {/* ★ここに追加: AI生成ボタン */}
            <button
              onClick={handleGenerateFlyer}
              disabled={loading}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg font-bold hover:opacity-90 disabled:opacity-50 text-sm flex items-center gap-2 shadow-md"
            >
              {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              チラシ自動生成
            </button>
          <button 
            onClick={handleSave}
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-50 text-sm flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />}
            保存
          </button>
        </div>

        {/* 入力フォーム */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* 1. プロジェクト設定 */}
          <section>
            <h2 className="text-xs font-bold text-slate-400 uppercase mb-3 tracking-wider">プロジェクト設定</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">プロジェクト名</label>
                <input 
                  type="text" 
                  value={data.title || ''}
                  onChange={(e) => updateData('title', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                />
              </div>
            </div>
          </section>

          <hr className="border-gray-100" />

          {/* 2. メインビジュアル設定 */}
          <section>
            <h2 className="text-xs font-bold text-slate-400 uppercase mb-3 tracking-wider">メインビジュアル</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">メインキャッチコピー</label>
                <textarea 
                  rows={2}
                  value={data.hero_section?.catch_copy_main || ''}
                  onChange={(e) => updateHero('catch_copy_main', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  placeholder="例：あなたのアイデアを形にします"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">サブキャッチコピー</label>
                <textarea 
                  rows={2}
                  value={data.hero_section?.catch_copy_sub || ''}
                  onChange={(e) => updateHero('catch_copy_sub', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  placeholder="補足説明を入力"
                />
              </div>
            </div>
          </section>

          <div className="bg-indigo-50 p-4 rounded-lg text-xs text-indigo-600 text-center">
            👇 次のステップで他の項目も追加します
          </div>

        </div>
      </div>

      {/* --- 右サイドバー: プレビューエリア --- */}
      <div className="flex-1 bg-slate-200 h-full overflow-hidden flex flex-col relative">
        
        {/* プレビュー切り替えタブ */}
        <div className="bg-white/50 backdrop-blur border-b border-gray-300 p-3 flex justify-center gap-4 z-20">
          <button 
            onClick={() => setPreviewMode('flyer')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition shadow-sm ${
              previewMode === 'flyer' 
                ? 'bg-indigo-600 text-white ring-2 ring-indigo-300' 
                : 'bg-white text-slate-600 hover:bg-gray-50'
            }`}
          >
            📄 チラシ (A4印刷)
          </button>
          <button 
            onClick={() => setPreviewMode('lp')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition shadow-sm ${
              previewMode === 'lp' 
                ? 'bg-indigo-600 text-white ring-2 ring-indigo-300' 
                : 'bg-white text-slate-600 hover:bg-gray-50'
            }`}
          >
            💻 Webサイト (LP)
          </button>
        </div>

        {/* プレビュー本体 */}
        <div className="flex-1 overflow-y-auto bg-slate-200 relative">
          
          {previewMode === 'flyer' ? (
            /* チラシプレビュー: A4比率で縮小表示 */
            <div className="flex justify-center p-8 min-h-full">
               <div className="transform scale-75 origin-top shadow-2xl transition-all duration-300">
                 <FlyerPreview data={data as BusinessProject} />
               </div>
            </div>
          ) : (
            /* LPプレビュー: ブラウザ全体で表示 */
            <div className="w-full h-full bg-white shadow-xl overflow-y-auto">
               <WebLPPreview data={data as BusinessProject} />
            </div>
          )}

        </div>
      </div>

    </div>
  )
}