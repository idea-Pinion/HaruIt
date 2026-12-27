import type { ComponentType } from 'react'
import { Caffeine } from './Caffeine'
import { Cover } from './Cover'
import { Difference } from './Difference'
import { Goal } from './Goal'
import { Outro } from './Outro'
import { Problem } from './Problem'
import { Report } from './Report'
import { Service } from './Service'
import { Stack } from './Stack'

/** 장면 순서는 여기서만 바꾸면 된다. 배경 위치는 Background.tsx의 SCENES가 같은 순서를 쓴다. */
export const scenes: { id: string; label: string; Content: ComponentType }[] = [
  { id: 'cover', label: '처음', Content: Cover },
  { id: 'problem', label: '문제', Content: Problem },
  { id: 'goal', label: '목표', Content: Goal },
  { id: 'service', label: '서비스', Content: Service },
  { id: 'difference', label: '차이점', Content: Difference },
  { id: 'caffeine', label: '카페인', Content: Caffeine },
  { id: 'report', label: '리포트', Content: Report },
  { id: 'stack', label: '기술', Content: Stack },
  { id: 'outro', label: '시연', Content: Outro },
]
