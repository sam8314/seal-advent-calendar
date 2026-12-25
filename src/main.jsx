import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import { store } from "./model/store"
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { theme } from './theme'
import { LanguageProvider } from './i18n/LanguageContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <MantineProvider theme={theme} defaultColorScheme="light">
        <BrowserRouter>
          <LanguageProvider>
              <App />
          </ LanguageProvider>
        </BrowserRouter>
      </MantineProvider>
    </Provider>
  </React.StrictMode>
)