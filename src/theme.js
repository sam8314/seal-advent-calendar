// src/theme.js
import { createTheme } from '@mantine/core'

export const theme = createTheme({
  primaryColor: 'sealRed',
  fontFamily: '"Nunito", "Segoe UI", system-ui, sans-serif',
  headings: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: '700' },
  colors: {
    sealRed: [
      '#fff5f5', '#ffe3e3', '#ffc9c9', '#ffa8a8',
      '#ff8787', '#ff6b6b', '#e03131', '#c92a2a',
      '#a61e1e', '#7a1414',
    ],
    sealGreen: [
      '#ebfbee', '#d3f9d8', '#b2f2bb', '#8ce99a',
      '#69db7c', '#51cf66', '#2f9e44', '#2b8a3e',
      '#237032', '#1b5123',
    ],
  },
  defaultRadius: 'md',
})