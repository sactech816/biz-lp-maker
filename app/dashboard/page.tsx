import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserBusinessProjects } from '@/app/actions/business-projects'

export default async function DashboardPage() {
  // 認証チェック
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // データを取得
  const projects = await getUserBusinessProjects()

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* ヘッダーエリア */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">マイプロジェクト</h1>
            <p className="text-slate-500 mt-1">作成したLPとチラシを管理します</p>
          </div>
          <Link
            href="/dashboard/editor/new"
            className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg shadow hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <span>+</span> 新規作成
          </Link>
        </div>

        {/* プロジェクト一覧エリア */}
        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-slate-200">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">まだプロジェクトがありません</h3>
            <p className="text-slate-500 mb-8">「新規作成」ボタンから、最初のビジネスLPを作ってみましょう。</p>
            <Link
              href="/dashboard/editor/new"
              className="inline-block bg-indigo-50 text-indigo-700 font-bold py-3 px-8 rounded-lg border border-indigo-200 hover:bg-indigo-100 transition"
            >
              作成をはじめる
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/editor/${project.id}`}
                className="block bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md hover:border-indigo-300 transition group"
              >
                <div className="h-40 bg-slate-100 flex items-center justify-center border-b border-slate-100 group-hover:bg-indigo-50 transition">
                  <span className="text-4xl">📄</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-800 mb-1 group-hover:text-indigo-600 transition">
                    {project.title || '無題のプロジェクト'}
                  </h3>
                  <div className="flex justify-between items-center mt-4 text-xs text-slate-400">
                    <span>
                      {project.status === 'published' ? (
                        <span className="text-green-600 font-bold bg-green-50 px-2 py-1 rounded">公開中</span>
                      ) : (
                        <span className="bg-slate-100 px-2 py-1 rounded">下書き</span>
                      )}
                    </span>
                    <span>編集: {new Date(project.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}