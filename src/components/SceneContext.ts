import { createContext, useContext } from 'react'

export const SceneContext = createContext(false)

/** 지금 이 장면이 화면에 켜져 있는지 */
export const useSceneActive = () => useContext(SceneContext)
