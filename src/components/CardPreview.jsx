
import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { CARD_LAYOUTS, CARD_TYPES } from '../data.js';

export default function CardPreview({ card }) {
  const cardRef = useRef(null);
  const [exporting, setExporting] = useState(false);

  // Exporta a carta como uma imagem PNG.
  async function exportCard() {
    if (!cardRef.current) return;

    setExporting(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#e8dcc5',
      });

      const link = document.createElement('a');

      // Remove acentos e caracteres especiais do nome do arquivo.
      const safeName = (card.title || 'carta')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/gi, '-')
        .replace(/^-|-$/g, '')
        .toLowerCase();

      link.download = `${safeName || 'carta'}-munchkin.png`;
      link.href = dataUrl;
      link.click();

    } catch (error) {
      console.error('Não foi possível exportar a carta:', error);
      window.alert('Não foi possível exportar a imagem. Tente novamente.');

    } finally {
      setExporting(false);
    }
  }

  // Identifica o tipo da carta.
  const isMonster = card.type === 'monster';

  // Define se a carta possui um indicador numérico.
const stat = isMonster
  ? card.level
  : (card.type === 'item' || card.type === 'equipment')
    ? `+${card.bonus}`
    : card.type === 'level'
      ? `+${card.levelsGained}`
      : '';

  return (
    <section className="panel preview-panel">

      {/* Cabeçalho da pré-visualização */}
      <div className="panel-heading">
        <div>
          <p className="eyebrow">RESULTADO</p>
          <h2>Pré-visualização</h2>
        </div>

        <span className="step-number">02</span>
      </div>

      <div className="card-stage">
        <div className="card-artboard" ref={cardRef}>

          {/* Imagem de fundo correspondente ao tipo da carta */}
          <img
            className="card-background"
            src={CARD_LAYOUTS[card.type]}
            alt=""
          />
          {/* Indicadores numéricos */}
          {stat !== '' && (
            <>
          <div className={`card-stat ${card.type === 'monster' ? 'monster-stat' : 'bonus-stat'}`}>
            {stat}
          </div>

          <div className={`card-stat card-stat-right ${card.type === 'monster' ? 'monster-stat' : 'bonus-stat'}`}>
            {stat}
          </div>
            </>
          )}

          {/* Título */}
          <div className="card-title">
            {card.title || 'Nome da carta'}
          </div>

          {/* Área de conteúdo: descrição + ilustração */}
          <div className="card-content">

            {/* Descrição */}
            <div className="card-description">
              {card.description && (
                <p>{card.description}</p>
              )}

              {isMonster && card.badStuff && (
                <p className="bad-stuff">
                  <strong>Coisa Ruim:</strong> {card.badStuff}
                </p>
              )}
            </div>

            {/* Ilustração */}
            {card.image ? (
              <div className="card-illustration-window">
                <img
                  className="card-illustration"
                  src={card.image}
                  alt="Ilustração da carta"
                  style={{
                    transform: `scale(${Number(card.imageScale) / 100})`,
                  }}
                />
              </div>
            ) : (
              <div className="image-placeholder">
                Sua ilustração<br />aparecerá aqui
              </div>
            )}

          </div>

          {/* Informações do rodapé */}
          <div className="card-footer-info">

            {card.type === 'monster' && (
              <>
                <span>
                  {card.levelsGained}{' '}
                  {Number(card.levelsGained) === 1 ? 'Nível' : 'Níveis'}
                </span>

                <span>{card.reward} Tesouros</span>
              </>
            )}

            {card.type === 'equipment' && (
              <span>{card.itemSlot}</span>
            )}

            {card.type === 'level' && (
              <span>Ganhe {card.levelsGained} nível(is)</span>
            )}

          </div>

        </div>
      </div>

      {/* Botão de exportação */}
      <button
        className="button button-primary export-button"
        type="button"
        onClick={exportCard}
        disabled={exporting}
      >
        {exporting ? 'Preparando imagem…' : 'Exportar carta em PNG'}
      </button>

      <p className="export-note">
        A imagem é gerada no seu navegador, sem enviar a carta para um servidor.
      </p>

    </section>
  );
}
