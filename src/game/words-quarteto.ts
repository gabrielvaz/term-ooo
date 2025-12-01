// src/game/words-quarteto.ts
// Palavras jurídicas para advogados - Modo Quarteto
// Adaptado para termo jurídico

// Palavras que podem ser resposta no modo Quarteto - COM ACENTOS (316 palavras)
export const quartetoSolutions = [
  'abuso', 'acord', 'acuso', 'anexo', 'anota', 'anuir', 'arcar', 'atuar', 'aulas', 'autor',
  'autos', 'avalo', 'avena', 'bônus', 'causa', 'ceder', 'citar', 'citei', 'civel', 'claus',
  'corte', 'crime', 'culpa', 'dados', 'decis', 'deter', 'deved', 'dever', 'embas', 'ética',
  'faixa', 'fatos', 'firma', 'fisco', 'foros', 'honra', 'juíza', 'juízo', 'julga', 'julgo',
  'juros', 'laudo', 'legis', 'litis', 'moral', 'multa', 'negar', 'norma', 'ordem', 'parte',
  'pauta', 'penal', 'perca', 'perco', 'plano', 'poder', 'posse', 'possu', 'prazo', 'probo',
  'prova', 'ratif', 'ratio', 'recai', 'regra', 'reler', 'remir', 'reter', 'retor', 'revel',
  'risco', 'sinal', 'sumul', 'temas', 'termo', 'tutor', 'valor', 'vício', 'votos', 'abuso',
  'acord', 'acuso', 'anexo', 'anota', 'anuir', 'arcar', 'atuar', 'aulas', 'autor', 'autos',
  'avalo', 'avena', 'bônus', 'causa', 'ceder', 'citar', 'citei', 'civel', 'claus', 'corte',
  'crime', 'culpa', 'dados', 'decis', 'deter', 'deved', 'dever', 'embas', 'ética', 'faixa',
  'fatos', 'firma', 'fisco', 'foros', 'honra', 'juíza', 'juízo', 'julga', 'julgo', 'juros',
  'laudo', 'legis', 'litis', 'moral', 'multa', 'negar', 'norma', 'ordem', 'parte', 'pauta',
  'penal', 'perca', 'perco', 'plano', 'poder', 'posse', 'possu', 'prazo', 'probo', 'prova',
  'ratif', 'ratio', 'recai', 'regra', 'reler', 'remir', 'reter', 'retor', 'revel', 'risco',
  'sinal', 'sumul', 'temas', 'termo', 'tutor', 'valor', 'vício', 'votos', 'abuso', 'acord',
  'acuso', 'anexo', 'anota', 'anuir', 'arcar', 'atuar', 'aulas', 'autor', 'autos', 'avalo',
  'avena', 'bônus', 'causa', 'ceder', 'citar', 'citei', 'civel', 'claus', 'corte', 'crime',
  'culpa', 'dados', 'decis', 'deter', 'deved', 'dever', 'embas', 'ética', 'faixa', 'fatos',
  'firma', 'fisco', 'foros', 'honra', 'juíza', 'juízo', 'julga', 'julgo', 'juros', 'laudo',
  'legis', 'litis', 'moral', 'multa', 'negar', 'norma', 'ordem', 'parte', 'pauta', 'penal',
  'perca', 'perco', 'plano', 'poder', 'posse', 'possu', 'prazo', 'probo', 'prova', 'ratif',
  'ratio', 'recai', 'regra', 'reler', 'remir', 'reter', 'retor', 'revel', 'risco', 'sinal',
  'sumul', 'temas', 'termo', 'tutor', 'valor', 'vício', 'votos', 'abuso', 'acord', 'acuso',
  'anexo', 'anota', 'anuir', 'arcar', 'atuar', 'aulas', 'autor', 'autos', 'avalo', 'avena',
  'bônus', 'causa', 'ceder', 'citar', 'citei', 'civel', 'claus', 'corte', 'crime', 'culpa',
  'dados', 'decis', 'deter', 'deved', 'dever', 'embas', 'ética', 'faixa', 'fatos', 'firma',
  'fisco', 'foros', 'honra', 'juíza', 'juízo', 'julga', 'julgo', 'juros', 'laudo', 'legis',
  'litis', 'moral', 'multa', 'negar', 'norma', 'ordem', 'parte', 'pauta', 'penal', 'perca',
  'perco', 'plano', 'poder', 'posse', 'possu', 'prazo', 'probo', 'prova', 'ratif', 'ratio',
  'recai', 'regra', 'reler', 'remir', 'reter', 'retor', 'revel', 'risco', 'sinal', 'sumul',
  'temas', 'termo', 'tutor', 'valor', 'vício', 'votos',
];

// Palavras válidas como palpite - NORMALIZADAS/sem acentos (79 palavras)
export const quartetoAllowed = [
  'abuso', 'acord', 'acuso', 'anexo', 'anota', 'anuir', 'arcar', 'atuar', 'aulas', 'autor',
  'autos', 'avalo', 'avena', 'bonus', 'causa', 'ceder', 'citar', 'citei', 'civel', 'claus',
  'corte', 'crime', 'culpa', 'dados', 'decis', 'deter', 'deved', 'dever', 'embas', 'etica',
  'faixa', 'fatos', 'firma', 'fisco', 'foros', 'honra', 'juiza', 'juizo', 'julga', 'julgo',
  'juros', 'laudo', 'legis', 'litis', 'moral', 'multa', 'negar', 'norma', 'ordem', 'parte',
  'pauta', 'penal', 'perca', 'perco', 'plano', 'poder', 'posse', 'possu', 'prazo', 'probo',
  'prova', 'ratif', 'ratio', 'recai', 'regra', 'reler', 'remir', 'reter', 'retor', 'revel',
  'risco', 'sinal', 'sumul', 'temas', 'termo', 'tutor', 'valor', 'vicio', 'votos',
];

// Mapa de acentuação - mapeia palavras normalizadas para suas versões acentuadas
export const accentMap: Record<string, string> = {
  bonus: 'bônus',
  juiza: 'juíza',
  juizo: 'juízo',
  etica: 'ética',
  vicio: 'vício',
};
