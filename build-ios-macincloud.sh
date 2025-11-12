#!/bin/bash

# Build script for MacInCloud
# Run this script after transferring your project to MacInCloud

echo "🚀 Starting iOS build for Intervention App"

# 1. Install dependencies
echo "📦 Installing dependencies..."
npm install

# 2. Install CocoaPods dependencies
echo "🍫 Installing CocoaPods..."
cd ios
pod install
cd ..

# 3. Generate iOS project files with Expo
echo "📱 Generating iOS project files..."
npx expo prebuild --platform ios

# 4. Open in Xcode
echo "🔨 Opening in Xcode..."
open ios/interventionapp.xcworkspace

echo "✅ Project ready!"
echo ""
echo "Next steps in Xcode:"
echo "1. Select your iPhone from the device list"
echo "2. Sign the app with your Apple ID (free or paid)"
echo "3. Press the Run button (▶️) to build and install"
echo ""
echo "For Shortcuts testing:"
echo "1. Once installed, open the app once on your phone"
echo "2. Go to the Shortcuts app"
echo "3. Create an automation with your intervention shortcut"