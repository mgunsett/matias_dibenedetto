import { useRef } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import SectionTitle from '../UI/SectionTitle'
import { EASE, caps, fine, focus, frame, screen, title, titleGap } from '../../utils/ui'

// Prensa "Nota destacada": la primera nota en grande con foto y el resto al lado.

function Source({ note }) {
  return (
    <Flex align="center" gap="12px" wrap="wrap" {...caps} fontSize="13px" letterSpacing=".14em">
      {note.logo ? (
        <Image src={note.logo} alt="" boxSize="38px" borderRadius="8px" objectFit="cover" />
      ) : (
        <Grid aria-hidden="true" placeItems="center" boxSize="40px" borderRadius="full" bg="brand.surface2" border="1px solid" borderColor="brand.line" color="brand.amber" fontSize="12px" letterSpacing=".04em">
          {note.outlet.slice(0, 3)}
        </Grid>
      )}
      <Box as="span">{note.outlet}</Box>
      <Box as="span" fontWeight={500} color="brand.gray">{note.date}</Box>
    </Flex>
  )
}

const Cta = ({ children }) => (
  <Text {...caps} fontSize="13px" letterSpacing=".16em" color="brand.amber" mt={{ base: '18px', lg: 'clamp(8px, 2vh, 20px)' }}>{children} <span aria-hidden="true">↗</span></Text>
)

export default function PressSection() {
  const ref = useRef(null)
  useReveal(ref)
  const [main, ...rest] = playerData.press
  if (!main) return null
  const link = { as: 'a', target: '_blank', rel: 'noopener noreferrer', 'data-reveal': true, position: 'relative', overflow: 'hidden', color: 'white', direction: 'column', justify: 'flex-end', _focusVisible: focus }

  return (
    <Box as="section" id="press" ref={ref} bg="brand.base" {...screen}>
      <Box {...frame}>
        <SectionTitle data-reveal eyebrow="En los medios" title="Prensa" mb={titleGap} />
        <Grid templateColumns={{ base: '1fr', lg: rest.length ? '1.5fr 1fr' : '1fr' }} gap="12px" flex={{ lg: '1 1 auto' }}>
          <Flex
            {...link} href={main.url} aria-label={`Leer en ${main.outlet}: ${main.title}`} gridRow={{ lg: `span ${rest.length || 1}` }}
            minH={{ base: '500px', lg: '390px' }} p={{ base: '24px', md: '40px' }} sx={fine({ '&:hover .photo': { transform: 'scale(1.04)' } })}
          >
            <Image className="photo" src={main.photo} alt="" loading="lazy" position="absolute" inset={0} w="100%" h="100%" objectFit="cover" objectPosition="70% 20%" transition={`transform .9s ${EASE}`} />
            <Box position="absolute" inset={0} bg="linear-gradient(0deg, #211F1E 8%, rgba(33,31,30,.72) 48%, transparent 80%)" />
            <Text position="absolute" top={{ base: '18px', md: '28px' }} left={{ base: '18px', md: '28px' }} bg="brand.amber" color="brand.onAmber" {...caps} fontSize="12px" letterSpacing=".18em" px="12px" py="7px">
              Nota destacada
            </Text>
            <Box position="relative">
              <Source note={main} />
              <Text as="h3" {...title} fontSize={{ base: '23px', md: 'clamp(26px, 2.5vw, 40px)' }} lineHeight={1.1} maxW="18em" mt="18px">{main.title}</Text>
              <Text fontFamily="body" fontSize="16px" lineHeight={1.5} color="#D9D4CB" maxW="48ch" mt="14px">{main.summary}</Text>
              <Cta>Leer la nota</Cta>
            </Box>
          </Flex>
          {rest.map((n) => (
            <Flex
              key={n.url} {...link} href={n.url} aria-label={`Leer en ${n.outlet}: ${n.title}`} bg="brand.surface" border="1px solid" borderColor="brand.line"
              minH={{ base: '200px', lg: 0 }} p={{ base: '22px', md: '26px', lg: 'clamp(14px, 2.8vh, 32px) 28px' }} sx={fine({ '&:hover': { bg: 'brand.surface2' } })}
            >
              <Source note={n} />
              <Text as="h3" {...title} fontSize={{ base: '15px', md: 'clamp(15px, 1.25vw, 20px)' }} lineHeight={1.25} mt={{ base: '14px', lg: 'clamp(8px, 1.6vh, 16px)' }}>{n.title}</Text>
              <Cta>Leer</Cta>
            </Flex>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}
