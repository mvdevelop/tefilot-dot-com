export interface Track {
  id: string;
  numero: string;
  titulo: string;
  referenciaBiblica: string;
  tema: string;
  trechoDestaque: string;
  src: string;
  background: string;
  cover: string;
}

export const tracks: Track[] = [
  { id: 'born-again', numero: '01', titulo: 'Born Again', referenciaBiblica: 'João 3:3', tema: 'Morte do velho homem e renascimento em Cristo', trechoDestaque: 'EU ESTAVA MORTO — AGORA RESPIRO DE NOVO!', src: '/audio/01-born-again.mp3', background: '/images/tracks/01-born-again.webp', cover: '/images/ep-cover.png' },
  { id: 'mizmor-23', numero: '02', titulo: 'Mizmor-23', referenciaBiblica: 'Salmo 23', tema: 'Confiança no vale escuro', trechoDestaque: 'EU NÃO TEMO A MORTE!', src: '/audio/02-mizmor-23.mp3', background: '/images/tracks/02-mizmor-23.webp', cover: '/images/ep-cover.png' },
  { id: 'the-call', numero: '03', titulo: 'The Call', referenciaBiblica: 'Isaías 6:8', tema: 'Responder ao chamado', trechoDestaque: 'ENVIA-ME!', src: '/audio/03-the-call.mp3', background: '/images/tracks/03-the-call.webp', cover: '/images/ep-cover.png' },
  { id: 'facing-the-giant', numero: '04', titulo: 'Facing The Giant', referenciaBiblica: '1 Samuel 17', tema: 'Fé diante do impossível', trechoDestaque: 'ESSA BATALHA NÃO É SUA!', src: '/audio/04-facing-the-giant.mp3', background: '/images/tracks/04-facing-the-giant.webp', cover: '/images/ep-cover.png' },
  { id: 'lies', numero: '05', titulo: 'Lies', referenciaBiblica: 'Salmo 41:9', tema: 'Traição e máscaras', trechoDestaque: 'SUAS PALAVRAS ERAM ADAGAS!', src: '/audio/05-lies.mp3', background: '/images/tracks/05-lies.webp', cover: '/images/ep-cover.png' },
  { id: 'kairos', numero: '06', titulo: 'Kairos', referenciaBiblica: 'Eclesiastes 3', tema: 'O tempo perfeito de Deus', trechoDestaque: 'NEM ATRASADO. NEM ADIANTADO. SOBERANO.', src: '/audio/06-kairos.mp3', background: '/images/tracks/06-kairos.webp', cover: '/images/ep-cover.png' },
];
