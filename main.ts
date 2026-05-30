info.onCountdownEnd(function () {
    let tourist: Sprite = null
    game.gameOver(true)
    tourist.y = randint(15, 115)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeLifeBy(-1)
    animation.runImageAnimation(
    mamaDino,
    [img`
        5 
        `],
    100,
    true
    )
    pause(100)
})
let babyDino: Sprite = null
let mamaDino: Sprite = null
scene.setBackgroundImage(sprites.background.cityscape2)
mamaDino = sprites.create(assets.image`Mama`, SpriteKind.Player)
controller.moveOnlyOnscreenWithArrows(mamaDino, controller.Speeds.Fast)
scroller.scrollBackgroundWithSpeed(-50, 0)
info.startCountdown(15)
forever(function () {
    babyDino = sprites.createProjectileFromSide(assets.image`Baby`, -90, 0)
    babyDino.y = randint(15, 115)
    pause(1000)
})
