/**
 * The npm dist-tag of a release: `next` for a pre-release, `latest` for the newest version,
 * and `v<major>` for an older line (for example `v9` while `latest` is 10.x).
 */
function compare(a, b) {
    const [x, y] = [a, b].map((v) => v.split('.').map(Number))
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]
}

export function distTag(version, tags) {
    if (version.includes('-')) {
        return 'next'
    }
    const newest = tags
        .map((tag) => tag.replace(/^v/, ''))
        .filter((v) => /^\d+\.\d+\.\d+$/.test(v) && v !== version)
        .sort(compare)
        .at(-1)
    return !newest || compare(version, newest) > 0 ? 'latest' : `v${version.split('.')[0]}`
}
