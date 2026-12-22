export function docToMatch(data) {
  return {
    home:      { name: data.home_team, shield: data.home_shield || null },
    away:      { name: data.away_team, shield: data.away_shield || null },
    homeScore: data.home_score ?? null,
    awayScore: data.away_score ?? null,
    date:      data.match_date,
    stadium:   data.stadium || '',
    competition: data.competition || '',
  }
}

// Se muestran hasta que /admin tenga partidos cargados.
export const defaultMatches = {
  last: {
    home:      { name: 'Alianza Lima', shield: null },
    away:      { name: 'Universitario', shield: null },
    homeScore: 0,
    awayScore: 1,
    date:      '13 Dic 2026',
    stadium:   'Alejandro Villanueva',
    competition: 'Liga 1 · Final',
  },
  next: {
    home:      { name: 'Universitario', shield: null },
    away:      { name: 'Rival', shield: null },
    homeScore: null,
    awayScore: null,
    date:      'Por confirmar',
    stadium:   'Estadio a confirmar',
    competition: 'Liga 1',
  },
}
