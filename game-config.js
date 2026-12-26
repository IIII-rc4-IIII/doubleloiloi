window.GameConfig = {
    "player": {
        "baseStats": {
            "health": 100,
            "speed": 200,
            "scale": 0.15
        },
        "physics": {
            "collideWorldBounds": true,
            "width_pct": 0.5,
            "height_pct": 0.2,
            "offset_x_pct": 0.25,
            "offset_y_pct": 0.8
        },
        "bobbing": {
            "moving": { "freq": 100, "amp": 5 },
            "idle": { "freq": 400, "amp": 2 }
        },
        "attacks": {
            "punch": {
                "damage": 10,
                "durationMs": 300,
                "knockback": 0,
                "hitboxSize": 60,
                "sfx": "punch"
            },
            "kick": {
                "damage": 20,
                "durationMs": 500,
                "knockback": 100,
                "hitboxSize": 60,
                "sfx": "kick"
            },
            "throw": {
                "projectile": "spring_roll",
                "durationMs": 500,
                "cooldownMs": 3000,
                "sfx": "throw"
            }
        },
        "projectiles": {
            "spring_roll": {
                "damage": 50,
                "knockback": 100,
                "speed": 400,
                "scale": 0.05,
                "cooldownMs": 3000,
                "hitboxRadiusFactor": 0.15,
                "tracking": {
                    "enabled": true,
                    "turnRate": 1000,
                    "targetType": "closest_enemy"
                }
            }
        },
        "powerups": {
            "soySauce": {
                "speedMultiplier": 1.5,
                "damageMultiplier": 2.0,
                "durationMs": 10000
            },
            "dropChance": 0.5,
            "repairAmount": 20,
            "scale": 0.06,
            "pickupDelayMs": 450
        }
    },
    "level": {
        "waves": {
            "initial": {
                "count": 5,
                "intervalMs": 2500
            },
            "scaling": {
                "countGrowthRate": 1.35,
                "countIncreasePerWave": 3,
                "intervalDecayRate": 0.85,
                "intervalDecreasePerWave": 100,
                "minIntervalMs": 400,
                "maxCount": 150
            },
            "bossFrequency": 5,
            "bossType": "BOSS",
            "bossBaseCount": 1,
            "bossAdditionalPerBossWave": 1
        },
        "enemies": {
            "spawnChance": {
                "A": 1.0,
                "B_base": 0.0,
                "B_increasePerWave": 0.2,
                "B_max": 0.8
            },
            "spawnPool": [
                { "type": "A", "minWave": 1, "baseWeight": 1.0, "weightPerWave": -0.08, "minWeight": 0.25 },
                { "type": "B", "minWave": 2, "baseWeight": 0.25, "weightPerWave": 0.1, "maxWeight": 0.65 },
                { "type": "C", "minWave": 2, "baseWeight": 0.2, "weightPerWave": 0.08, "maxWeight": 0.5 },
                { "type": "D", "minWave": 3, "baseWeight": 0.2, "weightPerWave": 0.07, "maxWeight": 0.45 },
                { "type": "E", "minWave": 4, "baseWeight": 0.12, "weightPerWave": 0.05, "maxWeight": 0.35 }
            ],
            "statScaling": {
                "hpGrowthRate": 1.12,
                "maxHpMultiplier": 4.0,
                "hpRandomVariance": 0.15,
                "speedGrowthRate": 1.05,
                "maxSpeedMultiplier": 1.8,
                "scalePerHpIncrease": 0.35,
                "maxScaleMultiplier": 1.6
            }
        },
        "globals": {
            "restaurantHealth": 100,
            "streetYStart": 410,
            "streetYEnd": 580,
            "worldWidth": 4000,
            "postWaveDelayMs": 3000
        }
    },
    "enemies": {
        "types": {
            "A": {
                "hp": 30,
                "speed": 80,
                "damage": 5,
                "scale": 0.15,
                "killScore": 100,
                "texture": "enemy1"
            },
            "B": {
                "hp": 60,
                "speed": 45,
                "damage": 10,
                "scale": 0.17,
                "killScore": 200,
                "texture": "enemy2"
            },
            "C": {
                "hp": 75,
                "speed": 65,
                "damage": 15,
                "scale": 0.16,
                "killScore": 300,
                "texture": "enemy3"
            },
            "D": {
                "hp": 45,
                "speed": 105,
                "damage": 12,
                "scale": 0.16,
                "killScore": 350,
                "texture": "developer"
            },
            "E": {
                "hp": 150,
                "speed": 38,
                "damage": 20,
                "scale": 0.20,
                "killScore": 600,
                "texture": "bulldozer",
                "grabbable": false,
                "stunMultiplier": 0.5,
                "knockbackMultiplier": 0.5,
                "bobbing": {
                    "moving": { "freq": 55, "amp": 0.8 },
                    "idle": { "freq": 70, "amp": 0.5 }
                },
                "physics": {
                    "collideWorldBounds": true,
                    "width_pct": 0.55,
                    "height_pct": 0.75,
                    "offset_x_pct": 0.225,
                    "offset_y_pct": 0.2
                }
            },
            "BOSS": {
                "hp": 300,
                "speed": 45,
                "damage": 30,
                "scale": 0.26,
                "killScore": 5000,
                "texture": "wrecking_ball",
                "grabbable": false,
                "stunMultiplier": 0.5,
                "knockbackMultiplier": 0.5,
                "bobbing": {
                    "moving": { "freq": 55, "amp": 0.8 },
                    "idle": { "freq": 70, "amp": 0.5 }
                },
                "physics": {
                    "collideWorldBounds": true,
                    "width_pct": 0.55,
                    "height_pct": 0.8,
                    "offset_x_pct": 0.225,
                    "offset_y_pct": 0.15
                }
            }
        },
        "ai": {
            "restaurantAttack": {
                "intervalMs": 2000,
                "range": 50
            },
            "chase": {
                "aggroDurationMs": 0,
                "stunDurationMs": 300
            },
            "knockback": {
                "drag": 100,
                "bounce": 0.5
            },
            "physics": {
                "collideWorldBounds": true,
                "width_pct": 0.25,
                "height_pct": 0.8,
                "offset_x_pct": 0.375,
                "offset_y_pct": 0.2
            },
            "bobbing": {
                "moving": { "freq": 160, "amp": 2 },
                "idle": { "freq": 450, "amp": 1 }
            }
        }
    },
    "server": {
        "port": 8000
    },
    "audio": {
        "music": {
            "enabled": true,
            "volume": 0.45,
            "fadeMs": 600,
            "tracks": {
                "main": {
                    "key": "music_main",
                    "file": "music_main.mp3?v=2",
                    "volume": 0.45
                },
                "boss": {
                    "key": "music_boss",
                    "file": "music_boss.mp3?v=1",
                    "volume": 0.5
                }
            }
        }
    },
    "display": {
        "title": "Double Loi Loi",
        "bgYOffset": 0,
        "debug": false,
        "restaurantHitbox": {
            "assetX": -200,
            "assetY": 500,
            "assetWidth": 80,
            "assetHeight": 160,
            "angle": 0
        }
    },
    "levels": [
        {
            "id": "loiloi",
            "name": "Loi Loi (Outside)",
            "label": "LOI LOI\n(OUTSIDE)",
            "textureKey": "background",
            "backgroundImage": "Street.png?v=3",
            "ruinedTextureKey": "ruined_restaurant",
            "ruinedImage": "ruined_restaurant.png?v=3",
            "restaurantHitbox": {
                "assetX": -200,
                "assetY": 500,
                "assetWidth": 80,
                "assetHeight": 160,
                "angle": 0
            },
            "newspaper": {
                "headline": "LOI LOI RESTAURANT IN RUINS",
                "image": "assets/ruined_restaurant.png?v=3",
                "caption": "Above: The aftermath of the construction crew siege outside Loi Loi.",
                "article": [
                    "MELBOURNE - A dark day for Melbourne's food culture as the beloved Loi Loi restaurant fell to a relentless siege by over-eager construction crews.",
                    "\"It's a Melbourne institution,\" lamented one regular, clutching a spring roll wrapper. \"Where will we get our late-night pho and dumplings now?\"",
                    "Local food lovers have rallied around the block, citing \"extreme savory structural damage\" to a cherished neighborhood landmark.",
                    "Diners across Melbourne have vowed to defend the city's iconic dining strips from the next wave of bulldozers."
                ]
            }
        },
        {
            "id": "loiloi_inside",
            "name": "Loi Loi (Inside)",
            "label": "LOI LOI\n(INSIDE)",
            "textureKey": "background_loiloi_inside",
            "backgroundImage": "LoiLoiInside.png?v=1",
            "ruinedTextureKey": "ruined_loiloi_inside",
            "ruinedImage": "ruined_loiloi_inside.png?v=1",
            "restaurantHitbox": {
                "assetX": -112,
                "assetY": 525,
                "assetWidth": 250,
                "assetHeight": 110,
                "angle": 0
            },
            "newspaper": {
                "headline": "LOI LOI DINING ROOM WRECKED",
                "image": "assets/ruined_loiloi_inside.png?v=1",
                "caption": "Above: Shattered drink fridge, overturned chairs, and spilled pho inside Loi Loi Restaurant.",
                "article": [
                    "MELBOURNE - After charging through the front entrance, a ravenous wave of construction crews rampaged through the Loi Loi dining room.",
                    "\"They smashed straight into the 'Enjoy Ice Cold' drink fridge and sent the soup bowls flying!\" cried a regular still clinging to a green condiment basket.",
                    "Not even the iconic gold wall characters or the specials board were spared as tables and two-hole chairs were flipped across the tiles.",
                    "Loyal regulars have already volunteered to sweep up the broken porcelain and restock the sriracha before tomorrow's lunch rush."
                ]
            }
        },
        {
            "id": "lamlam_outside",
            "name": "Lam Lam (Outside)",
            "label": "LAM LAM\n(OUTSIDE)",
            "textureKey": "background_lamlam_outside",
            "backgroundImage": "LamLamOutside.png?v=3",
            "ruinedTextureKey": "ruined_lamlam_outside",
            "ruinedImage": "ruined_lamlam_outside.png?v=3",
            "restaurantHitbox": {
                "assetX": -212,
                "assetY": 490,
                "assetWidth": 80,
                "assetHeight": 160,
                "angle": 0
            },
            "newspaper": {
                "headline": "LAM LAM STOREFRONT SHATTERED",
                "image": "assets/ruined_lamlam_outside.png?v=3",
                "caption": "Above: Shattered glass and toppled signs outside Lam Lam 2.",
                "article": [
                    "NORTHCOTE - Chaos erupted along High Street outside Lam Lam 2 today as a relentless crew of developers and construction workers stormed the iconic yellow storefront during lunch service.",
                    "\"They didn't even read the 'Now Open For Lunch' banner—they just charged straight through the glass doors!\" wept a local regular.",
                    "Potted plants and steaming noodle bowls were scattered across the footpath in the pandemonium.",
                    "Melbourne food lovers urge the neighborhood to guard its beloved local pho joints at all costs."
                ]
            }
        },
        {
            "id": "lamlam_inside",
            "name": "Lam Lam (Inside)",
            "label": "LAM LAM\n(INSIDE)",
            "textureKey": "background_lamlam_inside",
            "backgroundImage": "LamLamInside.png?v=3",
            "ruinedTextureKey": "ruined_lamlam_inside",
            "ruinedImage": "ruined_lamlam_inside.png?v=3",
            "restaurantHitbox": {
                "assetX": -144,
                "assetY": 535,
                "assetWidth": 260,
                "assetHeight": 110,
                "angle": 0
            },
            "newspaper": {
                "headline": "LAM LAM DINING ROOM TRASHED",
                "image": "assets/ruined_lamlam_inside.png?v=3",
                "caption": "Above: Overturned tables and spilled sriracha inside the Lam Lam dining hall.",
                "article": [
                    "NORTHCOTE - Having breached the front doors, waves of construction crews overran the warm yellow dining hall of Lam Lam right up to the kitchen counter.",
                    "\"They knocked over the sriracha caddies and went straight for the broth pots!\" gasped a stunned diner.",
                    "The famous street-scene wall mural survived intact, though every table in the house was flipped.",
                    "Neighbors rallied outside with mops and fresh herbs, determined to keep Northcote's favorite dining room standing before dinner service."
                ]
            }
        }
    ],
    "ui": {
        "loading": {
            "backgroundImage": "menu_background_loiloi.png",
            "label": "LOADING..."
        },
        "orientationPrompt": "ROTATE TO LANDSCAPE FOR FULLSCREEN",
        "newspaper": {
            "header": "The Daily Pixel",
            "date": "December 10, 2025",
            "headline": "LOI LOI RESTAURANT IN RUINS",
            "image": "assets/ruined_restaurant.png?v=1",
            "caption": "Above: The aftermath of the construction crew siege.",
            "article": [
                "MELBOURNE - A dark day for Melbourne's food culture as the beloved Loi Loi restaurant fell to a relentless siege by over-eager construction crews.",
                "\"It's a Melbourne institution,\" lamented one regular, clutching a spring roll wrapper. \"Where will we get our late-night pho and dumplings now?\"",
                "Local food lovers have rallied around the block, citing \"extreme savory structural damage\" to a cherished neighborhood landmark.",
                "Diners across Melbourne have vowed to defend the city's iconic dining strips from the next wave of bulldozers."
            ]
        },
        "fonts": {
            "main": "Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
        },
        "colors": {
            "primary": "#ffffff",
            "highlight": "#ffff00",
            "danger": "#ff0000",
            "success": "#00ff00",
            "shadow": "#000000"
        },
        "menu": {
            "title": "PRESS START",
            "instructions": "(TAP SCREEN OR ENTER)",
            "levelSelectLabel": "SELECT STAGE:",
            "controls": "CONTROLS: ARROWS=Move Z=Punch X=Kick C=Throw M=Music P=Pause ESC=Menu",
            "storyBtn": "[ STORY ]",
            "leaderboardBtn": "[ LEADERBOARD ]",
            "introDelayMs": 900,
            "introFadeMs": 600
        },
        "story": {
            "title": "OUR STORY",
            "paragraphs": [
                "Double Loi Loi is a lighthearted tribute to Melbourne's multicultural food culture and two fine local institutions: Loi Loi and Lam Lam.",
                "These spots hold a lot of fond memories with friends (one of whom is the hero you're playing). When time to catch up is tight, we keep coming back to places like these because the food is just that good.",
                "Loi Loi and the original Lam Lam have since closed their doors, but Lam Lam 2 in Northcote is still open and well worth a visit."
            ],
            "disclaimer": "Unofficial, non-commercial fan tribute. Not affiliated with Loi Loi or Lam Lam.",
            "closeBtn": "CLOSE"
        },
        "hud": {
            "scoreLabel": "SCORE: ",
            "waveLabel": "WAVE ",
            "pauseLabel": "PAUSED",
            "throwReadyLabel": "READY",
            "throwKeyLabel": "",
            "exitPromptTitle": "RETURN TO HOME SCREEN?",
            "exitPromptSubtitle": "PRESS Y TO CONFIRM OR N TO CANCEL",
            "exitConfirmYes": "[ Y ] YES",
            "exitConfirmNo": "[ N ] NO",
            "mobileButtons": {
                "pause": "⏸ PAUSE",
                "resume": "▶ RESUME",
                "musicOn": "🔊 MUSIC",
                "musicOff": "🔇 MUTED",
                "exit": "✖ EXIT"
            },
            "floaterText": {
                "heal": "DELICIOUS!",
                "repair": "REPAIRED!",
                "frenzy": "SOY SAUCE POWER!"
            }
        }
    },
    "controls": {
        "touch": {
            "dpad": {
                "maxDrag": 40,
                "threshold": 10,
                "vibrateMs": 10
            },
            "buttons": {
                "vibrateMs": 10
            },
            "gameOver": {
                "restartButtonId": "restart-btn"
            }
        }
    },
    // Firebase config is auto-loaded from `/__/firebase/init.json` on Firebase Hosting.
    // For local/custom hosting, see `firebase-config.example.js`.
    "firebase": null
};
