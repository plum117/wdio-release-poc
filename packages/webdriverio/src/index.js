import { log } from '@wdio-poc/logger'
import { sum } from '@wdio-poc/utils'

export function remote() {
    return { version: 2, log: log('remote'), two: sum(1, 1) }
}
