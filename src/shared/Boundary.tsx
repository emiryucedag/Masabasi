import { Component, type ReactNode } from 'react'

// Bozuk bir kayıt beyaz ekrana yol açmasın: oyun sıfırlanabilir, oyuncu listesi kalır.
export class Boundary extends Component<{ storageKey: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="page">
        <section>
          <h1>Oyun açılamadı</h1>
          <p className="lead">Kayıt bozulmuş olabilir. Oyuncu listesi silinmez.</p>
          <button className="button primary" onClick={() => {
            localStorage.removeItem(this.props.storageKey)
            location.reload()
          }}>Bu oyunu sıfırla</button>
          <a href="#/">Ana menü</a>
        </section>
      </div>
    )
  }
}
