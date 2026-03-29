
provider "aws" {
    region = "us-east-1"
}

resource "aws_ecr_repository" "backend_repo" {
    name = "backend"
}

resource "aws_ecr_repository" "frontend_repo" {
    name = "frontend"
}

