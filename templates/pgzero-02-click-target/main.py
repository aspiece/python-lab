# Python Lab: hide controls
# Python Lab: hide audio
import pgzrun
import random

WIDTH = 640
HEIGHT = 480
target = Rect((270, 200), (100, 80))
score = 0
misses = 0

def draw():
    screen.fill("#15263b")
    screen.draw.filled_rect(target, "orange")
    screen.draw.text("Score: " + str(score), (20, 15), color="white")
    screen.draw.text("Misses: " + str(misses), (20, 45), color="white")

def on_mouse_down(pos):
    global score, misses
    if target.collidepoint(pos):
        score = score + 1
        target.x = random.randint(20, WIDTH - target.width - 20)
        target.y = random.randint(90, HEIGHT - target.height - 20)
    else:
        misses = misses + 1

pgzrun.go()
