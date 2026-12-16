export function parsePriceToCents(text: string): number {
    const match = text.match(/\$(\d+)(?:\.(\d{2}))?(?![\d.])/)
    if (!match) throw new Error(`Invalid price format: ${text}`)
    return Number(match[1]) * 100 + Number(match[2] || '00')
}
