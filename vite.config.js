import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
	plugins: [react()],
	server: {
		proxy: {
			'/api': {
				target: 'https://rainflowweb.com/demo/react_test',
				changeOrigin: true,
				secure: true,
				rewrite: (path) => path.replace(/^\/api/, ''),
				configure: (proxy) => {
					proxy.on('proxyReq', (proxyReq) => {
						proxyReq.setHeader('Referer', 'https://rainflowweb.com/demo/react_test/')
						proxyReq.setHeader('Origin', 'https://rainflowweb.com')
						proxyReq.setHeader('Accept', 'application/json, text/plain, */*')
						proxyReq.setHeader('X-Requested-With', 'XMLHttpRequest')
						proxyReq.setHeader('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36')
					})
				},
			},
		},
	},
})


