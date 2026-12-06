import { useState } from 'react';
import CardForm from './components/CardForm.jsx';
import CardPreview from './components/CardPreview.jsx';
import { INITIAL_CARD } from './data.js';

export default function App() {
  // useState mantém os dados da carta. Ao atualizar um campo,
  // o React renderiza novamente o formulário e a pré-visualização.
  const [card, setCard] = useState(INITIAL_CARD);

  function updateCard(field, value) {
    setCard((currentCard) => ({ ...currentCard, [field]: value }));
  }

  function resetCard() {
    setCard({ ...INITIAL_CARD, image: '' });
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">FERRAMENTA DE CRIAÇÃO</p>
          <h1>Gerador de Cartas</h1>
          <p className="subtitle">Crie uma carta personalizada para sua aventura.</p>
        </div>
        <button className="button button-quiet" onClick={resetCard} type="button">
          Limpar carta
        </button>
      </header>

      <section className="workspace">
        <CardForm card={card} onChange={updateCard} />
        <CardPreview card={card} />
      </section>
      <footer className="app-footer">Projeto de estudo em React · Todas as edições acontecem neste navegador</footer>
    </main>
  );
}
