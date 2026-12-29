import type { ComponentType } from 'react'
import { t } from '../i18n'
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
  { id: 'cover', label: t.menu[0], Content: Cover },
  { id: 'problem', label: t.menu[1], Content: Problem },
  { id: 'goal', label: t.menu[2], Content: Goal },
  { id: 'service', label: t.menu[3], Content: Service },
  { id: 'difference', label: t.menu[4], Content: Difference },
  { id: 'caffeine', label: t.menu[5], Content: Caffeine },
  { id: 'report', label: t.menu[6], Content: Report },
  { id: 'stack', label: t.menu[7], Content: Stack },
  { id: 'outro', label: t.menu[8], Content: Outro },
]
