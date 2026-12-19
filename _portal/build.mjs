import {build} from 'vite'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url))
await build({root,publicDir:false,configFile:false,esbuild:{jsx:'automatic'},build:{
  outDir:root+'../assets/emberline',emptyOutDir:true,assetsInlineLimit:0,
  rollupOptions:{input:root+'entry.tsx',output:{entryFileNames:'main.js',assetFileNames:'main[extname]'}}
}})
