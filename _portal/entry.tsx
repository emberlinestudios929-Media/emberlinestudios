import React from 'react'
import {createRoot} from 'react-dom/client'
import App from './page'
import './globals.css'
import {loadContent} from './content'
loadContent().then(() => createRoot(document.getElementById('emberline')!).render(<App/>))
