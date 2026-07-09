/**
 * The entrypoint for the action.
 */
import * as core from '@actions/core'
import { run } from './main'

void (async () => {
  try {
    await run()
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    core.setFailed(message)
  }
})()
