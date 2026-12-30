<img src="docs/icon.svg" width="80" alt="">

# MeterReader

**English** · [Tiếng Việt](README.vi.md)

**Take a photo of your meter, see what you’ll pay.** The app reads the number on your water or electricity meter, takes away the old one and does the math. It’s free and works without internet.

### [⬇ Download for Android](https://github.com/phamngocduy98/MeterReader-app/releases/latest/download/MeterReader.apk)

About 50 MB, for Android 8 or newer. Check first that it [reads your meter](#will-it-read-your-meter). There’s also [a page with a short tour](https://phamngocduy98.github.io/MeterReader-app/).

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="images/home.webp" width="240" alt="Home screen: 1,097,637 ₫ to pay for December, with the electricity and water used so far."><br>What you’ll pay this month</td>
    <td align="center" valign="top" width="33%"><img src="images/usage.webp" width="240" alt="Usage screen: a bar for the electricity used on each of the last 14 days."><br>Which days you used a lot</td>
    <td align="center" valign="top" width="33%"><img src="images/bills.webp" width="240" alt="Bills screen: the last months, and how the bill of December was calculated."><br>Whether it’s more than last month</td>
  </tr>
</table>

## How it works

For example, a water meter:

<table>
  <tr>
    <td align="center" valign="top" width="33%"><picture><source media="(prefers-color-scheme: dark)" srcset="images/photo-dark.webp"><img src="images/photo-light.webp" width="240" alt="Drawing of a water meter with 00113 on its digits, in the camera’s view."></picture><br><b>1. Take a photo</b><br>Water or electricity, the app can tell.</td>
    <td align="center" valign="top" width="33%"><picture><source media="(prefers-color-scheme: dark)" srcset="images/number-en-dark.webp"><img src="images/number-en-light.webp" width="240" alt="The app marks the digits and three red dials, and writes down 00113.596 m³."></picture><br><b>2. The app reads the number</b><br>If a digit is wrong, fix it before you save.</td>
    <td align="center" valign="top" width="33%"><picture><source media="(prefers-color-scheme: dark)" srcset="images/bill-en-dark.webp"><img src="images/bill-en-light.webp" width="240" alt="New number 113.596 m³, old number 111.596 m³, used 2 m³, 30,000 ₫ per m³, to pay 60,000 ₫."></picture><br><b>3. You see the cost</b><br>New number minus old number, times the price.</td>
  </tr>
</table>

If the photo isn’t clear, the app asks you to check the number or take another photo. Wiping the glass first helps a lot.

You can also:

- look at your use by day, week or month
- type in your own price, or use the EVN household rates
- keep several rooms, each with its own bill
- pick an old photo, or type in a number from your last bill

## Will it read your meter?

| | Model printed on the meter |
|---|---|
| Water | PDM 053-2012 |
| Electricity | Pansong PDM 151-2012 (PS177) |

Only these two. I’ve tried it on just one of each, so even if yours is the same model, I can’t promise it will work.

## Install it

1. On your phone, download [MeterReader.apk](https://github.com/phamngocduy98/MeterReader-app/releases/latest/download/MeterReader.apk).
2. Open the file. It’s not from the Play Store, so your phone will ask whether to allow it.
3. Tap **Install**.

You need Android 8 or newer and a 64-bit ARM phone. To update, do the same again with the new file. Your readings are kept.

## Your data stays on your phone

The app can’t go online, so your photos and numbers don’t go anywhere. That also means there’s no copy: if you delete the app, everything in it is gone.
