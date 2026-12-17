import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'
import { RegistrationPage } from './pages/RegistrationPage'
import { ResultsPage } from './pages/ResultsPage'
import { RulesPage } from './pages/RulesPage'
import { SchedulePage } from './pages/SchedulePage'
import { RacesProvider } from './context/RacesContext'

function App() {
  return (
    <RacesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="registration" element={<RegistrationPage />} />
            <Route path="results" element={<ResultsPage />} />
            <Route path="rules" element={<RulesPage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </RacesProvider>
  )
}

export default App
