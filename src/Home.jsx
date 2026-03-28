import { useNavigate } from "react-router-dom"

export default function Home() {

  const navigate = useNavigate();
  const goToAbout = () => {
    navigate("/about");
  };

  return (
    <section className="page-card">
      <span className="page-eyebrow">Welcome</span>
      <h1 className="page-title">Home Page</h1>
      <p className="page-description">
        Yeh clean aur modern router layout aapke project ko premium look deta hai.
        Smooth spacing, glass effect aur balanced typography se UI ka overall feel kaafi
        beautiful ho gaya hai.
      </p>
      <button className="primary-btn" onClick={goToAbout}>Get Started</button>
      <div className="feature-grid">
        <div className="feature-item">✨ Modern Glassmorphism Card</div>
        <div className="feature-item">⚡ Fast Vite + React Setup</div>
        <div className="feature-item">📱 Fully Responsive Design</div>
      </div>
    </section>
  )
}