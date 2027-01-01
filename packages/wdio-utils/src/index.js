import { log } from '@wdio-poc/logger'

export function sum(a, b) {
    log(`sum ${a} ${b}`)
    return a + b
}
