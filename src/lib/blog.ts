import { supabase } from './supabase'
import type { BlogPost } from '@/types/blog'

export async function getAllPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('Error fetching posts:', error)
    return []
  }
  return data ?? []
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) return null
  return data
}

export function getImageUrl(path: string): string {
  const { data } = supabase.storage.from('assets').getPublicUrl(path)
  return data.publicUrl
}
