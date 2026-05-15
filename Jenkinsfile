pipeline {
    agent any

    environment {
        APP_IMAGE = "library-app:latest"
        SELENIUM_IMAGE = "library-selenium:latest"
        MONGO_URI = "mongodb://mongo:27017/librarydb"
    }

    stages {
        stage('Code Build') {
            steps {
                sh 'docker build -t $APP_IMAGE .'
            }
        }

        stage('Unit Testing') {
            steps {
                sh 'docker run --rm -v "$WORKSPACE:/app" -w /app $APP_IMAGE sh -c "npm install --save-dev jest supertest && npx jest --testPathPattern=tests/unit"'
            }
        }

        stage('Containerized Deployment') {
            steps {
                sh '''
                    docker network create library-net || true
                    docker stop mongo app || true
                    docker rm mongo app || true
                    docker run -d --name mongo --network library-net mongo:latest
                    docker run -d --name app --network library-net -p 5000:5000 -e MONGO_URI=$MONGO_URI $APP_IMAGE
                    sleep 5
                    echo deployment success
                '''
            }
        }

        stage('Containerized Selenium Testing') {
            steps {
                sh 'docker build -t $SELENIUM_IMAGE -f tests/selenium/Dockerfile.selenium tests/selenium'
                sh 'docker run --rm --network library-net $SELENIUM_IMAGE'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully'
        }
        failure {
            echo 'Pipeline failed'
        }
    }
}