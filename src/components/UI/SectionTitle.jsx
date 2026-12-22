import { Box, Text } from '@chakra-ui/react'
import { caps, title as titleFont } from '../../utils/ui'

// Encabezado de sección: rótulo chico en arena y título grande.
export default function SectionTitle({ eyebrow, title, ...rest }) {
  return (
    <Box {...rest}>
      <Text {...caps} fontSize="12px" letterSpacing=".28em" color="brand.amber">{eyebrow}</Text>
      <Text as="h2" {...titleFont}
            fontSize={{ base: 'clamp(24px, 8vw, 44px)', lg: 'clamp(38px, min(4.4vw, 7.4vh), 68px)' }} lineHeight={1} color="brand.bone" mt="8px">
        {title}
      </Text>
    </Box>
  )
}
