import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import CustomCursor from './components/CustomCursor'
import FloatingButtons from './components/FloatingButtons'
import AiChatbot from './components/AiChatbot'
import ExitPopup from './components/ExitPopup'

const Home          = lazy(() => import('./pages/Home'))
const Services      = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Portfolio     = lazy(() => import('./pages/Portfolio'))
const Prices        = lazy(() => import('./pages/Prices'))
const About         = lazy(() => import('./pages/About'))
const Reviews       = lazy(() => import('./pages/Reviews'))
const Contacts      = lazy(() => import('./pages/Contacts'))
const AdminLogin    = lazy(() => import('./pages/admin/Login'))
const AdminDashboard= lazy(() => import('./pages/admin/Dashboard'))
const NotFound      = lazy(() => import('./pages/NotFound'))

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A]">
    <div className="flex gap-2">
      {[0,1,2].map(i => (
        <div key={i} className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  </div>
)

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1A1A1A',
            color: '#fff',
            border: '1px solid rgba(245,166,35,0.3)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#F5A623', secondary: '#000' } },
        }}
      />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/uslugi"        element={<Services />} />
          <Route path="/uslugi/:slug"  element={<ServiceDetail />} />
          <Route path="/obekty"        element={<Portfolio />} />
          <Route path="/ceny"          element={<Prices />} />
          <Route path="/o-nas"         element={<About />} />
          <Route path="/otzyvy"        element={<Reviews />} />
          <Route path="/kontakty"      element={<Contacts />} />
          <Route path="/admin/login"   element={<AdminLogin />} />
          <Route path="/admin/*"       element={<AdminDashboard />} />
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </Suspense>
      <FloatingButtons />
      <AiChatbot />
      <ExitPopup />
    </BrowserRouter>
  )
}
