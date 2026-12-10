const redirections = require('./redirects.json')
const codeHike = require('@code-hike/mdx')
const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
  latex: true,
  defaultShowCopyCode: true,
  mdxOptions: {
    remarkPlugins: [
      [
        codeHike.remarkCodeHike,
        {
          theme: 'github-light',
          showCopyButton: true,
          skipLanguages: ['mermaid'],
          lineNumbers: true
        }
      ]
    ]
  }
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  },
  // Stops next dev from writing an AGENTS.md into the repo on every run
  agentRules: false,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: { and: [/\.(js|ts|md)x?$/] },
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            prettier: false,
            svgo: false,
            svgoConfig: {
              plugins: [
                {
                  name: 'preset-default',
                  params: {
                    overrides: { removeViewBox: false }
                  }
                }
              ]
            },
            titleProp: true
          }
        }
      ]
    })

    return config
  },
  async redirects() {
    return redirections
  }
}

module.exports = withNextra(nextConfig)
