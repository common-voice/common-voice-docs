---
title: 'Player: technical details'
description: How recordings are made, measured, checked and played, with the numbers behind each rule
---

This page is for people who want to know how the app decides. To use the player, read [Player](../player.md). The numbers here are the app's own settings and can change.

## From microphone to stored recording {#path}

```mermaid
flowchart TD
  mic[Microphone] --> sound[The browser processes the sound]
  sound --> record[The browser records it]
  record --> checks[The app checks it in your browser]
  checks -- Submit --> server[The server checks and converts it]
  server --> stored[Stored recording]
```

## Recording {#recording}

| Setting            | What the app does                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Sound processing   | Asks the browser for echo cancellation, noise suppression and automatic volume, one channel, at 48 kHz. Your device decides the result. |
| Format             | MP4 with AAC on Apple devices. WebM with Opus in most other browsers, or Ogg or MP4 where WebM does not work.                           |
| Bit rate           | Asks for 128 kbit/s. The device decides.                                                                                                |
| Warm-up            | Shows **Getting ready…** for at least 1.5 seconds when it has just opened the microphone.                                               |
| Between recordings | Keeps the microphone open for up to 2 minutes. It closes it sooner if you leave the tab or the window.                                  |
| Several tabs       | Only one tab can use the microphone at a time.                                                                                          |
| Level bar          | Shows the loudest point of each short moment: yellow under 15% of the highest possible level, green up to 85%, red above.               |

The shortest and longest recording of each page are on [While you record](../player.md#recording).

## How a recording is measured {#figures}

The app measures the sound in your browser. Levels are in decibels (dB) below the highest possible level: 0 is the highest, and a quieter sound has a lower number, such as -40.

1. The recording is cut into short windows: 50 milliseconds each for recordings up to 25 seconds, longer for longer ones, at most half a second.
2. The app takes the average level (RMS) of each window.
3. The **background noise level** is the level that one tenth of the windows are below.
4. The speech level is the level that nine tenths of the windows are below.
5. **Voice against background noise** is the speech level minus the background noise level.
6. Windows count as speech when they stay at least 8 dB above the background noise for 0.3 seconds or more.
7. A silence is half a second or more without speech.
8. **How much of the recording is speech** is the share of windows that count as speech.
9. **Silence at the start and end** is the time before the first speech plus the time after the last.
10. **Characters per second of recording** is the length of the sentence divided by the length of the whole recording.

On **Speak**, **Listen** and **Record**, the app reads points spread over each window, not every one, so the results are estimates. On **Answer**, it takes its readings while you record.

The two noise figures and the silence figure show a dash when speech is 10% of the recording or less. The silence figure also shows one when the two silences add up to less than half a second. The color limits are on [The quality figures](../player.md#figures).

## The sound picture {#picture}

The picture is drawn from the same windows. The bottom of its scale is 6 dB below the background noise, and the top is the loudest window, with at least 18 dB between them. So a quiet recording and a loud one can have the same shape.

## Checks after you stop {#checks}

These checks refuse a recording. You have to record again.

| Refused as | When                                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| Cut off    | The recording is more than 1.5 seconds shorter than the time you recorded.                                            |
| Too short  | It is shorter than the page's shortest length.                                                                        |
| Too long   | On **Speak** or **Record**, it reaches the longest length. On **Answer**, the app stops 2 seconds early and keeps it. |
| No sound   | Its loudest point is under 2% of the highest possible level.                                                          |

These checks warn you. Only the first one turns **Submit** off.

| Warning                 | When                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Too quiet               | The loudest point is under 5% of the highest possible level.                                                                         |
| Almost no speech        | Nothing counts as speech.                                                                                                            |
| Too loud                | In a recording of 0.6 seconds or more, over 10% of the short moments reach 98% of the highest possible level.                        |
| Pops or crackles        | More than 1 in 1,000 samples jumps by more than 0.6 from the one before, on a scale from -1 to 1.                                    |
| Background noise        | The background noise level is above -35 dB, or the voice is less than 10 dB above it. Only when speech is over 10% of the recording. |
| Microphone problem      | The average of the signal is more than 0.02 away from zero, on the same scale.                                                       |
| Very short for sentence | **Speak** only: more than 25 characters for each second from the first speech to the last.                                           |
| Very slow for sentence  | **Speak** only: that time is longer than the sentence needs at 3 characters a second, plus 3 seconds.                                |

For Chinese, Japanese, Korean and Yi writing, which use fewer characters for the same speech, the two sentence limits are 14 and 1.2 characters a second.

One warning shows at a time. "Too quiet" comes first. The others follow in the order of the table. The exact messages, and what to do, are on [Warnings](../player.md#warnings). On **Listen**, only the background noise and the pops warnings show.

## Playing a recording {#loading}

On **Listen**, **Transcribe** and **Review**:

- A download that takes more than 20 seconds counts as failed.
- A failed recording is tried twice more, after 1 and then 2 seconds.
- Then the app checks whether it can reach its server. If it can, it stops and waits for you to press the player. If it cannot, it waits for the connection.

When the app cannot analyze a recording, the player may still play it, without the picture and the figures.

## What counts as listening {#listening}

- The app counts each second of the recording that really plays. Jumping ahead does not count.
- On **Listen**, **No** needs the first 3 seconds, and **Yes** needs every second.
- On **Speak**, **Answer** and **Record**, your first recording after you open or reload the site needs its first 10 seconds. If it cannot be played, the app lets that one through, and asks again for the next.
- A recording shorter than these times has to be played whole.

## Auto {#auto}

**Auto** is on **Transcribe** and **Review**. It needs at least one silence in the recording.

1. It waits, then plays a stretch.
2. When the playing time is over, it looks for a silence that is under way or starts in the next 2 seconds of the recording.
3. With a silence, it plays to the middle of it and stops. Without one, it stops at once.
4. It waits while you type.
5. If it stopped without a silence, it steps back a little, but not before the start of the stretch. Then it begins again at step 1.

| Your speed   | Waits before | Plays for | Waits after | Steps back |
| ------------ | ------------ | --------- | ----------- | ---------- |
| 0.5x to 0.8x | 1.5 s        | 4 s       | 6 s         | 3 s        |
| 0.9x to 1.1x | 1 s          | 6 s       | 5 s         | 2 s        |
| 1.2x to 2.0x | 0.5 s        | 8 s       | 4 s         | 1 s        |

The times are seconds as you hear them. The pause between two stretches is both waits together. While a part is marked to repeat, playing repeats that part in place of **Auto**.

## What the server does {#server}

- It accepts WebM, Ogg and MP4 files with Opus or AAC sound.
- It refuses a file under 1 KB, and a recording more than 2 seconds over the longest length.
- It converts the recording to MP3 with one channel, at 32 kHz, with a variable bit rate. A dataset can be set to another format.
- It does not trim silence or change the volume.
- It does not repeat the sound checks above. Checking by ear is done by people, for example on **Listen**.
