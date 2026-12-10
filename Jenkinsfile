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
    }

    stages {

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install chromium'
            }
        }

        stage('Run Playwright tests') {
            steps {
                sh 'npm run regressionTest'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts:
                'playwright-report/**,allure-results/**,test-results/**',
                allowEmptyArchive: true
        }
    }
}