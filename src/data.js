// Categorias de cartas disponíveis.
export const CARD_TYPES = {
  monster: 'Monstro',
  curse: 'Maldição',
  item: 'Item',
  equipment: 'Equipamento',
  class: 'Classe',
  race: 'Raça',
  level: 'Ganho de nível',
};

// Valores iniciais do editor.
export const INITIAL_CARD = {
  type: 'monster',
  title: 'Horror Indizível',
  level: '10',
  bonus: '',
  description: 'Ele transforma qualquer aventura em uma grande confusão.',
  badStuff: 'Perca seu elmo e 2 níveis.',
  reward: '3',
  itemSlot: 'Mãos',
  levelsGained: '1',
  image: '',
  imageScale: 100,
};

// Cada tipo de carta usa um dos fundos originais do projeto.

// Cada categoria utiliza seu próprio fundo.
export const CARD_LAYOUTS = {
  monster: `${import.meta.env.BASE_URL}layouts/layout_monstre.png`,
  curse: `${import.meta.env.BASE_URL}layouts/layout_lvlup.png`,
  item: `${import.meta.env.BASE_URL}layouts/layout_item.png`,
  equipment: `${import.meta.env.BASE_URL}layouts/layout_equipement.png`,
  class: `${import.meta.env.BASE_URL}layouts/layout_class.png`,
  race: `${import.meta.env.BASE_URL}layouts/layout_race.png`,
  level: `${import.meta.env.BASE_URL}layouts/layout_lvlup.png`,
};
