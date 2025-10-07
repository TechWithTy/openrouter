#!/bin/bash

# Uncommented version of subdir-to-submodule script for OpenRouter
./util_scripts/subdir-to-submodule.sh \
  -u techwithty \
  -d backend/app/core/tempo \
  -s false \
  -p "Tempo integration and tracing utilities for Python/FastAPI (Grafana Tempo, OpenTelemetry). Production-ready observability, mocking, and test scaffolding." \
  -w "https://www.cybershoptech.com" \
  -t "tracing,observability,opentelemetry,tempo,fastapi,python,distributed-tracing,monitoring,ci-cd,production-ready"
