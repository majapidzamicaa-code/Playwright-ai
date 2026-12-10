/*

let passed: number = 0
let failed: number = 0
let skipped: number = 0


for (const results of testResults) {
    if (results.status == 'passed') {
        passed++
    }
    else if (results.status == 'failed') {
        failed++
        console.log(results.testName.toUpperCase())
    }
    else skipped++

}


const lengthOfArray: number = testResults.length
const passRate: number = (passed / lengthOfArray) * 100
*/



interface TestResults {
    testName: string,
    status: string
}

const testResults: TestResults[] = [
    { testName: 'Login', status: 'passed' },
    { testName: 'Logout', status: 'passed' },
    { testName: 'Checkout', status: 'failed' },
    { testName: 'Registration', status: 'skipped' },
    { testName: 'Search', status: 'passed' }
]

let passed: number = 0
let failed: number = 0
let skipped: number = 0
const lengthOfArray: number = testResults.length

for (const results of testResults) {
    if (results.status == 'passed') {
        passed++
    }
    else if (results.status == 'failed') {
        failed++
        console.log(results.testName.toUpperCase())
    }
    else skipped++

}


function calculatePassRate(passed: number, total: number): number {
 
     return (passed/total)*100

}

const isTestPassed = (status: string): boolean =>{
    return status == 'passed'
}

console.log('Total tests:', lengthOfArray)
console.log('Passed:', passed)
console.log('Failed:', failed)
console.log('Skipped:', skipped)

console.log('Pass Rate:', calculatePassRate(passed, lengthOfArray)+ '%')











