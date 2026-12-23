import {build} from 'esbuild'
await build({entryPoints:['src/app.jsx'],outfile:'bundle.js',bundle:true,jsx:'automatic',minify:true,format:'esm',target:'es2022',plugins:[
 {name:'reuse-config',setup(b){b.onResolve({filter:/cloud-defaults\.js$/},()=>({path:'../js/cloud-defaults.js',external:true}))}}
]})
