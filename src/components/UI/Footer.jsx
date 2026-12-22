import { Box, Flex, Grid, Image, Link, Text } from '@chakra-ui/react'
import { playerData } from '../../data/playerData'
import { EASE, fine, focus, scrollToSection } from '../../utils/ui'
import sportfolio from '@assets/logo_sport.webp'

// Footer "Clásico": iniciales, derechos, "Volver arriba" y crédito, en una línea.

export default function Footer() {
  const toTop = (e) => {
    e.preventDefault()
    scrollToSection('#hero')
  }

  return (
    <Box as="footer" bg="brand.deep" borderTop="1px solid" borderColor="brand.line" px={{ base: 5, md: '40px' }} py={{ base: '42px', md: '60px' }}>
      <Grid templateColumns={{ base: '1fr', lg: '1fr auto 1fr' }} justifyItems={{ base: 'center', lg: 'stretch' }} alignItems="center" gap="24px">
        <Flex as="a" href="#hero" onClick={toTop} aria-label={`${playerData.shortName}, ir al inicio`} justifySelf={{ lg: 'start' }} align="center" gap="10px" _focusVisible={focus}>
          <Box as="i" w="5px" h="26px" bg="brand.wine" transform="skewX(-12deg)" />
          <Text as="span" fontFamily="heading" fontSize="36px" lineHeight={1} letterSpacing=".06em" color="brand.bone">
            {playerData.initials}<Box as="span" color="brand.amber">_</Box>
          </Text>
        </Flex>

        <Text fontFamily="mono" fontWeight={500} fontSize="15px" color="brand.gray" textAlign="center">
          © {new Date().getFullYear()} {playerData.shortName}. Todos los derechos reservados.
        </Text>

        <Flex justify="flex-end" align="center" gap="20px">
          <Box
            as="button" type="button" onClick={toTop} fontFamily="mono" fontWeight={600} fontSize="15px" color="brand.bone" whiteSpace="nowrap"
            px="16px" py="10px" border="1px solid" borderColor="whiteAlpha.400" borderRadius="full"
            transition={`border-color .2s, transform .16s ${EASE}`} _active={{ transform: 'scale(.97)' }} _focusVisible={focus}
            sx={fine({ '&:hover': { borderColor: 'brand.amber' } })}
          >
            Volver arriba <Box as="span" aria-hidden="true" ml="6px">↑</Box>
          </Box>
          <Box fontFamily="mono" fontSize="12px" letterSpacing=".05em" textTransform="uppercase" color="brand.gray">
            Desarrollo Web
            <Link href="https://matiasgunsett.netlify.app/sportfolio" isExternal display="block" transition="opacity .3s" _hover={{ opacity: 0.7 }} _focusVisible={focus}>
              <Image src={sportfolio} alt="Sportfolio Web" w="85px" h="auto" mt="4px" mx="2px" />
            </Link>
          </Box>
        </Flex>
      </Grid>
    </Box>
  )
}
