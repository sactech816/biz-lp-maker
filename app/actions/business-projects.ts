'use server'

import { createClient } from '@/lib/supabase/server'
import { BusinessProject } from '@/lib/types'

// プロジェクトの保存
export async function saveBusinessProject(project: Partial<BusinessProject>) {
  const supabase = await createClient() // ★ここに await を追加
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'ログインが必要です' }
  }
  
  // ... (以下変更なし) ...
}

// プロジェクトの取得
export async function getBusinessProject(id: string) {
  const supabase = await createClient() // ★ここにも await を追加
  
  const { data, error } = await supabase
    .from('business_projects')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return null
  return data as BusinessProject
}

// ユーザーの全プロジェクトを取得（ダッシュボード用）
export async function getUserBusinessProjects() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('business_projects')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  if (error) {
    console.error(error)
    return []
  }

  return data as BusinessProject[]
}