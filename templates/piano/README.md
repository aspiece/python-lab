# Piano
A playable one-octave piano, adapted for Python Lab from a desktop example that used Flet for the window and numpy to build tones. This version draws with Pygame Community Edition and builds each tone with Python's standard library, so nothing needs to be installed.

## Play
Select main.py and press Run. Click or tap the piano keys, or click the game and play with your keyboard: white keys **A S D F G H J K**, black keys **W E T Z U**. The key you play lights up teal. Use Stop or Close game to return to your code. Your work saves like other Python Lab projects.

Sound note: browsers can block audio until you click or press a key, and some devices stay silent. If that happens the piano still works and the keys still light up; the message under the keys tells you sound is off.

## 1. Notes as data
Find the NOTES list. Each note is a dictionary with a name, a computer key, semitones above C4, and whether it is a black key. Predict which key plays F# before you run. Why are there 13 notes but only 8 white keys?

## 2. Frequency math
Find frequency(). A note 12 semitones higher has double the frequency. Predict the frequency of the last C, then check with print(frequency(12)). Change 261.63 to 220 and predict how the whole piano changes before you test.

## 3. Drawing and clicking
Find key_rectangles() and note_at(). Black keys are drawn after white keys and tested first when you click, because they overlap. Change HIGHLIGHT to another color. Predict what breaks if white keys were tested first, then try it and click a black key.

## 4. Making a tone
Find make_tone(). It builds a sine wave sample by sample; the envelope fades the volume so the note does not click when it stops. Try TONE_SECONDS = 1.5 and VOLUME = 0.2. Explain why build_sounds() catches errors instead of letting the program crash.

## Challenge: play a song
Write down the keys for "Mary Had a Little Lamb": D S A S D D D. Play it, then find the keys for a song you know and add the sequence as a comment at the top of main.py for the next student.

## How it runs
Python Lab loads real Pygame Community Edition for you. Leave Run mode on Auto, or select Pygame. Keep await asyncio.sleep(1 / 60) inside the loop so the browser can draw and read keys. Debug Trace does not replay games; use Run and print() for debugging. Runtime errors appear in the Terminal.

To run this example on a desktop with Python and pygame-ce installed, replace the final await main() with asyncio.run(main()). Existing saved projects keep their original code.
