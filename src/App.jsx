import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Form from './pages/Form'
import Request from './pages/Request'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<Form />} />
        <Route path="/request" element={<Request />} />
      </Routes>
    </Router>
  )
}

export default App
