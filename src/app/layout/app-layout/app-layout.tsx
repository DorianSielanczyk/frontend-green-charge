import type { ReactNode } from 'react'
import { AppHeader } from '../app-header/app-header'
import styles from './app-layout.module.css'

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <AppHeader />
      <main className={styles.main}>{children}</main>
    </>
  )
}