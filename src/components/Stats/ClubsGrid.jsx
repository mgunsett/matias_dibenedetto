import { useRef } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import SectionTitle from '../UI/SectionTitle'
import { EASE, caps, fine, frame, screen, title, titleGap } from '../../utils/ui'

// Clubes "Grilla de escudos": una baldosa por club con el escudo en gris de fondo,
// el club actual en vino y los totales de la carrera en la última baldosa.

function ClubTile({ club, current }) {
  const soft = current ? 'white' : 'brand.gray'
  const label = current ? 'Actual' : club.info
  return (
    <Flex
      as="article" data-reveal position="relative" overflow="hidden" direction="column" justify="space-between" gap="10px"
      bg={current ? 'brand.wine' : 'brand.base'} color="white"
      minH={{ base: '200px', md: '250px', lg: 0 }} p={{ base: '18px 14px', md: 'clamp(12px, 2.6vh, 28px) 24px' }}
      sx={fine({
        transition: `background .3s ${EASE}`,
        ...(!current && { '&:hover': { bg: 'brand.surface' } }),
        '&:hover .crest': { transform: 'scale(1.08)' },
      })}
    >
      <Image
        src={club.logo} alt="" aria-hidden="true" position="absolute" right={{ base: '-24px', md: '-34px' }} bottom={{ base: '-24px', md: '-34px' }}
        boxSize={{ base: '130px', md: '190px' }} objectFit="contain" pointerEvents="none" filter="grayscale(1)"
        opacity={current ? 0.3 : 0.16} sx={{ mixBlendMode: current ? 'multiply' : 'normal' }}
      />
      <Flex justify="space-between" align="flex-start" gap="8px" position="relative">
        <Image className="crest" src={club.logo} alt={`Escudo de ${club.name}`} boxSize={{ base: '54px', md: 'clamp(44px, 8.5vh, 84px)' }} objectFit="contain" transition={`transform .4s ${EASE}`} />
        {label && <Text {...caps} fontSize="12px" letterSpacing=".14em" color={soft}>{label}</Text>}
      </Flex>
      <Box position="relative">
        <Text {...caps} textTransform="none" fontSize="13px" letterSpacing=".12em" color={soft}>{club.years}</Text>
        <Text as="h3" {...title} fontSize={{ base: 'clamp(10px, 3vw, 15px)', md: 'clamp(16px, 1.3vw, 21px)' }} lineHeight={1.2} mt="6px">
          {club.name}
        </Text>
        <Text {...caps} fontWeight={500} fontSize="13px" letterSpacing=".18em" color={soft} mt="4px">{club.country}</Text>
        {club.titles.length > 0 && (
          <Flex wrap="wrap" columnGap="12px" rowGap="4px" mt="8px" fontFamily="mono" fontWeight={500} fontSize="14px">
            {club.titles.map((t) => <Text as="span" key={t} whiteSpace="nowrap">★ {t}</Text>)}
          </Flex>
        )}
      </Box>
    </Flex>
  )
}

export function ClubsGrid() {
  const ref = useRef(null)
  const { clubs } = playerData
  const countries = new Set(clubs.map((c) => c.country)).size
  const titles = clubs.reduce((sum, c) => sum + c.titles.length, 0)
  const summary = [
    [clubs.length, clubs.length === 1 ? 'Club' : 'Clubes'],
    [countries, countries === 1 ? 'País' : 'Países'],
    [titles, titles === 1 ? 'Título' : 'Títulos'],
  ].filter(([n]) => n > 0)

  // La baldosa de totales ocupa el hueco que quede, para que la grilla cierre
  const total = clubs.length + 1
  const span = (cols) => ((cols - (total % cols)) % cols) + 1

  return (
    <Flex id="clubes" ref={ref} direction="column" justify="center" minH={{ lg: '100vh' }} pt={{ base: 20, lg: screen.pt.lg }} pb={{ lg: screen.pb.lg }}>
      <Box {...frame}>
      <SectionTitle data-reveal eyebrow="Trayectoria" title="Clubes" mb={titleGap} />
      <Grid templateColumns={{ base: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} autoRows={{ lg: '1fr' }} flex={{ lg: '1 1 auto' }} gap="2px" bg="brand.line" border="1px solid" borderColor="brand.line">
        {clubs.map((club, i) => <ClubTile key={club.name} club={club} current={i === 0} />)}
        <Grid
          data-reveal alignContent="center" gap={{ base: '14px', lg: 'clamp(6px, 1.4vh, 14px)' }} bg="brand.surface" p={{ base: '18px 14px', md: '26px 24px' }}
          gridColumn={{ base: `span ${span(2)}`, lg: `span ${span(4)}` }}
        >
          {summary.map(([n, label]) => (
            <Flex key={label} align="baseline" gap="12px">
              <Text fontFamily="heading" fontSize={{ base: '42px', md: 'clamp(44px, 7vh, 64px)' }} lineHeight={0.9} minW={{ base: '30px', md: '44px' }} color="brand.bone">{n}</Text>
              <Text {...caps} fontWeight={500} fontSize="13px" letterSpacing=".18em" color="brand.gray">{label}</Text>
            </Flex>
          ))}
        </Grid>
      </Grid>
      </Box>
    </Flex>
  )
}
