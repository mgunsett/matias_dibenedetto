import { Box, Text } from '@chakra-ui/react'
import { caps } from '../../utils/ui'

// Encabezado de sección: rótulo chico en arena y título grande.
export default function SectionTitle({ eyebrow, title, ...rest }) {
  return (
    <Box {...rest}>
      <Text {...caps} fontSize="12px" letterSpacing=".28em" color="brand.amber">{eyebrow}</Text>
      <Text as="h2" fontFamily="heading" fontWeight={400} letterSpacing=".02em" textTransform="uppercase"
            fontSize="clamp(48px, 5.8vw, 88px)" lineHeight={0.9} color="brand.bone" mt="8px">
        {title}
      </Text>
    </Box>
  )
}
