# Truck Dash

A minimal phone dashboard for a truck with a [WiCAN Pro](https://github.com/meatpiHQ/wican-fw). It shows fuel economy, speed, coolant temperature and outside temperature.

It connects over Bluetooth from Chrome on Android and reads the values WiCAN has already decoded, so custom PIDs don't need to be entered again.

## Use it
1. In WiCAN, turn on Bluetooth with your own passkey (not 123456).
2. Press the WiCAN button briefly and pair it in your phone's Bluetooth settings.
3. Open the site in Chrome on Android and tap **Connect**.

Tap **Demo** to see it without a truck. Tap the small text at the bottom left for settings and the connection log.

## Change it
Edit the files in `site/`. Every push to `main` publishes the site.

The publish step also downloads the font and draws the icons (`tools/make_icons.py`), so they are not stored here.

## Font
Numbers are set in B612, licensed under the SIL Open Font License. See `FONT-LICENSE.txt`.
