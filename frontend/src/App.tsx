import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'

// Create a client
const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/trainers" element={<TrainerListPage />} />
            <Route path="/trainers/:id" element={<TrainerDetailPage />} />
            <Route path="/booking/:id" element={<BookingPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </div>
      </Router>
      <Toaster position="top-right" />
    </QueryClientProvider>
  )
}

// Temporary placeholder pages
const HomePage = () => (
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold text-primary-800">Fitness Booking Platform</h1>
    <p className="mt-4">Welcome to your fitness journey!</p>
  </div>
)

const LoginPage = () => <div>Login Page</div>
const RegisterPage = () => <div>Register Page</div>
const TrainerListPage = () => <div>Trainer List Page</div>
const TrainerDetailPage = () => <div>Trainer Detail Page</div>
const BookingPage = () => <div>Booking Page</div>
const ProfilePage = () => <div>Profile Page</div>

export default App