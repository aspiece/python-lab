# Python Lab: hide controls
# Python Lab: hide audio
import pgzrun

WIDTH = 640
HEIGHT = 480
coins = [Rect((100, 120), (55, 55)), Rect((290, 220), (55, 55)),
         Rect((500, 320), (55, 55))]
score = 0

def draw():
    screen.fill("#15263b")
    for coin in coins:
        screen.draw.filled_rect(coin, "gold")
    screen.draw.text("Collected: " + str(score), (20, 20), color="white")
    if len(coins) == 0:
        screen.draw.text("You collected every coin!", center=(320, 240),
                         color="white", fontsize=36)

def on_mouse_down(pos):
    global score
    for coin in coins[:]:
        if coin.collidepoint(pos):
            coins.remove(coin)
            score = score + 1
            break

pgzrun.go()
