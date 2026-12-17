// 3. Shoot Laser on A Button
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    laser = sprites.createProjectileFromSprite(img`
        . 9 1 9 . 
        . 9 1 9 . 
        . 9 1 9 . 
        . 9 1 9 . 
        . 2 2 2 . 
        `, player2, 0, -140)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.InBackground)
})
// 5. Laser hits Asteroid (+10 points + explosion!)
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (proj, enemy) {
    sprites.destroy(proj)
    sprites.destroy(enemy, effects.fire, 150)
    info.changeScoreBy(10)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
})
// 6. Asteroid hits Player (-1 life + screen shake!)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (p, enemy) {
    sprites.destroy(enemy, effects.disintegrate, 200)
    scene.cameraShake(6, 300)
    info.changeLifeBy(-1)
    music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.InBackground)
})
let asteroid: Sprite = null
let laser: Sprite = null
let player2: Sprite = null
// 1. Setup Player & Controls
// Deep space black
scene.setBackgroundColor(15)
effects.starField.startScreenEffect()
player2 = sprites.create(img`
    . . . . . . . 1 . . . . . . . . 
    . . . . . . 1 9 1 . . . . . . . 
    . . . . . 1 9 1 9 1 . . . . . . 
    . . . . 1 9 1 1 1 9 1 . . . . . 
    . . . 1 9 9 9 9 9 9 9 1 . . . . 
    . . 1 9 9 9 1 1 1 9 9 9 1 . . . 
    . . 1 1 9 9 9 9 9 9 9 1 1 . . . 
    . 2 2 1 1 9 9 9 9 9 1 1 2 2 . . 
    . 2 4 2 . 1 9 9 9 1 . 2 4 2 . . 
    . . 4 . . . 2 4 2 . . . 4 . . . 
    `, SpriteKind.Player)
player2.setPosition(80, 100)
player2.setStayInScreen(true)
controller.moveSprite(player2, 110, 110)
// 2. Game Stats
info.setScore(0)
info.setLife(3)
let speed = 60
// 4. Spawn Asteroids (gets faster over time!)
game.onUpdateInterval(650, function () {
    speed = Math.min(140, speed + 2)
    asteroid = sprites.create(img`
        . . c c c c . . 
        . c b b c c c . 
        c b b b b c c c 
        c b c c b b b c 
        c c c c b b b c 
        . c c b b c c . 
        . . c c c c . . 
        `, SpriteKind.Enemy)
    asteroid.setPosition(randint(10, 150), 0)
    asteroid.setVelocity(randint(-20, 20), speed)
    asteroid.setFlag(SpriteFlag.AutoDestroy, true)
})
