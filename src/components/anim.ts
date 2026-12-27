import type { CSSProperties } from 'react'

/** 등장 지연(--d)과 순번(--n)을 CSS 변수로 넘긴다 */
export const delay = (d: number, n?: number) => ({ '--d': d, '--n': n }) as CSSProperties
export const order = (n: number) => ({ '--n': n }) as CSSProperties
