<img src="icons/icon-128.png" alt="noShorts icon" width="96">

# noShorts

A browser extension that removes Shorts from YouTube, so you can watch what you came for. Works in Firefox, Chrome and Safari on iPhone.

## What it does

- Hides Shorts on the home page, in search and in subscriptions
- Hides the Shorts button in YouTube's menus and the Shorts tab on channels
- Replaces the Shorts player with a "Shorts are turned off" page
- Works on both the desktop and mobile YouTube websites
- Pauses or resumes with one click

## Supported browsers

| Browser | Status |
|---|---|
| Firefox on a computer (128 or later) | Supported |
| Chrome on a computer | Supported |
| Safari on iPhone (iOS 17 or later) | Supported, needs a Mac with Xcode to install for now |
| Edge, Brave and Opera | Should work, not tested yet |
| Firefox on Android | Planned, not tested on a phone yet |
| Chrome on Android or iPhone | Not possible, as it doesn't support extensions |

noShorts works on the YouTube website, not in the YouTube app. On a phone, open YouTube in your browser instead.

## Install

noShorts isn't in any browser's store yet. To try it, first download this repository (**Code > Download ZIP**) and unzip it.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and choose `manifest.json`.

Firefox removes temporary add-ons when it closes, so you'll need to repeat this next time.

### Chrome

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose the unzipped folder.

Keep the folder where it is, because Chrome loads the extension from there.

### Safari on iPhone

1. Connect your iPhone to your Mac and open `ios/noShorts.xcodeproj` in Xcode.
2. Under **Signing & Capabilities**, choose your Apple ID as the team for both targets. If Xcode says a bundle identifier is taken, change it to one of your own. The extension's identifier must start with the app's.
3. Choose your iPhone and click **Run**.
4. On your iPhone, go to **Settings > Apps > Safari > Extensions**, turn on noShorts and allow it on `youtube.com`.

With a free Apple ID, the app stops working after 7 days until you run it from Xcode again.

## Privacy

noShorts collects no data and makes no network requests of its own. It only runs on `www.youtube.com` and `m.youtube.com`, and the only thing it saves is whether blocking is on or off.

## Disclaimer

noShorts is not affiliated with or endorsed by YouTube or Google.
