import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BusinessLPEditor from '@/components/BusinessLPEditor'
import { getBusinessProject } from '@/app/actions/business-projects'

export default async function EditorPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient() // ★ここに await を追加
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // URLのslug部分をIDとして使います（またはslugで検索するように後で変更）
  const project = await getBusinessProject(params.slug)

  if (!project) {
    return <div>プロジェクトが見つかりません</div>
  }

  return <BusinessLPEditor initialData={project} userId={user.id} />
}