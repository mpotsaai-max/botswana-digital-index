import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export type Industry = {
  id: string
  name: string
  slug: string
  description: string | null
}

export type Business = {
  id: string
  name: string
  trading_name: string | null
  slug: string
  business_type: string
  website: string | null
  city: string | null
  description: string | null
  discovery_source: string | null
  updated_at: string
  industries: { name: string; slug: string } | null
}

export type Score = {
  business_id: string
  score: number | null
  status: 'insufficient_evidence' | 'provisional' | 'published'
  confidence: 'low' | 'medium' | 'high' | null
  unique_observation_count: number
  source_count: number
  period_start: string
  period_end: string
  calculated_at: string
}

const BUSINESS_COLUMNS =
  'id, name, trading_name, slug, business_type, website, city, description, discovery_source, updated_at, industries(name, slug)'

const SCORE_COLUMNS =
  'business_id, score, status, confidence, unique_observation_count, source_count, period_start, period_end, calculated_at'

function client() {
  if (!supabase) {
    throw new Error(
      'The website is not connected to the database (check the .env.local file and restart the site).',
    )
  }
  return supabase
}

export async function fetchIndustries(): Promise<Industry[]> {
  const { data, error } = await client()
    .from('industries')
    .select('id, name, slug, description')
    .order('name')
  if (error) throw new Error(error.message)
  return (data ?? []) as Industry[]
}

export async function fetchBusinesses(): Promise<Business[]> {
  const { data, error } = await client()
    .from('businesses')
    .select(BUSINESS_COLUMNS)
    .order('name')
  if (error) throw new Error(error.message)
  return (data ?? []) as unknown as Business[]
}

export async function fetchBusinessBySlug(
  slug: string,
): Promise<Business | null> {
  const { data, error } = await client()
    .from('businesses')
    .select(BUSINESS_COLUMNS)
    .eq('slug', slug)
    .maybeSingle()
  if (error) throw new Error(error.message)
  return (data as unknown as Business | null) ?? null
}

export async function fetchLatestScores(): Promise<Map<string, Score>> {
  const { data, error } = await client()
    .from('reputation_scores')
    .select(SCORE_COLUMNS)
    .order('calculated_at', { ascending: false })
  if (error) throw new Error(error.message)
  const latest = new Map<string, Score>()
  for (const row of (data ?? []) as Score[]) {
    if (!latest.has(row.business_id)) latest.set(row.business_id, row)
  }
  return latest
}

export async function fetchLatestScore(
  businessId: string,
): Promise<Score | null> {
  const { data, error } = await client()
    .from('reputation_scores')
    .select(SCORE_COLUMNS)
    .eq('business_id', businessId)
    .order('calculated_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw new Error(error.message)
  return (data as Score | null) ?? null
}

export function hasPublicScore(score: Score | null | undefined): boolean {
  return !!score && score.status !== 'insufficient_evidence' && score.score !== null
}

export function formatDate(value: string | null | undefined): string | null {
  if (!value) return null
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export type Loadable<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T }

export function useLoad<T>(load: () => Promise<T>): Loadable<T> {
  const [state, setState] = useState<Loadable<T>>({ status: 'loading' })

  useEffect(() => {
    let cancelled = false
    load().then(
      (data) => {
        if (!cancelled) setState({ status: 'ready', data })
      },
      (e: unknown) => {
        if (!cancelled) {
          setState({
            status: 'error',
            message: e instanceof Error ? e.message : 'Something went wrong',
          })
        }
      },
    )
    return () => {
      cancelled = true
    }
    // The data is loaded once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return state
}