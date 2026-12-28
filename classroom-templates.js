/* Python Lab classroom templates; no CS50 problem-set starter catalog. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 let install=null;
 const legacy={
  "snake": {"title":"Snake: A Python List in Motion","description":"Play Snake or step through each move to see how insert() and pop() change a list of coordinates.","files":{"main.py":"# Snake | How does a list move?\n# Python Lab: hide controls\n# Python Lab: hide audio\n# Press N three times. Which move keeps the tail?\nimport asyncio\nimport random\nimport pygame\n\nCOLUMNS, ROWS = 16, 8\nCELL = 38\nMOVE_MS = 260  # Increase this number to slow the game down.\n\n\ndef new_food(snake):\n    empty = []\n    for y in range(ROWS):\n        for x in range(COLUMNS):\n            if (x, y) not in snake:\n                empty.append((x, y))\n    return random.choice(empty) if empty else None\n\n\ndef move(snake, direction, food):\n    x, y = snake[0]  # The first item is the head.\n    dx, dy = direction\n    head = (x + dx, y + dy)\n\n    if not (0 <= head[0] < COLUMNS and 0 <= head[1] < ROWS):\n        return food, \"Hit the wall\"\n    # The tail leaves this turn, so its square is safe.\n    if head in snake[:-1]:\n        return food, \"Hit your body\"\n\n    snake.insert(0, head)\n    if head == food:\n        food = new_food(snake)  # Keep the tail to grow!\n        if food is None:\n            return None, \"Board cleared\"\n    else:\n        snake.pop()\n    return food, \"\"\n\n\n# Controls work with the keyboard or the buttons on the board.\nDIRECTIONS = {\n    pygame.K_LEFT: (-1, 0), pygame.K_RIGHT: (1, 0),\n    pygame.K_UP: (0, -1), pygame.K_DOWN: (0, 1)\n}\nBUTTONS = [\n    (\"Left\", pygame.K_LEFT), (\"Up\", pygame.K_UP),\n    (\"Down\", pygame.K_DOWN), (\"Right\", pygame.K_RIGHT),\n    (\"Step\", pygame.K_n), (\"Play\", pygame.K_SPACE), (\"Reset\", pygame.K_r)\n]\n\n\ndef button_box(index):\n    return pygame.Rect(7 + 90 * index, 420, 86, 54)\n\n\ndef draw(screen, font, snake, food, playing, result, action):\n    screen.fill(\"#101723\")\n\n    def label(words, center, color=\"#f1f5f9\"):\n        image = font.render(words, True, color)\n        screen.blit(image, image.get_rect(center=center))\n\n    status = result + \" | R to reset\" if result else \"Playing\" if playing else \"Space: play    N: step\"\n    label(status, (180, 21))\n    label(\"Score \" + str(len(snake) - 3) + \"     Length \" + str(len(snake)), (509, 21), \"#78f9ba\")\n\n    for y in range(ROWS):\n        for x in range(COLUMNS):\n            box = pygame.Rect(16 + x * CELL, 42 + y * CELL, CELL, CELL)\n            pygame.draw.rect(screen, \"#1d293a\", box.inflate(-2, -2), border_radius=5)\n            if (x, y) == food:\n                pygame.draw.circle(screen, \"#ffa448\", box.center, 12)\n\n    for i, (x, y) in enumerate(snake):\n        box = pygame.Rect(16 + x * CELL, 42 + y * CELL, CELL, CELL)\n        color = \"#78f9ba\" if i == 0 else \"#23986e\"\n        pygame.draw.rect(screen, color, box.inflate(-4, -4), border_radius=8)\n        if i == 0:\n            for offset in (-7, 7):\n                pygame.draw.circle(screen, \"#101723\", (box.centerx + offset, box.centery - 3), 3)\n\n    preview = str(snake)\n    if len(snake) > 5:\n        preview = str(snake[:4])[:-1] + \", ..., \" + str(snake[-1]) + \"]\"\n    label(\"snake = \" + preview, (320, 366), \"#78f9ba\")\n    label(action, (320, 397), \"#ffd099\")\n    for i, (name, key) in enumerate(BUTTONS):\n        box = button_box(i)\n        pygame.draw.rect(screen, \"#334863\", box, border_radius=8)\n        label(\"Pause\" if playing and name == \"Play\" else name, box.center)\n    pygame.display.flip()\n\n\nasync def main():\n    pygame.init()\n    screen = pygame.display.set_mode((640, 480))\n    font = pygame.font.Font(None, 26)\n    while True:\n        snake = [(5, 3), (4, 3), (3, 3)]\n        food = (8, 3)\n        direction = pending = (1, 0)\n        playing = False\n        result = \"\"\n        action = \"Head first. Step three times to eat the orange.\"\n        while True:\n            step = reset = False\n            for event in pygame.event.get():\n                if event.type == pygame.QUIT:\n                    return\n                if event.type == pygame.KEYDOWN:\n                    key = event.key\n                elif event.type == pygame.MOUSEBUTTONDOWN:\n                    key = next((k for i, (_, k) in enumerate(BUTTONS)\n                                if button_box(i).collidepoint(event.pos)), None)\n                else:\n                    continue\n\n                if key == pygame.K_r:\n                    reset = True\n                    break\n                if result:\n                    continue\n                if key in DIRECTIONS:\n                    dx, dy = DIRECTIONS[key]\n                    if (-dx, -dy) != direction:\n                        pending = (dx, dy)\n                elif key == pygame.K_SPACE:\n                    playing = not playing\n                    next_move = pygame.time.get_ticks() + MOVE_MS\n                elif key == pygame.K_n:\n                    playing = False\n                    step = True\n\n            if reset:\n                break\n            now = pygame.time.get_ticks()\n            if step or (playing and now >= next_move):\n                direction = pending\n                length = len(snake)\n                food, result = move(snake, direction, food)\n                if len(snake) > length:\n                    action = \"snake.insert(0, head)    |    No pop() ... length +1\"\n                elif result:\n                    action = \"Collision! The list stayed the same.\"\n                else:\n                    action = \"snake.insert(0, head)    then    snake.pop()\"\n                if result:\n                    playing = False\n                next_move = now + MOVE_MS\n\n            draw(screen, font, snake, food, playing, result, action)\n            await asyncio.sleep(1 / 30)\n\n\nif __name__ == \"__main__\":\n    await main()\n","README.md":"# Snake: A Python List in Motion\n\nOpen main.py and press Run. Click the board to focus it. Use the buttons on the board or press Space to play or pause, the arrow keys to steer, N to take one step, and R to reset. Avoid the walls and your own body.\n\n## Predict the next list\n\nEach (x, y) pair is one square. Moving right increases x. Moving down increases y. The head is snake[0] and the tail is snake[-1].\n\n1. Before pressing Play, press Step twice. Write down the list.\n2. Predict the next head and tail. Press Step again. Which item stayed in the list when you ate the orange?\n3. Find move() in main.py. Explain why snake.insert(0, head) runs on every safe move and snake.pop() only runs on some moves.\n\nLong lists show the first four items and the tail. The dots stand for hidden body segments.\n\n## Make it yours\n\nStop the game and change MOVE_MS to 500. Run again. How does this change the speed? Try moving the first orange to (5, 1). Reset, choose Up and step twice to test your prediction.\n"}},
  "breakout": {"title": "Classic Breakout", "description": "Play and customize a brick-breaking game using Pygame CE.", "files": {"main.py": "# Classic Breakout: a playable example to change and test.\n# Read README.md for four coding checkpoints.\nimport asyncio\nimport pygame\n\nWIDTH = 640\nHEIGHT = 480\nPADDLE_WIDTH = 96\nPADDLE_SPEED = 7\nBALL_SPEED = 4\n\n\ndef make_bricks():\n    bricks = []\n    colors = [\"#fb7185\", \"#fb923c\", \"#facc15\", \"#4ade80\", \"#38bdf8\"]\n    for row in range(5):\n        for column in range(10):\n            bricks.append([22 + column * 60, 60 + row * 26, colors[row]])\n    return bricks\n\n\ndef touches_brick(x, y, brick):\n    # The ball has a radius of 7 pixels.\n    nearest_x = max(brick[0], min(x, brick[0] + 56))\n    nearest_y = max(brick[1], min(y, brick[1] + 20))\n    return (x - nearest_x) ** 2 + (y - nearest_y) ** 2 <= 49\n\n\ndef draw_text(screen, font, message, x, y):\n    screen.blit(font.render(message, True, \"white\"), (x, y))\n\n\nasync def main():\n    pygame.init()\n    screen = pygame.display.set_mode((WIDTH, HEIGHT))\n    font = pygame.font.Font(None, 28)\n    paddle_x = (WIDTH - PADDLE_WIDTH) / 2\n    ball_x = WIDTH / 2\n    ball_y = 413\n    speed_x = BALL_SPEED\n    speed_y = -BALL_SPEED\n    score = 0\n    lives = 3\n    launched = False\n    bricks = make_bricks()\n\n    while True:\n        pressed = set()\n        for event in pygame.event.get():\n            if event.type == pygame.QUIT:\n                return\n            if event.type == pygame.KEYDOWN:\n                if event.key == pygame.K_SPACE:\n                    pressed.add(\"Space\")\n                if event.key == pygame.K_r:\n                    pressed.add(\"r\")\n        held = pygame.key.get_pressed()\n        if held[pygame.K_LEFT]:\n            pressed.add(\"ArrowLeft\")\n        if held[pygame.K_RIGHT]:\n            pressed.add(\"ArrowRight\")\n        if \"r\" in pressed:\n            bricks = make_bricks()\n            score = 0\n            lives = 3\n            launched = False\n            speed_x = BALL_SPEED\n            speed_y = -BALL_SPEED\n\n        if \"ArrowLeft\" in pressed:\n            paddle_x = paddle_x - PADDLE_SPEED\n        if \"ArrowRight\" in pressed:\n            paddle_x = paddle_x + PADDLE_SPEED\n        paddle_x = max(0, min(WIDTH - PADDLE_WIDTH, paddle_x))\n\n        if lives > 0 and len(bricks) > 0:\n            if not launched:\n                ball_x = paddle_x + PADDLE_WIDTH / 2\n                ball_y = 413\n                if \"Space\" in pressed:\n                    launched = True\n            else:\n                previous_y = ball_y\n                ball_x = ball_x + speed_x\n                ball_y = ball_y + speed_y\n                if ball_x <= 7 or ball_x >= WIDTH - 7:\n                    speed_x = -speed_x\n                    ball_x = max(7, min(WIDTH - 7, ball_x))\n                if ball_y <= 7:\n                    speed_y = abs(speed_y)\n                    ball_y = 7\n                if speed_y > 0 and previous_y + 7 <= 430 and ball_y + 7 >= 430:\n                    if paddle_x - 7 <= ball_x <= paddle_x + PADDLE_WIDTH + 7:\n                        ball_y = 423\n                        speed_y = -abs(speed_y)\n                        # Hitting near an edge changes the ball's direction.\n                        speed_x = (ball_x - (paddle_x + PADDLE_WIDTH / 2)) / (PADDLE_WIDTH / 2) * BALL_SPEED\n                for brick in bricks[:]:\n                    if touches_brick(ball_x, ball_y, brick):\n                        bricks.remove(brick)\n                        score = score + 10\n                        if previous_y + 7 <= brick[1] or previous_y - 7 >= brick[1] + 20:\n                            speed_y = -speed_y\n                        else:\n                            speed_x = -speed_x\n                        break\n                if ball_y > HEIGHT + 7:\n                    lives = lives - 1\n                    launched = False\n                    speed_x = BALL_SPEED\n                    speed_y = -BALL_SPEED\n\n        screen.fill(\"#101827\")\n        draw_text(screen, font, \"Score: \" + str(score), 20, 30)\n        draw_text(screen, font, \"Lives: \" + str(lives), 525, 30)\n        for brick in bricks:\n            pygame.draw.rect(screen, brick[2], (brick[0], brick[1], 56, 20))\n        pygame.draw.rect(screen, \"#e2e8f0\", (paddle_x, 430, PADDLE_WIDTH, 12))\n        pygame.draw.circle(screen, \"white\", (round(ball_x), round(ball_y)), 7)\n        if lives == 0:\n            draw_text(screen, font, \"Game over. Press R to restart.\", 155, 270)\n        elif len(bricks) == 0:\n            draw_text(screen, font, \"You cleared the wall! Press R.\", 155, 270)\n        elif not launched:\n            draw_text(screen, font, \"Move with arrows. Space to launch.\", 150, 300)\n        pygame.display.flip()\n        await asyncio.sleep(1 / 60)\n\n\nif __name__ == \"__main__\":\n    await main()\n", "README.md": "# Classic Breakout\nA playable Python learning example inspired by the classic brick-breaking game. This is new example code, not the original Atari source.\n\n## Play\nSelect main.py and press Run. Click the game to use the left and right arrow keys. Press Space to launch and R to restart. Touch buttons also work. Use Stop or Close game to return to your code. Your work saves like other Python Lab projects.\n\n## 1. Paddle movement\nFind PADDLE_SPEED and PADDLE_WIDTH. Predict how a wider paddle changes the game. Change one value and test. Explain how max() and min() keep the paddle inside the screen.\n\n## 2. Ball and walls\nFind BALL_SPEED and the wall checks. Predict which speed changes sign at a side wall. Try speeds from 2 to 6. Very large speeds can jump past objects between frames.\n\n## 3. Bricks and collisions\nFind make_bricks() and touches_brick(). Change the brick colors. Predict the number of bricks from the two ranges. Try fewer rows or columns, keeping them inside the screen. Explain why the loop checks a copy of the list before removing a brick.\n\n## 4. Score, lives, and restart\nFind where score and lives change. Give each brick 20 points. Add a different starting number of lives; update both the starting and restart values. Test missing the paddle, losing all lives, and restarting.\n\n## How drawing works\nThis version uses real Pygame Community Edition. Python Lab loads it for you. Leave Run mode on Auto, or select Pygame. The drawing area is 640 by 480 pixels, with (0, 0) at the top left. pygame.draw.rect() draws a rectangle, pygame.draw.circle() draws the ball, and pygame.display.flip() displays the frame.\n\nKeep await asyncio.sleep(1 / 60) inside the loop. It lets the browser draw and read keys. A blocking loop will stop with a message explaining how to fix it. Debug Trace does not replay games; use Run and print() for debugging. Runtime errors appear in the Terminal.\n\nThe browser game runner currently transfers your Python and other text files. Uploaded pictures and audio files are not supported by Python Lab's file tools yet. Start with shapes and the built-in font. The first game may take a little longer to load. Nothing needs to be installed on your computer.\n\nTo run this example on a desktop with Python and pygame-ce installed, replace the final await main() with asyncio.run(main()). Existing saved projects keep their original code.\n"}},
  "pgzero-01-shapes": {"title": "Pygame Zero 1: Draw a Scene", "description": "Draw shapes at coordinates and change colors.", "files": {"main.py": "# Python Lab: hide controls\n# Python Lab: hide audio\nimport pgzrun\n\nWIDTH = 640\nHEIGHT = 480\n\ndef draw():\n    screen.fill(\"#15263b\")\n    screen.draw.filled_circle((320, 120), 50, \"gold\")\n    screen.draw.filled_rect(Rect((120, 240), (400, 140)), \"forestgreen\")\n    screen.draw.text(\"My scene\", (20, 20), color=\"white\", fontsize=30)\n\npgzrun.go()\n", "README.md": "# Draw a Scene\n\n**Goal:** explain how x/y coordinates, colors, and drawing order create a scene.\n1. Predict where the circle and rectangle will appear. Run main.py to check.\n2. Move the circle 50 pixels to the right. Which coordinate changed?\n3. Change the background color and draw a second shape.\n4. Sketch a scene with at least three shapes and implement it.\n\nExit ticket: Explain why the later shape can cover an earlier one. No keyboard or sound controls are needed.\n"}},
  "pgzero-02-click-target": {"title": "Pygame Zero 2: Click the Target", "description": "Use mouse or touch events, conditions, variables and score.", "files": {"main.py": "# Python Lab: hide controls\n# Python Lab: hide audio\nimport pgzrun\nimport random\n\nWIDTH = 640\nHEIGHT = 480\ntarget = Rect((270, 200), (100, 80))\nscore = 0\nmisses = 0\n\ndef draw():\n    screen.fill(\"#15263b\")\n    screen.draw.filled_rect(target, \"orange\")\n    screen.draw.text(\"Score: \" + str(score), (20, 15), color=\"white\")\n    screen.draw.text(\"Misses: \" + str(misses), (20, 45), color=\"white\")\n\ndef on_mouse_down(pos):\n    global score, misses\n    if target.collidepoint(pos):\n        score = score + 1\n        target.x = random.randint(20, WIDTH - target.width - 20)\n        target.y = random.randint(90, HEIGHT - target.height - 20)\n    else:\n        misses = misses + 1\n\npgzrun.go()\n", "README.md": "# Click the Target\n\n**Goal:** use event handlers, conditions and game state.\n1. Predict the starting score. Run and click the orange target twice.\n2. Click outside it. Which variable changes, and why?\n3. Make targets narrower. Test whether they stay fully inside the screen.\n4. Add a success message when score reaches ten.\n\nExit ticket: explain the difference between draw() and on_mouse_down(). Use mouse or touchscreen; no extra viewer controls.\n"}},
  "pgzero-03-bounce": {"title": "Pygame Zero 3: Bouncing Ball", "description": "Animate with update() and use boundary conditions.", "files": {"main.py": "# Python Lab: hide controls\n# Python Lab: hide audio\nimport pgzrun\n\nWIDTH = 640\nHEIGHT = 480\nradius = 25\nball_x = 320\nball_y = 240\nspeed_x = 4\nspeed_y = 3\nbounces = 0\n\ndef draw():\n    screen.fill(\"#15263b\")\n    screen.draw.filled_circle((ball_x, ball_y), radius, \"cyan\")\n    screen.draw.text(\"Bounces: \" + str(bounces), (20, 20), color=\"white\")\n\ndef update():\n    global ball_x, ball_y, speed_x, speed_y, bounces\n    ball_x = ball_x + speed_x\n    ball_y = ball_y + speed_y\n    if ball_x <= radius or ball_x >= WIDTH - radius:\n        speed_x = -speed_x\n        ball_x = max(radius, min(ball_x, WIDTH - radius))\n        bounces = bounces + 1\n    if ball_y <= radius or ball_y >= HEIGHT - radius:\n        speed_y = -speed_y\n        ball_y = max(radius, min(ball_y, HEIGHT - radius))\n        bounces = bounces + 1\n\npgzrun.go()\n", "README.md": "# Bouncing Ball\n\n**Goal:** model movement with variables and update() and use conditional boundaries.\n1. Predict the first direction. Run and watch the ball bounce.\n2. Change speed_x from 4 to 2 and test the result.\n3. Explain why a bounce reverses a speed and clamps the position.\n4. Change the radius and verify that all edges still work.\n\nExit ticket: What is the purpose of update() compared with draw()? Do not add a forever loop.\n"}},
  "pgzero-04-collect": {"title": "Pygame Zero 4: Collect the Coins", "description": "Use a list of rectangles, collision detection and a win condition.", "files": {"main.py": "# Python Lab: hide controls\n# Python Lab: hide audio\nimport pgzrun\n\nWIDTH = 640\nHEIGHT = 480\ncoins = [Rect((100, 120), (55, 55)), Rect((290, 220), (55, 55)),\n         Rect((500, 320), (55, 55))]\nscore = 0\n\ndef draw():\n    screen.fill(\"#15263b\")\n    for coin in coins:\n        screen.draw.filled_rect(coin, \"gold\")\n    screen.draw.text(\"Collected: \" + str(score), (20, 20), color=\"white\")\n    if len(coins) == 0:\n        screen.draw.text(\"You collected every coin!\", center=(320, 240),\n                         color=\"white\", fontsize=36)\n\ndef on_mouse_down(pos):\n    global score\n    for coin in coins[:]:\n        if coin.collidepoint(pos):\n            coins.remove(coin)\n            score = score + 1\n            break\n\npgzrun.go()\n", "README.md": "# Collect the Coins\n\n**Goal:** use lists, iteration, collision checks and game state.\n1. Predict how many rectangles appear. Run and collect each coin.\n2. Explain how coins.remove() changes the list.\n3. Add two more coins at new locations. Test the win message.\n4. Add a second type of collectible worth two points.\n\nExit ticket: Why does the loop iterate over a copy of the list? What changes when the list is empty?\n"}},
  "pgzero-starter": {"title": "Pygame Zero: Move the Ball", "description": "Start with draw(), update(), and keyboard events.", "files": {"main.py": "# Pygame Zero handles the game loop for you.\nimport pgzrun\n\nWIDTH = 640\nHEIGHT = 480\nTITLE = \"Pygame Zero: Move the Ball\"\n\nball_x = 320\nball_y = 240\nspeed = 4\ncolor = \"orange\"\n\n\ndef draw():\n    screen.fill(\"#101827\")\n    screen.draw.filled_circle((ball_x, ball_y), 25, color)\n    screen.draw.text(\"Move with arrow keys. Space changes color.\", (40, 35), fontsize=26, color=\"white\")\n\n\ndef update():\n    global ball_x, ball_y\n    if keyboard.left:\n        ball_x = ball_x - speed\n    if keyboard.right:\n        ball_x = ball_x + speed\n    if keyboard.up:\n        ball_y = ball_y - speed\n    if keyboard.down:\n        ball_y = ball_y + speed\n    ball_x = max(25, min(WIDTH - 25, ball_x))\n    ball_y = max(25, min(HEIGHT - 25, ball_y))\n\n\ndef on_key_down(key):\n    global color, ball_x, ball_y\n    if key == keys.SPACE:\n        if color == \"orange\":\n            color = \"cyan\"\n        else:\n            color = \"orange\"\n    if key == keys.R:\n        ball_x = WIDTH / 2\n        ball_y = HEIGHT / 2\n\n\npgzrun.go()\n", "README.md": "# Pygame Zero: Move the Ball\nSelect main.py and press Run. Auto mode recognizes import pgzrun. For a Pygame Zero file with no imports, choose Pygame Zero beside Run.\n\nClick the game and use the arrow keys. Space changes the ball's color; R returns it to the middle. The touch controls move left and right, change color (Launch), and reset (Restart).\n\n## 1. Read the drawing\nFind draw(). Change the background and ball radius. Predict what changes before you run.\n\n## 2. Change movement\nFind update(). Change speed from 4 to 2, then to 6. Explain why the position changes a little each frame. Keep update() short: do not put a forever loop inside it.\n\n## 3. Respond to keys\nFind on_key_down(). Change the two colors. Add another key action using keys.UP or keys.DOWN.\n\n## 4. Make a challenge\nDraw a target circle. Decide when the ball reaches it and display a success message. Test the edges of your target.\n\n## How it runs\nPython Lab loads the real pygame-ce and pgzero libraries. Pygame Zero supplies screen, keyboard, keys, Rect, Actor, clock, and other helpers. You write draw(), update(), and event handlers; the browser adapter calls them without blocking the page. Standard pgzrun.go() files work here and on a desktop with Pygame Zero installed.\n\nUse Run rather than Debug Trace. Errors appear in the Terminal. Close game or Stop returns to editing. The first load can take longer while packages download.\n\nThis first version supports projects made from Python and text files, shapes, and the built-in font. Python Lab does not yet import image/audio assets. Audio and tone generation are not verified in the browser. Desktop-only libraries and blocking game loops are not supported. No student installation is needed.\n"}},
  "piano": {"title": "Piano", "description": "Play a one-octave piano with clicks or keys; tones are generated in code.", "files": {"main.py": "# Piano: click the keys or play with your computer keyboard.\n# Read README.md for four coding checkpoints.\n#\n# This example was adapted for Python Lab from a desktop piano that used\n# Flet for the window and numpy to build tones. Python Lab runs Pygame CE\n# in the browser, so this version draws with pygame and builds each tone\n# with the standard library (math + array) instead. No extra installs.\nimport array\nimport asyncio\nimport math\nimport pygame\n\nWIDTH = 640\nHEIGHT = 480\nSAMPLE_RATE = 44100\nTONE_SECONDS = 0.8\nVOLUME = 0.45\nHIGHLIGHT = \"#14b8a6\"  # teal, like the original example\n\n# One octave, C4 to C5. \"semitones\" counts half steps above C4, so the\n# frequency doubles after 12 semitones: 261.63 * 2 ** (12 / 12) = 523.26.\n# White keys: A S D F G H J K. Black keys: W E T Z U.\nNOTES = [\n    {\"name\": \"C\", \"key\": \"a\", \"semitones\": 0, \"black\": False},\n    {\"name\": \"C#\", \"key\": \"w\", \"semitones\": 1, \"black\": True},\n    {\"name\": \"D\", \"key\": \"s\", \"semitones\": 2, \"black\": False},\n    {\"name\": \"D#\", \"key\": \"e\", \"semitones\": 3, \"black\": True},\n    {\"name\": \"E\", \"key\": \"d\", \"semitones\": 4, \"black\": False},\n    {\"name\": \"F\", \"key\": \"f\", \"semitones\": 5, \"black\": False},\n    {\"name\": \"F#\", \"key\": \"t\", \"semitones\": 6, \"black\": True},\n    {\"name\": \"G\", \"key\": \"g\", \"semitones\": 7, \"black\": False},\n    {\"name\": \"G#\", \"key\": \"z\", \"semitones\": 8, \"black\": True},\n    {\"name\": \"A\", \"key\": \"h\", \"semitones\": 9, \"black\": False},\n    {\"name\": \"A#\", \"key\": \"u\", \"semitones\": 10, \"black\": True},\n    {\"name\": \"B\", \"key\": \"j\", \"semitones\": 11, \"black\": False},\n    {\"name\": \"C\", \"key\": \"k\", \"semitones\": 12, \"black\": False},\n]\n\nWHITE_LEFT = 32\nWHITE_TOP = 150\nWHITE_WIDTH = 72\nWHITE_HEIGHT = 260\nBLACK_WIDTH = 44\nBLACK_HEIGHT = 160\n\n\ndef frequency(semitones):\n    return 261.63 * 2 ** (semitones / 12)\n\n\ndef key_rectangles():\n    # Work out where each key is drawn. Black keys sit on the border\n    # between two white keys, so check them first when clicking.\n    rectangles = {}\n    white_index = 0\n    for note in NOTES:\n        if note[\"black\"]:\n            center = WHITE_LEFT + white_index * WHITE_WIDTH\n            rectangles[note[\"key\"]] = (\n                center - BLACK_WIDTH // 2,\n                WHITE_TOP,\n                BLACK_WIDTH,\n                BLACK_HEIGHT,\n            )\n        else:\n            rectangles[note[\"key\"]] = (\n                WHITE_LEFT + white_index * WHITE_WIDTH,\n                WHITE_TOP,\n                WHITE_WIDTH,\n                WHITE_HEIGHT,\n            )\n            white_index = white_index + 1\n    return rectangles\n\n\ndef note_at(rectangles, x, y):\n    # Black keys overlap white keys, so test black keys first.\n    for note in NOTES:\n        if note[\"black\"]:\n            rect = rectangles[note[\"key\"]]\n            if rect[0] <= x < rect[0] + rect[2] and rect[1] <= y < rect[1] + rect[3]:\n                return note[\"key\"]\n    for note in NOTES:\n        if not note[\"black\"]:\n            rect = rectangles[note[\"key\"]]\n            if rect[0] <= x < rect[0] + rect[2] and rect[1] <= y < rect[1] + rect[3]:\n                return note[\"key\"]\n    return None\n\n\ndef make_tone(semitones, channels):\n    # Build a short sine-wave tone as 16-bit samples. The volume fades\n    # out over time (the envelope) so the note sounds like a piano key\n    # instead of stopping with a click.\n    samples = array.array(\"h\")\n    total = int(SAMPLE_RATE * TONE_SECONDS)\n    freq = frequency(semitones)\n    for index in range(total):\n        time = index / SAMPLE_RATE\n        envelope = math.exp(-3 * time)\n        value = math.sin(2 * math.pi * freq * time)\n        value = value + 0.3 * math.sin(2 * math.pi * freq * 2 * time)\n        sample = int(32767 * VOLUME * envelope * value / 1.3)\n        for channel in range(channels):\n            samples.append(sample)\n    return pygame.mixer.Sound(buffer=samples.tobytes())\n\n\ndef build_sounds():\n    # Browsers may block audio until the student clicks or presses a key,\n    # and some devices have no sound output. If anything goes wrong, the\n    # piano still draws and highlights keys; it just stays silent.\n    try:\n        pygame.mixer.pre_init(SAMPLE_RATE, -16, 1, 512)\n        pygame.init()\n        info = pygame.mixer.get_init()\n        if info is None:\n            return {}, False\n        channels = info[2]\n        sounds = {}\n        for note in NOTES:\n            sounds[note[\"key\"]] = make_tone(note[\"semitones\"], channels)\n        return sounds, True\n    except Exception:\n        return {}, False\n\n\ndef draw_centered(screen, font, message, center_x, y, color):\n    image = font.render(message, True, color)\n    screen.blit(image, (center_x - image.get_width() // 2, y))\n\n\nasync def main():\n    sounds, sound_on = build_sounds()\n    if not pygame.get_init():\n        pygame.init()\n    screen = pygame.display.set_mode((WIDTH, HEIGHT))\n    title_font = pygame.font.Font(None, 44)\n    font = pygame.font.Font(None, 26)\n    small_font = pygame.font.Font(None, 22)\n    rectangles = key_rectangles()\n    active_until = {}\n    last_note = \"Click a key, or press A W S E D F T G Z H U J K\"\n\n    while True:\n        now = pygame.time.get_ticks()\n        for event in pygame.event.get():\n            if event.type == pygame.QUIT:\n                return\n            pressed_key = None\n            if event.type == pygame.KEYDOWN:\n                pressed_key = pygame.key.name(event.key)\n            if event.type == pygame.MOUSEBUTTONDOWN:\n                pressed_key = note_at(rectangles, event.pos[0], event.pos[1])\n            if pressed_key in rectangles:\n                active_until[pressed_key] = now + 350\n                for note in NOTES:\n                    if note[\"key\"] == pressed_key:\n                        last_note = note[\"name\"] + \"  (\" + pressed_key.upper() + \")\"\n                if pressed_key in sounds:\n                    try:\n                        sounds[pressed_key].play()\n                    except Exception:\n                        sound_on = False\n\n        screen.fill(\"#101827\")\n        draw_centered(screen, title_font, \"Piano\", WIDTH // 2, 36, \"white\")\n        draw_centered(screen, font, last_note, WIDTH // 2, 92, \"#e2e8f0\")\n        if sound_on:\n            status = \"Sound on. White keys A S D F G H J K, black keys W E T Z U.\"\n        else:\n            status = \"Sound is off in this browser, but the keys still light up.\"\n        draw_centered(screen, small_font, status, WIDTH // 2, 428, \"#94a3b8\")\n\n        # Draw white keys first, then black keys on top of them.\n        for note in NOTES:\n            if note[\"black\"]:\n                continue\n            rect = rectangles[note[\"key\"]]\n            if active_until.get(note[\"key\"], 0) > now:\n                color = HIGHLIGHT\n            else:\n                color = \"white\"\n            pygame.draw.rect(screen, color, rect)\n            pygame.draw.rect(screen, \"#334155\", rect, 2)\n            draw_centered(\n                screen, font, note[\"name\"], rect[0] + rect[2] // 2,\n                rect[1] + rect[3] - 64, \"#0f172a\",\n            )\n            draw_centered(\n                screen, small_font, note[\"key\"].upper(), rect[0] + rect[2] // 2,\n                rect[1] + rect[3] - 34, \"#64748b\",\n            )\n        for note in NOTES:\n            if not note[\"black\"]:\n                continue\n            rect = rectangles[note[\"key\"]]\n            if active_until.get(note[\"key\"], 0) > now:\n                color = HIGHLIGHT\n            else:\n                color = \"#0f172a\"\n            pygame.draw.rect(screen, color, rect)\n            pygame.draw.rect(screen, \"#334155\", rect, 2)\n            draw_centered(\n                screen, small_font, note[\"name\"], rect[0] + rect[2] // 2,\n                rect[1] + rect[3] - 56, \"white\",\n            )\n            draw_centered(\n                screen, small_font, note[\"key\"].upper(), rect[0] + rect[2] // 2,\n                rect[1] + rect[3] - 30, \"#cbd5e1\",\n            )\n\n        pygame.display.flip()\n        await asyncio.sleep(1 / 60)\n\n\nif __name__ == \"__main__\":\n    await main()\n", "README.md": "# Piano\nA playable one-octave piano, adapted for Python Lab from a desktop example that used Flet for the window and numpy to build tones. This version draws with Pygame Community Edition and builds each tone with Python's standard library, so nothing needs to be installed.\n\n## Play\nSelect main.py and press Run. Click or tap the piano keys, or click the game and play with your keyboard: white keys **A S D F G H J K**, black keys **W E T Z U**. The key you play lights up teal. Use Stop or Close game to return to your code. Your work saves like other Python Lab projects.\n\nSound note: browsers can block audio until you click or press a key, and some devices stay silent. If that happens the piano still works and the keys still light up; the message under the keys tells you sound is off.\n\n## 1. Notes as data\nFind the NOTES list. Each note is a dictionary with a name, a computer key, semitones above C4, and whether it is a black key. Predict which key plays F# before you run. Why are there 13 notes but only 8 white keys?\n\n## 2. Frequency math\nFind frequency(). A note 12 semitones higher has double the frequency. Predict the frequency of the last C, then check with print(frequency(12)). Change 261.63 to 220 and predict how the whole piano changes before you test.\n\n## 3. Drawing and clicking\nFind key_rectangles() and note_at(). Black keys are drawn after white keys and tested first when you click, because they overlap. Change HIGHLIGHT to another color. Predict what breaks if white keys were tested first, then try it and click a black key.\n\n## 4. Making a tone\nFind make_tone(). It builds a sine wave sample by sample; the envelope fades the volume so the note does not click when it stops. Try TONE_SECONDS = 1.5 and VOLUME = 0.2. Explain why build_sounds() catches errors instead of letting the program crash.\n\n## Challenge: play a song\nWrite down the keys for \"Mary Had a Little Lamb\": D S A S D D D. Play it, then find the keys for a song you know and add the sequence as a comment at the top of main.py for the next student.\n\n## How it runs\nPython Lab loads real Pygame Community Edition for you. Leave Run mode on Auto, or select Pygame. Keep await asyncio.sleep(1 / 60) inside the loop so the browser can draw and read keys. Debug Trace does not replay games; use Run and print() for debugging. Runtime errors appear in the Terminal.\n\nTo run this example on a desktop with Python and pygame-ce installed, replace the final await main() with asyncio.run(main()). Existing saved projects keep their original code.\n"}},
  "hello-world": {
    "title": "Hello, Python!",
    "description": "Variables, input, simple strings, and output.",
    "files": {
      "main.py": "# Change the greeting and try your own name.\nname = input(\"What is your name? \")\nprint(\"Hello, \" + name + \"!\")\n",
      "README.md": "# Hello, Python!\nRun main.py. Change the greeting, add a second question, and print both answers.\n"
    }
  },
  "loops-lists": {
    "title": "Loops and Lists",
    "description": "Practice lists, for loops, and accumulating totals.",
    "files": {
      "main.py": "# Predict the output, then run the code.\nscores = [8, 10, 7, 9]\ntotal = 0\nfor score in scores:\n    total = total + score\n    print(\"Added\", score, \"; running total =\", total)\nprint(\"Average =\", round(total / len(scores), 1))\n",
      "README.md": "# Loops and Lists\nSet a breakpoint inside the for loop, then record a trace. Observe how total changes.\nChallenge: find the highest score without using max().\n"
    }
  },
  "functions-tests": {
    "title": "Functions and Tests",
    "description": "Write functions and run pytest with sample tests.",
    "files": {
      "main.py": "def square(number):\n    return number * number\n\n\ndef is_even(number):\n    return number % 2 == 0\n\n\nif __name__ == \"__main__\":\n    print(square(5))\n    print(is_even(6))\n",
      "test_main.py": "from main import square, is_even\n\n\ndef test_square():\n    assert square(4) == 16\n    assert square(-3) == 9\n\n\ndef test_is_even():\n    assert is_even(8)\n    assert not is_even(7)\n",
      "README.md": "# Functions and Tests\nRun main.py, then choose Tests to run test_main.py. Change a function deliberately and look at the failed test.\n"
    }
  }
};
 const tracing={
  'practice-route-tag': {
   title:'Validate a Route Tag',
   folderName:'practice-route-tag',
   description:'Use a Boolean flag to enforce what can follow the first digit.',
   code:"def is_route_tag(tag):\n    if len(tag) < 2 or tag[0] != \"@\" or not tag[1].isalpha():\n        return False\n\n    seen_digit = False\n    for char in tag[2:]:\n        if char.isdigit():\n            # Before updating seen_digit, check for a first digit of 0.\n            seen_digit = True\n        elif char.isalpha():\n            # Use seen_digit to decide whether a letter can still appear.\n            pass\n        else:\n            return False\n\n    return True\n\nprint(is_route_tag(input(\"Route tag: \")))\n",
   task:"A route tag starts with @ and a letter, then can switch from letters to digits. Once digits start, letters may no longer appear. The first digit cannot be 0. Add these two checks to the starter. Predict and test @ab4, @ab40, @ab4c, @ab04, and @ab. Explain why a later zero can pass."
  },
  'practice-points-goal': {
   title:"Points Toward a Goal",
   folderName:"practice-points-goal",
   description:"Update the total only for accepted input.",
   code:"goal = 10\ntotal = 0\nwhile total < goal:\n    points = int(input(\"Points (2 or 4): \"))\n    if points in (2, 4):\n        total = total + points\n    print(\"Total:\", total)\nprint(\"Points past goal:\", total - goal)\n",
   task:"Trace the inputs 4, 3, 4, 2. For each pass record the input, whether it is accepted, and the total after the pass.",
   challenge:"Run the trace sequence. Then test 4, 4, 4. Change the goal to 12 and make a new test. Explain why 3 leaves the total alone."
  },
  'practice-mark-capitals': {
   title:"Mark the Capitals",
   folderName:"practice-mark-capitals",
   description:"Build a string one character at a time.",
   code:"message = \"Go Team!\"\nresult = \"\"\nfor char in message:\n    if char.isupper():\n        result = result + \"[\" + char.lower() + \"]\"\n    else:\n        result = result + char\nprint(result)\n",
   task:"Trace the first four characters: G, o, a space, and T. Record the character, the piece added, and the result so far.",
   challenge:"Run the example. Try Hi, Sam! and a message with zero capital letters. Change brackets to parentheses and predict the new output before running."
  },
  'practice-filter-message': {
   title:"Filter a Message",
   folderName:"practice-filter-message",
   description:"Skip characters while keeping the original text.",
   code:"message = \"X-ray x2!\"\nskip = \"xy\"\nresult = \"\"\nfor char in message:\n    if char.lower() in skip:\n        continue\n    result = result + char\nprint(result)\n",
   task:"Trace X, the dash, and r. Record the original character, the lowercase version, and whether the pass adds anything.",
   challenge:"Run the example. Try MIX, then try an empty message. Rewrite the loop with not in and no continue. Check that the output stays the same."
  },
  'practice-club-code': {
   title:"Validating Input",
   folderName:"practice-club-code",
   description:"Check several rules in a Boolean function.",
   code:"def is_club_code(code):\n    if not 3 <= len(code) <= 6 or code[:1] != \"@\":\n        return False\n    seen_digit = False\n    for char in code[1:]:\n        if char.isdigit():\n            if seen_digit:\n                return False\n            seen_digit = True\n        elif not char.isalpha():\n            return False\n    return True\n\nprint(is_club_code(input(\"Club code: \")))\n",
   task:"Trace @a2b and @a22. Start with the length and prefix checks, then track each character and seen_digit.",
   challenge:"Test @ab, @a2b, @a22, @a!, @a, @abcdef, and ab2. Then change the rule so a digit is required and retest @ab and @a2b."
  },
  'practice-supply-lookup': {
   title:"Dictionary Lookups",
   folderName:"practice-supply-lookup",
   description:"Look up a value by its key.",
   code:"supplies = {\"pencil\": 12, \"marker\": 5, \"ruler\": 3}\nitem = input(\"Supply: \").lower()\nif item in supplies:\n    print(\"In stock:\", supplies[item])\nelse:\n    print(\"Item not found\")\n",
   task:"Trace MARKER and glue. Record the normalized key, whether it exists, and what prints.",
   challenge:"Test pencil, MARKER, and glue. Add eraser with a count of 0. Explain why eraser should report 0 and an unknown item should report Item not found."
  },
  'trace-while-loops': {
   title:'Trace a While Loop',
   folderName:'trace-while-loops',
   description:'Track the condition, output, and next value in a countdown.',
   code:'number = 3\nwhile number > 0:\n    print(number)\n    number = number - 1\n',
   task:'Record the number, whether the condition is true, what prints, and the next number. Include the final check.'
  },
  'trace-for-loops': {
   title:'Trace a For Loop',
   folderName:'trace-for-loops',
   description:'Watch the loop variable and running total change.',
   code:'total = 0\nfor number in range(1, 6, 2):\n    total = total + number\nprint(total)\n',
   task:'Write down the values from range(). Record the total before and after each addition.'
  },
  'trace-break-continue': {
   title:'Trace Break and Continue',
   folderName:'trace-break-continue',
   description:'Compare skipping a pass with stopping a loop.',
   code:'for i in range(5):\n    if i == 2:\n        continue\n    print(i)\nprint("Done")\n',
   task:'Trace continue first. Then change continue to break, predict what will print, and record a new trace.'
  },
  'trace-nested-loops': {
   title:'Trace Nested Loops',
   folderName:'trace-nested-loops',
   description:'Track each row and column in the order they print.',
   code:'for row in range(2):\n    for column in range(3):\n        print(row, column)\n',
   task:'Record the pairs in print order. Watch when column starts over.'
  },
  "trace-boss-battle": {
   title:"Boss Battle",
   folderName:"trace-boss-battle",
   description:"How many hits will the boss take? What is its final health?",
   code:"health = 10\nwhile health > 0:\n    health = health - 3\n    print(health)\n",
   task:"How many hits will the boss take? What is its final health?",
   challenge:"Change the damage from 3 to 4. Predict and test how many hits it takes."
  },
  "trace-track-countdown": {
   title:"Track Countdown",
   folderName:"trace-track-countdown",
   description:"Which countdown values will print?",
   code:"seconds = 12\nwhile seconds > 0:\n    print(seconds)\n    seconds = seconds - 3\n",
   task:"Which countdown values will print?",
   challenge:"Change the loop so it also prints 0. Predict and test what happens when seconds starts at 0."
  },
  "trace-xp-tracker": {
   title:"XP Tracker",
   folderName:"trace-xp-tracker",
   description:"Predict the running XP total after each round.",
   code:"total_xp = 0\nfor xp in range(10, 41, 10):\n    total_xp = total_xp + xp\n    print(total_xp)\n",
   task:"Predict the running XP total after each round.",
   challenge:"Change the range so there is a fifth round worth 50 XP. Predict and test the new final total."
  },
  "trace-beat-counter": {
   title:"Beat Counter",
   folderName:"trace-beat-counter",
   description:"Which beat numbers will print?",
   code:"for beat in range(1, 9):\n    print(beat)\n",
   task:"Which beat numbers will print?",
   challenge:"Change the range so it prints only beats 2, 4, 6, and 8."
  },
  "trace-loot-scanner": {
   title:"Loot Scanner",
   folderName:"trace-loot-scanner",
   description:"Which items are collected? What is skipped, and what ends the search?",
   code:"loot = [\"coins\", \"broken sword\", \"potion\", \"legendary shield\", \"gem\"]\nfor item in loot:\n    if item == \"broken sword\":\n        continue\n    if item == \"legendary shield\":\n        break\n    print(\"Collected:\", item)\n",
   task:"Which items are collected? What is skipped, and what ends the search?",
   challenge:"Move the legendary shield before the potion. Predict and test which items are collected now."
  },
  "trace-playlist-preview": {
   title:"Playlist Preview",
   folderName:"trace-playlist-preview",
   description:"Which tracks play? Where does the preview stop?",
   code:"playlist = [\"Opening Beat\", \"skip\", \"Bass Drop\", \"end\", \"Encore\"]\nfor track in playlist:\n    if track == \"skip\":\n        continue\n    if track == \"end\":\n        break\n    print(\"Playing:\", track)\n",
   task:"Which tracks play? Where does the preview stop?",
   challenge:"Move end to the last spot. Predict and test which tracks play now."
  },
  "trace-enemy-waves": {
   title:"Enemy Waves",
   folderName:"trace-enemy-waves",
   description:"How many enemies spawn? When does the enemy number restart?",
   code:"for wave in range(1, 3):\n    for enemy in range(1, 4):\n        print(\"Wave\", wave, \"Enemy\", enemy)\n",
   task:"How many enemies spawn? When does the enemy number restart?",
   challenge:"Change the inner loop to spawn four enemies per wave. Predict and test the new total."
  },
  "trace-drum-machine": {
   title:"Drum Machine",
   folderName:"trace-drum-machine",
   description:"How many beats print? When does the beat number restart?",
   code:"for measure in range(1, 3):\n    for beat in range(1, 5):\n        print(\"Measure\", measure, \"Beat\", beat)\n",
   task:"How many beats print? When does the beat number restart?",
   challenge:"Change the inner loop to print three beats per measure. Predict and test the new total."
  }
 };
 function tracingStarter(id){
  if(!Object.hasOwn(tracing,id))return null;
  const {title,folderName,description,code,task,challenge}=tracing[id];
  const directions=[
   '# '+title,
   ...(id.startsWith('trace-')?['![Loop steps for '+title+'](assets/loop-guides/'+id+'.png)']:[]),
   'Predict the output in your student notes before you run the code.',
   task,
   'Select main.py and click Run to see the output.',
   'To trace, choose Debug → Record Trace, then use Next to step through the code.',
   'Compare the trace with your prediction. Record the actual output in your notes.',
   ...(challenge?['Change and test: '+challenge]:[])
  ].join('\n\n');
  return {id,title,folderName,description,entryFile:'main.py',files:{'main.py':code,'README.md':directions+'\n'}};
 }

 const difficultyFor=id=>id==='hello-world'?'Beginner':id.startsWith('practice-')?'Challenge':id==='snake'||id.includes('nested')||id.includes('break')?'Intermediate':'Beginner';
 const groups=[{id:"start",title:"Getting Started"},{id:"skills",title:"Python Skills"},{id:"loops",title:"Loops & Tracing"},{id:"challenges",title:"Practice Challenges"},{id:"pgzero",title:"Pygame Zero Lessons"}];
 function categoryFor(id){
  if(id==="hello-world")return "start";
  if(id.startsWith("pgzero-"))return "pgzero";
  if(["loops-lists","functions-tests","practice-mark-capitals","practice-filter-message","practice-supply-lookup"].includes(id))return "skills";
  if(id.startsWith("trace-"))return "loops";
  return "challenges";
 }
 function catalog(){
  const originals=Object.keys(legacy).map(id=>({
   id,title:legacy[id].title,description:legacy[id].description,category:categoryFor(id),difficulty:difficultyFor(id),
   filename:'main.py',folderName:id,entryFile:'main.py'
  }));
  const traces=Object.keys(tracing).map(id=>({
   id,title:tracing[id].title,description:tracing[id].description,category:categoryFor(id),difficulty:difficultyFor(id),
   filename:'main.py',folderName:id,entryFile:'main.py'
  }));
  return [...originals,...traces];
 }
 const privateAssessments={
  'python-skills-pong-v5':{
   id:'python-skills-pong-v5',title:'Pong Scoreboard Challenge',folderName:'python-skills-pong-v5',entryFile:'main.py',
   files:{
    'README.md':`![Pong arcade scoreboard](assets/assessment/pong-banner.svg)
# Pong Scoreboard
## Your mission
You are building the scoreboard logic for a simple Pong game. The player completes three rounds, and your program must ask for each round's score, calculate the total, and assign a player rank based on that total.

The starter code already asks for the player's name and creates the \`total\` variable. **Your job is to write the loop, update the total, make the ranking decision, and display the result.**

## What you will build
1. Use a \`for\` loop to ask for **three whole-number scores**.
2. Add each score to \`total\`.
3. Use \`if\`, \`elif\`, and \`else\` to set \`rank\`.
4. Print the player's name, total score, and rank.

## Rules for the rank
- **Champion:** 20 or more points
- **Competitor:** 10–19 points
- **Rookie:** fewer than 10 points

## Grading checklist — 12 points
- **Loop (3):** Collects exactly three scores.
- **Conditionals (3):** Assigns the correct rank.
- **Running total (2):** Adds scores correctly.
- **Input and output (2):** Shows the player's name, total, and rank.
- **Correct execution (2):** Runs successfully and produces the expected results.

## Optional self-check (all values are points)
- **3, 4, 2** → 9 → Rookie
- **5, 5, 5** → 15 → Competitor
- **8, 7, 5** → 20 → Champion

## Turn in your work
1. Download your completed \`main.py\` file.
2. Upload it to the assessment Google Form.
3. Paste your complete Python code into the form.
`,
    'main.py':`# Pong Scoreboard
# Read README.md before starting.

player = input("Player name: ").strip()
total = 0

# TODO 1: Write a for loop to ask for 3 round scores.
# TODO 2: Add each score to total.

# TODO 3: Write if, elif, and else to set rank.

# TODO 4: Print player, total, and rank.
`
   }
  },
  'python-skills-music-v6':{
   id:'python-skills-music-v6',title:'Music Listening Tracker Challenge',folderName:'python-skills-music-v6',entryFile:'main.py',
   files:{
    'README.md':`![Music headphones and equalizer](assets/assessment/music-banner.svg)
# Music Listening Tracker
## Your mission
You are building a music listening tracker. The listener completes three sessions, and your program must ask how many minutes each session lasted, calculate the total listening time, and assign a listening level based on that total.

The starter code already asks for the listener's name and creates the \`total\` variable. **Your job is to write the loop, update the total, make the classification decision, and display the result.** All times are **whole minutes**, not hours or seconds.

## What you will build
1. Use a \`for\` loop to ask for **three whole-number listening times in minutes**.
2. Add each session's **minutes** to \`total\` (total minutes).
3. Use \`if\`, \`elif\`, and \`else\` to set \`level\`.
4. Print the listener's name, total minutes, and level.

## Rules for the level
- **Superfan:** 60 or more minutes
- **Regular:** 30–59 minutes
- **Casual:** fewer than 30 minutes

## Grading checklist — 12 points
- **Loop (3):** Collects exactly three listening times.
- **Conditionals (3):** Assigns the correct level.
- **Running total (2):** Adds minutes correctly.
- **Input and output (2):** Shows the listener's name, total, and level.
- **Correct execution (2):** Runs successfully and produces the expected results.

## Optional self-check
- **5, 10, 10** → 25 → Casual
- **10, 15, 15** → 40 → Regular
- **20, 20, 20** → 60 → Superfan

## Turn in your work
1. Download your completed \`main.py\` file.
2. Upload it to the assessment Google Form.
3. Paste your complete Python code into the form.
`,
    'main.py':`# Music Listening Tracker
# Read README.md before starting.

listener = input("Listener name: ").strip()
total = 0

# TODO 1: Write a for loop to ask for 3 listening times in minutes.
# TODO 2: Add each session's minutes to total.

# TODO 3: Write if, elif, and else to set level.

# TODO 4: Print listener, total, and level.
`
   }
  }
 };

 // Read-only classroom examples: students predict in Google Docs, then run and compare.
 Object.assign(legacy,{
  'strings-loop-trace':{
   title:'Strings and For Loops — Trace Check',
   description:'Working SCHOOL example for checking a completed character-loop trace.',
   files:{
    'README.md':`# Strings and For Loops — Check Your Trace

## Purpose
Use this working example to **check a trace you already completed** in your student activity. This is not another assignment.

## Before running
1. Open your **Lesson 4** student-activity tab.
2. Trace each pass of the loop using the word \`SCHOOL\`.
3. Predict the final value of \`result\` without running the program.

## Check your prediction
1. Open \`main.py\` beside this README.
2. Select **Debug → Record Trace** to record the program's execution.
3. Use **Next** to move through the trace one step at a time. Watch how \`letter\` and \`result\` change after each loop pass.
4. Compare the variable values with each row of your trace table in the student activity.
5. Select **Run** to check the final output.
6. If your trace differs, correct the first mismatch in your notes.

## Optional exploration
Change \`word\` to \`"game"\` and predict again before running.

## Remember
- \`for letter in word\` visits one character at a time.
- \`result = result + letter\` builds a new string.
- Python Lab is for self-checking. Complete your official CodeHS and CS50P work separately.
`,
    'main.py':`# Lesson 4 — Strings and For Loops
# Complete your trace in the student activity BEFORE clicking Run.
word = "SCHOOL"
result = ""

for letter in word:
    result = result + letter

print(result)
`
   }
  },
  'strings-membership-trace':{
   title:'The in Keyword — Trace Check',
   description:'Working team vowel-filter example for checking a completed membership trace.',
   files:{
    'README.md':`# The in Keyword — Check Your Trace

## Purpose
Use this working example to **check a trace you already completed** in your student activity. This is not another assignment.

## Before running
1. Open your **Lesson 5** student-activity tab.
2. Trace each character in \`team\`.
3. Predict whether it is a vowel and the value of \`result\` after each pass.
4. Predict the final output before running.

## Check your prediction
1. Open \`main.py\` beside this README.
2. Select **Debug → Record Trace** to record the program's execution.
3. Use **Next** to step through the trace. Watch \`letter\` and \`result\` change; notice when a vowel is skipped.
4. Compare each loop pass with your trace table, including the vowel decision and the value of \`result\`.
5. Select **Run** to confirm the final output.
6. Correct the first mismatch in your notes and explain why that character was kept or skipped.

## Optional exploration
Change \`word\` to \`"Music!"\` and predict again. Notice that the exclamation mark remains.

## Remember
- \`in\` checks whether a character is present.
- \`not in\` checks whether it is absent.
- Uppercase and lowercase letters are different.
- \`result = result + letter\` uses familiar assignment, not a compound operator.
- Python Lab is for self-checking; complete \`twttr.py\` in CS50 Codespaces.
`,
    'main.py':`# Lesson 5 — The in Keyword
# Complete your trace in the student activity BEFORE clicking Run.
word = "team"
result = ""

for letter in word:
    if letter not in "aeiouAEIOU":
        result = result + letter

print(result)
`
   }
  }
 });

 // Exception handling demonstration: complete code and trace-first directions.
 Object.assign(legacy,{
  'exceptions-trace':{
   title:'Exceptions — Trace and Check',
   description:'Explore ValueError and ZeroDivisionError with complete working examples.',
   files:{
    'README.md':`# Exceptions — Check Your Trace

## Your goal
Watch what happens when Python encounters an error and how a matching \`except\` block handles it. This is a self-check, not an extra assignment.

## Before running
1. Open your Exceptions student activity.
2. Predict what happens when the first input is \`abc\`.
3. Predict what happens when the first input is \`5\`.

## Record and inspect a trace
1. Open \`main.py\` beside this formatted README.
2. Select **Debug → Record Trace**.
3. Use **Next** to move through execution one step at a time.
4. Watch \`text\`, \`number\`, and the path through \`try\` and \`except\`.
5. Compare what you see with your activity's trace table. Correct the first mismatch.
6. Select **Run** to confirm the output.

## Explore two error types
The code uses the same \`try\` / \`except\` pattern for a number conversion and for division by zero. Notice which named exception is handled in each case.

## Optional exploration
Change \`text\` from \`"abc"\` to \`"5"\`, or change \`divisor\` from \`0\` to \`2\`. Predict before recording another trace.

## Remember
- \`ValueError\`: conversion fails for invalid text.
- \`ZeroDivisionError\`: a number is divided by zero.
- \`except\` runs only when the matching exception occurs.
- Your official CS50P Fuel Gauge work belongs in Codespaces.
`,
    'main.py':`# Exceptions — working examples
# Predict first. Then use Debug > Record Trace and Next.
text = "abc"

try:
    number = int(text)
    print("Number:", number)
except ValueError:
    print("Please enter a whole number.")

numerator = 10
divisor = 0

try:
    answer = numerator / divisor
    print("Answer:", answer)
except ZeroDivisionError:
    print("Cannot divide by zero.")
`
   }
  }
 });
 function get(id){
  if(id==='python-skills-pong')id='python-skills-pong-v5';
  if(id==='python-skills-pong-v4')id='python-skills-pong-v5';
  if(id==='python-skills-pong-v3')id='python-skills-pong-v4';
  if(id==='python-skills-pong-v2')id='python-skills-pong-v3';
  if(id==='python-skills-music')id='python-skills-music-v6';
  if(id==='python-skills-music-v5')id='python-skills-music-v6';
  if(id==='python-skills-music-v3')id='python-skills-music-v5';
  if(id==='python-skills-music-v4')id='python-skills-music-v5';
  if(id==='python-skills-music-v2')id='python-skills-music-v3';
  if(Object.hasOwn(privateAssessments,id))return JSON.parse(JSON.stringify(privateAssessments[id]));
  const trace=tracingStarter(id);
  if(trace)return trace;
  const item=legacy[id];
  return item?{id,folderName:id,entryFile:'main.py',...JSON.parse(JSON.stringify(item))}:null;
 }
 function show(){
  render();
  const dialog=$('templatesDialog');
  if(dialog?.showModal&&!dialog.open)dialog.showModal();
 }
 function assignmentUrl(id){
  if(!get(id))throw Error('Unknown starter project');
  const url=new URL(window.location.href);
  url.search='';url.hash='';
  url.searchParams.set('starter',id);
  url.searchParams.set('assignment',Math.random().toString(36).slice(2,12));
  return url.toString();
 }
 async function copyLink(item,button){
  const link=assignmentUrl(item.id);
  try{
   if(typeof navigator!=='undefined'&&navigator.clipboard?.writeText){
    await navigator.clipboard.writeText(link);
    button.textContent='Copied for Canvas';
    return;
   }
  }catch{}
  const result=prompt('Copy this starter link into Canvas:',link);
  if(result!==null)button.textContent='Link available';
 }
 function render(){
  const host=$('templateGallery');if(!host)return;
  host.textContent='';
  const q=String($('templateSearch')?.value||'').trim().toLowerCase();
  const all=catalog();
  const category=$('templateCategory')?.value||'all';
  const found=all.filter(item=>(category==='all'||item.category===category)&&(!q||
   [item.title,item.description,item.filename,groups.find(g=>g.id===item.category)?.title||''].some(value=>value.toLowerCase().includes(q))));
  const count=$('templateCount');
  if(count)count.textContent='Showing '+found.length+' of '+all.length+' templates';
  if(!found.length){
   const p=document.createElement('p');
   p.className='analysis-empty';
   p.textContent='No matching templates. Try a different search.';
   host.append(p);return;
  }
  let previousCategory='';
  const ordered=groups.flatMap(group=>found.filter(item=>item.category===group.id));
  for(const item of ordered){
   if(item.category!==previousCategory){
    const heading=document.createElement('h4');heading.className='template-group-heading';
    heading.textContent=groups.find(group=>group.id===item.category)?.title||'More Templates';
    host.append(heading);previousCategory=item.category;
   }
   const card=document.createElement('div');card.className='template-option';
   const start=document.createElement('button');start.className='template-choice';
   const label=document.createElement('strong');label.textContent=item.title;
   const level=document.createElement('span');level.className='template-level';level.textContent=item.difficulty+' · '+(item.id.startsWith('trace-')?'Predict & trace':item.id.startsWith('practice-')?'Practice challenge':'Explore an example');
   const filename=document.createElement('span');filename.className='template-filename';
   filename.textContent=item.folderName+'/main.py';
   const description=document.createElement('span');description.textContent=item.description;
   start.append(label,level,description,filename);
   start.title='Open '+item.title+' as a new saved project';
   start.onclick=async()=>{
    if(start.disabled)return;
    start.disabled=true;
    try{
     const installed=await install?.(get(item.id));
     if(installed)$('templatesDialog')?.close?.();
    }catch(error){console.error('Template could not be opened',error);}
    finally{start.disabled=false;}
   };
   const actions=document.createElement('div');actions.className='template-card-actions';
   const share=document.createElement('button');share.className='template-link';
   share.textContent='Copy starter link';
   share.title='Share this starter project in Canvas';
   share.onclick=()=>copyLink(item,share);
   actions.append(share);
   card.append(start,actions);host.append(card);
  }
 }
 function attach(callback){install=callback;render();}
 $('templateBtn')?.addEventListener('click',show);
 $('templateClose')?.addEventListener('click',()=>$('templatesDialog')?.close?.());
 $('templateSearch')?.addEventListener('input',render);
 $('templateCategory')?.addEventListener('change',render);
 window.pythonLabTemplates={attach,show,get,assignmentUrl,render,catalog};
})();
