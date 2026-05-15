pipeline {
    agent any

    environment {
        APP_IMAGE = "library-app:latest"
        SELENIUM_IMAGE = "library-selenium:latest"
        MONGO_URI = "mongodb://mongo:27017/librarydb"
        DOCKER_BUILDKIT = '0'
    }

    stages {
        stage('Code Build') {
            steps {
                sh 'docker build -t $APP_IMAGE .'
            }
        }

        stage('Unit Testing') {
            steps {
                sh '''
                    docker run --rm \
                      --memory="256m" \
                      -v ${WORKSPACE}:/app \
                      -w /app \
                      node:18-alpine \
                      sh -c "npm install --save-dev jest supertest && npx jest --testPathPattern=tests/unit --forceExit"
                '''
            }
        }

        stage('Containerized Deployment') {
            steps {
                sh '''
                    docker network create library-net || true
                    docker stop mongo app || true
                    docker rm mongo app || true

                                        docker run -d --name mongo \
                                            --network library-net \
                                            --memory="256m" \
                                            mongo:4.4

                                        docker run -d --name app \
                                            --network library-net \
                                            -p 5000:5000 \
                                            --memory="256m" \
                                            -e MONGO_URI=mongodb://mongo:27017/librarydb \
                                            $APP_IMAGE

                                        sleep 8
                                        echo "App deployed at http://localhost:5000"
                '''
            }
        }

        stage('Containerized Selenium Testing') {
            steps {
                                sh '''
                                        docker build -t $SELENIUM_IMAGE \
                                            -f tests/selenium/Dockerfile.selenium \
                                            tests/selenium/

                                        docker run --rm \
                                            --memory="256m" \
                                            --network library-net \
                                            $SELENIUM_IMAGE || true
                                '''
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