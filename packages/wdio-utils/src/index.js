import { log } from '@wdio-poc/logger'

export function sum(a, b) {
    log(`sum ${a} ${b}`)
    return Number(a) + Number(b)
}

export function multiply(a, b) {
    return a * b
}
