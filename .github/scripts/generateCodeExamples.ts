const fs = require('fs')

type Repo = {
  organization: string
  repo: string
  destination: string
  branch: string
  files: string[]
}

const repos = [
  {
    organization: '5afe',
    repo: 'safe-ai-agent-tutorial',
    destination: './examples/ai-agent',
    branch: 'main',
    files: [
      '/agent.ts',
      '/tools/safe.ts',
      '/tools/prices.ts',
      '/tools/math.ts',
      '/.env.example'
    ]
  }
]

const generateCodeExamples = async ({
  organization,
  repo,
  branch,
  destination,
  files
}: Repo) => {
  files.forEach(async filePath => {
    const url = `https://raw.githubusercontent.com/${organization}/${repo}/${branch}${filePath}?token=$(date +%s)`
    await fetch(url)
      .then(async res => {
        if (!res.ok) throw new Error(res.statusText)
        const text = await res.text()
        const destinationDirectory =
          destination + filePath.substring(0, filePath.lastIndexOf('/'))
        if (!fs.existsSync(destinationDirectory)) {
          fs.mkdirSync(destinationDirectory, { recursive: true })
        }
        fs.writeFileSync(destination + filePath, text)
      })
      .catch(res => {
        console.error('Error fetching file for', filePath, ':', res.statusText)
      })
  })
}

repos.forEach(generateCodeExamples)
