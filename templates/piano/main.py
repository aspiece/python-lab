# Piano: click the keys or play with your computer keyboard.
# Read README.md for four coding checkpoints.
#
# This example was adapted for Python Lab from a desktop piano that used
# Flet for the window and numpy to build tones. Python Lab runs Pygame CE
# in the browser, so this version draws with pygame and builds each tone
# with the standard library (math + array) instead. No extra installs.
import array
import asyncio
import math
import pygame

WIDTH = 640
HEIGHT = 480
SAMPLE_RATE = 44100
TONE_SECONDS = 0.8
VOLUME = 0.45
HIGHLIGHT = "#14b8a6"  # teal, like the original example

# One octave, C4 to C5. "semitones" counts half steps above C4, so the
# frequency doubles after 12 semitones: 261.63 * 2 ** (12 / 12) = 523.26.
# White keys: A S D F G H J K. Black keys: W E T Z U.
NOTES = [
    {"name": "C", "key": "a", "semitones": 0, "black": False},
    {"name": "C#", "key": "w", "semitones": 1, "black": True},
    {"name": "D", "key": "s", "semitones": 2, "black": False},
    {"name": "D#", "key": "e", "semitones": 3, "black": True},
    {"name": "E", "key": "d", "semitones": 4, "black": False},
    {"name": "F", "key": "f", "semitones": 5, "black": False},
    {"name": "F#", "key": "t", "semitones": 6, "black": True},
    {"name": "G", "key": "g", "semitones": 7, "black": False},
    {"name": "G#", "key": "z", "semitones": 8, "black": True},
    {"name": "A", "key": "h", "semitones": 9, "black": False},
    {"name": "A#", "key": "u", "semitones": 10, "black": True},
    {"name": "B", "key": "j", "semitones": 11, "black": False},
    {"name": "C", "key": "k", "semitones": 12, "black": False},
]

WHITE_LEFT = 32
WHITE_TOP = 150
WHITE_WIDTH = 72
WHITE_HEIGHT = 260
BLACK_WIDTH = 44
BLACK_HEIGHT = 160


def frequency(semitones):
    return 261.63 * 2 ** (semitones / 12)


def key_rectangles():
    # Work out where each key is drawn. Black keys sit on the border
    # between two white keys, so check them first when clicking.
    rectangles = {}
    white_index = 0
    for note in NOTES:
        if note["black"]:
            center = WHITE_LEFT + white_index * WHITE_WIDTH
            rectangles[note["key"]] = (
                center - BLACK_WIDTH // 2,
                WHITE_TOP,
                BLACK_WIDTH,
                BLACK_HEIGHT,
            )
        else:
            rectangles[note["key"]] = (
                WHITE_LEFT + white_index * WHITE_WIDTH,
                WHITE_TOP,
                WHITE_WIDTH,
                WHITE_HEIGHT,
            )
            white_index = white_index + 1
    return rectangles


def note_at(rectangles, x, y):
    # Black keys overlap white keys, so test black keys first.
    for note in NOTES:
        if note["black"]:
            rect = rectangles[note["key"]]
            if rect[0] <= x < rect[0] + rect[2] and rect[1] <= y < rect[1] + rect[3]:
                return note["key"]
    for note in NOTES:
        if not note["black"]:
            rect = rectangles[note["key"]]
            if rect[0] <= x < rect[0] + rect[2] and rect[1] <= y < rect[1] + rect[3]:
                return note["key"]
    return None


def make_tone(semitones, channels):
    # Build a short sine-wave tone as 16-bit samples. The volume fades
    # out over time (the envelope) so the note sounds like a piano key
    # instead of stopping with a click.
    samples = array.array("h")
    total = int(SAMPLE_RATE * TONE_SECONDS)
    freq = frequency(semitones)
    for index in range(total):
        time = index / SAMPLE_RATE
        envelope = math.exp(-3 * time)
        value = math.sin(2 * math.pi * freq * time)
        value = value + 0.3 * math.sin(2 * math.pi * freq * 2 * time)
        sample = int(32767 * VOLUME * envelope * value / 1.3)
        for channel in range(channels):
            samples.append(sample)
    return pygame.mixer.Sound(buffer=samples.tobytes())


def build_sounds():
    # Browsers may block audio until the student clicks or presses a key,
    # and some devices have no sound output. If anything goes wrong, the
    # piano still draws and highlights keys; it just stays silent.
    try:
        pygame.mixer.pre_init(SAMPLE_RATE, -16, 1, 512)
        pygame.init()
        info = pygame.mixer.get_init()
        if info is None:
            return {}, False
        channels = info[2]
        sounds = {}
        for note in NOTES:
            sounds[note["key"]] = make_tone(note["semitones"], channels)
        return sounds, True
    except Exception:
        return {}, False


def draw_centered(screen, font, message, center_x, y, color):
    image = font.render(message, True, color)
    screen.blit(image, (center_x - image.get_width() // 2, y))


async def main():
    sounds, sound_on = build_sounds()
    if not pygame.get_init():
        pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    title_font = pygame.font.Font(None, 44)
    font = pygame.font.Font(None, 26)
    small_font = pygame.font.Font(None, 22)
    rectangles = key_rectangles()
    active_until = {}
    last_note = "Click a key, or press A W S E D F T G Z H U J K"

    while True:
        now = pygame.time.get_ticks()
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                return
            pressed_key = None
            if event.type == pygame.KEYDOWN:
                pressed_key = pygame.key.name(event.key)
            if event.type == pygame.MOUSEBUTTONDOWN:
                pressed_key = note_at(rectangles, event.pos[0], event.pos[1])
            if pressed_key in rectangles:
                active_until[pressed_key] = now + 350
                for note in NOTES:
                    if note["key"] == pressed_key:
                        last_note = note["name"] + "  (" + pressed_key.upper() + ")"
                if pressed_key in sounds:
                    try:
                        sounds[pressed_key].play()
                    except Exception:
                        sound_on = False

        screen.fill("#101827")
        draw_centered(screen, title_font, "Piano", WIDTH // 2, 36, "white")
        draw_centered(screen, font, last_note, WIDTH // 2, 92, "#e2e8f0")
        if sound_on:
            status = "Sound on. White keys A S D F G H J K, black keys W E T Z U."
        else:
            status = "Sound is off in this browser, but the keys still light up."
        draw_centered(screen, small_font, status, WIDTH // 2, 428, "#94a3b8")

        # Draw white keys first, then black keys on top of them.
        for note in NOTES:
            if note["black"]:
                continue
            rect = rectangles[note["key"]]
            if active_until.get(note["key"], 0) > now:
                color = HIGHLIGHT
            else:
                color = "white"
            pygame.draw.rect(screen, color, rect)
            pygame.draw.rect(screen, "#334155", rect, 2)
            draw_centered(
                screen, font, note["name"], rect[0] + rect[2] // 2,
                rect[1] + rect[3] - 64, "#0f172a",
            )
            draw_centered(
                screen, small_font, note["key"].upper(), rect[0] + rect[2] // 2,
                rect[1] + rect[3] - 34, "#64748b",
            )
        for note in NOTES:
            if not note["black"]:
                continue
            rect = rectangles[note["key"]]
            if active_until.get(note["key"], 0) > now:
                color = HIGHLIGHT
            else:
                color = "#0f172a"
            pygame.draw.rect(screen, color, rect)
            pygame.draw.rect(screen, "#334155", rect, 2)
            draw_centered(
                screen, small_font, note["name"], rect[0] + rect[2] // 2,
                rect[1] + rect[3] - 56, "white",
            )
            draw_centered(
                screen, small_font, note["key"].upper(), rect[0] + rect[2] // 2,
                rect[1] + rect[3] - 30, "#cbd5e1",
            )

        pygame.display.flip()
        await asyncio.sleep(1 / 60)


if __name__ == "__main__":
    await main()
