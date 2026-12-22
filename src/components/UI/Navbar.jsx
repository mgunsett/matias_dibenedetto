import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Grid, Image, Link, Text } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa'
import { playerData } from '../../data/playerData'
import useMatches from '../../hooks/useMatches'
import { isTbd, teamCode, shieldOf } from '../../utils/matches'
import { EASE, caps, fine, focus, scrollToSection } from '../../utils/ui'

// Navbar "Cajón con partido": barra con el dorsal, el apellido y "Contacto", y un
// botón que abre un cajón desde la derecha con las secciones numeradas (marca la
// activa), el próximo partido y las redes. Transparente arriba, con fondo al bajar.

// Medida que sigue al alto visible, para que el cajón entre completo con cualquier
// pantalla o zoom. `--vh` se define en el cajón (svh si el navegador lo soporta).
const fit = (min, k, max) => `clamp(${min}px, calc(var(--vh) * ${k}), ${max}px)`

const LINKS = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Estadísticas', href: '#estadisticas' },
  { label: 'Clubes', href: '#clubes' },
  { label: 'Videos', href: '#videos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Prensa', href: '#press' },
  { label: 'Contacto', href: '#contact' },
]

function Team({ team }) {
  const shield = shieldOf(team)
  return (
    <Flex direction="column" align="center" gap={fit(3, 0.7, 6)} {...caps} fontSize="12px" letterSpacing=".14em">
      {shield ? (
        <Image src={shield} alt={`Escudo de ${team.name}`} boxSize={fit(30, 5, 42)} objectFit="contain" />
      ) : (
        <Grid aria-hidden="true" placeItems="center" boxSize={fit(30, 5, 42)} borderRadius="full" border="1.5px dashed" borderColor="whiteAlpha.600" fontSize="20px" letterSpacing={0}>
          {isTbd(team) ? '?' : team.name.charAt(0)}
        </Grid>
      )}
      {teamCode(team?.name)}
    </Flex>
  )
}

const Kicker = ({ children }) => (
  <Text {...caps} fontSize="11px" letterSpacing=".26em" opacity={0.75} mb={fit(6, 1.4, 12)}>{children}</Text>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#hero')
  const btnRef = useRef(null)
  const drawerRef = useRef(null)
  const { matches } = useMatches()
  const next = matches.next
  const socials = playerData.socialMedia

  // Fondo de la barra y sección activa, según el scroll
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > window.innerHeight * 0.6)
      const line = window.innerHeight * 0.4
      let current = LINKS[0].href
      LINKS.forEach(({ href }) => {
        const el = document.querySelector(href)
        if (el && el.getBoundingClientRect().top <= line) current = href
      })
      // Al final de la página manda la última sección, aunque sea corta
      const doc = document.documentElement
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) current = LINKS[LINKS.length - 1].href
      setActive(current)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Con el cajón abierto: la página no se mueve, Escape cierra y Tab no sale del menú
  useEffect(() => {
    if (!open) return
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() }
      if (e.key !== 'Tab') return
      const items = [btnRef.current, ...drawerRef.current.querySelectorAll('a')]
      const i = items.indexOf(document.activeElement)
      e.preventDefault()
      items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleLink = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // Espera a que el scroll de la página vuelva a estar habilitado
    setTimeout(() => scrollToSection(href), 30)
  }

  const solid = scrolled && !open
  const line = {
    position: 'absolute', right: '15px', h: '2px', bg: 'currentColor', borderRadius: '2px',
    transition: `transform .5s ${EASE}, opacity .3s`,
  }

  return (
    <>
      <Flex
        as="header" position="fixed" top={0} left={0} right={0} zIndex={1003}
        align="center" justify="space-between" color="white" pointerEvents="none"
        px={{ base: '16px', lg: '48px' }} py={{ base: '12px', lg: solid ? '12px' : '18px' }}
        bg={solid ? 'rgba(33,31,30,.92)' : 'transparent'}
        backdropFilter={solid ? 'blur(10px)' : 'none'}
        boxShadow={solid ? '0 1px 0 rgba(255,255,255,.12)' : 'none'}
        transition={`background .45s ${EASE}, box-shadow .45s ${EASE}, padding .45s ${EASE}`}
        sx={{ '& > *': { pointerEvents: 'auto' } }}
      >
        <Flex
          as="a" href="#hero" onClick={(e) => handleLink(e, '#hero')} aria-label={`Inicio · ${playerData.shortName}`}
          align="center" gap="12px" borderRadius="full" _focusVisible={focus}
        >
          <Grid as="span" placeItems="center" boxSize="44px" borderRadius="full" bg="brand.wine" fontFamily="heading" fontSize="26px" lineHeight={1} pt="2px">
            {playerData.number}
          </Grid>
          <Box as="span" display={{ base: 'none', md: 'block' }} {...caps} fontSize="13px" letterSpacing=".16em" lineHeight={1.2}>
            {playerData.lastName}
            <Box as="small" display="block" fontSize="11px" fontWeight={500} letterSpacing=".2em" opacity={0.75}>
              {playerData.position} · {playerData.currentClub}
            </Box>
          </Box>
        </Flex>

        <Flex align="center" gap="14px">
          <Box
            as="a" href="#contact" onClick={(e) => handleLink(e, '#contact')} display={{ base: 'none', md: 'block' }}
            {...caps} fontSize="12px" letterSpacing=".2em" px="18px" py="12px" border="1.5px solid currentColor" borderRadius="full"
            visibility={open ? 'hidden' : 'visible'} opacity={open ? 0 : 1}
            transition="background .3s, color .3s, border-color .3s, opacity .3s" _focusVisible={focus}
            sx={fine({ '&:hover': { bg: 'brand.amber', color: 'brand.onAmber', borderColor: 'brand.amber' } })}
          >
            Contacto
          </Box>
          <Box
            as="button" ref={btnRef} type="button" position="relative" boxSize={{ base: '48px', md: '52px' }} borderRadius="14px"
            bg={open ? 'brand.amber' : 'brand.wine'} color={open ? 'brand.onAmber' : 'white'}
            transition={`background .3s ${EASE}, color .3s ${EASE}, transform .14s ${EASE}`}
            _active={{ transform: 'scale(.96)' }} _focusVisible={focus}
            aria-expanded={open} aria-controls="menu-cajon" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            <Box as="i" {...line} top="calc(50% - 1px)" left="15px" transform={open ? 'rotate(45deg)' : 'translateY(-6px)'} />
            <Box as="i" {...line} top="calc(50% - 1px)" left="15px" opacity={open ? 0 : 1} />
            <Box as="i" {...line} top="calc(50% - 1px)" left={open ? '15px' : '23px'} transform={open ? 'rotate(-45deg)' : 'translateY(6px)'} />
          </Box>
        </Flex>
      </Flex>

      {/* Fondo que oscurece la página */}
      <Box
        position="fixed" inset={0} zIndex={1001} bg="rgba(23,21,20,.6)" aria-hidden="true" onClick={() => setOpen(false)}
        opacity={open ? 1 : 0} visibility={open ? 'visible' : 'hidden'}
        transition={`opacity .5s ${EASE}, visibility 0s ${open ? '0s' : '.5s'}`}
      />

      {/* Cajón */}
      <Flex
        as="aside" id="menu-cajon" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menú" data-lenis-prevent
        position="fixed" top={0} right={0} bottom={0} zIndex={1002} w="min(480px, 100%)" bg="brand.wineDeep" color="white"
        direction="column" overflowY="auto" overflowX="hidden"
        px={{ base: '22px', md: '40px' }} pt={fit(68, 11.4, 96)} pb={fit(12, 2.4, 32)}
        transform={open ? 'none' : 'translateX(102%)'} visibility={open ? 'visible' : 'hidden'}
        transition={`transform .7s ${EASE}, visibility 0s ${open ? '0s' : '.7s'}`}
        sx={{
          '--vh': '1vh', '@supports (height: 1svh)': { '--vh': '1svh' },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none', '& *': { transition: 'none !important' } },
        }}
      >
        <Text
          as="span" aria-hidden="true" position="absolute" right="10px" top="40px" fontFamily="heading"
          fontSize={{ base: fit(200, 40, 260), md: fit(200, 54, 420) }} lineHeight={0.8} opacity={0.07} pointerEvents="none"
        >
          {playerData.number}
        </Text>

        <Kicker>Secciones</Kicker>
        <Box
          as="nav" aria-label="Principal" flexShrink={0}
          // Celular en horizontal: los links van en dos columnas
          sx={{ '@media (max-height: 480px)': { display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '24px' } }}
        >
          {LINKS.map((l, i) => {
            const on = active === l.href
            const delay = open ? `${0.1 + i * 0.045}s` : '0s'
            return (
              <Flex
                key={l.href} as="a" href={l.href} onClick={(e) => handleLink(e, l.href)} aria-current={on ? 'location' : undefined}
                align="center" py={fit(5, 1.1, 11)} borderBottom="1px solid" borderColor="whiteAlpha.300"
                fontFamily="heading" fontSize={{ base: fit(24, 4.8, 34), md: fit(24, 4.8, 42) }} lineHeight={1} letterSpacing=".03em" textTransform="uppercase"
                color={on ? 'brand.amber' : 'white'}
                opacity={open ? 1 : 0} transform={open ? 'none' : 'translateX(40px)'}
                transition={`transform .7s ${EASE} ${delay}, opacity .5s ${EASE} ${delay}`}
                _focusVisible={focus}
                sx={fine({ '&:hover [data-label]': { transform: 'translateX(10px)' } })}
              >
                {on && <Box as="i" boxSize="10px" borderRadius="full" bg="brand.amber" mr="12px" flexShrink={0} />}
                <Box as="span" data-label flex={1} transition={`transform .4s ${EASE}`}>{l.label}</Box>
                <Box as="small" fontFamily="mono" fontSize="13px" letterSpacing=".2em" opacity={on ? 1 : 0.7}>
                  {String(i + 1).padStart(2, '0')}
                </Box>
              </Flex>
            )
          })}
        </Box>

        <Box mt="auto" pt={fit(10, 2.4, 26)} flexShrink={0} position="relative">
          {next && (
            <>
              <Kicker>Próximo partido{next.competition ? ` · ${next.competition}` : ''}</Kicker>
              <Grid
                templateColumns="1fr auto 1fr" alignItems="center" gap="10px" p={fit(8, 1.8, 16)} borderRadius="16px"
                bg="whiteAlpha.100" border="1px solid" borderColor="whiteAlpha.200"
                opacity={open ? 1 : 0} transform={open ? 'none' : 'translateY(20px)'}
                transition={`transform .7s ${EASE} .3s, opacity .5s ${EASE} .3s`}
              >
                <Team team={next.home} />
                <Box {...caps} fontWeight={500} textAlign="center" fontSize="12px" letterSpacing=".12em">
                  {next.date}
                  <Text as="b" display="block" fontFamily="heading" fontWeight={400} fontSize={fit(22, 3.6, 30)} lineHeight={1} my={fit(2, 0.5, 4)} color="brand.amber">VS</Text>
                  {next.stadium}
                </Box>
                <Team team={next.away} />
              </Grid>
            </>
          )}
          <Flex gap="10px" mt={fit(8, 1.6, 14)} opacity={open ? 1 : 0} transition="opacity .5s .4s">
            {socials.map((s) => (
              <Link
                key={s.label} href={s.url} isExternal flex={1} minW={0} display="flex" alignItems="center" justifyContent="center" gap="8px"
                px="8px" py={fit(9, 1.5, 13)} borderRadius="12px" bg="brand.amber" color="brand.onAmber" {...caps} fontSize="12px" letterSpacing=".12em"
                transition={`transform .14s ${EASE}`} _active={{ transform: 'scale(.97)' }} _hover={{ textDecoration: 'none' }} _focusVisible={focus}
              >
                {s.image ? <Image src={s.image} alt="" boxSize="18px" objectFit="contain" /> : <FaInstagram size={16} aria-hidden="true" />}
                {s.label}
              </Link>
            ))}
          </Flex>
        </Box>
      </Flex>
    </>
  )
}
