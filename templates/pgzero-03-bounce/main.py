# Python Lab: hide controls
# Python Lab: hide audio
import pgzrun

WIDTH = 640
HEIGHT = 480
radius = 25
ball_x = 320
ball_y = 240
speed_x = 4
speed_y = 3
bounces = 0

def draw():
    screen.fill("#15263b")
    screen.draw.filled_circle((ball_x, ball_y), radius, "cyan")
    screen.draw.text("Bounces: " + str(bounces), (20, 20), color="white")

def update():
    global ball_x, ball_y, speed_x, speed_y, bounces
    ball_x = ball_x + speed_x
    ball_y = ball_y + speed_y
    if ball_x <= radius or ball_x >= WIDTH - radius:
        speed_x = -speed_x
        ball_x = max(radius, min(ball_x, WIDTH - radius))
        bounces = bounces + 1
    if ball_y <= radius or ball_y >= HEIGHT - radius:
        speed_y = -speed_y
        ball_y = max(radius, min(ball_y, HEIGHT - radius))
        bounces = bounces + 1

pgzrun.go()
