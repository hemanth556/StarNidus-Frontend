import { lazy, Suspense } from 'react'

const CelebrationModal = lazy(() => import('../Components/Common/CelebrationModal'))

function testing() {
  return (
    <Suspense fallback={null}>
      <CelebrationModal firstName="Hemanth" birthday anniversaryYears={2} />
    </Suspense>
  )
}

export default testing
