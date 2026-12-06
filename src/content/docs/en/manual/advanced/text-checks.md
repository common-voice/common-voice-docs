---
title: 'Text checks: technical details'
description: Which sentences, questions and transcriptions the app accepts, and the rules behind its marks
---

This page is for people who want to know why the app marks or refuses a text. The app says that a text breaks a rule, but not which rule. The rules here are the app's own settings and can change.

## When the app checks {#when}

The app checks your text in your browser while you type. When you send it, the server checks it again with the same rules. A line the server refuses comes back to the box.

Before checking, the app removes spaces at the start and end, and turns several spaces or line breaks inside a text into one space. When you add several sentences or questions at once, each line is a text of its own. Korean text is also put into its composed form.

## What you see {#marks}

| You see                                        | Meaning                                                                          |
| ---------------------------------------------- | -------------------------------------------------------------------------------- |
| A red mark on characters                       | They break a rule. Change them.                                                  |
| An amber mark on letters                       | They are from another writing system. This is a warning, and you can still send. |
| A red character count                          | The text is too long.                                                            |
| **Invalid sentences** or **Invalid questions** | A line breaks a rule. With several lines, the line numbers follow.               |
| **Mixed scripts**                              | A line has letters from another writing system.                                  |
| **This text does not meet the content rules.** | The text breaks a rule. Shown on **Transcribe** and the review pages.            |

A text that is too short gets no mark on its characters.

With several lines, **Submit** sends the lines that pass. The others stay in the box for you to fix.

## Rules for every language {#common}

These are refused in sentences, questions and transcriptions:

| Refused                       | Examples                                       |
| ----------------------------- | ---------------------------------------------- |
| Digits of any writing system  | 2, ٣, ५                                        |
| Some symbols                  | `< > + * # @ % ^ [ ] ( ) { } / \ & = ~ \| _ $` |
| The backtick                  | `` ` ``                                        |
| Abbreviations in capitals A-Z | Two capitals in a row (NASA, II), or U.S       |
| Emoji and picture signs       | 😀, ©                                          |

Write numbers as words.

## Length {#length}

Lengths count characters, spaces included. In some writing systems, a mark added to a letter counts as one more character.

| Language             | Sentence or question, at most | Transcription, at most |
| -------------------- | ----------------------------- | ---------------------- |
| Korean and Cantonese | 125                           | 2,000                  |
| Toki Pona            | 225                           | 3,600                  |
| All others           | 250                           | 4,000                  |

A text needs at least 1 character. Lao and Thai need 2, and Cantonese needs 3.

On **Write**, the **Citation** is needed unless you tick **Self citation**. It can have up to 1,024 characters.

## Writing systems {#scripts}

The app expects each language in certain writing systems. A letter from another one gets an amber mark. Punctuation and spaces are not letters, so they get none.

| Writing system     | Languages                                                                                             |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| Latin              | Albanian, Basaa, Catalan, English, Esperanto, Igbo, Italian, Kabyle, Toki Pona, Turkish, Uzbek, Yaqui |
| Cyrillic           | Russian                                                                                               |
| Cyrillic or Latin  | Adyghe, Kabardian                                                                                     |
| Arabic             | Central Kurdish, Urdu                                                                                 |
| Arabic or Cyrillic | Uyghur                                                                                                |
| Chinese characters | Cantonese                                                                                             |
| Other              | Amharic (Ethiopic), Hebrew, Korean (Hangul), Lao, Nepali (Devanagari), Odia, Thai                     |

- For a language that is not in this table, the app marks letters outside its usual writing system. This is only a hint.
- If a language has several writing systems and your variant names one of them, such as a Latin variant of Adyghe, the app expects only that one.
- On **Transcribe**, while you have picked no variant, the app may offer one. It does so when at least 9 in 10 of your letters are in one writing system, and exactly one variant uses that system.

## Language rules {#languages}

Some languages have more rules. They apply to sentences, questions and transcriptions.

| Language        | Also refused                                                                                                                                                                                                                                                      |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Amharic         | Ethiopic numbers, Ethiopic punctuation marks such as ። and ፣, and shortened words written with a dot.                                                                                                                                                             |
| Cantonese       | Spaces. The marks `. , ? ! ' "`, curly quotes, and the brackets 「 」 【 】. Two full-width punctuation marks in a row. One character seven times in a row. 吧, 唄 or 吶 at the end of a phrase. The Mandarin characters 這, 哪, 您, 們, 咱, 啥 and 甭.           |
| Catalan         | Anything after `.`, `?` or `!`, so only one sentence fits. The curly marks “ ” ‘ ’. Two or more `!` in a row.                                                                                                                                                     |
| Central Kurdish | Arabic letters that Sorani does not use, such as ك and ي, and the zero-width non-joiner.                                                                                                                                                                          |
| Esperanto       | q, w, x and y. Accented Latin letters other than ĉ, ĝ, ĥ, ĵ, ŝ and ŭ. Greek and Cyrillic letters.                                                                                                                                                                 |
| Hebrew          | Anything but Hebrew letters, vowel points and common punctuation. This includes cantillation marks. Abbreviations.                                                                                                                                                |
| Italian         | Anything after `.`, `?` or `!`. The curly marks “ ” ‘ ’. The letter É. Two or more `!` in a row. A word with a second capital, such as McDonald.                                                                                                                  |
| Korean          | Anything but complete Hangul syllables, spaces and `. , ? !`.                                                                                                                                                                                                     |
| Lao             | ຯ and ໆ.                                                                                                                                                                                                                                                          |
| Nepali          | Anything after `।`, `?` or `!`.                                                                                                                                                                                                                                   |
| Russian         | Abbreviations in Cyrillic capitals, such as two capitals in a row.                                                                                                                                                                                                |
| Thai            | ฯ, ๆ, ๏, ๚ and ๛. Abbreviations such as ก.พ. Vowels and tone marks that are repeated or in a place Thai does not allow. 71 or more Thai characters without a space, or 81 with punctuation. More than 30 consonants in a row. One character seven times in a row. |
| Toki Pona       | Anything but its 14 letters and `. , ? ! ' -`. Syllables it does not allow, such as two vowels in a row, a word ending in a consonant other than n, or wu, wo, ji and ti. Abbreviations.                                                                          |
| Turkish         | Anything but the Turkish alphabet, â, î, û and a fixed set of punctuation marks.                                                                                                                                                                                  |
| Uzbek           | The Cyrillic letters а to я, ў, қ and ғ, and the letter ş.                                                                                                                                                                                                        |

A dataset with several languages does not use these rules. If every one of its languages is in the table of writing systems, the app expects any of their systems and applies the strictest of their length limits. If not, only the rules for every language apply.

## Transcription tags {#tags}

The tags **Disfluency**, **Laugh**, **Noise** and **Unclear** stand for sounds that are not words. In the text they are written `[disfluency]`, `[laugh]`, `[noise]` and `[unclear]`, in every app language.

- Tags do not break any rule. Any other word in square brackets is refused.
- Capital letters inside these four tags are saved as small letters.
- Tags count toward the longest length, but not the shortest. A text with only tags is refused.

## Repeated texts {#duplicates}

The app does not mark a repeated text while you type. After you send, **Duplicate** shows how many lines were not added again.

- A sentence is repeated when the dataset already has the same text.
- A question is repeated when the dataset already has the same text with the same variant.
- A different capital letter or punctuation mark makes a different text.

On a review page, you cannot change a sentence or question into one that exists. The app says **This text is already in the dataset. Change it and save again.**

## When you edit {#edit}

An edit on a review page follows the same rules.

- A text that breaks a rule is not saved.
- With letters from another writing system, the edit is saved. For the languages in the table of writing systems, it may stay open and say **Some characters may not belong to the scripts of this dataset. Please check them.**
- An older text can show marks, if a rule is newer than the text.

## What the app does not check {#not-checked}

The app does not check spelling, grammar, meaning, or whether you may share a text. It does not count words, although the guidelines ask for fewer than 15 words in a sentence. People check these things on the review pages.

Rules for people: [Sentence Collection](../../contribute/guidelines/sentences.md) and [Question Collection](../../contribute/guidelines/questions.md).
