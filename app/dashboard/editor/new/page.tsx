import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BusinessLPEditor from '@/components/BusinessLPEditor'

export default async function NewProjectPage() {
  const supabase = await createClient() // ★ここに await を追加
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return <BusinessLPEditor userId={user.id} />
}