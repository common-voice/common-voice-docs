---
title: Player
description: The basic and the advanced player, their colors and numbers, and every audio warning
---

You play recordings in the player. It shows on **Speak**, **Answer** and **Record** after you record. It also shows on **Listen**, on **Transcribe** and **Review** in Spontaneous Speech, and on **Record** above a question that already has a recording. The parts around it are on [the contribution page](common-parts.md#contribution-page). For the numbers behind its figures and rules, see [Player: technical details](advanced/player.md).

## Basic or advanced {#switch}

- Press **Waveform player** under the item to switch between the basic and the advanced player.
- **Speak**, **Listen**, **Answer** and **Record** start with the basic player. They share one choice. The recording a question already has always plays in a basic player.
- **Transcribe** and **Review** start with the advanced player. They share another choice.
- Your choice stays on this device.

## The basic player {#basic}

- ① Play or pause. Keys: **Ctrl / Cmd + P**.
- ② How far you are. Drag the dot to move.
- ③ The time played and the length of the recording.
- ④ **Waveform player** shows the advanced player.

![The basic player, with play ①, the progress bar ②, the time ③ and Waveform player ④](../../images/en/manual/player/basic-desktop-light.png)

## The advanced player {#advanced}

- ① The picture of the sound. Drag the handle under it to move.
- ② The time played, the length and the speed.
- ③ Go back 5 seconds. Keys: **Ctrl / Cmd + 8**.
- ④ Play or pause. Keys: **Ctrl / Cmd + P**.
- ⑤ Go forward 5 seconds. Keys: **Ctrl / Cmd + 9**.
- ⑥ Slower or faster, from 0.5x to 2.0x in steps of 0.1.
- ⑦ [The quality figures](#figures).
- ⑧ **Waveform player** goes back to the basic player.

![The advanced player on Listen, with the sound picture ①, the time and speed ②, back ③, play ④, forward ⑤, slower and faster ⑥, the quality figures ⑦ and Waveform player ⑧](../../images/en/manual/player/advanced-desktop-light.png)

## Colors of the sound picture {#colors}

| You see                                                             | It means                                      |
| ------------------------------------------------------------------- | --------------------------------------------- |
| Taller bars                                                         | Louder sound                                  |
| Colored bars: orange in Scripted Speech, blue in Spontaneous Speech | The part before your place in the recording   |
| Gray bars                                                           | The part after it                             |
| A dark red line along the bottom                                    | Silence: half a second or more without speech |
| An upright line, with a handle under it                             | Your place in the recording                   |
| A shaded band with two edges                                        | The part you marked to [repeat](#tools)       |

The bars compare the parts of one recording. A quiet recording can look as tall as a loud one.

## The quality figures {#figures}

The figures show with the advanced player:

- on **Speak**, **Answer** and **Record**, after you record;
- on **Listen**, after you play the start of the recording.

Rest the pointer on a figure to see its name, and **Good**, **Fair** or **Poor**.

| Figure                                        | What it measures                                                                                          | Green                                 | Yellow                                         | Red             |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------- | --------------- |
| **Voice against background noise**, in dB     | How far the voice stands above the background. Higher is better.                                          | 20 or more                            | 10 to 19                                       | Under 10        |
| **Background noise level**, in dB             | How loud the background is. The number is below zero: the lower, the quieter.                             | -45 or lower                          | -44 to -35                                     | Above -35       |
| **How much of the recording is speech**, in % | The share of the recording with speech. Gray on **Listen**, **Answer** and **Record**.                    | **Speak** only: it suits the sentence | **Speak** only: short or long for the sentence | No speech found |
| **Silence at the start and end**, in seconds  | Both silences added together                                                                              | 6 or less                             | More than 6                                    |                 |
| **Characters per second of recording**        | The length of the sentence against the length of the recording, on **Speak** and **Listen**. Always gray. |                                       |                                                |                 |

- A gray figure is for information only.
- A dash in place of a number means it cannot be measured: there is too little speech, or, for the silence figure, almost no silence at the ends.
- In the light theme, yellow looks dark yellow.
- The figures are advice. They do not stop you from sending a recording.

On a noisy recording, a warning ① shows above the figures ②. Here the first figure is yellow and the second is red.

![A noisy recording on Listen, with the warning ① and the quality figures ②](../../images/en/manual/player/noisy-clip-desktop-light.png)

## Repeat a part, or use Auto {#tools}

The advanced player on **Transcribe** and **Review** has two more tools.

- ① A part marked to repeat is shaded.
- ② Repeat a part: press this button, then drag across the sound picture. Playing repeats that part. Press the button again to remove the mark.
- ③ **Auto** plays in short stretches and pauses so you can type.

![The advanced player on Transcribe, with a marked part ①, the repeat button ② and Auto ③](../../images/en/manual/player/tools-desktop-light.png)

### How Auto plays {#auto}

- Press **Auto**, then play.
- It plays a stretch, stops near a pause in the speech, waits, then goes on by itself.
- If it stops in the middle of speech, it goes back a little before it goes on.
- Pause stops it. **Auto** stays on when you go back or forward.
- While a part is marked to repeat, playing repeats that part.
- **Auto** is gray when the recording has no pauses.

| Your speed   | Plays about | Then waits about |
| ------------ | ----------- | ---------------- |
| 0.5x to 0.8x | 4 seconds   | 7.5 seconds      |
| 0.9x to 1.1x | 6 seconds   | 6 seconds        |
| 1.2x to 2.0x | 8 seconds   | 4.5 seconds      |

## While you record {#recording}

Wait while **Preparing…** shows, then speak. The recorder on **Speak**, **Answer** and **Record** shows how loud you are.

| The level bar reaches | It means  | What to do                     |
| --------------------- | --------- | ------------------------------ |
| Yellow only           | Too quiet | Move closer to the microphone. |
| Green                 | Good      | Go on.                         |
| Red                   | Too loud  | Move back a little.            |

The clock turns orange (yellow in the dark theme) near the time limit, then red.

| Page       | Shortest  | Longest    | At the limit                                              |
| ---------- | --------- | ---------- | --------------------------------------------------------- |
| **Speak**  | 1 second  | 25 seconds | The recording is dropped: **The recording was too long.** |
| **Answer** | 2 seconds | 10 minutes | The recording stops just before 10 minutes and is kept.   |
| **Record** | 2 seconds | 1 minute   | The recording is dropped: **The recording was too long.** |

## Warnings {#warnings}

On **Speak**, **Answer** and **Record**, one message shows at a time under the player, the most urgent first. Only **Error while playing audio file.** can show under another one. Warnings show with both players. Some messages about a fault have a **Report an error** button: press it to tell the team.

### The recording failed {#recording-errors}

Fix the cause, then press **Try again**, or **Skip** the item. When the microphone is blocked, change the setting and reload the page.

| Message                                                                                            | When                                                                 | What to do                                                                       |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **You must allow microphone access.**                                                              | Your browser blocks the microphone for this site.                    | Allow the microphone in your browser's site settings for this page, then reload. |
| **No microphone found.**                                                                           | The browser finds no microphone.                                     | Connect one, then try again.                                                     |
| **Your microphone could not be started. Close any other tab or app that uses it. Then try again.** | Another tab or app may be using it.                                  | Close it, then try again.                                                        |
| **The recording was too short.**                                                                   | Under 1 second on **Speak**, 2 seconds on **Answer** and **Record**. | Press **Stop** after you finish speaking.                                        |
| **The recording was too long.**                                                                    | It reached 25 seconds on **Speak**, or 1 minute on **Record**.       | Read at your usual pace, and press **Stop** when you finish.                     |
| **No audio was captured. Please check your microphone and try again.**                             | No sound reached the app.                                            | Check that the microphone is on and that the right one is selected.              |
| **The recording is not complete. Please record it again.**                                         | Part of the recording is missing.                                    | Record again, and keep the page open until you press **Stop**.                   |
| **Unable to determine audio format. Please try using a different browser.**                        | The app cannot use the audio your browser makes.                     | Use another browser.                                                             |
| **The recording failed. Please try again.**                                                        | Any other fault.                                                     | Try again. If it happens again, reload the page or use another browser.          |

### Your browser cannot record {#unsupported}

These messages take the place of the recorder.

| Message                                                                                        | When                                                                | What to do                                   |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------- |
| **On iOS please continue with Safari to enable recording…**                                    | An iPhone or iPad, in a browser other than Safari.                  | Open the site in Safari.                     |
| **We’re sorry, your platform is not currently supported.** with a note about an in-app browser | You opened the site inside another app, such as a social media app. | Open the site in your phone's own browser.   |
| **We’re sorry, your platform is not currently supported.**                                     | Your browser cannot record.                                         | Use an up-to-date Chrome, Firefox or Safari. |

### After you record {#after-recording}

Play your recording first. Of these warnings, only **The recording was too quiet.** turns **Submit** off. The others are advice: listen, then decide.

| Message                                                                                 | When                                                      | What to do                                                        |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------- |
| **The recording was too quiet.**                                                        | Your voice barely reaches the microphone.                 | Move closer, or turn the microphone level up, then **Re-record**. |
| **Almost no speech was recorded. Check your microphone, then record again.**            | No clear speech is found.                                 | Check the microphone, then **Re-record**.                         |
| **The recording is too loud and may sound unclear. Move farther from the microphone.**  | The sound is at its highest for much of the recording.    | Move back, or turn the microphone level down, then **Re-record**. |
| **The recording has pops or crackles.**                                                 | Sudden clicks are found. This check can be wrong.         | If you hear them, check the cable or headset, then **Re-record**. |
| **There is too much background noise. Record in a quieter place.**                      | The background is loud, or close to your voice.           | Find a quieter place or move closer, then **Re-record**.          |
| **Your microphone may have a problem.**                                                 | The signal from the microphone looks faulty.              | Reconnect it or use another one, then **Re-record**.              |
| **Error while playing audio file.**                                                     | Your recording does not play on this device.              | **Re-record**. If it happens again, use another browser.          |
| **That was very short for this sentence. Did you read all of it?**                      | **Speak** only: the speech is too short for the sentence. | If words are missing, **Re-record**.                              |
| **The recording is very long for this sentence. Check for a long pause in the middle.** | **Speak** only: the speech is very long for the sentence. | If there is a long pause, **Re-record**.                          |
| "Stopped at the 10-minute limit. Listen, then send it or record again."                 | **Answer** only: the recording reached the limit.         | Listen, then **Submit** or **Re-record**.                         |

Your first recording after you open the site shows **Listen to the start of your first recording. Check that it has no audio problems. Then send it.** Press **Close**, then play the first 10 seconds, or all of a shorter recording. Until then **Submit** is off, and you cannot move around in the recording.

![The Speak page after a quiet recording, with the warning ①, Re-record ② and Submit, which is off ③](../../images/en/manual/player/quiet-recording-desktop-light.png)

### While you listen {#listening}

On **Listen**, **No** turns on after you play the first 3 seconds, and **Yes** after you play the whole recording. Jumping ahead does not count. While a circle turns over the player, wait: the recording is loading.

| Message                                      | When                                                                                                                        | What to do                                                                                                                                                                                        |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **This clip has a lot of background noise.** | **Listen**, after you play the start.                                                                                       | If every word is clear and matches, press **Yes**. If words cannot be heard, press **No**. Not sure? **Skip**. Read about [background noise](../contribute/guidelines/voice.md#background-noise). |
| **The recording has pops or crackles.**      | **Listen**, after you play the start.                                                                                       | If the crackles hide words, press **No**.                                                                                                                                                         |
| **Error while playing audio file.**          | **Listen**, **Transcribe** and **Review**: the recording does not load or play.                                             | Wait while the page tries again. If the message stays, press the player to load it again, or **Skip**.                                                                                            |
| **Error while playing audio file.**          | **Answer** and **Record**: the recording a question has does not play. On **Answer** it is the name of the play button too. | You can still read the question and record. If **Report an error** shows, press it.                                                                                                               |

On **Listen**, **Yes** and **No** are off while a recording does not load. If you are offline, it loads when you are back online.

### When sending fails {#sending}

**Record** keeps nothing to send later: **Submit** is off while you are offline.

| Message                                                                                                                               | When                                                       | What to do                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------- |
| **Your offline space is full**                                                                                                        | You are offline, and the device cannot keep the recording. | Go online, then **Submit**, or free some space on the device.        |
| **This browser cannot save recordings. This recording is not saved on this device. Reconnect and send it before you close this tab.** | You are offline, and the browser cannot store it.          | Keep the tab open, go online, then **Submit**.                       |
| **Sorry, something went wrong**                                                                                                       | The recording could not be sent.                           | If it is still there, **Submit** again. If it is gone, record again. |
| **Your recording file is too large to upload. Please try recording a shorter clip.**                                                  | The file is too big.                                       | Record a shorter one.                                                |
| **Your browser produced audio we could not read. Try another browser.**                                                               | In the box **Your contribution was not sent**.             | Use another browser.                                                 |
| **This dataset is not accepting contributions**                                                                                       | In the same box.                                           | Press **Overview**, then pick another dataset.                       |
