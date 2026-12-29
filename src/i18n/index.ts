import { ja } from './ja'
import { ko, type Copy } from './ko'

/** 주소가 /ja 로 시작하면 일본어, 아니면 한국어 */
export const isJa = /^\/ja(\/|$)/.test(location.pathname)

export const t: Copy = isJa ? ja : ko
