import { log } from '@wdio-poc/logger'
import { sum } from '@wdio-poc/utils'

export function remote() {
    return { log: log('remote'), two: sum(1, 1) }
}
// canary change
