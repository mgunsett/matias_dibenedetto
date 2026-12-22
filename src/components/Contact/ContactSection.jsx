import { useRef } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa'
import { playerData } from '../../data/playerData'
import useReveal from '../../hooks/useReveal'
import SectionTitle from '../UI/SectionTitle'
import { EASE, caps, fine, focus, screen, title } from '../../utils/ui'

// Contacto "Directorio": a la izquierda la invitación y a la derecha una fila por
// contacto, que abre directo su Instagram.

const [instagram, ...profiles] = playerData.socialMedia
const ROWS = [
  ...playerData.contact,
  {
    title: `Directo con ${playerData.shortName.split(' ')[0]}`,
    label: 'Instagram personal',
    handle: instagram.handle,
    for: 'Saludos, prensa y colaboraciones',
    url: instagram.url,
  },
]
const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function ContactSection() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <Box as="section" id="contact" ref={ref} bg="brand.base" {...screen} minH={{ lg: 'calc(100vh - 170px)' }}>
      <Grid w="100%" maxW="1680px" mx="auto" templateColumns={{ base: '1fr', lg: '1fr 1.6fr' }} gap={{ base: 7, lg: '60px' }}>
        <Box data-reveal>
          <SectionTitle eyebrow="Hablemos" title="Contacto" mb={{ base: 5, md: 9 }} />
          <Text fontFamily="body" fontSize="16px" lineHeight={1.55} color="#D9D4CB" maxW="34ch">
            Para clubes, marcas o prensa: elige con quién hablar y escribe directo por Instagram.
          </Text>
          <Flex gap="10px" wrap="wrap" mt={7}>
            {profiles.map((p) => (
              <Flex
                key={p.label} as="a" href={p.url} {...external} align="center" gap="8px" border="1.5px solid" borderColor="brand.amber" borderRadius="full"
                color="brand.amber" {...caps} fontSize="13px" letterSpacing=".12em" px="16px" py="11px" transition="background .25s, color .25s" _focusVisible={focus}
                sx={fine({ '&:hover': { bg: 'brand.amber', color: 'brand.onAmber' } })}
              >
                {p.image && <Image src={p.image} alt="" boxSize="18px" objectFit="contain" />}
                {p.label} <span aria-hidden="true">↗</span>
              </Flex>
            ))}
          </Flex>
        </Box>

        <Box as="ul" listStyleType="none" borderTop="1px solid" borderColor="brand.line">
          {ROWS.map((r) => (
            <Box as="li" key={r.url} data-reveal>
              <Grid
                as="a" href={r.url} {...external} aria-label={`Escribir a ${r.label} por Instagram (${r.handle})`}
                templateColumns={{ base: '56px 1fr auto', md: '72px 1fr auto' }} gap={{ base: '14px', md: '24px' }} alignItems="center"
                py={{ base: '20px', md: 'clamp(18px, 3vh, 32px)' }} borderBottom="1px solid" borderColor="brand.line" color="white" _focusVisible={focus}
                sx={fine({
                  '& .move': { transition: `transform .3s ${EASE}` }, '&:hover .move': { transform: 'translateX(10px)' },
                  '&:hover .arrow': { bg: 'brand.amber', color: 'brand.onAmber' },
                })}
              >
                <Grid className="move" placeItems="center" boxSize={{ base: '56px', md: '72px' }} borderRadius="full" overflow="hidden" bg="brand.surface2" color="brand.amber" fontSize="28px">
                  {r.image ? <Image src={r.image} alt="" boxSize="80%" objectFit="contain" /> : <FaInstagram aria-hidden="true" />}
                </Grid>
                <Box className="move" minW={0}>
                  <Text {...caps} fontSize="12px" letterSpacing={{ base: '.14em', md: '.2em' }} color="brand.wineText">{r.title}</Text>
                  <Text as="h3" {...title} fontSize={{ base: '17px', md: 'clamp(20px, 1.8vw, 28px)' }} lineHeight={1.15} mt="4px">{r.label}</Text>
                  <Text fontFamily="mono" fontWeight={500} fontSize="15px" color="brand.gray" mt="4px">{r.handle} · {r.for}</Text>
                </Box>
                <Flex align="center" gap="10px" {...caps} fontSize="13px" letterSpacing=".14em" color="brand.amber">
                  <Box as="span" display={{ base: 'none', md: 'inline' }}>Escribir</Box>
                  <Grid className="arrow" aria-hidden="true" placeItems="center" boxSize="44px" borderRadius="full" border="1.5px solid" borderColor="brand.amber" fontSize="18px" transition="background .3s, color .3s">↗</Grid>
                </Flex>
              </Grid>
            </Box>
          ))}
        </Box>
      </Grid>
    </Box>
  )
}
