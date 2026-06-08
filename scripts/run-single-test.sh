#!/bin/bash

# Script para ejecutar un test específico
# Uso: ./scripts/run-single-test.sh "nombre del escenario"

if [ -z "$1" ]; then
  echo "Uso: ./scripts/run-single-test.sh 'nombre del escenario'"
  exit 1
fi

npx cucumber-js --name "$1"
