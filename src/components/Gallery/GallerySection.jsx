import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Flex, Grid, Image, Portal, Text, useBreakpointValue } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playerData } from '../../data/playerData'
import useOverlay from '../../hooks/useOverlay'
import useReveal from '../../hooks/useReveal'
import SectionTitle from '../UI/SectionTitle'
import { EASE, caps, fine, focus, frame, screen, titleGap } from '../../utils/ui'

// Galería "Mosaico con pestañas": 4 columnas (2 en mobile) con una foto grande cada
// cinco, filtro por camiseta, "Ver más" y visor con teclado y swipe.

const MotionBox = motion(Box)

// Formas [columnas, filas] que cierran la grilla sin huecos: grupos de 5
// (una grande de 2x2 y cuatro chicas) y el resto ajustado al ancho.
function shapesFor(n, cols) {
  const out = []
  while (n - out.length >= 5) out.push([2, 2], [1, 1], [1, 1], [1, 1], [1, 1])
  const rest = {
    4: { 1: [[4, 1]], 2: [[2, 1], [2, 1]], 3: [[2, 1], [1, 1], [1, 1]], 4: [[1, 1], [1, 1], [1, 1], [1, 1]] },
    2: { 1: [[2, 1]], 2: [[1, 1], [1, 1]], 3: [[2, 1], [1, 1], [1, 1]], 4: [[1, 1], [1, 1], [1, 1], [1, 1]] },
  }[cols][n - out.length]
  return rest ? out.concat(rest) : out
}

// Las 10 fotos en escritorio: 6 columnas x 3 filas, con dos grandes y dos apaisadas.
// Cada valor es fila / columna / fin de fila / fin de columna, en el orden de `gallery`.
const WIDE = [
  '1 / 1 / 3 / 3', '1 / 5 / 2 / 7', '1 / 3 / 2 / 4', '1 / 4 / 2 / 5', '2 / 3 / 3 / 4',
  '2 / 5 / 4 / 7', '2 / 4 / 3 / 5', '3 / 3 / 4 / 4', '3 / 1 / 4 / 3', '3 / 4 / 4 / 5',
]

function Lightbox({ list, index, onClose, onMove }) {
  const ref = useRef(null)
  const touchX = useRef(0)
  const photo = list[index]
  useOverlay(ref, onClose)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onMove])

  const btn = {
    as: 'button', type: 'button', position: 'absolute', boxSize: '46px', display: 'grid', placeItems: 'center', zIndex: 2,
    borderRadius: 'full', border: '1.5px solid', borderColor: 'brand.amber', color: 'brand.amber', bg: 'rgba(23,21,20,.6)', _focusVisible: focus,
  }
  const side = { top: { base: 'auto', md: 'calc(50% - 23px)' }, bottom: { base: '12px', md: 'auto' } }

  return (
    <MotionBox
      ref={ref} role="dialog" aria-modal="true" aria-label="Foto ampliada" position="fixed" inset={0} zIndex={2000} bg="rgba(23,21,20,.96)"
      display="flex" alignItems="center" justifyContent="center" px={{ base: 3, md: '76px' }} py={{ base: '70px', md: '60px' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) onMove(dx > 0 ? -1 : 1)
      }}
    >
      <Image key={photo.id} src={photo.src} alt={photo.alt} maxW="100%" maxH="100%" objectFit="contain" draggable={false} />
      <Box {...btn} top="12px" right="12px" aria-label="Cerrar" onClick={onClose}><FiX size={22} aria-hidden="true" /></Box>
      <Box {...btn} {...side} left={{ base: 'calc(50% - 56px)', md: '14px' }} aria-label="Foto anterior" onClick={() => onMove(-1)}><FiChevronLeft size={22} aria-hidden="true" /></Box>
      <Box {...btn} {...side} right={{ base: 'calc(50% - 56px)', md: '14px' }} aria-label="Foto siguiente" onClick={() => onMove(1)}><FiChevronRight size={22} aria-hidden="true" /></Box>
      <Text aria-live="polite" position="absolute" top="24px" left={0} right={0} textAlign="center" pointerEvents="none" {...caps} fontSize="14px" letterSpacing=".16em" color="white">
        {index + 1} / {list.length}
      </Text>
    </MotionBox>
  )
}

export default function GallerySection() {
  const ref = useRef(null)
  const [tab, setTab] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const [viewing, setViewing] = useState(null)
  const cols = useBreakpointValue({ base: 2, md: 4 }, { ssr: false }) || 4
  const desktop = useBreakpointValue({ base: false, lg: true }, { ssr: false })
  useReveal(ref)

  const { gallery, galleryTabs } = playerData
  const tabs = [{ key: 'all', label: 'Todas' }, ...galleryTabs]
  const inTab = (key) => gallery.filter((g) => key === 'all' || g.category === key)
  const list = inTab(tab)
  const limit = cols === 4 ? 10 : 5
  const shown = expanded ? list : list.slice(0, limit)
  const shapes = shapesFor(shown.length, cols)
  // En escritorio las filas se reparten el alto de la pantalla
  const wide = desktop && shown.length === 10
  const rows = wide ? 3 : shapes.reduce((sum, [w, h]) => sum + w * h, 0) / cols

  const total = list.length
  const move = useCallback((d) => setViewing((i) => (i + d + total) % total), [total])
  const close = useCallback(() => setViewing(null), [])

  // Al filtrar o abrir "Ver más" cambia el alto de la página
  useEffect(() => { ScrollTrigger.refresh() }, [expanded, tab, cols])

  return (
    <Box as="section" id="galeria" ref={ref} bg="brand.base" {...screen}>
      <Box {...frame}>
        <Flex data-reveal justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} direction={{ base: 'column', md: 'row' }} gap={5} mb={titleGap}>
          <SectionTitle eyebrow="Fotos" title="Galería" />
          <Flex role="group" aria-label="Filtrar fotos" gap="6px" wrap="wrap">
            {tabs.map((t) => {
              const on = t.key === tab
              return (
                <Box
                  key={t.key} as="button" type="button" aria-pressed={on} onClick={() => { setTab(t.key); setExpanded(false) }}
                  {...caps} fontSize="12px" letterSpacing=".14em" px={{ base: '13px', md: '16px' }} py="11px" borderRadius="full" border="1px solid"
                  borderColor={on ? 'brand.amber' : 'whiteAlpha.300'} bg={on ? 'brand.amber' : 'transparent'} color={on ? 'brand.onAmber' : 'brand.gray'}
                  transition="background .25s, color .25s, border-color .25s" _focusVisible={focus}
                  sx={on ? undefined : fine({ '&:hover': { color: 'white', borderColor: 'brand.amber' } })}
                >
                  {t.label}
                  <Box as="span" ml="6px" opacity={0.7}>{inTab(t.key).length}</Box>
                </Box>
              )
            })}
          </Flex>
        </Flex>

        <Grid data-reveal templateColumns={`repeat(${wide ? 6 : cols}, 1fr)`} autoFlow="dense"
              autoRows={{ base: '42vw', md: 'clamp(150px, 15vw, 230px)', lg: 'minmax(116px, 1fr)' }} templateRows={{ lg: `repeat(${rows}, minmax(116px, 1fr))` }} flex={{ lg: '1 1 auto' }}
              gap={{ base: '6px', md: '8px' }}>
          {shown.map((g, i) => {
            const [w, h] = shapes[i]
            // En escritorio la foto grande alterna de lado en cada grupo
            const flip = cols === 4 && Math.floor(i / 5) % 2 === 1 && w === 2 && h === 2
            const area = wide ? { gridArea: WIDE[i] } : { gridColumn: flip ? '3 / -1' : `span ${w}`, gridRow: `span ${h}` }
            return (
              <Box
                key={`${tab}-${g.id}`} as="button" type="button" aria-label={`Ampliar: ${g.alt}`} onClick={() => setViewing(i)}
                position="relative" overflow="hidden" bg="black" cursor="zoom-in"
                {...area} _focusVisible={focus}
                sx={{
                  animation: `tileIn .7s ${EASE} ${(i % 10) * 0.04}s both`,
                  '@keyframes tileIn': { from: { opacity: 0, transform: 'translateY(24px)' } },
                  '&::after': { content: '""', position: 'absolute', inset: 0, border: '3px solid', borderColor: 'brand.amber', opacity: 0, transition: `opacity .3s ${EASE}` },
                  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                  ...fine({ '&:hover img': { transform: 'scale(1.05)' }, '&:hover::after': { opacity: 1 } }),
                }}
              >
                <Image src={g.src} alt={g.alt} loading="lazy" position="absolute" inset={0} w="100%" h="100%" objectFit="cover" objectPosition={g.pos || '50% 25%'} transition={`transform .7s ${EASE}`} draggable={false} />
              </Box>
            )
          })}
        </Grid>

        <Flex justify="space-between" align="center" gap={4} mt={{ base: 6, lg: 'clamp(12px, 2vh, 24px)' }}>
          <Text fontFamily="mono" fontWeight={500} fontSize="14px" letterSpacing=".08em" color="brand.gray">{shown.length} de {list.length} fotos</Text>
          {list.length > limit && (
            <Box
              as="button" type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}
              {...caps} fontSize="13px" letterSpacing=".16em" px="22px" py="13px" borderRadius="full" border="1.5px solid" borderColor="brand.amber" color="brand.amber"
              transition="background .25s, color .25s" _focusVisible={focus} sx={fine({ '&:hover': { bg: 'brand.amber', color: 'brand.onAmber' } })}
            >
              {expanded ? 'Ver menos' : 'Ver más fotos'}
            </Box>
          )}
        </Flex>
      </Box>

      {/* En un portal: la sección vive dentro de un contexto con z-index propio */}
      <Portal>
        <AnimatePresence>{viewing !== null && <Lightbox list={list} index={viewing} onClose={close} onMove={move} />}</AnimatePresence>
      </Portal>
    </Box>
  )
}
