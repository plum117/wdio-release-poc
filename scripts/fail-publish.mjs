// POC only: makes a partial publish. Set the repo variable POC_FAIL_AFTER to a package name.
if (process.env.POC_FAIL_AFTER && process.env.POC_FAIL_AFTER === process.env.npm_package_name) {
    console.error(`POC_FAIL_AFTER: fail after ${process.env.npm_package_name} is published`)
    process.exit(1)
}
