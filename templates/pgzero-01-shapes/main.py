# Python Lab: hide controls
# Python Lab: hide audio
import pgzrun

WIDTH = 640
HEIGHT = 480

def draw():
    screen.fill("#15263b")
    screen.draw.filled_circle((320, 120), 50, "gold")
    screen.draw.filled_rect(Rect((120, 240), (400, 140)), "forestgreen")
    screen.draw.text("My scene", (20, 20), color="white", fontsize=30)

pgzrun.go()
