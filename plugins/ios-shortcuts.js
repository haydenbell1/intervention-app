const { withInfoPlist, withAppDelegate } = require('@expo/config-plugins');

function withIOSShortcuts(config) {
  // Add required capabilities to Info.plist
  config = withInfoPlist(config, (config) => {
    config.modResults['NSUserActivityTypes'] = ['OpenInterventionApp'];
    return config;
  });

  // Modify AppDelegate to register shortcuts on app launch
  config = withAppDelegate(config, (config) => {
    const appDelegate = config.modResults;

    // Add import for Intents framework
    if (!appDelegate.contents.includes('#import <Intents/Intents.h>')) {
      appDelegate.contents = appDelegate.contents.replace(
        '#import "AppDelegate.h"',
        '#import "AppDelegate.h"\n#import <Intents/Intents.h>'
      );
    }

    // Add shortcut registration code in didFinishLaunchingWithOptions
    const shortcutCode = `
  // Register iOS Shortcuts for intervention
  if (@available(iOS 12.0, *)) {
    NSUserActivity *interventionActivity = [[NSUserActivity alloc] initWithActivityType:@"OpenInterventionApp"];
    interventionActivity.title = @"Open with Intervention";
    interventionActivity.suggestedInvocationPhrase = @"Check my intentions";
    interventionActivity.eligibleForPrediction = YES;
    interventionActivity.persistentIdentifier = @"com.intervention.check";
    self.userActivity = interventionActivity;
    [interventionActivity becomeCurrent];
  }`;

    // Insert the code before the return statement
    const returnIndex = appDelegate.contents.indexOf('return YES;');
    if (returnIndex !== -1 && !appDelegate.contents.includes('Register iOS Shortcuts')) {
      appDelegate.contents =
        appDelegate.contents.slice(0, returnIndex) +
        shortcutCode + '\n\n  ' +
        appDelegate.contents.slice(returnIndex);
    }

    return config;
  });

  return config;
}

module.exports = withIOSShortcuts;