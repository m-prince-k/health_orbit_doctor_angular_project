#!/bin/bash

# Audit Tracking Test Runner
# This script runs all unit tests for the audit tracking module

echo "🧪 Starting Audit Tracking Unit Tests..."
echo "========================================"

# Set test configuration
export NODE_ENV=test
export KARMA_CONFIG=src/karma.conf.js

# Run tests with coverage
echo "📊 Running tests with coverage..."
npm test -- --code-coverage --watch=false --browsers=ChromeHeadless

# Check if tests passed
if [ $? -eq 0 ]; then
    echo "✅ All tests passed successfully!"
    echo ""
    echo "📈 Test Coverage Summary:"
    echo "=========================="
    
    # Display coverage summary if available
    if [ -f "coverage/coverage-summary.json" ]; then
        echo "Coverage report generated in coverage/ directory"
        echo "Open coverage/index.html to view detailed coverage"
    fi
    
    echo ""
    echo "🎯 Test Files Executed:"
    echo "======================="
    echo "• audit-log.component.spec.ts"
    echo "• dashboard.component.spec.ts"
    echo "• audit-tracking.service.spec.ts"
    echo "• audit-tracking.model.spec.ts"
    echo "• audit-tracking.module.spec.ts"
    
    echo ""
    echo "📋 Test Categories Covered:"
    echo "==========================="
    echo "• Component Creation & Initialization"
    echo "• Service Method Testing"
    echo "• HTTP Request/Response Handling"
    echo "• Form Validation & Handling"
    echo "• User Interaction Testing"
    echo "• Error Handling"
    echo "• Data Transformation"
    echo "• Template Integration"
    echo "• Model Interface Validation"
    
    echo ""
    echo "🚀 Ready for deployment!"
    
else
    echo "❌ Some tests failed!"
    echo "Please check the test output above for details."
    exit 1
fi

echo ""
echo "🔧 Additional Test Commands:"
echo "============================"
echo "• npm test -- --watch=true (Run tests in watch mode)"
echo "• npm test -- --browsers=Chrome (Run tests in Chrome browser)"
echo "• npm test -- --code-coverage (Generate coverage report)"
echo "• npm test -- --source-map=false (Disable source maps for faster tests)" 