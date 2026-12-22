import { useEffect, useRef } from 'react'
import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playerData } from '../../data/playerData'
import useSeasonStats from '../../hooks/useSeasonStats'
import { seasonTiles } from '../../lib/seasonTiles'
import { caps } from '../../utils/ui'

gsap.registerPlugin(ScrollTrigger)

// Estadísticas "Marcador": los partidos en un bloque vino gigante, el resto de la
// temporada en un tablero, la ficha en una fila y, al pie, el radar con los
// atributos junto a las barras segmentadas.

const PROFILE = [
  ['Posición', playerData.position],
  ['Pie hábil', playerData.foot],
  ['Edad', `${playerData.age} años`],
  ['Altura', playerData.height.replace(/m$/, ' m')],
  ['Peso', playerData.weight.replace(/kg$/, ' kg')],
  ['Origen', playerData.birthPlace],
]

// Nombres cortos para que entren alrededor del radar
const SHORT = { 'Pases Completos': 'Pases', 'Visión de Juego': 'Visión' }
const tabular = { fontVariantNumeric: 'tabular-nums' }

// Atributos de 0 a 100 dibujados desde 50; el mejor va en arena y la media al centro
function Radar({ attrs }) {
  const N = attrs.length
  const R = 60
  const C = 100
  const MIN = 50
  const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / N
  const point = (i, v) => {
    const r = (R * Math.max(0, v - MIN)) / (100 - MIN)
    return [C + r * Math.cos(angle(i)), C + r * Math.sin(angle(i))]
  }
  const polygon = (value) => attrs.map((a, i) => point(i, value(a)).map((n) => n.toFixed(1)).join(',')).join(' ')
  const best = attrs.reduce((b, a, i) => (a.value > attrs[b].value ? i : b), 0)
  const media = Math.round(attrs.reduce((sum, a) => sum + a.value, 0) / N)

  return (
    <Box
      as="svg" viewBox="-42 0 284 200" w="100%" h="auto" overflow="visible" role="img"
      aria-label={`Atributos: ${attrs.map((a) => `${a.label} ${a.value}`).join(', ')}. Media ${media}`}
      sx={{
        text: { fontFamily: 'mono', textTransform: 'uppercase', fill: 'brand.gray' },
        '.grid': { fill: 'none', stroke: 'rgba(255,255,255,.12)' },
        '.edge': { stroke: 'rgba(255,255,255,.33)' },
        '.shape': { fill: 'brand.wine', fillOpacity: 0.25, stroke: 'brand.wine', strokeWidth: 1.6, strokeLinejoin: 'round', transformOrigin: 'center', transformBox: 'view-box' },
        '.dot': { fill: 'brand.wine' },
        '.val': { fill: 'brand.wineText', fontWeight: 700 },
        '.best': { fill: 'brand.amber' },
        '.media': { fill: 'brand.bone', fontFamily: 'heading' },
      }}
    >
      {[62.5, 75, 87.5, 100].map((v) => (
        <polygon key={v} className={v === 100 ? 'grid edge' : 'grid'} points={polygon(() => v)} />
      ))}
      {attrs.map((a, i) => {
        const [x, y] = point(i, 100)
        return <line key={a.label} className="grid" x1={C} y1={C} x2={x} y2={y} />
      })}
      <polygon className="shape" points={polygon((a) => a.value)} />
      {attrs.map((a, i) => {
        const [x, y] = point(i, a.value)
        const cos = Math.cos(angle(i))
        const lx = C + (R + 16) * cos
        const ly = C + (R + 16) * Math.sin(angle(i))
        const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end'
        const top = i === best
        return (
          <g key={a.label}>
            <circle className={top ? 'dot best' : 'dot'} cx={x} cy={y} r={top ? 3.2 : 2} />
            <text x={lx} y={ly - 1} textAnchor={anchor} fontSize="9" letterSpacing=".8">{SHORT[a.label] || a.label}</text>
            <text className={top ? 'val best' : 'val'} x={lx} y={ly + 9} textAnchor={anchor} fontSize="10.5">{a.value}</text>
          </g>
        )
      })}
      <text className="media" x={C} y={C + 6} textAnchor="middle" fontSize="23">{media}</text>
      <text x={C} y={C + 15} textAnchor="middle" fontSize="7" letterSpacing=".8">Media</text>
    </Box>
  )
}

function AttrBar({ label, value }) {
  const on = Math.round(value / 10)
  return (
    <Box>
      <Flex justify="space-between" align="baseline" mb="8px">
        <Text {...caps} fontWeight={500} fontSize="13px" letterSpacing=".14em" color="brand.gray">{label}</Text>
        <Text fontFamily="mono" fontWeight={700} fontSize="22px" color="brand.bone" sx={tabular}>{value}</Text>
      </Flex>
      <Grid templateColumns="repeat(10, 1fr)" gap="3px" role="img" aria-label={`${label}: ${value} de 100`}>
        {Array.from({ length: 10 }, (_, i) => (
          <Box key={i} data-seg h="8px" bg={i < on ? 'brand.wine' : 'whiteAlpha.100'} transformOrigin="left" />
        ))}
      </Grid>
    </Box>
  )
}

export function MarcadorStats() {
  const season = useSeasonStats()
  const rootRef = useRef(null)
  const attrs = playerData.stats
  const [main, ...tiles] = season
    ? seasonTiles(season)
    : playerData.seasonStats.map((s) => (s.label === 'Min / Part.' ? { ...s, label: 'Minutos' } : s))
  // Con una cantidad impar de datos, el último ocupa las dos columnas
  const odd = tiles.length % 2 === 1

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const trigger = (t) => ({ trigger: t, start: 'top 82%', once: true })
      gsap.from('[data-board]', { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: trigger('[data-board]') })
      gsap.from('.shape', { scale: 0, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: trigger('[data-foot]') })
      gsap.from('[data-seg]', { scaleX: 0, duration: 0.6, ease: 'expo.out', stagger: 0.012, scrollTrigger: trigger('[data-foot]') })
    }, rootRef)
    return () => mm.revert()
  }, [])

  return (
    <Box ref={rootRef}>
      <Grid data-board templateColumns={{ base: '1fr', md: '1.1fr 1fr' }} gap="2px" bg="brand.line" border="1px solid" borderColor="brand.line">
        <Flex direction="column" justify="space-between" gap="10px" bg="brand.wine" color="white" p={{ base: '24px', md: 'clamp(18px, 3.4vh, 38px) 38px' }} minH={{ md: '340px', lg: 'clamp(290px, 50vh, 580px)' }}>
          <Text {...caps} fontSize="13px" letterSpacing=".24em">{main.label}</Text>
          <Text fontFamily="heading" lineHeight={0.82} letterSpacing="-.02em" fontSize={{ base: '44vw', md: 'clamp(150px, 22vw, 320px)', lg: 'clamp(140px, min(22vw, 32vh), 380px)' }} sx={tabular}>
            {main.value}
          </Text>
          <Text fontFamily="mono" fontSize="16px" fontWeight={500} lineHeight={1.35} maxW="30ch">
            Partidos en la temporada con la camiseta de {playerData.currentClub}, como {playerData.position.toLowerCase()}.
          </Text>
        </Flex>

        <Grid templateColumns="repeat(2, 1fr)" gap="2px">
          {tiles.map((t, i) => {
            const wide = odd && i === tiles.length - 1
            return (
              <Flex
                key={t.label} bg="brand.surface" p={{ base: '18px', md: '24px 26px', lg: 'clamp(12px, 2.6vh, 28px) 26px' }} gap={{ base: '18px', lg: 'clamp(8px, 1.8vh, 18px)' }} justify="space-between"
                gridColumn={wide ? 'span 2' : undefined} direction={wide ? 'row' : 'column'} align={wide ? 'flex-end' : 'stretch'}
              >
                <Text {...caps} fontSize="12px" letterSpacing={{ base: '.14em', md: '.22em' }} color="brand.gray">{t.label}</Text>
                <Text fontFamily="heading" lineHeight={0.9} letterSpacing=".01em" color="brand.bone" fontSize={{ base: '40px', md: 'clamp(44px, 4.2vw, 64px)' }} sx={tabular}>
                  {t.value}
                </Text>
              </Flex>
            )
          })}
        </Grid>
      </Grid>

      {/* Ficha en una fila */}
      <Grid
        as="dl" mt={{ base: '34px', lg: 'clamp(18px, 3vh, 34px)' }} templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(6, auto)' }}
        borderTop="1px solid" borderBottom="1px solid" borderColor="brand.line"
      >
        {PROFILE.map(([k, v], i) => (
          <Box
            key={k} py={{ base: '12px', lg: '16px' }} px={{ base: 0, lg: '18px' }} pl={{ lg: i ? '18px' : 0 }}
            borderColor="brand.line" borderStyle="solid" borderWidth={0} borderLeftWidth={{ lg: i ? '1px' : 0 }}
            borderTopWidth={{ base: i < 2 ? 0 : '1px', md: i < 3 ? 0 : '1px', lg: 0 }}
          >
            <Text as="dt" {...caps} fontWeight={500} fontSize="12px" letterSpacing=".2em" color="brand.gray" mb="4px">{k}</Text>
            <Text as="dd" fontFamily="mono" fontSize="17px" fontWeight={500} color="brand.bone">{v}</Text>
          </Box>
        ))}
      </Grid>

      {/* Radar y barras */}
      <Grid data-foot mt={{ base: '38px', lg: 'clamp(48px, 9vh, 96px)' }} templateColumns={{ base: '1fr', lg: 'clamp(300px, 27vw, 390px) 1fr' }} gap={{ base: 7, lg: 12 }} alignItems="center">
        <Box w="100%" maxW={{ base: '340px', lg: 'none' }} mx="auto"><Radar attrs={attrs} /></Box>
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={{ base: '16px', md: '22px 48px' }}>
          {attrs.map((a) => <AttrBar key={a.label} {...a} />)}
        </Grid>
      </Grid>
    </Box>
  )
}
