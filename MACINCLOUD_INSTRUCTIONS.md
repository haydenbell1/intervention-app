# MacInCloud Build Instructions

## Step 1: Transfer Your Project
1. ZIP the entire `intervention-app` folder on Windows
2. Upload to MacInCloud via:
   - Their file manager
   - Or use Dropbox/Google Drive
3. Unzip on MacInCloud

## Step 2: Open Terminal on MacInCloud
```bash
cd ~/Desktop/intervention-app  # or wherever you unzipped it
```

## Step 3: Install Required Software (if not already installed)
```bash
# Check if Node.js is installed
node --version

# If not installed, install via Homebrew:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node

# Install CocoaPods (for iOS dependencies)
sudo gem install cocoapods
```

## Step 4: Run the Build Script
```bash
chmod +x build-ios-macincloud.sh
./build-ios-macincloud.sh
```

## Step 5: In Xcode (will open automatically)
1. **Sign the app:**
   - Click on "interventionapp" in the left sidebar
   - Go to "Signing & Capabilities" tab
   - Check "Automatically manage signing"
   - Select your Apple ID from Team dropdown
   - Use Personal Team (free) or Developer Team (paid)

2. **Select your device:**
   - Connect your iPhone to MacInCloud (or use remote testing)
   - Select your iPhone from the device dropdown (top bar)
   - If prompted, trust the computer on your iPhone

3. **Build and Run:**
   - Press the Play button (▶️)
   - Wait for build to complete
   - App will install on your iPhone

## Step 6: Test iOS Shortcuts
1. Open the app once on your iPhone (this registers the shortcut)
2. Open the Shortcuts app
3. Go to Automation → Create Personal Automation
4. Choose "App" → Select "Instagram"
5. Add Action → Search for your app → Select "Open with Intervention"
6. Turn off "Ask Before Running"
7. Test by opening Instagram!

## Troubleshooting:
- **"Untrusted Developer" error:** Go to Settings → General → VPN & Device Management → Trust your developer account
- **Build fails:** Make sure all dependencies are installed with `npm install` and `pod install`
- **Can't see device:** Make sure iPhone is unlocked and you've trusted the computer

## Files Modified by Our Plugin:
The iOS Shortcuts plugin (`plugins/ios-shortcuts.js`) automatically adds shortcut registration code to the iOS project during prebuild.