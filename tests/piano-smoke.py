"""Exercise the piano template without a display; audio uses the dummy driver."""
import asyncio
import ast
import os
import pathlib

os.environ["SDL_VIDEODRIVER"] = "dummy"
os.environ["SDL_AUDIODRIVER"] = "dummy"
import pygame

ROOT = pathlib.Path(__file__).resolve().parents[1]
source = (ROOT / 'templates/piano/main.py').read_text()
assert 'import flet' not in source and 'import numpy' not in source

namespace = {'__name__': 'test_piano'}


async def load():
    result = eval(compile(source, 'main.py', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT), namespace)
    if result is not None:
        await result


asyncio.run(load())

# One octave C4..C5: frequency doubles over 12 semitones.
assert abs(namespace['frequency'](0) - 261.63) < 0.01
assert abs(namespace['frequency'](12) - 523.26) < 0.01
assert [n['key'] for n in namespace['NOTES'] if not n['black']] == list('asdfghjk')
assert [n['key'] for n in namespace['NOTES'] if n['black']] == list('wetz u'.replace(' ', ''))

rectangles = namespace['key_rectangles']()
assert len(rectangles) == 13
# A click on the C# black key must not fall through to the white key under it.
black = rectangles['w']
assert namespace['note_at'](rectangles, black[0] + 5, black[1] + 5) == 'w'
white = rectangles['a']
assert namespace['note_at'](rectangles, white[0] + 5, white[1] + white[3] - 5) == 'a'
assert namespace['note_at'](rectangles, 2, 2) is None

# Tone generation produces a playable sound object under the dummy driver.
pygame.mixer.pre_init(44100, -16, 1, 512)
pygame.init()
tone = namespace['make_tone'](0, pygame.mixer.get_init()[2])
assert tone.get_length() > 0.5

# Run a few frames: press A, click the F# black key, then stop.
frames = []
queue = [
    [pygame.event.Event(pygame.KEYDOWN, key=pygame.K_a)],
    [pygame.event.Event(
        pygame.MOUSEBUTTONDOWN,
        pos=(rectangles['t'][0] + 5, rectangles['t'][1] + 5),
        button=1,
    )],
    [],
]


class Finished(Exception):
    pass


def events():
    return queue.pop(0) if queue else []


async def frame(delay):
    frames.append(True)
    if len(frames) >= 3:
        raise Finished()


pygame.event.get = events
asyncio.sleep = frame


async def run():
    try:
        await namespace['main']()
    except Finished:
        pass


asyncio.run(run())
assert len(frames) == 3
print('Piano: note map, frequencies, key hit-testing, tone generation and play loop passed.')
