var canvas = document.getElementById("cas");
var ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
var bigbooms = [];

var fireworkSound = new Audio('nmba.mp3');

function initAnimate() {
    lastTime = new Date();
    setTimeout(function () {
        startTime = new Date().getTime();
        fadeIn = true;
    }, 3000);
    animate();
}

var lastTime;

function animate() {
    ctx.save();
    ctx.fillStyle = "rgba(0,5,24,0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    var newTime = new Date();
    if (newTime - lastTime > 1000 + (window.innerHeight - 767) / 2) {
        var random = Math.random() * 100 > 33 ? true : false;
        var x = getRandom(canvas.width / 5, canvas.width * 4 / 5);
        var y = getRandom(50, 200);
        if (random) {
            var bigboom = new Boom(getRandom(canvas.width / 3, canvas.width * 2 / 3), 2, "#FFF", {
                x: x,
                y: y
            });
            bigbooms.push(bigboom);
        } else {
            var bigboom = new Boom(getRandom(canvas.width / 3, canvas.width * 2 / 3), 2, "#FFF", {
                x: canvas.width / 2,
                y: 200
            });
            bigbooms.push(bigboom);
        }
        lastTime = newTime;
    }

    for (var i = bigbooms.length - 1; i >= 0; i--) {
        var boom = bigbooms[i];
        if (!boom.dead) {
            boom._move();
            boom._drawLight();
        } else {
            for (var j = boom.booms.length - 1; j >= 0; j--) {
                var frag = boom.booms[j];
                if (!frag.dead) {
                    frag.moveTo();
                } else {
                    boom.booms.splice(j, 1);
                }
            }

            if (boom.booms.length === 0) {
                bigbooms.splice(i, 1);
            }
        }
    }

    requestAnimationFrame(animate);
}

function getRandom(min, max) {
    return Math.random() * (max - min) + min;
}

var Boom = function (x, r, c, boomArea) {
    this.booms = [];
    this.x = x;
    this.y = canvas.height + r;
    this.r = r;
    this.c = c;
    this.boomArea = boomArea;
    this.theta = 0;
    this.dead = false;
    this.ba = parseInt(getRandom(80, 200));
};

Boom.prototype = {
    _paint: function () {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI);
        ctx.fillStyle = this.c;
        ctx.fill();
        ctx.restore();
    },

    _move: function () {
        var dx = this.boomArea.x - this.x,
            dy = this.boomArea.y - this.y;

        this.x = this.x + dx * 0.01;
        this.y = this.y + dy * 0.01;

        if (Math.abs(dx) <= this.ba && Math.abs(dy) <= this.ba) {
            this._boom();
            this.dead = true;
        } else {
            this._paint();
        }
    },

    _drawLight: function () {
        ctx.save();
        ctx.fillStyle = "rgba(255,228,150,0.3)";
        ctx.beginPath();
        ctx.arc(
            this.x, this.y,
            this.r + 3 * Math.random() + 1,
            0, 2 * Math.PI
        );
        ctx.fill();
        ctx.restore();
    },

    _boom: function () {
        try {
            fireworkSound.play();
        } catch (e) {
            // Ignore audio errors
        }

        var fragNum = getRandom(30, 200),
            fanwei = parseInt(getRandom(300, 400));

        for (var i = 0; i < fragNum; i++) {
            var color = {
                    a: parseInt(getRandom(0, 255)),
                    b: parseInt(getRandom(0, 255)),
                    c: parseInt(getRandom(0, 255))
                },
                a = getRandom(-Math.PI, Math.PI),
                x = getRandom(0, fanwei) * Math.cos(a) + this.x,
                y = getRandom(0, fanwei) * Math.sin(a) + this.y,
                radius = getRandom(0, 2),
                frag = new Frag(this.x, this.y, radius, color, x, y);

            this.booms.push(frag);
        }
    }
};

var Frag = function (x, y, r, color, targetX, targetY) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.color = color;
    this.targetX = targetX;
    this.targetY = targetY;
    this.dead = false;
};

Frag.prototype.moveTo = function () {
    this.x += (this.targetX - this.x) * 0.05;
    this.y += (this.targetY - this.y) * 0.05;

    if (Math.abs(this.targetX - this.x) < 1 && Math.abs(this.targetY - this.y) < 1) {
        this.dead = true;
    }

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgb(' + this.color.a + ', ' + this.color.b + ', ' + this.color.c + ')';
    ctx.fill();
};

initAnimate();

window.onload = function () {
    setTimeout(function () {
        document.querySelector('.button-container').style.display = 'block';
        showText();
    }, 0);
};

function showText() {
    setTimeout(function () {
        typeText(
            'line1',
            '🎆 Năm mới 2026 đến, anh chúc em luôn khỏe mạnh 💪, rạng rỡ 🌷 và tràn đầy năng lượng tích cực để mỉm cười mỗi ngày.',
            70,
            function () {
                setTimeout(function () {
                    typeText(
                        'line2',
                        '😊 Mong rằng niềm vui 🎶, tiếng cười 😂 và hạnh phúc ❤️ sẽ luôn bên em.',
                        70,
                        function () {
                            setTimeout(function () {
                                typeText(
                                    'line3',
                                    '🌸 Chúc cho mọi ước mơ 🌟, dự định 🎯 của em trong năm nay đều nở hoa 🌹, và dù vui hay buồn, em luôn có anh ở bên 💑.',
                                    70,
                                    function () {
                                        setTimeout(function () {
                                            typeText(
                                                'line4',
                                                '🎊🎉 Happy New Year, baby ❤️ 🎉🎊',
                                                70,
                                                function () {}
                                            );
                                        }, 500);
                                    }
                                );
                            }, 500);
                        }
                    );
                }, 500);
            }
        );
    }, 1000);
}

function typeText(elementId, text, speed, callback) {
    let element = document.getElementById(elementId);
    let i = 0;
    element.innerHTML = '';
    let interval = setInterval(function () {
        element.innerHTML += text.charAt(i);
        i++;
        if (i > text.length - 1) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, speed);
}