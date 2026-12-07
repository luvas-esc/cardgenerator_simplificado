
import { CARD_TYPES } from '../data.js';

export default function CardForm({ card, onChange }) {
  // Atualiza os campos do formulário.
  function handleChange(event) {
    const { name, value } = event.target;
    onChange(name, value);
  }

  // Carrega a ilustração selecionada.
  function handleImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => onChange('image', reader.result);
    reader.readAsDataURL(file);
  }

  // Identifica as categorias.
  const isMonster = card.type === 'monster';
  const isItem = card.type === 'item';
  const isEquipment = card.type === 'equipment';
  const isLevel = card.type === 'level';

  return (
    <section className="panel editor-panel">

      {/* Cabeçalho */}
      <div className="panel-heading">
        <div>
          <p className="eyebrow">EDIÇÃO</p>
          <h2>Dados da carta</h2>
        </div>
        <span className="step-number">01</span>
      </div>

      {/* Categoria da carta */}
      <label className="field">
        <span>Tipo de carta</span>

        <select name="type" value={card.type} onChange={handleChange}>
          {Object.entries(CARD_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      {/* Nome */}
      <label className="field">
        <span>Nome da carta</span>

        <input
          name="title"
          value={card.title}
          onChange={handleChange}
          maxLength={42}
        />
      </label>

      {/* Campos de Monstro */}
      {isMonster && (
        <>
          <div className="field-row">
            <label className="field">
              <span>Nível do monstro</span>
              <input
                name="level"
                type="number"
                value={card.level}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Tesouros</span>
              <input
                name="reward"
                value={card.reward}
                onChange={handleChange}
              />
            </label>
          </div>

          <label className="field">
            <span>Níveis ganhos ao derrotar</span>
            <input
              name="levelsGained"
              type="number"
              value={card.levelsGained}
              onChange={handleChange}
            />
          </label>
        </>
      )}

      {/* Bônus de Item e Equipamento */}
      {(isItem || isEquipment) && (
        <div className="field-row">
          <label className="field">
            <span>Bônus</span>
            <input
              name="bonus"
              type="number"
              value={card.bonus}
              onChange={handleChange}
            />
          </label>

          {/* Espaço exclusivo de Equipamento */}
          {isEquipment && (
            <label className="field">
              <span>Espaço</span>
              <select
                name="itemSlot"
                value={card.itemSlot}
                onChange={handleChange}
              >
                <option>Mãos</option>
                <option>Cabeça</option>
                <option>Armadura</option>
                <option>Pés</option>
                <option>Sem espaço</option>
              </select>
            </label>
          )}
        </div>
      )}

      {/* Ganho de nível */}
      {isLevel && (
        <label className="field">
          <span>Níveis ganhos</span>
          <input
            name="levelsGained"
            type="number"
            value={card.levelsGained}
            onChange={handleChange}
          />
        </label>
      )}

      {/* Descrição */}
      <label className="field">
        <span>Descrição / efeito</span>
        <textarea
          name="description"
          value={card.description}
          onChange={handleChange}
          rows={4}
        />
      </label>

      {/* Coisa Ruim: exclusiva de Monstro */}
      {isMonster && (
        <label className="field">
          <span>Coisa Ruim</span>
          <textarea
            name="badStuff"
            value={card.badStuff}
            onChange={handleChange}
            rows={3}
          />
        </label>
      )}

      {/* Ilustração */}
      <div className="field image-field">
        <label htmlFor="card-image">Ilustração da carta</label>

        <input
          id="card-image"
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        {card.image && (
          <button
            className="text-button"
            type="button"
            onClick={() => onChange('image', '')}
          >
            Remover imagem
          </button>
        )}
      </div>

      {/* Zoom da ilustração */}
      {card.image && (
        <label className="field">
          <span>Zoom da ilustração: {card.imageScale}%</span>

          <input
            type="range"
            min="50"
            max="160"
            value={card.imageScale}
            onChange={(event) =>
              onChange('imageScale', event.target.value)
            }
          />
        </label>
      )}

      <p className="form-note">
        A pré-visualização é atualizada automaticamente conforme você edita os campos.
      </p>

    </section>
  );
}
