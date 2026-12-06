// Tipos e valores iniciais usados pelo editor.
export const CARD_TYPES = {
  monster: 'Monstro',
  curse: 'Maldição',
  item: 'Item / Equipamento',
  class: 'Classe',
  race: 'Raça',
  level: 'Ganho de nível',
};

export const INITIAL_CARD = {
  type: 'monster',
  title: 'Horror Indizível',
  level: '10',
  bonus: '',
  description: 'Ele transforma qualquer aventura em uma grande confusão.',
  badStuff: 'Perca seu elmo e 2 níveis.',
  reward: '3 Tesouros',
  itemSlot: 'Mãos',
  levelsGained: '1',
  image: '',
  imageScale: 100,
};

// Cada tipo de carta usa um dos fundos originais do projeto.

export const CARD_LAYOUTS = {
  monster: `${import.meta.env.BASE_URL}layouts/layout_monstre.png`,
  curse: `${import.meta.env.BASE_URL}layouts/layout_malediction.png`,
  item: `${import.meta.env.BASE_URL}layouts/layout_equipement.png`,
  class: `${import.meta.env.BASE_URL}layouts/layout_class.png`,
  race: `${import.meta.env.BASE_URL}layouts/layout_race.png`,
  level: `${import.meta.env.BASE_URL}layouts/layout_lvlup.png`,
};

