import Navbar from "../components/NavBar"
import Footer from "../components/Footer"

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="page-enter container mx-auto flex-grow px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  )
}
