pipeline {
    agent any

    parameters {
        choice(
            name: 'TEST_ENV',
            choices: ['qa', 'stg', 'prod'],
            description: 'Select test environment'
        )
    }

    environment {
         CI = 'true'
         ENV = "${params.TEST_ENV}"
         PATH = "/usr/local/bin:/opt/homebrew/bin:${env.PATH}"
}

    stages {

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install chromium'
            }
        }

        stage('Run Playwright tests and AI-generated tests') {
            steps {
                sh 'npm run test:ci'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts:
                'playwright-report/**,allure-results/**,test-results/**',
                allowEmptyArchive: true

        publishHTML(target: [
            reportDir: 'playwright-report',
            reportFiles: 'index.html',
            reportName: 'Playwright Report',
            keepAll: true,
            alwaysLinkToLastBuild: true,
            allowMissing: false
        ])

        allure(
            commandline: 'Allure2',
            includeProperties: false,
            jdk: '',
            results: [[path: 'allure-results']]
        )
        }
    }
}