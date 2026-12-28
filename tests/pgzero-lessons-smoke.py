# Exercise every new Pygame Zero student template on the real runtime.
import os
os.environ['SDL_VIDEODRIVER'] = 'dummy'
os.environ['SDL_AUDIODRIVER'] = 'dummy'
import pathlib
import pygame
import types
import sys
ROOT = pathlib.Path(__file__).resolve().parents[1]
sys._pgzrun = True
import pgzrun
from pgzero.game import PGZeroGame
from pgzero.runner import prepare_mod
original = pgzrun.go
pgzrun.go = lambda: None
for lesson in ('pgzero-01-shapes','pgzero-02-click-target','pgzero-03-bounce','pgzero-04-collect'):
    pygame.init()
    module = types.ModuleType('__main__')
    old = sys.modules.get('__main__')
    source = ROOT/'templates'/lesson/'main.py'
    module.__file__ = str(source)
    sys.modules['__main__'] = module
    prepare_mod(module)
    try:
        exec(compile(source.read_text(),str(source),'exec'),module.__dict__)
        game = PGZeroGame(module)
        game.reinit_screen()
        game.load_handlers()
        draw = game.get_draw_func()
        draw()
        assert pygame.display.get_surface().get_size() == (640,480)
        if lesson == 'pgzero-02-click-target':
            module.on_mouse_down(module.target.center)
            assert module.score == 1
            module.on_mouse_down((0,0))
            assert module.misses == 1
        elif lesson == 'pgzero-03-bounce':
            module.ball_x = 614
            module.update()
            assert module.speed_x == -4 and module.ball_x == 615 and module.bounces == 1
        elif lesson == 'pgzero-04-collect':
            for coin in module.coins[:]:
                module.on_mouse_down(coin.center)
            assert module.score == 3 and not module.coins
            draw()
        print(lesson, 'real Pygame Zero runtime passed')
    finally:
        sys.modules['__main__'] = old
        pygame.display.quit()
pgzrun.go = original
