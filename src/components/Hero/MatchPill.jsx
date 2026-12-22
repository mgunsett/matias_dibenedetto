import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { FiChevronUp } from 'react-icons/fi'
import { teamCode, shieldOf } from '../../utils/matches'
import { EASE, caps, focus } from '../../utils/ui'

// Partidos "Píldora": lo mínimo a la vista (próximo partido y fecha). Al tocarla se
// abre hacia arriba una tarjeta con el último resultado y el próximo partido.

const code = (team) => (team?.name === 'Rival' ? 'Rival' : teamCode(team?.name))
const hasScore = (m) => m?.homeScore != null && m?.awayScore != null

function Shield({ team, size }) {
  const src = shieldOf(team)
  if (src) return <Image src={src} alt="" boxSize={size} objectFit="contain" flexShrink={0} />
  return (
    <Grid
      as="span" aria-hidden="true" placeItems="center" boxSize={size} flexShrink={0} borderRadius="full" border="1.5px dashed" borderColor="brand.gray"
      color="brand.gray" fontFamily="mono" fontWeight={700} fontSize={`calc(${size} * .5)`} lineHeight={1} letterSpacing={0}
    >
      {team?.name && team.name !== 'Rival' ? team.name.charAt(0) : '?'}
    </Grid>
  )
}

function Side({ team, right }) {
  return (
    <Flex align="center" gap="8px" minW={0} direction={right ? 'row-reverse' : 'row'} textAlign={right ? 'right' : 'left'} {...caps} fontSize="14px" letterSpacing=".04em" lineHeight={1.1} color="brand.bone">
      <Shield team={team} size="30px" />
      <Box as="span" minW={0} overflowWrap="anywhere">{team?.name}</Box>
    </Flex>
  )
}

function MatchRow({ match, label, muted }) {
  const played = hasScore(match)
  const home = Number(match.homeScore)
  const away = Number(match.awayScore)
  return (
    <Box p="14px" borderRadius="12px" bg={muted ? 'transparent' : 'whiteAlpha.50'}>
      <Flex justify="space-between" gap={3} {...caps} fontWeight={600} fontSize="12px" letterSpacing=".14em" color="brand.gray">
        <Box as="span" color="brand.amber">{label}</Box>
        <Box as="span" textAlign="right">{match.competition}</Box>
      </Flex>
      <Grid templateColumns="1fr auto 1fr" alignItems="center" gap="10px" mt="12px">
        <Side team={match.home} />
        {played ? (
          <Text fontFamily="heading" fontSize="30px" lineHeight={1} whiteSpace="nowrap" color="brand.bone">
            <Box as="span" color={home > away ? 'brand.amber' : undefined}>{match.homeScore}</Box>
            {' - '}
            <Box as="span" color={away > home ? 'brand.amber' : undefined}>{match.awayScore}</Box>
          </Text>
        ) : (
          <Text fontFamily="heading" fontSize="26px" lineHeight={1} color="transparent" sx={{ WebkitTextStroke: '1.1px var(--chakra-colors-brand-amber)' }}>VS</Text>
        )}
        <Side team={match.away} right />
      </Grid>
      <Text {...caps} fontWeight={600} mt="10px" fontSize="12px" letterSpacing=".08em" color="brand.gray">
        <Box as="span" color="brand.amber">{match.date}</Box>
        {match.date && match.stadium && ' · '}{match.stadium}
      </Text>
    </Box>
  )
}

export default function MatchPill({ last, next }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() } }
    const onDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const main = next || last
  if (!main) return null
  const crossed = main === last && hasScore(last)

  return (
    <Flex
      as="section" ref={rootRef} aria-label="Partidos" direction="column" align={{ base: 'stretch', md: 'flex-end' }}
      position="absolute" zIndex={20} left={{ base: '10px', md: 'auto' }} right={{ base: '10px', md: '24px', xl: '80px' }}
      bottom={{ base: 'calc(12px + env(safe-area-inset-bottom))', md: '40px' }} pointerEvents="none"
    >
      <Box
        id="partidos" w={{ base: 'auto', md: '350px' }} mb="10px" p="8px" borderRadius="18px" border="1px solid" borderColor="brand.line"
        bg="rgba(23,21,20,.95)" backdropFilter="blur(14px)" transformOrigin={{ base: '50% 100%', md: '100% 100%' }}
        opacity={open ? 1 : 0} transform={open ? 'none' : 'scale(.95) translateY(8px)'}
        visibility={open ? 'visible' : 'hidden'} pointerEvents={open ? 'auto' : 'none'}
        transition={`transform .22s ${EASE}, opacity .16s ease, visibility 0s ${open ? '0s' : '.2s'}`}
        // Celular en horizontal: los dos partidos van lado a lado para no llegar al navbar
        sx={{ '@media (max-height: 480px) and (min-width: 700px)': { width: 'min(790px, calc(100vw - 48px))', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', '& > *': { marginTop: 0 } } }}
      >
        {last && <MatchRow match={last} label="Último resultado" muted />}
        {next && <Box mt="6px"><MatchRow match={next} label="Próximo" /></Box>}
      </Box>

      <Flex
        as="button" type="button" ref={btnRef} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="partidos"
        aria-label={`${next ? 'Próximo partido' : 'Último partido'}: ${main.home?.name} contra ${main.away?.name}, ${main.date}. Ver partidos`}
        align="center" justify={{ base: 'space-between', md: 'flex-start' }} gap={{ base: '8px', md: '12px' }} h="52px"
        pl={{ base: '14px', md: '18px' }} pr={{ base: '10px', md: '12px' }} borderRadius="full" border="1px solid" borderColor="brand.line"
        bg="rgba(33,31,30,.88)" backdropFilter="blur(14px)" color="brand.bone" pointerEvents="auto"
        transition="transform .16s ease-out" _active={{ transform: 'scale(.97)' }} _focusVisible={focus}
        sx={{
          animation: `pillIn .7s ${EASE} 1.2s both`,
          '@keyframes pillIn': { from: { opacity: 0, transform: 'translateY(14px)' } },
          '@keyframes pillDot': { '70%': { boxShadow: '0 0 0 8px rgba(219,204,175,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(219,204,175,0)' } },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none', '& i': { animation: 'none !important' } },
        }}
      >
        <Box as="i" boxSize="8px" borderRadius="full" bg="brand.amber" flexShrink={0} boxShadow="0 0 0 0 rgba(219,204,175,.5)" sx={{ animation: 'pillDot 2s infinite' }} />
        <Box as="span" display={{ base: 'none', md: 'block' }} {...caps} fontWeight={600} fontSize="12px" letterSpacing=".2em" color="brand.gray">
          {next ? 'Próximo' : 'Último'}
        </Box>
        <Flex as="span" align="center" gap="7px" fontFamily="heading" fontSize="22px" lineHeight={1} letterSpacing=".03em" textTransform="uppercase" whiteSpace="nowrap">
          <Shield team={main.home} size="22px" />
          {code(main.home)}
          <Box as="span" fontFamily="mono" fontWeight={700} fontSize="12px" textTransform="none" color="brand.gray">
            {crossed ? `${main.homeScore}-${main.awayScore}` : 'vs'}
          </Box>
          {code(main.away)}
          <Shield team={main.away} size="22px" />
        </Flex>
        <Grid as="span" placeItems="center" h="36px" px={{ base: '11px', md: '14px' }} borderRadius="full" bg="brand.wine" {...caps} fontSize={{ base: '12px', md: '13px' }} letterSpacing=".08em" whiteSpace="nowrap">
          {main.date || 'Ver'}
        </Grid>
        <Box as={FiChevronUp} aria-hidden="true" boxSize="16px" flexShrink={0} transition={`transform .25s ${EASE}`} transform={open ? 'rotate(180deg)' : 'none'} />
      </Flex>
    </Flex>
  )
}
