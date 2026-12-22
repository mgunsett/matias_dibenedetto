import { useCallback, useRef, useState } from 'react'
import { AspectRatio, Box, Flex, Image, Portal, Text } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { FaPlay } from 'react-icons/fa'
import { playerData } from '../../data/playerData'
import useOverlay from '../../hooks/useOverlay'
import useReveal from '../../hooks/useReveal'
import SectionTitle from '../UI/SectionTitle'
import { EASE, caps, fine, focus, frame, screen, title, titleGap } from '../../utils/ui'

// Videos "Paneles": un panel abierto y el resto como tiras verticales. Al pasar el
// mouse (o tocar en mobile) se abre cada uno, y "Ver reel" lo reproduce en un visor.

const MotionBox = motion(Box)

function Panel({ video, index, open, onOpen, onPlay }) {
  const club = playerData.clubs.find((c) => c.name === video.club)
  const slow = { '@media (prefers-reduced-motion: reduce)': { transition: 'none' } }
  return (
    <Box
      data-reveal position="relative" overflow="hidden" bg="black" color="white"
      flex={{ base: 'none', md: open ? '4.2 1 0' : '1 1 0' }} minW={{ md: '96px' }} h={{ base: open ? '460px' : '76px', md: 'auto' }}
      transition={`flex-grow .7s ${EASE}, height .6s ${EASE}`} sx={slow}
      onMouseEnter={() => window.matchMedia('(hover: hover) and (pointer: fine)').matches && onOpen()}
    >
      <Image
        src={video.cover} alt="" loading="lazy" position="absolute" inset={0} w="100%" h="100%" objectFit="cover" objectPosition={video.pos || '50% 30%'}
        filter={open ? 'none' : 'grayscale(1) brightness(.55)'} transition={`filter .6s ${EASE}`}
      />
      <Box position="absolute" inset={0} bg="linear-gradient(transparent 45%, rgba(33,31,30,.95))" />

      {/* Tira cerrada: todo el panel es el botón que lo abre */}
      {!open && (
        <Box as="button" type="button" position="absolute" inset={0} zIndex={3} onClick={onOpen} aria-label={`Mostrar ${video.fullTitle}`} _focusVisible={{ ...focus, outlineOffset: '-4px' }} />
      )}
      <Text
        aria-hidden="true" position="absolute" zIndex={2} left="18px" {...caps} fontSize="13px" letterSpacing=".2em" color="brand.amber"
        top={{ base: open ? '18px' : '50%', md: '18px' }} transform={{ base: open ? 'none' : 'translateY(-50%)', md: 'none' }}
      >
        {String(index + 1).padStart(2, '0')}
      </Text>
      <Text
        aria-hidden="true" position="absolute" zIndex={2} {...caps} fontSize={{ base: '18px', md: '22px' }} letterSpacing=".06em" lineHeight={1} whiteSpace="nowrap"
        left={{ base: '54px', md: '50%' }} top={{ base: '50%', md: 'auto' }} bottom={{ base: 'auto', md: '28px' }}
        transform={{ base: 'translateY(-50%)', md: 'translateX(-50%) rotate(180deg)' }}
        opacity={open ? 0 : 1} transition="opacity .3s" sx={{ writingMode: { base: 'horizontal-tb', md: 'vertical-rl' } }}
      >
        {video.club} <Box as="span" color="brand.amber">{video.year}</Box>
      </Text>

      <Flex
        position="absolute" zIndex={2} left={{ base: '18px', md: '30px' }} right={{ base: '18px', md: '30px' }} bottom={{ base: '18px', md: '28px' }}
        direction={{ base: 'column', lg: 'row' }} align={{ base: 'flex-start', lg: 'flex-end' }} justify="space-between" gap="18px"
        opacity={open ? 1 : 0} visibility={open ? 'visible' : 'hidden'} transform={open ? 'none' : 'translateY(16px)'}
        transition={open ? `opacity .4s ${EASE} .25s, transform .5s ${EASE} .25s` : 'opacity .15s'} sx={slow}
      >
        <Box>
          <Text as="h3" {...title} fontSize={{ base: '23px', md: 'clamp(24px, 2.5vw, 40px)' }} lineHeight={1.05} maxW="12em">{video.fullTitle}</Text>
          <Flex align="center" gap="10px" mt="10px" fontFamily="mono" fontWeight={500} fontSize="15px" letterSpacing=".06em" color="#EADFCB">
            {club && <Image src={club.logo} alt="" boxSize="24px" objectFit="contain" />}
            {video.club} · {video.league}
          </Flex>
        </Box>
        <Flex
          as="button" type="button" onClick={onPlay} aria-label={`Ver reel: ${video.fullTitle}`} align="center" gap="10px" flexShrink={0}
          bg="brand.amber" color="brand.onAmber" {...caps} fontSize="13px" letterSpacing=".16em" px="22px" py="14px" borderRadius="full"
          transition={`transform .16s ${EASE}, background .25s`} _active={{ transform: 'scale(.97)' }} _focusVisible={focus}
          sx={fine({ '&:hover': { bg: 'white' } })}
        >
          <FaPlay size={11} aria-hidden="true" /> Ver reel
        </Flex>
      </Flex>
    </Box>
  )
}

function ReelModal({ video, onClose }) {
  const ref = useRef(null)
  useOverlay(ref, onClose)
  return (
    <MotionBox
      ref={ref} role="dialog" aria-modal="true" aria-label={video.fullTitle}
      position="fixed" inset={0} zIndex={2000} bg="rgba(23,21,20,.95)" backdropFilter="blur(12px)"
      display="flex" alignItems="center" justifyContent="center" px={4} py="68px"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <Box
        as="button" type="button" aria-label="Cerrar video" onClick={onClose} position="absolute" top="12px" right="12px" boxSize="46px"
        display="grid" placeItems="center" borderRadius="full" border="1.5px solid" borderColor="brand.amber" color="brand.amber" _focusVisible={focus}
      >
        <FiX size={22} aria-hidden="true" />
      </Box>
      <MotionBox
        w="min(100%, 420px, calc((100vh - 136px) * .6))" borderRadius="16px" overflow="hidden" bg="black"
        initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
      >
        <AspectRatio ratio={9 / 15}>
          <Box
            as="iframe" src={`https://www.instagram.com/reel/${video.instagramId}/embed`} title={video.fullTitle} border="none" scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          />
        </AspectRatio>
      </MotionBox>
    </MotionBox>
  )
}

export default function VideosSection() {
  const { videos } = playerData
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(null)
  const close = useCallback(() => setPlaying(null), [])
  useReveal(ref)

  if (!videos.length) return null

  return (
    <Box as="section" id="videos" ref={ref} bg="brand.base" {...screen}>
      <Box {...frame}>
        <SectionTitle data-reveal eyebrow="Highlights" title="Videos" mb={titleGap} />
        <Flex direction={{ base: 'column', md: 'row' }} gap="10px" h={{ md: '560px', lg: 'auto' }} flex={{ lg: '1 1 auto' }} minH={{ lg: '400px' }}>
          {videos.map((v, i) => (
            <Panel key={v.id} video={v} index={i} open={i === active} onOpen={() => setActive(i)} onPlay={() => setPlaying(v)} />
          ))}
        </Flex>
      </Box>
      {/* En un portal: la sección vive dentro de un contexto con z-index propio */}
      <Portal>
        <AnimatePresence>{playing && <ReelModal video={playing} onClose={close} />}</AnimatePresence>
      </Portal>
    </Box>
  )
}
