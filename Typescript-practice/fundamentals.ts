type TestStatus = 'passed' | 'failed' | 'skipped'
interface TestResult {
    testName: string
    status: TestStatus
}
const testResults: TestResult[] = [
    { testName: 'Login', status: 'passed' },
    { testName: 'Logout', status: 'passed' },
    { testName: 'Checkout', status: 'failed' },
    { testName: 'Registration', status: 'skipped' },
    { testName: 'Search', status: 'passed' }
]
let passed = 0
let failed = 0
let skipped = 0
for (const result of testResults) {
    if (result.status === 'passed') passed++
    else if (result.status === 'failed') {
        failed++
        console.log(result.testName.toUpperCase())
    } else skipped++
}
function calculatePassRate(passed: number, total: number): number {
    return total === 0 ? 0 : (passed / total) * 100
}
console.log('Total tests:', testResults.length)
console.log('Passed:', passed)
console.log('Failed:', failed)
console.log('Skipped:', skipped)
console.log('Pass Rate:', calculatePassRate(passed, testResults.length) + '%')
export {}
