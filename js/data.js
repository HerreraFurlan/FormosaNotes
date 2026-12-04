/**
 * =====================================================
 * AppChino — data.js
 * Datos Semilla en Español (SEED_DATA)
 * =====================================================
 */

const SEED_DATA = {
    "palabras": [
        {
            "id": "n1",
            "espanol": "Papá",
            "tradicional": "爸爸",
            "pinyin": "bàba",
            "zhuyin": "ㄅㄚˋ ˙ㄅㄚ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "父 (fù - padre)"
                },
                {
                    "type": "text",
                    "value": "巴 (bā - serpiente)"
                }
            ],
            "notas": "Compuesto por 父 (padre) y 巴 (fonético bā). Formal: 父親 (fùqīn).",
            "ejemplos": [
                "你爸爸、媽媽都不喜歡照相。 — Ni a tu papá ni a tu mamá les gusta tomar fotos.",
                "他是我的爸爸 — Él es mi papá",
                "我爸爸愛喝烏龍茶 — A mi papá le encanta tomar té Oolong"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "n2",
            "espanol": "Mamá",
            "tradicional": "媽媽",
            "pinyin": "māma",
            "zhuyin": "ㄇㄚ ˙ㄇㄚ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                },
                {
                    "type": "text",
                    "value": "馬 (mǎ - caballo)"
                }
            ],
            "notas": "Compuesto por el semántico 女 (mujer) y el fonético 馬 (mǎ → mā). Formal: 母親 (mǔqīn).",
            "ejemplos": [
                "我媽媽要來接我。 — Mi mamá va a venir a recogerme.",
                "她是我的媽媽 — Ella es mi mamá",
                "我媽媽很漂亮 — Mi mamá es muy hermosa"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "n3",
            "espanol": "Hijo",
            "tradicional": "兒子",
            "pinyin": "érzi",
            "zhuyin": "ㄦˊ ㄗ˙",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "兒 (ér - niño)"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - hijo)"
                }
            ],
            "notas": "儿 representa a un infante con la fontanela abierta sobre sus piernas, junto a 子 (hijo).",
            "ejemplos": [
                "他是我的兒子 — Él es mi hijo",
                "李先生有一個兒子 — El señor Li tiene un hijo"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "n4",
            "espanol": "Hija",
            "tradicional": "女兒",
            "pinyin": "nǚ'ér",
            "zhuyin": "ㄋㄩˇ ㄦˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                },
                {
                    "type": "text",
                    "value": "兒 (ér - niño)"
                }
            ],
            "notas": "Compuesto por 女 (mujer) y 兒 (infante / hijo).",
            "ejemplos": [
                "她是我的女兒 — Ella es mi hija",
                "陳小姐有兩個女兒 — La señorita Chen tiene dos hijas"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "n6",
            "espanol": "Estados Unidos",
            "tradicional": "美國",
            "pinyin": "Měiguó",
            "zhuyin": "ㄇㄟˇ ㄍㄨㄛˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "美 (měi - bello)"
                },
                {
                    "type": "text",
                    "value": "國 (guó - país)"
                }
            ],
            "notas": "Literalmente 'País Hermoso'. Préstamo fonético de 'América' que eligió el auspicioso carácter 美.",
            "ejemplos": [
                "他是美國人 — Él es estadounidense",
                "陳小姐是不是美國人？ — ¿La señorita Chen es estadounidense?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "n7",
            "espanol": "Persona / Gente",
            "tradicional": "人",
            "pinyin": "rén",
            "zhuyin": "ㄖㄣˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                }
            ],
            "notas": "Pictograma de una persona de pie de perfil. Como radical lateral se comprime en 亻.",
            "ejemplos": [
                "李先生是臺灣人 — el señor Li es taiwanés",
                "他是哪國人？ — ¿De qué país es él?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "n8",
            "espanol": "Gato",
            "tradicional": "貓",
            "pinyin": "māo",
            "zhuyin": "ㄇㄠ",
            "categoria": "N",
            "clasificador": "id_mtfigeht_eqxfj",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n9"
                },
                {
                    "type": "text",
                    "value": "苗 (miáo - brote)"
                }
            ],
            "notas": "Lleva el radical animal 犭 y 苗 (miáo), que aporta la pronunciación onomatopéyica del maullido.",
            "ejemplos": [
                "我愛貓 — Yo amo a los gatos",
                "這隻貓很漂亮 — Este gato es muy lindo"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "n9",
            "espanol": "Perro",
            "tradicional": "狗",
            "pinyin": "gǒu",
            "zhuyin": "ㄍㄡˇ",
            "categoria": "N",
            "clasificador": "id_mtfigeht_eqxfj",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n9"
                },
                {
                    "type": "text",
                    "value": "句 (jù - frase)"
                }
            ],
            "notas": "Lleva el radical animal 犭 y 句 (jù) como componente fonético.",
            "ejemplos": [
                "他愛狗 — Él ama a los perros",
                "我家有一隻狗 — En mi casa hay un perro"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "p1",
            "espanol": "Yo",
            "tradicional": "我",
            "pinyin": "wǒ",
            "zhuyin": "ㄨㄛˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "手 (shǒu - mano)"
                },
                {
                    "type": "text",
                    "value": "戈 (gē - alabarda)"
                }
            ],
            "notas": "Representa una mano empuñando un arma con filo simbolizando el guerrero defensor de sí mismo.",
            "ejemplos": [
                "我是王先生 — Yo soy el señor Wang",
                "我不喝茶 — Yo no tomo té"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "p2",
            "espanol": "Tú",
            "tradicional": "你",
            "pinyin": "nǐ",
            "zhuyin": "ㄋㄧˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "尔 (ěr - tú)"
                }
            ],
            "notas": "Persona 亻 junto a 尔 (tú). Registro de respeto y cortesía con mayores: 您 (nín).",
            "ejemplos": [
                "你好 — Hola",
                "你喝什麼？ — ¿Qué tomas?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "p3",
            "espanol": "Él",
            "tradicional": "他",
            "pinyin": "tā",
            "zhuyin": "ㄊㄚ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "ref",
                    "id": "id_msk0pp4g_bdeqd"
                }
            ],
            "notas": "Persona 亻 junto a 也 (fonético). En lengua hablada 他 (él) y 她 (ella) suenan idénticos (tā).",
            "ejemplos": [
                "他喜歡不喜歡喝咖啡？ — 他不喜歡喝 — ¿A él le gusta o no tomar café? — No le gusta",
                "他是美國人 — Él es estadounidense"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "espanol": "Hermano mayor",
            "tradicional": "哥哥",
            "pinyin": "gēge",
            "zhuyin": "ㄍㄜ ˙ㄍㄜ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - poder)"
                },
                {
                    "type": "text",
                    "value": "可 (kě - poder)"
                }
            ],
            "notas": "Duplicación de 可 (cantar/aprobación) representando la autoridad del hermano mayor.",
            "ejemplos": [
                "我哥哥叫李先生。 — Mi hermano mayor se llama el señor Li.",
                "他是我哥哥 — Él es mi hermano mayor",
                "我有兩個哥哥 — Tengo dos hermanos mayores"
            ],
            "id": "id_msik39qn_a7u9l",
            "fechaCreacion": "2026-08-07",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Hermano menor",
            "tradicional": "弟弟",
            "pinyin": "dìdi",
            "zhuyin": "ㄉㄧˋ ㄉㄧ˙",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "弓 (gōng - arco)"
                },
                {
                    "type": "text",
                    "value": "丨 (gǔn - línea vertical)"
                }
            ],
            "notas": "Representa una cuerda enrollada alrededor de un eje central que va descendiendo.",
            "ejemplos": [
                "這是我弟弟 — Este es mi hermano menor",
                "我弟弟愛喝咖啡 — A mi hermano menor le encanta el café"
            ],
            "id": "id_msik5odg_jbtys",
            "fechaCreacion": "2026-08-07",
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Hermana mayor (=姊姊)",
            "tradicional": "姐姐",
            "pinyin": "jiějie",
            "zhuyin": "ㄐㄧㄝˇ ˙ㄐㄧㄝ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                },
                {
                    "type": "text",
                    "value": "且 (qiě - pedestal)"
                }
            ],
            "notas": "Compuesto por 女 (mujer) y 且 (pedestal con ofrenda ceremonial).",
            "ejemplos": [
                "他姐姐有很多好喝的茶。 — Su hermana mayor tiene mucho té sabroso.",
                "我姐姐很漂亮 — Mi hermana mayor es muy hermosa",
                "她是我姐姐 — Ella es mi hermana mayor"
            ],
            "id": "id_msik8oqu_qbhis",
            "fechaCreacion": "2026-08-07",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Hermana menor",
            "tradicional": "妹妹",
            "pinyin": "mèimei",
            "zhuyin": "ㄇㄟˋ ˙ㄇㄟ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                },
                {
                    "type": "text",
                    "value": "未 (wèi - aún no)"
                }
            ],
            "notas": "Compuesto por 女 (mujer) y 未 (árbol aún joven cuyas ramas no han terminado de brotar).",
            "ejemplos": [
                "你妹妹來不來臺灣？ — ¿Tu hermana menor viene o no a Taiwán?",
                "我妹妹愛吃麵包 — A mi hermana menor le encanta comer pan",
                "他沒有妹妹 — Él no tiene hermanas menores"
            ],
            "id": "id_msikblio_cwfgf",
            "fechaCreacion": "2026-08-07",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Panda",
            "tradicional": "熊貓",
            "pinyin": "xióngmāo",
            "zhuyin": "ㄒㄩㄥˊ ㄇㄠ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk03o1q_bn3lq"
                },
                {
                    "type": "ref",
                    "id": "n8"
                }
            ],
            "notas": "En Taiwán se le denomina formalmente 貓熊 (māoxióng = oso con cara felina).",
            "ejemplos": [
                "臺灣有熊貓 — En Taiwán hay osos panda",
                "熊貓很可愛 — Los osos panda son muy lindos"
            ],
            "id": "id_msk017n8_4gul2",
            "fechaCreacion": "2026-08-08",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Oso",
            "tradicional": "熊",
            "pinyin": "xióng",
            "zhuyin": "ㄒㄩㄥˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "能 (néng - poder/oso)"
                },
                {
                    "type": "ref",
                    "id": "id_msk0536g_z9es3"
                }
            ],
            "notas": "Oso arcaico 能 con cuatro puntos de fuego 灬 en la base que representan sus patas.",
            "ejemplos": [
                "山上有熊 — En la montaña hay osos"
            ],
            "id": "id_msk03o1q_bn3lq",
            "fechaCreacion": "2026-08-08",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Fuego",
            "tradicional": "火",
            "pinyin": "huǒ",
            "zhuyin": "ㄏㄨㄛˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "火 (huǒ - fuego)"
                }
            ],
            "notas": "Pictograma de llamas ascendentes. En la base de otros caracteres se convierte en cuatro puntos 灬.",
            "ejemplos": [
                "小心火 — Cuidado con el fuego"
            ],
            "id": "id_msk0536g_z9es3",
            "fechaCreacion": "2026-08-08",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Cerdo",
            "tradicional": "豬",
            "pinyin": "zhū",
            "zhuyin": "ㄓㄨ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n9"
                },
                {
                    "type": "text",
                    "value": "者 (zhě - persona)"
                }
            ],
            "notas": "Lleva el radical animal 犭 y 者 (zhě) como apoyo fonético.",
            "ejemplos": [
                "他不吃豬肉 — Él no come carne de cerdo"
            ],
            "id": "id_msk1t99s_rmiqu",
            "fechaCreacion": "2026-08-08",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Vaca",
            "tradicional": "牛",
            "pinyin": "niú",
            "zhuyin": "ㄋㄧㄡˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "牛 (niú - buey/vaca)"
                }
            ],
            "notas": "Pictograma frontal de la cabeza de un vacuno con sus dos cuernos curvados hacia arriba.",
            "id": "id_msm92gg0_0itxa",
            "fechaCreacion": "2026-08-09",
            "ejemplos": [
                "我不吃牛肉 — No como carne de res",
                "那是一頭牛 — Eso es una vaca"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Oveja",
            "tradicional": "羊",
            "pinyin": "yáng",
            "zhuyin": "ㄧㄤˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "羊 (yáng - oveja)"
                }
            ],
            "notas": "Cabeza de carnero con cuernos. Símbolo tradicional de bondad y belleza (base de 美 y 善).",
            "id": "id_msm94o21_akw2l",
            "fechaCreacion": "2026-08-09",
            "ejemplos": [
                "草原上有很多羊 — En la pradera hay muchas ovejas"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Pez",
            "tradicional": "魚",
            "pinyin": "yú",
            "zhuyin": "ㄩˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "魚 (yú - pez)"
                }
            ],
            "notas": "Pictograma de un pez: cabeza ⺈, cuerpo con escamas 田 y cola o aletas 灬.",
            "id": "id_msm9k01h_l204m",
            "fechaCreacion": "2026-08-09",
            "ejemplos": [
                "貓愛吃魚 — A los gatos les encanta comer pescado"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Pollo",
            "tradicional": "雞",
            "pinyin": "jī",
            "zhuyin": "ㄐㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "奚 (xī - sirviente)"
                },
                {
                    "type": "text",
                    "value": "隹 (zhuī - ave)"
                }
            ],
            "notas": "Lleva 隹 (ave de cola corta) a la derecha y 奚 como soporte fonético.",
            "id": "id_msm9pack_0z89c",
            "fechaCreacion": "2026-08-09",
            "ejemplos": [
                "他喜歡吃雞肉 — A él le gusta comer carne de pollo"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Pájaro",
            "tradicional": "鳥",
            "pinyin": "niǎo",
            "zhuyin": "ㄋㄧㄠˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "鳥 (niǎo - pájaro)"
                }
            ],
            "notas": "Pictograma de un ave de perfil con ojo, pico, plumaje y garras. Especialmente aves de cola larga.",
            "id": "id_msm9v3ja_lt8zj",
            "fechaCreacion": "2026-08-09",
            "ejemplos": [
                "這隻鳥很漂亮 — Este pájaro es muy hermoso"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Ella, la / le (femenino)",
            "tradicional": "她",
            "pinyin": "tā",
            "zhuyin": "ㄊㄚ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                },
                {
                    "type": "ref",
                    "id": "id_msk0pp4g_bdeqd"
                }
            ],
            "notas": "Pronombre personal femenino de tercera persona («ella / la / le»). Lleva el radical de mujer 女 a la izquierda y se pronuncia igual que 他 (tā).",
            "id": "id_mso0qqz5_dsqug",
            "fechaCreacion": "2026-08-11",
            "ejemplos": [
                "她是我們書法課的老師。 — Ella es la profesora de nuestra clase de caligrafía.",
                "她是我的媽媽。 — Ella es mi mamá."
            ],
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ],
            "libro": 1,
            "leccion": 9
        },
        {
            "espanol": "Carne",
            "tradicional": "肉",
            "pinyin": "ròu",
            "zhuyin": "ㄖㄡˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "肉 (ròu - carne)"
                }
            ],
            "notas": "Pictograma de una pieza de carne fresca con sus vetas y costillas. Como radical lateral se escribe 月.",
            "id": "id_mspmf6ea_rlqzs",
            "fechaCreacion": "2026-08-12",
            "ejemplos": [
                "你吃肉嗎？ — ¿Comes carne?",
                "牛肉很好吃 — La carne de res es muy rica"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Pan",
            "tradicional": "麵包",
            "pinyin": "miànbāo",
            "zhuyin": "ㄇㄧㄢˋ ㄅㄠ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "麵 (miàn - harina)"
                },
                {
                    "type": "text",
                    "value": "包 (bāo - envolver)"
                }
            ],
            "notas": "Compuesto por 麵 (harina de trigo) y 包 (envolver).",
            "id": "id_mspmi8yb_9hq62",
            "fechaCreacion": "2026-08-12",
            "ejemplos": [
                "我早餐吃麵包 — Desayuno pan",
                "這個麵包很好吃 — Este pan es muy sabroso"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Verduras",
            "tradicional": "蔬菜",
            "pinyin": "shūcài",
            "zhuyin": "ㄕㄨ ㄘㄞˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "蔬 (shū - hortaliza)"
                },
                {
                    "type": "text",
                    "value": "菜 (cài - verdura)"
                }
            ],
            "notas": "Ambos caracteres llevan el radical superior de hierba 艹 (cǎozìtóu).",
            "id": "id_mspmlm3v_ima5f",
            "fechaCreacion": "2026-08-12",
            "ejemplos": [
                "多吃蔬菜很好 — Comer muchas verduras es muy bueno"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Café",
            "tradicional": "咖啡",
            "pinyin": "kāfēi",
            "zhuyin": "ㄎㄚ ㄈㄟ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "咖 (kā - café)"
                },
                {
                    "type": "text",
                    "value": "啡 (fēi - café)"
                }
            ],
            "notas": "Préstamo fonético internacional con radical de boca 口 para indicar bebida ingerida.",
            "id": "id_msr3f6bq_8lytq",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "王先生要不要喝咖啡？ — ¿el señor Wang quiere tomar café?",
                "他喜歡不喜歡喝咖啡？ — ¿A él le gusta tomar café?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Licor",
            "tradicional": "酒",
            "pinyin": "jiǔ",
            "zhuyin": "ㄐㄧㄡˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_agua_1786603351443"
                },
                {
                    "type": "text",
                    "value": "酉 (yǒu - vasija)"
                }
            ],
            "notas": "Agua 氵 junto a una vasija o ánfora ceremonial de fermentación 酉.",
            "id": "id_msr3ohuy_nkysq",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "我不喝酒 — Yo no bebo alcohol"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Jugo",
            "tradicional": "果汁",
            "pinyin": "guǒzhī",
            "zhuyin": "ㄍㄨㄛˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "果 (guǒ - fruta)"
                },
                {
                    "type": "ref",
                    "id": "rad_agua_1786603351443"
                },
                {
                    "type": "ref",
                    "id": "id_mtfikvkd_74gu4"
                }
            ],
            "notas": "汁 combina agua 氵 con el número diez 十 (todo el líquido concentrado).",
            "id": "id_msr3ttke_nrbsn",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "請給我一杯果汁 — Por favor deme un vaso de zumo de frutas"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Refresco de cola",
            "tradicional": "可樂",
            "pinyin": "kělè",
            "zhuyin": "ㄎㄜˇ ㄌㄜˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - poder)"
                },
                {
                    "type": "text",
                    "value": "樂 (lè - alegría)"
                }
            ],
            "notas": "Abreviatura de 可口可樂 (kěkǒu kělè = delicioso y que da alegría).",
            "id": "id_msr402cu_y0b6d",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "你要喝可樂嗎？ — ¿Quieres tomar refresco de cola?"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "rad_mujer_1786603351443",
            "espanol": "Mujer, femenino (女 + sustantivo)",
            "tradicional": "女",
            "pinyin": "nǚ",
            "zhuyin": "ㄋㄩˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "女 (nǚ - mujer)"
                }
            ],
            "notas": "Se antepone directamente a un sustantivo (女 + sustantivo, sin 的) para especificar género femenino: 女朋友 (novia), 女老師 (profesora), 女生 (chica/alumna).",
            "ejemplos": [
                "田中的女朋友上個星期來臺灣看他。 — La novia de Tanaka vino a Taiwán a verlo la semana pasada.",
                "她是一位女老師。 — Ella es una profesora."
            ],
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ],
            "libro": 1,
            "leccion": 9
        },
        {
            "id": "rad_agua_1786603351443",
            "espanol": "Agua",
            "tradicional": "水",
            "pinyin": "shuǐ",
            "zhuyin": "ㄕㄨㄟˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "水 (shuǐ - agua)"
                }
            ],
            "notas": "Corriente de agua que fluye. Como radical lateral izquierdo adopta la forma de tres gotas 氵.",
            "ejemplos": [
                "請喝水 — Por favor toma agua",
                "我要喝水 — Quiero beber agua"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Nombre",
            "tradicional": "名字",
            "pinyin": "míngzi",
            "zhuyin": "ㄇㄧㄥˊ ˙ㄗ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "名 (míng - nombre)"
                },
                {
                    "type": "text",
                    "value": "字 (zì - carácter)"
                }
            ],
            "notas": "名 es gritar por la boca 口 de noche 夕 para identificarse; 字 es criar niños 子 bajo techo 宀.",
            "id": "id_mtfh6c1j_t4fct",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "我的名字是陳小姐。 — Mi nombre es la señorita Chen.",
                "你叫什麼名字？ — ¿Cómo te llamas?",
                "我的名字是陳小姐 — Mi nombre es la señorita Chen"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Estudiante, alumno/a",
            "tradicional": "學生",
            "pinyin": "xuéshēng",
            "zhuyin": "ㄒㄩㄝˊ ˙ㄕㄥ",
            "categoria": "N",
            "clasificador": "id_clf_wei",
            "radicales": [
                {
                    "type": "text",
                    "value": "學 (xué - estudiar)"
                },
                {
                    "type": "text",
                    "value": "生 (shēng - nacer)"
                }
            ],
            "notas": "Literalmente 'aprendiz que nace al conocimiento'. 學 (estudiar) + 生 (nacer).",
            "id": "id_mtjm882n_ocqu8",
            "fechaCreacion": "2026-09-02",
            "ejemplos": [
                "那個學校的學生常來這家店喝咖啡、看書。 — Los estudiantes de esa escuela suelen venir a esta tienda a tomar café y leer.",
                "那個學校的學生常來這家店喝咖啡、看書 — Los estudiantes de esa escuela suelen venir a esta tienda a tomar café y leer",
                "餐廳在學生宿舍的一樓 — El restaurante está en el primer piso del dormitorio estudiantil"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "espanol": "Corazón",
            "tradicional": "心",
            "pinyin": "xīn",
            "zhuyin": "ㄒㄧㄣ",
            "categoria": "N",
            "clasificador": "id_clf_ke",
            "radicales": [
                {
                    "type": "text",
                    "value": "心 (xīn - corazón)"
                }
            ],
            "notas": "Centro del pensamiento y las emociones. En la base aparece en 愛, 您, 想; a la izquierda como 忄.",
            "id": "id_mtlt07kj_ddod0",
            "fechaCreacion": "2026-09-03",
            "ejemplos": [
                "小心 — Cuidado (lit. \"pequeño corazón / corazón atento\")",
                "好心 — Buen corazón / bondadoso"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "espanol": "Profesor/a, maestro/a",
            "tradicional": "老師",
            "pinyin": "lǎoshī",
            "zhuyin": "ㄌㄠˇ ㄕ",
            "categoria": "N",
            "clasificador": "id_clf_wei",
            "radicales": [
                {
                    "type": "text",
                    "value": "老 (lǎo - anciano)"
                },
                {
                    "type": "text",
                    "value": "師 (shī - maestro)"
                }
            ],
            "notas": "El sabio anciano que guía. En chino el título va siempre tras el apellido: 王老師 (Profesor Wang).",
            "id": "id_mto9fp6y_kejd4",
            "fechaCreacion": "2026-09-05",
            "ejemplos": [
                "陳先生的老師是哪國人？ — ¿De qué país es el profesor del Sr. Chen?",
                "老師好！ — ¡Buenos días, profesor!",
                "他是我們的老師 — Él es nuestro profesor"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Señorita",
            "tradicional": "小姐",
            "pinyin": "xiǎojiě",
            "zhuyin": "ㄒㄧㄠˇ ㄐㄧㄝˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn1fxk_bdhc0"
                },
                {
                    "type": "ref",
                    "id": "id_msik8oqu_qbhis"
                }
            ],
            "notas": "Trato formal respetuoso para mujeres jóvenes en Taiwán. Se pospone al apellido: 陳小姐.",
            "id": "id_mtvfka7n_09ee8",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "陳小姐，你好 — Señorita Chen, hola",
                "這是陳小姐 — Esta es la señorita Chen"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Señor",
            "tradicional": "先生",
            "pinyin": "xiānshēng",
            "zhuyin": "ㄒㄧㄢ ㄕㄥ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "先 (xiān - primero)"
                },
                {
                    "type": "text",
                    "value": "生 (shēng - nacer)"
                }
            ],
            "notas": "Literalmente 'nacido antes', simbolizando respeto. Se pospone al apellido: 王先生. Coloquial: esposo.",
            "id": "id_mtvg65wr_t275m",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "你是王先生嗎？ — ¿Es usted el señor Wang?",
                "李先生，請喝茶 — Señor Li, por favor tome té"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "espanol": "Plataforma",
            "tradicional": "臺 / 台",
            "pinyin": "tái",
            "zhuyin": "ㄊㄞˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "至 (zhì - llegar)"
                },
                {
                    "type": "text",
                    "value": "士 (shì - erudito)"
                },
                {
                    "type": "text",
                    "value": "冖 (mì - cubierta)"
                },
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                }
            ],
            "notas": "Plataforma o pedestal elevado. Carácter histórico de 臺灣, 台北, 台中. En uso diario se escribe 台.",
            "id": "id_mtvgjyyx_mz8uu",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "臺北 — Taipéi",
                "在臺南 — En Tainan"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "espanol": "Bahía",
            "tradicional": "灣",
            "pinyin": "wān",
            "zhuyin": "ㄨㄢ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_agua_1786603351443"
                },
                {
                    "type": "text",
                    "value": "彎 (wān - curva)"
                }
            ],
            "notas": "Bahía donde el agua 氵 se curva (彎).",
            "id": "id_mtvgqtnc_k29b9",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "臺灣 — Taiwán",
                "海灣 — Bahía marítima"
            ],
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "espanol": "Té",
            "tradicional": "茶",
            "pinyin": "chá",
            "zhuyin": "ㄔㄚˊ",
            "categoria": "N",
            "clasificador": "id_clf_bei",
            "radicales": [
                {
                    "type": "text",
                    "value": "艹 (cǎo - hierba)"
                },
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "木 (mù - árbol)"
                }
            ],
            "notas": "Hierba 艹 arriba, hombre 人 en el centro y madera 木 en la base: el ser humano en armonía con la naturaleza.",
            "id": "id_mtvh97ru_97ysy",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "王先生喜歡喝茶 — A el señor Wang le gusta tomar té",
                "請問這是什麼茶？ — Disculpe, ¿qué té es este?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_mty013_wulongcha",
            "espanol": "Té Oolong",
            "tradicional": "烏龍茶",
            "pinyin": "Wūlóng chá",
            "zhuyin": "ㄨ ㄌㄨㄥˊ ㄔㄚˊ",
            "categoria": "N",
            "clasificador": "id_clf_bei",
            "radicales": [
                {
                    "type": "text",
                    "value": "烏 (wū - cuervo)"
                },
                {
                    "type": "text",
                    "value": "龍 (lóng - dragón)"
                },
                {
                    "type": "ref",
                    "id": "id_mtvh97ru_97ysy"
                }
            ],
            "notas": "Literalmente 'Té del dragón negro'. Té semifermentado emblemático de las montañas de Taiwán.",
            "ejemplos": [
                "臺灣人喜歡喝烏龍茶 — A los taiwaneses les gusta tomar té Oolong",
                "這是烏龍茶，很好喝 — Este es té Oolong, es muy rico"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_mty005_women",
            "espanol": "Nosotros",
            "tradicional": "我們",
            "pinyin": "wǒmen",
            "zhuyin": "ㄨㄛˇ ˙ㄇㄣ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p1"
                },
                {
                    "type": "ref",
                    "id": "pt1"
                }
            ],
            "notas": "Pronombre de 1ª persona plural: 我 (yo) + 們 (sufijo plural).",
            "ejemplos": [
                "你來接我們嗎？ — ¿Vienes a recogernos?",
                "謝謝你來接我們 — Gracias por venir a recogernos"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "id_mty006_nimen",
            "espanol": "Ustedes",
            "tradicional": "你們",
            "pinyin": "nǐmen",
            "zhuyin": "ㄋㄧˇ ˙ㄇㄣ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p2"
                },
                {
                    "type": "ref",
                    "id": "pt1"
                }
            ],
            "notas": "Pronombre de 2ª persona plural: 你 (tú) + 們 (sufijo plural).",
            "ejemplos": [
                "你們好 — Hola a ustedes",
                "你們來臺灣嗎？ — ¿Ustedes vienen a Taiwán?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "id_mty007_taiwan",
            "espanol": "Taiwán",
            "tradicional": "臺灣",
            "pinyin": "Táiwān",
            "zhuyin": "ㄊㄞˊ ㄨㄢ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvgjyyx_mz8uu"
                },
                {
                    "type": "ref",
                    "id": "id_mtvgqtnc_k29b9"
                }
            ],
            "notas": "臺灣 (=台灣). Forma oficial con 臺 y variante común 台灣.",
            "ejemplos": [
                "你們來臺灣嗎？ — ¿Ustedes vienen a Taiwán?",
                "王小姐，歡迎你來臺灣 — Señorita Wang, bienvenida a Taiwán"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_mty011_riben",
            "espanol": "Japón",
            "tradicional": "日本",
            "pinyin": "Rìběn",
            "zhuyin": "ㄖˋ ㄅㄣˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                },
                {
                    "type": "text",
                    "value": "本 (běn - raíz)"
                }
            ],
            "notas": "Literalmente 'el origen del sol' (日 sol + 本 raíz), de donde proviene la expresión 'país del sol naciente'.",
            "ejemplos": [
                "王先生不是日本人 — el señor Wang no es japonés",
                "他是日本人嗎？ — ¿Él es japonés?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_mty003_jia",
            "espanol": "Casa, hogar",
            "tradicional": "家",
            "pinyin": "jiā",
            "zhuyin": "ㄐㄧㄚ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "宀 (mián - techo)"
                },
                {
                    "type": "text",
                    "value": "豕 (shǐ - cerdo)"
                }
            ],
            "notas": "Un cerdo 豕 bajo un techo 宀: símbolo tradicional de prosperidad, sustento y hogar en la China arcaica.",
            "ejemplos": [
                "歡迎你來我家。 — Bienvenido a mi casa.",
                "這是我家 — Esta es mi casa",
                "我家在臺灣 — Mi hogar está en Taiwán"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_mty020_jiaren",
            "espanol": "Miembros de la familia, familia",
            "tradicional": "家人",
            "pinyin": "jiārén",
            "zhuyin": "ㄐㄧㄚ ㄖㄣˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty003_jia"
                },
                {
                    "type": "ref",
                    "id": "n7"
                }
            ],
            "notas": "Literalmente 'personas de la casa'. Se refiere a los miembros del núcleo familiar cercano.",
            "ejemplos": [
                "你的家人喜歡不喜歡喝茶？ — ¿A tu familia le gusta o no tomar té?",
                "這是我的家人 — Esta es mi familia",
                "你有幾個家人？ — ¿Cuántos miembros son en tu familia?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_mty024_zhaopian",
            "espanol": "Fotografía, foto",
            "tradicional": "照片",
            "pinyin": "zhàopiàn",
            "zhuyin": "ㄓㄠˋ ㄆㄧㄢˋ",
            "categoria": "N",
            "clasificador": "id_mty004_zhang",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0536g_z9es3"
                },
                {
                    "type": "text",
                    "value": "照 (zhào - iluminar)"
                },
                {
                    "type": "text",
                    "value": "片 (piàn - lámina)"
                }
            ],
            "notas": "照 lleva fuego 灬 (luz) y 片 es una rebanada o lámina delgada. Clasificador: 張 (zhāng).",
            "ejemplos": [
                "你家的照片多不多？ — ¿Hay muchas fotos de tu casa/familia o no?",
                "這是一張照片 — Esta es una foto",
                "你的照片很漂亮 — Tu foto es muy linda"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_mty029_bomu",
            "espanol": "Tía (término de respeto para la madre de un amigo/a)",
            "tradicional": "伯母",
            "pinyin": "bómǔ",
            "zhuyin": "ㄅㄛˊ ㄇㄨˇ",
            "categoria": "N",
            "clasificador": "id_clf_wei",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "白 (bái - blanco)"
                },
                {
                    "type": "text",
                    "value": "母 (mǔ - madre)"
                }
            ],
            "notas": "Tratamiento respetuoso y afectuoso para la madre de un amigo, sin importar la edad.",
            "ejemplos": [
                "伯母好，我是王先生。 — Hola tía (Sra.), soy el señor Wang.",
                "伯母好！ — ¡Buenos días, señora!",
                "她是王先生的伯母 — Ella es la tía/madre de amigo de el señor Wang"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_mty030_nin",
            "espanol": "Usted (honorífico)",
            "tradicional": "您",
            "pinyin": "nín",
            "zhuyin": "ㄋㄧㄣˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p2"
                },
                {
                    "type": "ref",
                    "id": "id_mtlt07kj_ddod0"
                }
            ],
            "notas": "Representa tener a la persona 你 en el corazón 心. Registro de cortesía con mayores o figuras de respeto.",
            "ejemplos": [
                "請問您是日本人嗎？ — Disculpe, ¿es usted japonés/a?",
                "您好！ — ¡Hola! (formal / con respeto)",
                "伯母，您好嗎？ — Señora, ¿cómo está usted?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "id_mty002_shu",
            "espanol": "Libro",
            "tradicional": "書",
            "pinyin": "shū",
            "zhuyin": "ㄕㄨ",
            "categoria": "N",
            "clasificador": "id_clf_ben",
            "radicales": [
                {
                    "type": "text",
                    "value": "聿 (yù - pincel)"
                },
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                },
                {
                    "type": "ref",
                    "id": "id_mtfhl7d1_9g4op"
                }
            ],
            "notas": "Una mano sosteniendo un pincel 聿 sobre un soporte de papel 日. Clasificador: 本 (běn).",
            "ejemplos": [
                "這是不是你妹妹的書？ — ¿Este es o no el libro de tu hermana menor?",
                "這是一本書 — Este es un libro",
                "我有很多中文書 — Tengo muchos libros en chino"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_mty033_xiongdi",
            "espanol": "Hermanos (varones)",
            "tradicional": "兄弟",
            "pinyin": "xiōngdì",
            "zhuyin": "ㄒㄩㄥ ㄉㄧˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "兄 (xiōng - hermano mayor)"
                },
                {
                    "type": "ref",
                    "id": "id_msik5odg_jbtys"
                }
            ],
            "notas": "Término colectivo para hermanos varones (hermano mayor y menor).",
            "ejemplos": [
                "陳小姐沒有兄弟。 — la señorita Chen no tiene hermanos varones.",
                "你有幾個兄弟？ — ¿Cuántos hermanos varones tienes?",
                "我有兩個兄弟 — Tengo dos hermanos varones"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_mty034_jiemei",
            "espanol": "Hermanas (mujeres)",
            "tradicional": "姐妹",
            "pinyin": "jiěmèi",
            "zhuyin": "ㄐㄧㄝˇ ㄇㄟˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msik8oqu_qbhis"
                },
                {
                    "type": "ref",
                    "id": "id_msikblio_cwfgf"
                }
            ],
            "notas": "Término colectivo para hermanas mujeres (hermana mayor y menor).",
            "ejemplos": [
                "你的姐妹都很漂亮。 — Tus hermanas son todas muy bonitas.",
                "你有幾個姐妹？ — ¿Cuántas hermanas tienes?",
                "我沒有姐妹 — No tengo hermanas"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_mty035_fangzi",
            "espanol": "Casa, vivienda, edificio",
            "tradicional": "房子",
            "pinyin": "fángzi",
            "zhuyin": "ㄈㄤˊ ˙ㄗ",
            "categoria": "N",
            "clasificador": "id_clf_dong",
            "radicales": [
                {
                    "type": "text",
                    "value": "房 (fáng - casa)"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - hijo)"
                }
            ],
            "notas": "Se refiere a la edificación física de una vivienda. Clasificador arquitectónico: 棟 (dòng).",
            "ejemplos": [
                "請問，這是陳先生的房子嗎？ — Disculpe, ¿esta es la casa del Sr. Chen?",
                "這棟房子很漂亮 — Esta casa es muy bonita",
                "那是他的房子 — Esa es su casa"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_voc_shijian",
            "espanol": "Tiempo",
            "tradicional": "時間",
            "pinyin": "shíjiān",
            "zhuyin": "ㄕˊ ㄐㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                },
                {
                    "type": "text",
                    "value": "寸 (cùn - pulgada)"
                },
                {
                    "type": "text",
                    "value": "門 (mén - puerta)"
                },
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                }
            ],
            "notas": "Concepto abstracto de tiempo disponible o duración (有時間). No confundir con 點 (hora de reloj).",
            "ejemplos": [
                "你明天有時間嗎？ — ¿Tienes tiempo mañana?",
                "時間過得真快 — El tiempo pasa verdaderamente rápido"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_jiaoshi",
            "espanol": "Aula, salón de clases",
            "tradicional": "教室",
            "pinyin": "jiàoshì",
            "zhuyin": "ㄐㄧㄠˋ ㄕˋ",
            "categoria": "N",
            "clasificador": "id_clf_jian",
            "radicales": [
                {
                    "type": "text",
                    "value": "教 (jiào - enseñar)"
                },
                {
                    "type": "text",
                    "value": "室 (shì - sala)"
                }
            ],
            "notas": "Espacio 至 bajo techo 宀 donde se imparte la enseñanza 教. Clasificador: 間 (jiān).",
            "ejemplos": [
                "我們現在要去教室上課。 — Ahora vamos a ir al salón de clases a tomar clase.",
                "我們現在要去教室上課 — Ahora vamos al salón de clases a tomar clase",
                "旁邊的那棟大樓是教室 — El edificio de al lado son las aulas"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_voc_wenti",
            "espanol": "Pregunta / Problema",
            "tradicional": "問題",
            "pinyin": "wèntí",
            "zhuyin": "ㄨㄣˋ ㄊㄧˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "問 (wèn - preguntar)"
                },
                {
                    "type": "text",
                    "value": "題 (tí - tema)"
                }
            ],
            "notas": "Una boca en la puerta 問 que plantea dudas o problemas 題 (沒問題 = no hay problema).",
            "ejemplos": [
                "老師，我要問問題 — Profesor, quiero hacer una pregunta",
                "這不是問題 — Esto no es un problema / No hay problema"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_xuanxiuke",
            "espanol": "Clase optativa",
            "tradicional": "選修課",
            "pinyin": "xuǎnxiūkè",
            "zhuyin": "ㄒㄩㄢˇ ㄒㄧㄡ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "選 (xuǎn - elegir)"
                },
                {
                    "type": "text",
                    "value": "修 (xiū - cursar)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Materia académica optativa que el alumno elige libremente. Antónimo: 必修課 (obligatoria).",
            "ejemplos": [
                "這門選修課很有意思 — Esta materia optativa es sumamente interesante",
                "你選修了什麼課？ — ¿Qué materias optativas elegiste?"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_yufake",
            "espanol": "Clase de gramática",
            "tradicional": "語法課",
            "pinyin": "yǔfǎkè",
            "zhuyin": "ㄩˇ ㄈㄚˇ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "語 (yǔ - lengua)"
                },
                {
                    "type": "text",
                    "value": "法 (fǎ - ley/método)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Clase dedicada a los patrones y estructuras de la lengua 語 y sus normas 法.",
            "ejemplos": [
                "明天上午我們有語法課 — Mañana por la mañana tenemos clase de gramática",
                "語法課的作業很多 — Hay mucha tarea en la clase de gramática"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_fayinke",
            "espanol": "Clase de pronunciación",
            "tradicional": "發音課",
            "pinyin": "fāyīnkè",
            "zhuyin": "ㄈㄚ ㄧㄣ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "發 (fā - emitir)"
                },
                {
                    "type": "text",
                    "value": "音 (yīn - sonido)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Clase enfocada en la emisión correcta de sonidos 音 y tonos del mandarín.",
            "ejemplos": [
                "發音課對外國學生很有幫助 — La clase de pronunciación ayuda mucho a los alumnos extranjeros",
                "今天發音課練習漢語拼音 — Hoy en la clase de pronunciación practicamos Hanyu Pinyin"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_hanzike",
            "espanol": "Clase de caracteres chinos",
            "tradicional": "漢字課",
            "pinyin": "hànzìkè",
            "zhuyin": "ㄏㄢˋ ㄗˋ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "漢 (hàn - chino)"
                },
                {
                    "type": "text",
                    "value": "字 (zì - carácter)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Clase centrada en los caracteres chinos tradicionales 漢字, sus trazos y radicales.",
            "ejemplos": [
                "漢字課很有挑戰性 — La clase de caracteres chinos es muy desafiante",
                "我在漢字課學了五十個字 — En la clase de caracteres aprendí cincuenta caracteres"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_huihuake",
            "espanol": "Clase de conversación",
            "tradicional": "會話課",
            "pinyin": "huìhuàkè",
            "zhuyin": "ㄏㄨㄟˋ ㄏㄨㄚˋ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "會 (huì - reunirse)"
                },
                {
                    "type": "text",
                    "value": "話 (huà - palabras)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Clase de práctica oral y conversación cotidiana en chino.",
            "ejemplos": [
                "我們在會話課都說中文 — En la clase de conversación todos hablamos en chino",
                "會話課老師很幽默 — El profesor de la clase de conversación es muy gracioso"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_shufake",
            "espanol": "Clase de caligrafía china",
            "tradicional": "書法課",
            "pinyin": "shūfǎkè",
            "zhuyin": "ㄕㄨ ㄈㄚˇ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty002_shu"
                },
                {
                    "type": "text",
                    "value": "法 (fǎ - arte/método)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Arte tradicional de la caligrafía con pincel 毛筆 y tinta sobre papel de arroz.",
            "ejemplos": [
                "我下午上書法課 — En la tarde tomo la clase de caligrafía",
                "書法課要買毛筆和墨汁 — Para la clase de caligrafía hay que comprar pincel y tinta"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_guohuake",
            "espanol": "Clase de pintura tradicional china",
            "tradicional": "國畫課",
            "pinyin": "guóhuàkè",
            "zhuyin": "ㄍㄨㄛˊ ㄏㄨㄚˋ ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "國 (guó - país)"
                },
                {
                    "type": "text",
                    "value": "畫 (huà - pintura)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Pintura tradicional china (lit. 'pintura nacional') con tinta y pigmentos minerales.",
            "ejemplos": [
                "他很喜歡上國畫課 — A él le gusta mucho tomar clases de pintura tradicional china",
                "國畫課的作品非常美麗 — Las obras de la clase de pintura tradicional china son bellísimas"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_wushu",
            "espanol": "Artes marciales",
            "tradicional": "武術",
            "pinyin": "wǔshù",
            "zhuyin": "ㄨˇ ㄕㄨˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "武 (wǔ - marcial)"
                },
                {
                    "type": "text",
                    "value": "術 (shù - arte/técnica)"
                }
            ],
            "notas": "Etimología mnemotécnica de 武: detener 止 la lanza 戈 para preservar la paz.",
            "ejemplos": [
                "他在臺灣學中國武術 — Él aprende artes marciales chinas en Taiwán",
                "武術對身體很好 — Las artes marciales son muy buenas para el cuerpo"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_hua",
            "espanol": "Flor",
            "tradicional": "花",
            "pinyin": "huā",
            "zhuyin": "ㄏㄨㄚ",
            "categoria": "N",
            "clasificador": "id_clf_duo",
            "radicales": [
                {
                    "type": "text",
                    "value": "艹 (cǎo - hierba)"
                },
                {
                    "type": "text",
                    "value": "化 (huà - transformar)"
                }
            ],
            "notas": "Hierba 艹 que se transforma 化 en flor abierta. Clasificador botánico: 朵 (duǒ).",
            "ejemplos": [
                "公園裡有很多漂亮的花 — En el parque hay muchas flores hermosas",
                "這朵花真香 — Esta flor tiene un aroma verdaderamente agradable"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_banye",
            "espanol": "Madrugada",
            "tradicional": "半夜",
            "pinyin": "bànyè",
            "zhuyin": "ㄅㄢˋ ㄧㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "半 (bàn - mitad)"
                },
                {
                    "type": "text",
                    "value": "夜 (yè - noche)"
                }
            ],
            "notas": "Período más profundo de la noche (aprox. 00:00 a 04:00).",
            "ejemplos": [
                "半夜十二點 — Las doce de la noche (medianoche)",
                "他常常半夜看書 — A menudo él lee libros en plena madrugada"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_zaoshang",
            "espanol": "Por la mañana, la mañana",
            "tradicional": "早上",
            "pinyin": "zǎoshàng",
            "zhuyin": "ㄗㄠˇ ㄕㄤˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "早 (zǎo - temprano)"
                },
                {
                    "type": "text",
                    "value": "上 (shàng - arriba)"
                }
            ],
            "notas": "El sol 日 que asoma temprano sobre la línea del horizonte. Saludo: 早上好 (¡buenos días!).",
            "ejemplos": [
                "王先生明天早上來臺灣。 — El Sr. Wang viene a Taiwán mañana por la mañana.",
                "我早上七點吃早飯 — Desayuno a las siete de la mañana",
                "早上空氣真好 — El aire de la mañana temprano es verdaderamente agradable"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_shangwu",
            "espanol": "Media mañana",
            "tradicional": "上午",
            "pinyin": "shàngwǔ",
            "zhuyin": "ㄕㄤˋ ㄨˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - arriba)"
                },
                {
                    "type": "text",
                    "value": "午 (wǔ - mediodía)"
                }
            ],
            "notas": "Intervalo previo al mediodía (aprox. 09:00 a 12:00, equivalente al A.M.).",
            "ejemplos": [
                "我們上午十點有漢字課 — A las diez de la mañana tenemos clase de caracteres chinos",
                "今天上午我不去學校 — Esta mañana no voy a la escuela"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_wanshang",
            "espanol": "La noche, por la noche",
            "tradicional": "晚上",
            "pinyin": "wǎnshàng",
            "zhuyin": "ㄨㄢˇ ㄕㄤˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "晚 (wǎn - noche)"
                },
                {
                    "type": "text",
                    "value": "上 (shàng - arriba)"
                }
            ],
            "notas": "Período nocturno a partir del anochecer. Saludo: 晚上好 (¡buenas noches!).",
            "ejemplos": [
                "明天晚上你要去李先生家喝茶嗎？ — ¿Mañana por la noche vas a ir a casa de el señor Li a tomar té?",
                "今天晚上我們去吃中國菜 — Esta noche vamos a comer comida china",
                "晚上請早點休息 — Por favor descansa temprano en la noche"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_nian",
            "espanol": "Año",
            "tradicional": "年",
            "pinyin": "nián",
            "zhuyin": "ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "年 (nián - año)"
                }
            ],
            "notas": "Pictograma arcaico de una persona cargando una espiga de cereal cosechada tras un ciclo anual.",
            "ejemplos": [
                "一年有十二個月 — Un año tiene doce meses",
                "今年是2026年 — Este año es el 2026"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_daqiannian",
            "espanol": "Hace 3 años",
            "tradicional": "大前年",
            "pinyin": "dàqiánnián",
            "zhuyin": "ㄉㄚˋ ㄑㄧㄢˊ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "text",
                    "value": "前 (qián - anterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "Tres años antes del año en curso.",
            "ejemplos": [
                "大前年我來臺灣學中文 — Hace tres años vine a Taiwán a estudiar chino",
                "大前年他還沒上大學 — Hace tres años él todavía no entraba a la universidad"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_qiannian",
            "espanol": "Hace 2 años",
            "tradicional": "前年",
            "pinyin": "qiánnián",
            "zhuyin": "ㄑㄧㄢˊ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "前 (qián - anterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "Dos años antes del año en curso.",
            "ejemplos": [
                "前年買的書 — Libro comprado el año antepasado",
                "前年我們全家去旅行 — El año antepasado toda nuestra familia fue de viaje"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_qunian",
            "espanol": "Año pasado",
            "tradicional": "去年",
            "pinyin": "qùnián",
            "zhuyin": "ㄑㄩˋ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "去 (qù - ir)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "Literalmente 'el año ido/partido': el año inmediatamente anterior al actual.",
            "ejemplos": [
                "我去年開始學書法 — El año pasado comencé a estudiar caligrafía",
                "去年九月我們見過面 — En septiembre del año pasado nos vimos"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_jinnian",
            "espanol": "Este año",
            "tradicional": "今年",
            "pinyin": "jīnnián",
            "zhuyin": "ㄐㄧㄣ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "今 (jīn - presente)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "El año en curso actual.",
            "ejemplos": [
                "今年你幾歲？ — ¿Cuántos años cumples/tienes este año?",
                "今年我選了四門課 — Este año tomé cuatro asignaturas"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_mingnian",
            "espanol": "El próximo año",
            "tradicional": "明年",
            "pinyin": "míngnián",
            "zhuyin": "ㄇㄧㄥˊ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "明 (míng - brillante)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "Literalmente 'el año brillante/venidero': el próximo año.",
            "ejemplos": [
                "明年我想去臺灣旅行 — El próximo año quiero viajar a Taiwán",
                "明年我們再見 — Nos vemos el próximo año"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_hounian",
            "espanol": "En 2 años",
            "tradicional": "後年",
            "pinyin": "hòunián",
            "zhuyin": "ㄏㄡˋ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "後 (hòu - después)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "Dos años después del año actual.",
            "ejemplos": [
                "後年他要大學畢業 — En dos años él se graduará de la universidad",
                "後年見！ — ¡Nos vemos en dos años!"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_dahounian",
            "espanol": "En 3 años",
            "tradicional": "大後年",
            "pinyin": "dàhòunián",
            "zhuyin": "ㄉㄚˋ ㄏㄡˋ ㄋㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "text",
                    "value": "後 (hòu - posterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_nian"
                }
            ],
            "notas": "Tres años después del año actual.",
            "ejemplos": [
                "大後年我們學校有一百週年校慶 — En tres años nuestra escuela celebra su centenario",
                "這棟樓大後年完工 — Este edificio se terminará en tres años"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_yue",
            "espanol": "Mes (del año)",
            "tradicional": "月",
            "pinyin": "yuè",
            "zhuyin": "ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "月 (yuè - luna/mes)"
                }
            ],
            "notas": "Precedido directamente por un número del 1 al 12 nombra el mes del año (一月 enero … 十二月 diciembre). Con el clasificador 個 en medio expresa duración: 一個月 (un mes), 三個月 (tres meses).",
            "ejemplos": [
                "安同打算十二月去日本玩。 — Antong planea ir a Japón a divertirse en diciembre.",
                "一年有十二個月。 — Un año tiene doce meses."
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 9
        },
        {
            "id": "id_voc_shangshanggeyue",
            "espanol": "El mes antepasado",
            "tradicional": "上上個月",
            "pinyin": "shàng shàng ge yuè",
            "zhuyin": "ㄕㄤˋ ㄕㄤˋ ˙ㄍㄜ ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - anterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_yue"
                }
            ],
            "notas": "Dos meses antes del mes actual.",
            "ejemplos": [
                "這本書是我上上個月買的 — Este libro lo compré el mes antepasado",
                "上上個月天氣非常熱 — El mes antepasado el clima estuvo sumamente caluroso"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_shanggeyue",
            "espanol": "El mes pasado",
            "tradicional": "上個月",
            "pinyin": "shàng ge yuè",
            "zhuyin": "ㄕㄤˋ ˙ㄍㄜ ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - anterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_yue"
                }
            ],
            "notas": "El mes inmediatamente anterior al actual.",
            "ejemplos": [
                "上個月我看了三本書 — El mes pasado leí tres libros",
                "上個月的考試很難 — El examen del mes pasado fue muy difícil"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_zhegeyue",
            "espanol": "Este mes",
            "tradicional": "這個月",
            "pinyin": "zhè ge yuè",
            "zhuyin": "ㄓㄜˋ ˙ㄍㄜ ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0jitk_kr6cx"
                },
                {
                    "type": "ref",
                    "id": "id_voc_yue"
                }
            ],
            "notas": "El mes en curso.",
            "ejemplos": [
                "這個月有選修課 — Este mes hay materias optativas",
                "這個月我很忙 — Este mes estoy muy ocupado"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_xiageyue",
            "espanol": "El próximo mes",
            "tradicional": "下個月",
            "pinyin": "xià ge yuè",
            "zhuyin": "ㄒㄧㄚˋ ˙ㄍㄜ ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - posterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_yue"
                }
            ],
            "notas": "El mes inmediatamente posterior al actual.",
            "ejemplos": [
                "下個月我們要去臺灣 — El próximo mes iremos a Taiwán",
                "下個月有書法課 — El próximo mes hay clase de caligrafía"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_xiaxiageyue",
            "espanol": "En 2 meses",
            "tradicional": "下下個月",
            "pinyin": "xià xià ge yuè",
            "zhuyin": "ㄒㄧㄚˋ ㄒㄧㄚˋ ˙ㄍㄜ ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - posterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_yue"
                }
            ],
            "notas": "Dos meses después del mes actual.",
            "ejemplos": [
                "下下個月就要放假了 — En dos meses ya comienzan las vacaciones",
                "這門課下下個月才開始 — Esta asignatura recién comienza en dos meses"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_xingqi",
            "espanol": "Semana (星期 + número: día de la semana)",
            "tradicional": "星期",
            "pinyin": "xīngqí",
            "zhuyin": "ㄒㄧㄥ ㄑㄧˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "星 (xīng - estrella)"
                },
                {
                    "type": "text",
                    "value": "期 (qī - período)"
                }
            ],
            "notas": "Seguido de un número indica el día de la semana (星期一 lunes … 星期六 sábado, 星期日／天 domingo). Precedido de número + 個 indica duración (一個星期 una semana). En Taiwán se pronuncia xīngqí (2.º tono en 期) y alterna con 禮拜 (lǐbài).",
            "ejemplos": [
                "我這個星期六要去花蓮玩兩天。 — Este sábado voy a ir a Hualien a divertirme por dos días.",
                "一個星期有七天。 — Una semana tiene siete días."
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 9
        },
        {
            "id": "id_voc_shangshanggexingqi",
            "espanol": "La semana antepasada",
            "tradicional": "上上個星期",
            "pinyin": "shàng shàng ge xīngqī",
            "zhuyin": "ㄕㄤˋ ㄕㄤˋ ˙ㄍㄜ ㄒㄧㄥ ㄑㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - anterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_xingqi"
                }
            ],
            "notas": "Dos semanas atrás en relación a la semana actual.",
            "ejemplos": [
                "上上個星期我們沒有上課 — La semana antepasada no tuvimos clases",
                "這是我上上個星期借的書 — Este es el libro que pedí prestado la semana antepasada"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_shanggexingqi",
            "espanol": "La semana pasada",
            "tradicional": "上個星期",
            "pinyin": "shàng ge xīngqī",
            "zhuyin": "ㄕㄤˋ ˙ㄍㄜ ㄒㄧㄥ ㄑㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - anterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_xingqi"
                }
            ],
            "notas": "La semana inmediatamente anterior a la actual.",
            "ejemplos": [
                "上個星期我們見過面 — Nos vimos la semana pasada",
                "上個星期的功課很多 — La semana pasada hubo mucha tarea"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_zhegexingqi",
            "espanol": "Esta semana",
            "tradicional": "這個星期",
            "pinyin": "zhè ge xīngqī",
            "zhuyin": "ㄓㄜˋ ˙ㄍㄜ ㄒㄧㄥ ㄑㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0jitk_kr6cx"
                },
                {
                    "type": "ref",
                    "id": "id_voc_xingqi"
                }
            ],
            "notas": "La semana en curso.",
            "ejemplos": [
                "這個星期五有漢字考試 — Este viernes hay examen de caracteres",
                "這個星期每天都有課 — Esta semana tengo clases todos los días"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_xiaxiagexingqi",
            "espanol": "En 2 semanas",
            "tradicional": "下下個星期",
            "pinyin": "xià xià ge xīngqī",
            "zhuyin": "ㄒㄧㄚˋ ㄒㄧㄚˋ ˙ㄍㄜ ㄒㄧㄥ ㄑㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - posterior)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_xingqi"
                }
            ],
            "notas": "Dos semanas hacia adelante respecto a la semana actual.",
            "ejemplos": [
                "下下個星期一放假 — El lunes subsiguiente es feriado / no hay clases",
                "下下個星期我們要交報告 — En dos semanas tenemos que entregar el informe"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_daqiantian",
            "espanol": "Hace 3 días",
            "tradicional": "大前天",
            "pinyin": "dàqiántiān",
            "zhuyin": "ㄉㄚˋ ㄑㄧㄢˊ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "text",
                    "value": "前 (qián - anterior)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día/cielo)"
                }
            ],
            "notas": "Tres días antes de hoy.",
            "ejemplos": [
                "大前天我買了一本新書 — Hace tres días compré un libro nuevo",
                "大前天下午很冷 — Anteanteayer por la tarde estuvo muy frío"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_qiantian",
            "espanol": "Anteayer",
            "tradicional": "前天",
            "pinyin": "qiántiān",
            "zhuyin": "ㄑㄧㄢˊ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "前 (qián - anterior)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día/cielo)"
                }
            ],
            "notas": "Dos días antes de hoy (anteayer).",
            "ejemplos": [
                "前天你去哪裡？ — ¿A dónde fuiste anteayer?",
                "前天我們上書法課 — Anteayer tuvimos clase de caligrafía"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_zuotian",
            "espanol": "Ayer",
            "tradicional": "昨天",
            "pinyin": "zuótiān",
            "zhuyin": "ㄗㄨㄛˊ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "昨 (zuó - ayer)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día/cielo)"
                }
            ],
            "notas": "El día de ayer.",
            "ejemplos": [
                "我昨天早上去打網球。 — Ayer por la mañana fui a jugar tenis.",
                "昨天下午你在家嗎？ — ¿Estabas en casa ayer por la tarde?",
                "昨天的漢字課很有意思 — La clase de caracteres de ayer fue muy interesante"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_jintian",
            "espanol": "Hoy",
            "tradicional": "今天",
            "pinyin": "jīntiān",
            "zhuyin": "ㄐㄧㄣ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "今 (jīn - presente)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día/cielo)"
                }
            ],
            "notas": "El día de hoy.",
            "ejemplos": [
                "我今天要運動，不去你家。 — Hoy voy a hacer ejercicio, no iré a tu casa.",
                "今天是幾月幾日？ — ¿Qué fecha es hoy?",
                "今天天氣真好 — Hoy el clima está verdaderamente bueno"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_mingtian",
            "espanol": "Mañana (día siguiente)",
            "tradicional": "明天",
            "pinyin": "míngtiān",
            "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "明 (míng - brillante)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día/cielo)"
                }
            ],
            "notas": "El día de mañana. Despedida habitual: 明天見 (nos vemos mañana).",
            "ejemplos": [
                "明天是週末，你要不要來我家？ — Mañana es fin de semana, ¿quieres venir a mi casa?",
                "明天見！ — ¡Nos vemos mañana!",
                "明天上午我有選修課 — Mañana por la mañana tengo materia electiva"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_dahoutian",
            "espanol": "En 3 días",
            "tradicional": "大後天",
            "pinyin": "dàhòutiān",
            "zhuyin": "ㄉㄚˋ ㄏㄡˋ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "text",
                    "value": "後 (hòu - posterior)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día/cielo)"
                }
            ],
            "notas": "En 3 días a partir de hoy.",
            "ejemplos": [
                "大後天我們在學校見面 — En tres días nos vemos en la escuela",
                "大後天下午下課以後去喝茶 — En tres días por la tarde después de clase vamos a tomar té"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_fenzhong",
            "espanol": "Minuto (duración)",
            "tradicional": "分鐘",
            "pinyin": "fēnzhōng",
            "zhuyin": "ㄈㄣ ㄓㄨㄥ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_clf_fen"
                },
                {
                    "type": "text",
                    "value": "鐘 (zhōng - reloj)"
                }
            ],
            "notas": "Duración medida en minutos (休息十分鐘 = descanso de 10 minutos).",
            "ejemplos": [
                "下課休息十分鐘 — El receso de clase dura diez minutos",
                "請等我五分鐘 — Por favor espérame cinco minutos"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_minguo",
            "espanol": "Calendario Minguo",
            "tradicional": "民國",
            "pinyin": "Mínguó",
            "zhuyin": "ㄇㄧㄣˊ ㄍㄨㄛˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "民 (mín - pueblo)"
                },
                {
                    "type": "ref",
                    "id": "n5"
                }
            ],
            "notas": "Calendario republicano oficial de Taiwán (año 1 = 1912). Se resta 1911 al año gregoriano: 2026 = 民國115年.",
            "ejemplos": [
                "今年是民國115年 — Este año es el 115 de la República de China",
                "民國115年9月27日 — 27 de septiembre del año 115 de la República de China"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_libai",
            "espanol": "Semana",
            "tradicional": "禮拜",
            "pinyin": "lǐbài",
            "zhuyin": "ㄌㄧˇ ㄅㄞˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "禮 (lǐ - rito/cortesía)"
                },
                {
                    "type": "text",
                    "value": "拜 (bài - venerar)"
                }
            ],
            "notas": "Término sumamente arraigado y coloquial en Taiwán equivalente a 星期 (semana): 下個禮拜.",
            "ejemplos": [
                "下個禮拜見 — Nos vemos la próxima semana",
                "一個禮拜有七天 — Una semana tiene siete días"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_voc_xuexiao",
            "espanol": "Escuela, colegio, universidad",
            "tradicional": "學校",
            "pinyin": "xuéxiào",
            "zhuyin": "ㄒㄩㄝˊ ㄒㄧㄠˋ",
            "categoria": "N",
            "clasificador": "id_clf_dong",
            "radicales": [
                {
                    "type": "text",
                    "value": "學 (xué - estudiar)"
                },
                {
                    "type": "text",
                    "value": "校 (xiào - escuela)"
                }
            ],
            "notas": "Centro de enseñanza y estudio: 學 (aprender) + 校 (institución).",
            "ejemplos": [
                "你們學校很有名。 — La escuela de ustedes es muy famosa.",
                "你們學校很有名 — Su escuela es muy famosa",
                "他們學校在花蓮的山上 — Su escuela está en las montañas de Hualien"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_voc_nali",
            "espanol": "Dónde",
            "tradicional": "哪裡",
            "pinyin": "nǎlǐ",
            "zhuyin": "ㄋㄚˇ ˙ㄌㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "哪 (nǎ - cuál)"
                },
                {
                    "type": "text",
                    "value": "里 (lǐ - pueblo)"
                }
            ],
            "notas": "Pronombre interrogativo de lugar predominante en Taiwán: 教室在哪裡？ También réplica de modesta cortesía.",
            "ejemplos": [
                "週末你想去哪裡？ — ¿Adónde quieres ir el fin de semana?",
                "他們學校在哪裡？ — ¿Dónde está su escuela?"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "place",
                "question"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_l3_zhoumo",
            "espanol": "Fin de semana",
            "tradicional": "週末",
            "pinyin": "zhōumò",
            "zhuyin": "ㄓㄡ ㄇㄛˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "周 (zhōu - ciclo)"
                },
                {
                    "type": "text",
                    "value": "末 (mò - final)"
                }
            ],
            "notas": "周 (ciclo/semana) + 末 (extremo/fin). Suele abrir la oración como marco temporal.",
            "ejemplos": [
                "我週末常運動。 — Yo hago ejercicio seguido los fines de semana.",
                "我週末常運動 — Los fines de semana suelo hacer ejercicio",
                "明天是週末，你要不要來我家？ — Mañana es fin de semana, ¿quieres venir a mi casa?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_l3_yinyue",
            "espanol": "Música",
            "tradicional": "音樂",
            "pinyin": "yīnyuè",
            "zhuyin": "ㄧㄣ ㄩㄝˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "音 (yīn - sonido)"
                },
                {
                    "type": "text",
                    "value": "樂 (yuè - música)"
                }
            ],
            "notas": "音 (sonido) + 樂 (melodía/música). Nótese que 樂 se lee yuè para música y lè para alegría (快樂).",
            "ejemplos": [
                "我媽媽喜歡聽日本音樂。 — A mi mamá le gusta escuchar música japonesa.",
                "我媽媽喜歡聽日本音樂 — A mi mamá le gusta escuchar música japonesa",
                "你喜歡聽音樂嗎？ — ¿Te gusta escuchar música?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_wangqiu",
            "espanol": "Tenis",
            "tradicional": "網球",
            "pinyin": "wǎngqiú",
            "zhuyin": "ㄨㄤˇ ㄑㄧㄡˊ",
            "categoria": "N",
            "clasificador": "id_clf_ke",
            "radicales": [
                {
                    "type": "text",
                    "value": "網 (wǎng - red)"
                },
                {
                    "type": "text",
                    "value": "球 (qiú - pelota)"
                }
            ],
            "notas": "Literalmente 'pelota de red' (網 red + 球 pelota). Verbo acompañante: 打 (dǎ wǎngqiú).",
            "ejemplos": [
                "我姐姐週末常打網球。 — Mi hermana mayor juega tenis seguido los fines de semana.",
                "我姐姐週末常打網球 — Mi hermana mayor suele jugar al tenis los fines de semana",
                "我不喜歡打網球 — No me gusta jugar al tenis"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_bangqiu",
            "espanol": "Béisbol",
            "tradicional": "棒球",
            "pinyin": "bàngqiú",
            "zhuyin": "ㄅㄤˋ ㄑㄧㄡˊ",
            "categoria": "N",
            "clasificador": "id_clf_ke",
            "radicales": [
                {
                    "type": "text",
                    "value": "棒 (bàng - palo/bate)"
                },
                {
                    "type": "text",
                    "value": "球 (qiú - pelota)"
                }
            ],
            "notas": "Literalmente 'pelota de bate'. Es el deporte rey tradicional y más popular de Taiwán. Verbo: 打.",
            "ejemplos": [
                "網球、棒球，我都喜歡。 — El tenis y el béisbol, ambos me gustan.",
                "網球、棒球，我都喜歡 — Me gustan tanto el tenis como el béisbol",
                "林先生喜歡打棒球 — A el señor Lin le gusta jugar al béisbol"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_lanqiu",
            "espanol": "Baloncesto, básquetbol",
            "tradicional": "籃球",
            "pinyin": "lánqiú",
            "zhuyin": "ㄌㄢˊ ㄑㄧㄡˊ",
            "categoria": "N",
            "clasificador": "id_clf_ke",
            "radicales": [
                {
                    "type": "text",
                    "value": "籃 (lán - canasta)"
                },
                {
                    "type": "text",
                    "value": "球 (qiú - pelota)"
                }
            ],
            "notas": "Literalmente 'pelota de canasta' (con radical de bambú 竹 por las cestas antiguas). Verbo: 打.",
            "ejemplos": [
                "林先生常打籃球。 — el señor Lin juega baloncesto seguido.",
                "林先生常打籃球 — el señor Lin juega a menudo al baloncesto",
                "我們週末去打籃球，怎麼樣？ — ¿Qué te parece si vamos a jugar al baloncesto el fin de semana?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_zuqiu",
            "espanol": "Fútbol",
            "tradicional": "足球",
            "pinyin": "zúqiú",
            "zhuyin": "ㄗㄨˊ ㄑㄧㄡˊ",
            "categoria": "N",
            "clasificador": "id_clf_ke",
            "radicales": [
                {
                    "type": "text",
                    "value": "足 (zú - pie)"
                },
                {
                    "type": "text",
                    "value": "球 (qiú - pelota)"
                }
            ],
            "notas": "Literalmente 'pelota de pie' (足 pie + 球 pelota). Verbo acompañante: 踢 (tī zúqiú).",
            "ejemplos": [
                "李先生不常踢足球。 — el señor Li no juega fútbol muy seguido.",
                "我覺得踢足球很好玩 — Pienso que jugar al fútbol es muy divertido",
                "我們早上去踢足球，怎麼樣？ — ¿Qué tal si vamos a jugar al fútbol por la mañana?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_dianying",
            "espanol": "Película",
            "tradicional": "電影",
            "pinyin": "diànyǐng",
            "zhuyin": "ㄉㄧㄢˋ ㄧㄥˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "電 (diàn - electricidad)"
                },
                {
                    "type": "text",
                    "value": "影 (yǐng - sombra)"
                }
            ],
            "notas": "Literalmente 'sombras eléctricas'. Acción verbal principal: 看電影 (ver una película). Clasificador: 部 (bù).",
            "ejemplos": [
                "臺灣電影和美國電影都很好看。 — Tanto las películas taiwanesas como las estadounidenses son muy buenas.",
                "今天晚上我們去看電影，好不好？ — Vamos al cine esta noche, ¿te parece bien?",
                "臺灣電影和美國電影都很好看 — Tanto las películas taiwanesas como las estadounidenses son muy buenas"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_ni_fem",
            "espanol": "Tú (femenino)",
            "tradicional": "妳",
            "pinyin": "nǐ",
            "zhuyin": "ㄋㄧˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "女 (nǚ - mujer)"
                },
                {
                    "type": "text",
                    "value": "尔 (ěr - tú)"
                }
            ],
            "notas": "Variante gráfica femenina de 你 con radical de mujer 女. De uso común en cartas y mensajería escrita.",
            "ejemplos": [
                "請問妳是王小姐嗎？ — Disculpe, ¿es usted la señorita Wang?",
                "妳想看美國電影還是臺灣電影？ — ¿Quieres ver una película estadounidense o una taiwanesa?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "id_l3_zhongwen",
            "espanol": "Idioma chino",
            "tradicional": "中文",
            "pinyin": "Zhōngwén",
            "zhuyin": "ㄓㄨㄥ ㄨㄣ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "中 (zhōng - centro)"
                },
                {
                    "type": "text",
                    "value": "文 (wén - texto)"
                }
            ],
            "notas": "Lengua y escritura china. En Taiwán también se denomina habitualmente 國語 (Guóyǔ) o 華語 (Huáyǔ).",
            "ejemplos": [
                "我覺得學中文很好玩。 — Creo que aprender chino es muy divertido.",
                "我覺得中文很好玩 — Pienso que el idioma chino es muy divertido y ameno",
                "看電影可以學中文 — Ver películas sirve para aprender chino"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_wanfan",
            "espanol": "Cena",
            "tradicional": "晚飯",
            "pinyin": "wǎnfàn",
            "zhuyin": "ㄨㄢˇ ㄈㄢˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "晚 (wǎn - noche)"
                },
                {
                    "type": "text",
                    "value": "飯 (fàn - comida)"
                }
            ],
            "notas": "晚 (noche) + 飯 (comida/arroz). Comparar con 早飯 (desayuno) y 午飯 (almuerzo). Verbo: 吃晚飯.",
            "ejemplos": [
                "我們今天一起吃晚飯，怎麼樣？ — Hoy cenamos juntos, ¿qué te parece?",
                "晚上要不要一起吃晚飯？ — ¿Cenamos juntos esta noche?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_cai",
            "espanol": "Cocina, plato, comida típica",
            "tradicional": "菜",
            "pinyin": "cài",
            "zhuyin": "ㄘㄞˋ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "艹 (cǎo - hierba)"
                },
                {
                    "type": "text",
                    "value": "采 (cǎi - cosechar)"
                }
            ],
            "notas": "Abarca: 1) Cocina de un país (臺灣菜, 越南菜), 2) Plato servido en mesa, 3) Hortalizas.",
            "ejemplos": [
                "妳喜歡吃哪國菜？ — ¿Comida de qué país te gusta comer?",
                "今天晚上我們吃越南菜吧！ — ¡Cenemos comida vietnamita esta noche!"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l3_yuenan",
            "espanol": "Vietnam",
            "tradicional": "越南",
            "pinyin": "Yuènán",
            "zhuyin": "ㄩㄝˋ ㄋㄢˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "越 (yuè - cruzar)"
                },
                {
                    "type": "text",
                    "value": "南 (nán - sur)"
                }
            ],
            "notas": "País con estrechos lazos culturales y gastronómicos en Taiwán. la señorita Chen en el método es vietnamita.",
            "ejemplos": [
                "陳小姐是越南人。 — la señorita Chen es vietnamita.",
                "陳小姐是越南人 — la señorita Chen es vietnamita",
                "我很喜歡吃越南菜 — Me gusta mucho comer comida vietnamita"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l4_qian",
            "espanol": "Dinero",
            "tradicional": "錢",
            "pinyin": "qián",
            "zhuyin": "ㄑㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "金 / 釒(jīn - metal/oro)"
                },
                {
                    "type": "text",
                    "value": "戔 (jiān - pequeño/lanzas)"
                }
            ],
            "notas": "Dinero o moneda. Con radical de metal (釒). Forma base de preguntas de precio: 多少錢？ (¿Cuánto cuesta?).",
            "ejemplos": [
                "今天的晚飯一共多少錢？ — ¿Cuánto cuesta en total la cena de hoy?",
                "我沒有很多錢。 — No tengo mucho dinero.",
                "這支手機要多少錢？ — ¿Cuánto dinero cuesta este teléfono celular?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l4_laoban",
            "espanol": "Dueño de tienda, jefe",
            "tradicional": "老闆",
            "pinyin": "lǎobǎn",
            "zhuyin": "ㄌㄠˇ ㄅㄢˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "老 (lǎo - viejo/respetado)"
                },
                {
                    "type": "text",
                    "value": "木 (mù - madera)"
                },
                {
                    "type": "text",
                    "value": "反 (fǎn - opuesto)"
                }
            ],
            "notas": "Dueño o encargado de un negocio o puesto. Tratamiento cotidiano y amable al dirigirse al dependiente en Taiwán.",
            "ejemplos": [
                "我的老闆週末想去學中文。 — Mi jefe quiere ir a estudiar chino el fin de semana.",
                "老闆，我要一杯烏龍茶！ — ¡Jefe, quiero un té Oolong!",
                "那個老闆人很好，常請我們吃東西。 — Ese dueño es muy amable, a menudo nos invita a comer algo."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_l4_shouji",
            "espanol": "Teléfono celular, móvil",
            "tradicional": "手機",
            "pinyin": "shǒujī",
            "zhuyin": "ㄕㄡˇ ㄐㄧ",
            "categoria": "N",
            "clasificador": "id_clf_zhi_phone",
            "radicales": [
                {
                    "type": "text",
                    "value": "手 (shǒu - mano)"
                },
                {
                    "type": "text",
                    "value": "木 (mù - madera)"
                },
                {
                    "type": "text",
                    "value": "幾 (jī - máquina/mesa)"
                }
            ],
            "notas": "Literalmente 'máquina de mano': teléfono celular o smartphone. Su clasificador habitual es 支 (zhī).",
            "ejemplos": [
                "你覺得這兩支新手機怎麼樣？ — ¿Qué te parecen estos dos teléfonos celulares nuevos?",
                "我的手機很舊，我想買新的。 — Mi teléfono móvil es muy viejo, quiero comprar uno nuevo.",
                "這支手機能不能上網？ — ¿Puede este teléfono conectarse a internet?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l4_baozi",
            "espanol": "Panecillos rellenos al vapor (baozi)",
            "tradicional": "包子",
            "pinyin": "bāozi",
            "zhuyin": "ㄅㄠ ˙ㄗ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "勹 (bāo - envolver)"
                },
                {
                    "type": "text",
                    "value": "巳 (sì - serpiente)"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - semilla/niño)"
                }
            ],
            "notas": "Bollo al vapor esponjoso relleno de carne o verduras. Desayuno o merienda clásica y muy popular en Taiwán.",
            "ejemplos": [
                "這個包子不熱，我不喜歡。 — Este panecillo al vapor no está caliente, no me gusta.",
                "老闆，我要買三個熱包子。 — Jefe, quiero comprar tres baozis calientes.",
                "這家店的包子非常好吃。 — Los baozis de este local son riquísimos."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l5_niurou",
            "espanol": "Carne de res",
            "tradicional": "牛肉",
            "pinyin": "niúròu",
            "zhuyin": "ㄋㄧㄡˊ ㄖㄡˋ",
            "categoria": "N",
            "clasificador": "id_clf_wan",
            "radicales": [
                {
                    "type": "text",
                    "value": "牛 (niú - buey/vaca)"
                },
                {
                    "type": "text",
                    "value": "肉 (ròu - carne)"
                }
            ],
            "notas": "Sustantivo para la carne de vaca o buey.",
            "ejemplos": [
                "我不喜歡吃牛肉。 — No me gusta comer carne de res.",
                "這碗牛肉麵真好吃 — Este tazón de fideos con carne de res es realmente delicioso",
                "你不吃牛肉嗎？ — ¿No comes carne de res?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l5_mian",
            "espanol": "Fideos",
            "tradicional": "麵",
            "pinyin": "miàn",
            "zhuyin": "ㄇㄧㄢˋ",
            "categoria": "N",
            "clasificador": "id_clf_wan",
            "radicales": [
                {
                    "type": "text",
                    "value": "麥 (mài - trigo)"
                },
                {
                    "type": "text",
                    "value": "丏 (miǎn - cubrir)"
                }
            ],
            "notas": "Sustantivo para fideos de trigo.",
            "ejemplos": [
                "你喜歡吃牛肉麵嗎？ — ¿Te gusta comer sopa de fideos con carne de res?",
                "我想吃一碗麵 — Quiero comer un tazón de fideos",
                "這家店的麵很有名 — Los fideos de este restaurante son muy famosos"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l5_xiaochi",
            "espanol": "Antojito, bocadillo tradicional, tentempié",
            "tradicional": "小吃",
            "pinyin": "xiǎochī",
            "zhuyin": "ㄒㄧㄠˇ ㄔ",
            "categoria": "N",
            "clasificador": "id_clf_zhong",
            "radicales": [
                {
                    "type": "text",
                    "value": "小 (xiǎo - pequeño)"
                },
                {
                    "type": "text",
                    "value": "吃 (chī - comer)"
                }
            ],
            "notas": "Plato callejero o bocadillo típico tradicional.",
            "ejemplos": [
                "你喜歡吃什麼小吃？ — ¿Qué bocadillos tradicionales te gusta comer?",
                "夜市有很多臺灣小吃 — En el mercado nocturno hay muchos aperitivos taiwaneses",
                "你想吃什麼小吃？ — ¿Qué aperitivo quieres comer?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l5_tang",
            "espanol": "Sopa, caldo",
            "tradicional": "湯",
            "pinyin": "tāng",
            "zhuyin": "ㄊㄤ",
            "categoria": "N",
            "clasificador": "id_clf_wan",
            "radicales": [
                {
                    "type": "text",
                    "value": "氵 (shuǐ - agua)"
                },
                {
                    "type": "text",
                    "value": "昜 (yáng - sol/brillante)"
                }
            ],
            "notas": "Sustantivo para sopa o caldo.",
            "ejemplos": [
                "我覺得牛肉湯很好喝。 — Me parece que la sopa de carne de res es muy rica.",
                "這碗牛肉湯太好喝了 — Este tazón de sopa de carne de res está riquísimo",
                "你想喝什麼湯？ — ¿Qué sopa quieres tomar?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l5_dian",
            "espanol": "Tienda, local, establecimiento",
            "tradicional": "店",
            "pinyin": "diàn",
            "zhuyin": "ㄉㄧㄢˋ",
            "categoria": "N",
            "clasificador": "id_clf_jia_shop",
            "radicales": [
                {
                    "type": "text",
                    "value": "广 (yǎn - cobijo/edificio)"
                },
                {
                    "type": "text",
                    "value": "占 (zhàn - ocupar)"
                }
            ],
            "notas": "Local comercial o tienda pequeña.",
            "ejemplos": [
                "那家牛肉麵店很有名。 — Ese restaurante de fideos con carne de res es muy famoso.",
                "這家店賣很好喝的茶 — Esta tienda vende un té muy rico",
                "我們去那家店點菜吧 — Vayamos a esa tienda a pedir platos"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l5_canting",
            "espanol": "Restaurante, comedor",
            "tradicional": "餐廳",
            "pinyin": "cāntīng",
            "zhuyin": "ㄘㄢ ㄊㄧㄥ",
            "categoria": "N",
            "clasificador": "id_clf_jia_shop",
            "radicales": [
                {
                    "type": "text",
                    "value": "餐 (cān - comida/alimento)"
                },
                {
                    "type": "text",
                    "value": "廳 (tīng - sala/pabellón)"
                }
            ],
            "notas": "Restaurante o comedor formal.",
            "ejemplos": [
                "我和家人常常去那家餐廳吃晚飯。 — Mi familia y yo vamos seguido a ese restaurante a cenar.",
                "昨天我們去那家餐廳吃飯 — Ayer fuimos a ese restaurante a comer",
                "這家餐廳的菜非常辣 — La comida de este restaurante es sumamente picante"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l5_ziji",
            "espanol": "Uno mismo, a solas",
            "tradicional": "自己",
            "pinyin": "zìjǐ",
            "zhuyin": "ㄗˋ ㄐㄧˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "自 (zì - propio)"
                },
                {
                    "type": "text",
                    "value": "己 (jǐ - uno mismo)"
                }
            ],
            "notas": "Pronombre reflexivo enfático (yo mismo / por su propia cuenta).",
            "ejemplos": [
                "你喜歡不喜歡自己一個人去看電影？ — ¿Te gusta o no ir a ver películas tú solo?",
                "我喜歡自己做飯 — Me gusta cocinar yo mismo",
                "他自己一個人去臺灣旅行 — Él fue solo de viaje a Taiwán por su cuenta"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "id_l5_tiandian",
            "espanol": "Postre",
            "tradicional": "甜點",
            "pinyin": "tiándiǎn",
            "zhuyin": "ㄊㄧㄢˊ ㄉㄧㄢˇ",
            "categoria": "N",
            "clasificador": "id_clf_zhong",
            "radicales": [
                {
                    "type": "text",
                    "value": "甜 (tián - dulce)"
                },
                {
                    "type": "text",
                    "value": "點 (diǎn - bocado)"
                }
            ],
            "notas": "Dulce o postre servido tras la comida.",
            "ejemplos": [
                "王小姐喜歡做甜點。 — A la señorita Wang le gusta hacer postres.",
                "你喜歡吃什麼甜點？ — ¿Qué postre te gusta comer?",
                "這家餐廳的甜點很有名 — Los postres de este restaurante son muy famosos"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_xianzai",
            "espanol": "Ahora, en este momento",
            "tradicional": "現在",
            "pinyin": "xiànzài",
            "zhuyin": "ㄒㄧㄢˋ ㄗㄞˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "現 (xiàn - presente)"
                },
                {
                    "type": "text",
                    "value": "在 (zài - estar)"
                }
            ],
            "notas": "Jade que brilla y se hace visible en el presente. Marco temporal para 'en este momento', colocado antes del verbo.",
            "ejemplos": [
                "你爸爸媽媽現在在家嗎？ — ¿Tus papás están en casa ahora?",
                "我現在要去學校附近的咖啡店買咖啡 — Ahora voy a la cafetería cerca de la escuela a comprar café"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_l6_tamen",
            "espanol": "Ellos (solo para personas)",
            "tradicional": "他們",
            "pinyin": "tāmen",
            "zhuyin": "ㄊㄚ ˙ㄇㄣ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p3"
                },
                {
                    "type": "ref",
                    "id": "pt1"
                }
            ],
            "notas": "Pronombre de 3ª persona plural para personas: 他 (él) + 們 (sufijo plural).",
            "ejemplos": [
                "他們都會做甜點。 — Todos ellos saben hacer postres.",
                "他們都會做甜點 — Todos ellos saben hacer postres",
                "他們學校在花蓮的山上 — Su escuela está en las montañas de Hualien"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person"
            ]
        },
        {
            "id": "id_l6_shanshang",
            "espanol": "En la montaña, arriba en el cerro",
            "tradicional": "山上",
            "pinyin": "shānshàng",
            "zhuyin": "ㄕㄢ ㄕㄤˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l6_shan"
                },
                {
                    "type": "ref",
                    "id": "id_voc_shang"
                }
            ],
            "notas": "Sustantivo locativo compuesto por 山 (montaña) y 上 (encima / arriba).",
            "ejemplos": [
                "他常常到山上去運動。 — Él va a menudo a la montaña a hacer ejercicio.",
                "他常常到山上去運動 — Él suele ir a la montaña a hacer ejercicio",
                "他們學校在花蓮的山上 — Su escuela está en las montañas de Hualien"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_nali_there",
            "espanol": "Allí, allá, ese lugar",
            "tradicional": "那裡",
            "pinyin": "nàlǐ",
            "zhuyin": "ㄋㄚˋ ˙ㄌㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0mdne_r4neq"
                },
                {
                    "type": "text",
                    "value": "裡 (lǐ - lugar/interior)"
                }
            ],
            "notas": "Pronombre demostrativo de lugar distante (\"allí\", \"allá\", \"ese lugar\").",
            "ejemplos": [
                "那裡有一家有名的咖啡店。 — Allí hay una cafetería famosa.",
                "那裡有一家有名的咖啡店 — Allí hay una cafetería famosa",
                "那裡的風景一定很美 — El paisaje allí definitivamente es muy hermoso"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_fengjing",
            "espanol": "Paisaje",
            "tradicional": "風景",
            "pinyin": "fēngjǐng",
            "zhuyin": "ㄈㄥ ㄐㄧㄥˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "風 (fēng - viento)"
                },
                {
                    "type": "text",
                    "value": "景 (jǐng - vista/escena)"
                }
            ],
            "notas": "Literalmente \"viento y escena luminosa\": paisaje o vista natural.",
            "ejemplos": [
                "那裡的風景不錯，我們去那裡吧。 — El paisaje allí es bastante bonito, vayamos allá.",
                "那裡的風景不錯，我們去那裡吧 — El paisaje de allí es bueno, ¡vayamos allá!",
                "山上的風景一定很美 — El paisaje en la montaña sin duda es muy hermoso"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l6_qianmian",
            "espanol": "Adelante, enfrente, parte delantera",
            "tradicional": "前面",
            "pinyin": "qiánmiàn",
            "zhuyin": "ㄑㄧㄢˊ ㄇㄧㄢˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "前 (qián - delante)"
                },
                {
                    "type": "text",
                    "value": "面 (miàn - cara/lado)"
                }
            ],
            "notas": "Sustantivo de ubicación para la parte delantera o enfrente de algo. Antónimo: 後面.",
            "ejemplos": [
                "那家店的前面常常很多人。 — Enfrente de esa tienda suele haber mucha gente.",
                "那家店的前面常常有很多人 — Enfrente de esa tienda suele haber mucha gente",
                "他們學校前面有海，後面有山 — Delante de su escuela está el mar y detrás hay montañas"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_hai",
            "espanol": "Mar, océano",
            "tradicional": "海",
            "pinyin": "hǎi",
            "zhuyin": "ㄏㄞˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_agua_1786603351443"
                },
                {
                    "type": "text",
                    "value": "每 (měi - cada)"
                }
            ],
            "notas": "Compuesto por el radical de agua 氵 y 每 (fonético/inmensidad constante): el mar o el océano.",
            "ejemplos": [
                "李小姐很喜歡看海。 — A la señorita Li le gusta mucho contemplar el mar.",
                "李小姐很喜歡看海 — A la señorita Li le gusta mucho mirar el mar",
                "他們學校前面有海，後面有山 — Enfrente de su escuela está el mar y detrás hay montañas"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_l6_houmian",
            "espanol": "Atrás, detrás, parte trasera",
            "tradicional": "後面",
            "pinyin": "hòumiàn",
            "zhuyin": "ㄏㄡˋ ㄇㄧㄢˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "後 (hòu - detrás)"
                },
                {
                    "type": "text",
                    "value": "面 (miàn - cara/lado)"
                }
            ],
            "notas": "Sustantivo de posición para la parte trasera o detrás de una referencia. Antónimo: 前面.",
            "ejemplos": [
                "你家在這家咖啡店的後面嗎？ — ¿Tu casa está detrás de esta cafetería?",
                "圖書館後面有游泳池 — Detrás de la biblioteca hay una piscina"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_shan",
            "espanol": "Montaña, cerro",
            "tradicional": "山",
            "pinyin": "shān",
            "zhuyin": "ㄕㄢ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "山 (shān - montaña)"
                }
            ],
            "notas": "Pictograma directo del perfil de tres cumbres montañosas.",
            "ejemplos": [
                "你覺得那裡的山美不美？ — ¿Te parece que las montañas de allí son hermosas o no?",
                "他們學校前面有海，後面有山 — Delante de su escuela está el mar y detrás hay montañas"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_l6_difang",
            "espanol": "Lugar, sitio",
            "tradicional": "地方",
            "pinyin": "dìfāng",
            "zhuyin": "ㄉㄧˋ ˙ㄈㄤ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "地 (dì - tierra)"
                },
                {
                    "type": "text",
                    "value": "方 (fāng - dirección/región)"
                }
            ],
            "notas": "Sustantivo general para lugar, sitio o localidad. Clasificador: 個 (gè).",
            "ejemplos": [
                "你覺得這個地方怎麼樣？ — ¿Qué te parece este lugar?",
                "那裡真的是一個很漂亮的地方 — Allí es realmente un lugar muy bonito"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_fujin",
            "espanol": "Alrededores, cerca de aquí/allí",
            "tradicional": "附近",
            "pinyin": "fùjìn",
            "zhuyin": "ㄈㄨˋ ㄐㄧㄣˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "附 (fù - adjunto)"
                },
                {
                    "type": "ref",
                    "id": "id_l6_jin"
                }
            ],
            "notas": "Sustantivo locativo que indica las inmediaciones o cercanías de un lugar (ej. 學校附近 = cerca de la escuela).",
            "ejemplos": [
                "他家附近的山真的很漂亮。 — Las montañas cerca de su casa son de verdad muy bonitas.",
                "他家附近的山真的很漂亮 — Las montañas cerca de su casa son de verdad muy bonitas",
                "我現在要去學校附近的咖啡店買咖啡 — Ahora voy a la cafetería cerca de la escuela a comprar café"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_louxia",
            "espanol": "Piso de abajo, planta baja",
            "tradicional": "樓下",
            "pinyin": "lóuxià",
            "zhuyin": "ㄌㄡˊ ㄒㄧㄚˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l6_lou"
                },
                {
                    "type": "ref",
                    "id": "id_voc_xia"
                }
            ],
            "notas": "Sustantivo locativo compuesto por 樓 (piso/edificio) y 下 (abajo): planta baja o piso inferior.",
            "ejemplos": [
                "他去樓下做什麼？ — ¿A qué fue él al piso de abajo?",
                "我去樓下找朋友，我們要一起去上課 — Voy abajo a buscar a un amigo, vamos a ir a clase juntos"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_pengyou",
            "espanol": "Amigo/a",
            "tradicional": "朋友",
            "pinyin": "péngyǒu",
            "zhuyin": "ㄆㄥˊ ㄧㄡˇ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "朋 (péng - compañero)"
                },
                {
                    "type": "text",
                    "value": "友 (yǒu - amigo)"
                }
            ],
            "notas": "朋 muestra dos sartas de conchas iguales y 友 dos manos unidas en camaradería.",
            "ejemplos": [
                "他沒有很多朋友。 — Él no tiene muchos amigos.",
                "他沒有很多朋友 — Él no tiene muchos amigos",
                "我去樓下找朋友 — Voy al piso de abajo a buscar a un amigo"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_l6_hualian",
            "espanol": "Hualien (ciudad en la costa este de Taiwán)",
            "tradicional": "花蓮",
            "pinyin": "Huālián",
            "zhuyin": "ㄏㄨㄚ ㄌㄧㄢˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_voc_hua"
                },
                {
                    "type": "text",
                    "value": "蓮 (lián - flor de loto)"
                }
            ],
            "notas": "Nombre propio de una ciudad y condado en la costa oriental de Taiwán, célebre por sus montañas y el océano Pacífico.",
            "ejemplos": [
                "我朋友的家在花蓮。 — La casa de mi amigo está en Hualien.",
                "我朋友的家在花蓮 — La casa de mi amigo está en Hualien",
                "他們學校在花蓮的山上 — Su escuela está en las montañas de Hualien"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_zheli",
            "espanol": "Aquí, acá, este lugar",
            "tradicional": "這裡",
            "pinyin": "zhèlǐ",
            "zhuyin": "ㄓㄜˋ ˙ㄌㄧ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0jitk_kr6cx"
                },
                {
                    "type": "text",
                    "value": "裡 (lǐ - lugar/interior)"
                }
            ],
            "notas": "Pronombre demostrativo de lugar cercano (\"aquí\", \"este lugar\"). Antónimo: 那裡.",
            "ejemplos": [
                "這裡的風景很美，我們在這裡照相吧。 — El paisaje aquí es muy hermoso, tomémonos fotos aquí.",
                "這裡的風景很美，我們在這裡照相吧 — El paisaje de aquí es muy hermoso, tomemos fotos aquí",
                "這裡的學生在哪裡買東西？ — ¿Dónde compran cosas los estudiantes de aquí?"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_dongxi",
            "espanol": "Cosas, objetos",
            "tradicional": "東西",
            "pinyin": "dōngxi",
            "zhuyin": "ㄉㄨㄥ ˙ㄒㄧ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "東 (dōng - este)"
                },
                {
                    "type": "text",
                    "value": "西 (xī - oeste)"
                }
            ],
            "notas": "Literalmente \"este y oeste\" (con segundo carácter en tono neutro xī → xi): cosas u objetos en general.",
            "ejemplos": [
                "我爸爸常做好吃的東西。 — Mi papá suele preparar cosas deliciosas.",
                "我爸爸常做好吃的東西 — Mi papá suele preparar cosas deliciosas",
                "這裡的學生在哪裡買東西？ — ¿Dónde compran cosas los estudiantes de aquí?"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l6_waimian",
            "espanol": "Afuera, el exterior",
            "tradicional": "外面",
            "pinyin": "wàimiàn",
            "zhuyin": "ㄨㄞˋ ㄇㄧㄢˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "外 (wài - exterior)"
                },
                {
                    "type": "text",
                    "value": "面 (miàn - cara/lado)"
                }
            ],
            "notas": "Sustantivo de ubicación que indica el exterior o la parte de afuera. Antónimo: 裡面.",
            "ejemplos": [
                "你哥哥在圖書館外面做什麼？ — ¿Qué hace tu hermano mayor afuera de la biblioteca?",
                "這裡的學生在學校外面買東西 — Los estudiantes de aquí compran cosas afuera de la escuela"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_limian",
            "espanol": "Adentro, el interior",
            "tradicional": "裡面",
            "pinyin": "lǐmiàn",
            "zhuyin": "ㄌㄧˇ ㄇㄧㄢˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "裡 (lǐ - interior)"
                },
                {
                    "type": "text",
                    "value": "面 (miàn - cara/lado)"
                }
            ],
            "notas": "Sustantivo de ubicación que indica el interior o la parte de adentro. Antónimo: 外面.",
            "ejemplos": [
                "這家牛肉麵店外面不好看，可是裡面很漂亮。 — El exterior de este restaurante de fideos con carne no es bonito, pero por dentro es muy lindo.",
                "這家牛肉麵店外面不好看，可是裡面很漂亮 — Esta tienda de fideos con carne no se ve bien por fuera, pero por dentro es muy bonita",
                "學校裡面沒有商店 — Adentro de la escuela no hay tiendas"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_shangdian",
            "espanol": "Tienda, comercio",
            "tradicional": "商店",
            "pinyin": "shāngdiàn",
            "zhuyin": "ㄕㄤ ㄉㄧㄢˋ",
            "categoria": "N",
            "clasificador": "id_clf_jia_shop",
            "radicales": [
                {
                    "type": "text",
                    "value": "商 (shāng - comercio)"
                },
                {
                    "type": "ref",
                    "id": "id_l5_dian"
                }
            ],
            "notas": "Establecimiento comercial donde se venden productos. Clasificador: 家 (jiā).",
            "ejemplos": [
                "那家商店的東西很多也不貴，我朋友常去那裡買東西。 — Esa tienda tiene muchas cosas y no son caras; mi amigo suele ir allí de compras.",
                "那家商店的東西很多也不貴，我朋友常去那裡買東西 — Las cosas de esa tienda son muchas y no son caras, mi amigo suele ir allí a comprar",
                "學校裡面沒有商店 — Dentro de la escuela no hay tiendas"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_sushe",
            "espanol": "Dormitorio, residencia estudiantil",
            "tradicional": "宿舍",
            "pinyin": "sùshè",
            "zhuyin": "ㄙㄨˋ ㄕㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_dong",
            "radicales": [
                {
                    "type": "text",
                    "value": "宿 (sù - pernoctar)"
                },
                {
                    "type": "text",
                    "value": "舍 (shè - residencia)"
                }
            ],
            "notas": "Residencia universitaria o dormitorio colectivo para estudiantes o trabajadores.",
            "ejemplos": [
                "我覺得你們的宿舍很新也很漂亮。 — Me parece que el dormitorio de ustedes es muy nuevo y también muy bonito.",
                "我覺得你們的宿舍很新也很漂亮 — Me parece que su dormitorio estudiantil es muy nuevo y muy bonito",
                "餐廳在學生宿舍的一樓 — El restaurante está en el primer piso del dormitorio estudiantil"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_lou",
            "espanol": "Piso, planta, edificio",
            "tradicional": "樓",
            "pinyin": "lóu",
            "zhuyin": "ㄌㄡˊ",
            "categoria": "N",
            "clasificador": "id_clf_dong",
            "radicales": [
                {
                    "type": "text",
                    "value": "木 (mù - madera)"
                },
                {
                    "type": "text",
                    "value": "婁 (lóu - apilar)"
                }
            ],
            "notas": "Planta o nivel de un edificio (ej. 一樓 = primer piso, 二樓 = segundo piso).",
            "ejemplos": [
                "那家商店在二樓，不是在一樓。 — Esa tienda está en el segundo piso, no en el primero.",
                "那家商店在二樓，不是在一樓 — Esa tienda está en el segundo piso, no en el primer piso",
                "餐廳在學生宿舍的一樓 — El restaurante está en el primer piso del dormitorio estudiantil"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_dalou",
            "espanol": "Edificio de varios pisos, torre",
            "tradicional": "大樓",
            "pinyin": "dàlóu",
            "zhuyin": "ㄉㄚˋ ㄌㄡˊ",
            "categoria": "N",
            "clasificador": "id_clf_dong",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "ref",
                    "id": "id_l6_lou"
                }
            ],
            "notas": "Edificio de varios pisos. Su clasificador específico es 棟 (dòng).",
            "ejemplos": [
                "他家在這棟大樓的四樓。 — Su casa está en el cuarto piso de este edificio.",
                "他家在這棟大樓的四樓 — Su casa está en el cuarto piso de este edificio",
                "前面這棟大樓很漂亮 — Este edificio de enfrente es muy bonito"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_tushuguan",
            "espanol": "Biblioteca",
            "tradicional": "圖書館",
            "pinyin": "túshūguǎn",
            "zhuyin": "ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ",
            "categoria": "N",
            "clasificador": "id_clf_jia_shop",
            "radicales": [
                {
                    "type": "text",
                    "value": "圖 (tú - mapa/ilustración)"
                },
                {
                    "type": "ref",
                    "id": "id_mty002_shu"
                },
                {
                    "type": "text",
                    "value": "館 (guǎn - pabellón)"
                }
            ],
            "notas": "Literalmente \"pabellón 館 de mapas 圖 y libros 書\": biblioteca.",
            "ejemplos": [
                "聽說那個圖書館很美，我想去看看。 — Oí decir que esa biblioteca es muy hermosa, quiero ir a verla.",
                "聽說那個圖書館很美，我想去看看 — Oí decir que esa biblioteca es muy hermosa, quiero ir a verla",
                "圖書館後面有游泳池 — Detrás de la biblioteca hay una piscina"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_pangbian",
            "espanol": "Al lado, junto a",
            "tradicional": "旁邊",
            "pinyin": "pángbiān",
            "zhuyin": "ㄆㄤˊ ㄅㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "旁 (páng - costado)"
                },
                {
                    "type": "text",
                    "value": "邊 (biān - lado/borde)"
                }
            ],
            "notas": "Sustantivo de ubicación que indica el costado o al lado de algo.",
            "ejemplos": [
                "你們宿舍旁邊那家店的小籠包怎麼樣？ — ¿Qué tal están los xiaolongbao de la tienda al lado de su dormitorio?",
                "旁邊的那棟大樓是教室 — El edificio de al lado son las aulas"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l6_youyongchi",
            "espanol": "Piscina, alberca",
            "tradicional": "游泳池",
            "pinyin": "yóuyǒngchí",
            "zhuyin": "ㄧㄡˊ ㄩㄥˇ ㄔˊ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "游 (yóu - nadar)"
                },
                {
                    "type": "text",
                    "value": "泳 (yǒng - nadar)"
                },
                {
                    "type": "text",
                    "value": "池 (chí - estanque/alberca)"
                }
            ],
            "notas": "Compuesto por 游泳 (nadar) y 池 (estanque con el radical de agua 氵): piscina o alberca.",
            "ejemplos": [
                "那個游泳池常很多人，所以我們不常去那裡游泳。 — En esa piscina suele haber mucha gente, así que no vamos a nadar allí muy seguido.",
                "那個游泳池常有很多人，所以我們不常去那裡游泳 — En esa piscina suele haber mucha gente, por eso no solemos ir allí a nadar",
                "圖書館後面有游泳池 — Detrás de la biblioteca hay una piscina"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ]
        },
        {
            "espanol": "Qué",
            "tradicional": "什麼",
            "pinyin": "shénme",
            "zhuyin": "ㄕㄜˊ ˙ㄇㄜ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "ref",
                    "id": "id_mtfikvkd_74gu4"
                },
                {
                    "type": "text",
                    "value": "麼 (me - sufijo)"
                }
            ],
            "notas": "Pronombre interrogativo ('qué'). En la oración ocupa exactamente el lugar sintáctico donde iría la respuesta: 你喝什麼？",
            "id": "id_msr4dv0n_cd6pn",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "請問這是什麼茶？ — Disculpe, ¿qué té es este?",
                "請問你要喝什麼？ — Disculpe, ¿qué quiere tomar?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "N",
            "semanticTags": [
                "question",
                "pronoun",
                "object"
            ]
        },
        {
            "espanol": "Quién",
            "tradicional": "誰",
            "pinyin": "shéi",
            "zhuyin": "ㄕㄟˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "言 (yán - palabra)"
                },
                {
                    "type": "text",
                    "value": "隹 (zhuī - ave)"
                }
            ],
            "notas": "Pronombre interrogativo ('quién'). En habla formal también se pronuncia shuí. Ocupa el puesto de sujeto u objeto: 他是誰？",
            "id": "id_mtffp8dh_iku4e",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "這是誰的咖啡？ — ¿De quién es este café?",
                "他是誰？ — ¿Quién es él?",
                "那是誰的書？ — ¿De quién es ese libro?"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "N",
            "semanticTags": [
                "pronoun",
                "person",
                "question"
            ]
        },
        {
            "id": "id_l7_ktv",
            "tradicional": "KTV",
            "pinyin": "KTV",
            "zhuyin": "KTV",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_clf_jia_shop",
            "libro": 1,
            "leccion": 7,
            "espanol": "Karaoke (KTV)",
            "radicales": [
                {
                    "type": "text",
                    "value": "KTV (Karaoke Television)"
                }
            ],
            "notas": "Establecimiento de karaoke con salas privadas muy popular en Taiwán. Clasificador: 家 (jiā).",
            "ejemplos": [
                "臺灣有很多KTV，在那裡可以唱歌，也可以吃東西。 — En Taiwán hay muchos KTV; allí se puede cantar y también comer algo."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_voc_zhongwu",
            "espanol": "Mediodía",
            "tradicional": "中午",
            "pinyin": "zhōngwǔ",
            "zhuyin": "ㄓㄨㄥ ㄨˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn2p70_9qg74"
                },
                {
                    "type": "text",
                    "value": "午 (wǔ - mediodía)"
                }
            ],
            "notas": "Punto medio del día (alrededor de las 12:00), hora habitual del almuerzo.",
            "ejemplos": [
                "陳小姐和林先生今天中午一起在學校餐廳吃飯。 — la señorita Chen y el señor Lin comen juntos hoy al mediodía en la cafetería de la escuela.",
                "中午十二點我們一起吃午飯 — A las doce del mediodía almorzamos juntos"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_l7_yinhang",
            "tradicional": "銀行",
            "pinyin": "yínháng",
            "zhuyin": "ㄧㄣˊ ㄏㄤˊ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_clf_jia_shop",
            "libro": 1,
            "leccion": 7,
            "espanol": "Banco",
            "radicales": [
                {
                    "type": "text",
                    "value": "銀 (yín - plata)"
                },
                {
                    "type": "text",
                    "value": "行 (háng - casa comercial/oficio)"
                }
            ],
            "notas": "Literalmente «casa de la plata». Aquí 行 se pronuncia háng (gremio o institución). Clasificador: 家 (jiā).",
            "ejemplos": [
                "我們學校後面有一家銀行。 — Detrás de nuestra escuela hay un banco."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_voc_shihou",
            "espanol": "Cuándo (en 什麼時候), momento, tiempo",
            "tradicional": "時候",
            "pinyin": "shíhòu",
            "zhuyin": "ㄕˊ ㄏㄡˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "時 (shí - tiempo)"
                },
                {
                    "type": "text",
                    "value": "候 (hòu - momento/esperar)"
                }
            ],
            "notas": "Combinado con 什麼 forma 什麼時候 («¿cuándo?»), o en la estructura ...的時候 («cuando / en el momento de...»).",
            "ejemplos": [
                "A：你明天什麼時候去銀行？ B：早上十一點。 — A: ¿Cuándo vas al banco mañana? B: A las once de la mañana."
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_voc_houtian",
            "espanol": "Pasado mañana",
            "tradicional": "後天",
            "pinyin": "hòutiān",
            "zhuyin": "ㄏㄡˋ ㄊㄧㄢ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "後 (hòu - después/detrás)"
                },
                {
                    "type": "text",
                    "value": "天 (tiān - día)"
                }
            ],
            "notas": "Pasado mañana (dentro de dos días).",
            "ejemplos": [
                "我後天晚上想去看電影。 — Pasado mañana por la noche quiero ir a ver una película.",
                "後天你有空嗎？ — ¿Tienes tiempo libre pasado mañana?"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_l7_daan",
            "tradicional": "大安",
            "pinyin": "Dà'ān",
            "zhuyin": "ㄉㄚˋ ㄢ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Da-an (nombre de un KTV y de un distrito en Taipéi donde también se ubica Shida)",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "text",
                    "value": "安 (ān - paz)"
                }
            ],
            "notas": "Distrito central de Taipéi (大安區) donde se encuentra la Universidad Nacional Normal de Taiwán (師大 Shīdà); también da nombre a un KTV y biblioteca.",
            "ejemplos": [
                "我和朋友常去大安圖書館看書。 — Mi amigo y yo solemos ir a la biblioteca de Da-an a leer."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l7_wucan",
            "tradicional": "午餐",
            "pinyin": "wǔcān",
            "zhuyin": "ㄨˇ ㄘㄢ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Almuerzo",
            "radicales": [
                {
                    "type": "text",
                    "value": "午 (wǔ - mediodía)"
                },
                {
                    "type": "text",
                    "value": "餐 (cān - comida)"
                }
            ],
            "notas": "Comida del mediodía / almuerzo (sinónimo de 午飯 wǔfàn, muy frecuente en Taiwán).",
            "ejemplos": [
                "你昨天幾點吃午餐？ — ¿A qué hora almorzaste ayer?"
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_xiawu",
            "espanol": "Tarde, por la tarde",
            "tradicional": "下午",
            "pinyin": "xiàwǔ",
            "zhuyin": "ㄒㄧㄚˋ ㄨˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - después/abajo)"
                },
                {
                    "type": "text",
                    "value": "午 (wǔ - mediodía)"
                }
            ],
            "notas": "Periodo posterior al mediodía hasta el anochecer (equivalente a P.M.).",
            "ejemplos": [
                "今天下午下課，我想去看電影。 — Hoy por la tarde al salir de clase, quiero ir a ver una película."
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_l7_bisai",
            "tradicional": "比賽",
            "pinyin": "bǐsài",
            "zhuyin": "ㄅㄧˇ ㄙㄞˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Partido, competencia, competición",
            "radicales": [
                {
                    "type": "text",
                    "value": "比 (bǐ - comparar/competir)"
                },
                {
                    "type": "text",
                    "value": "賽 (sài - competición)"
                }
            ],
            "notas": "Partido deportivo, torneo o competencia (ej. 網球比賽 partido de tenis, 籃球比賽 partido de baloncesto, 棒球比賽 partido de béisbol).",
            "ejemplos": [
                "我們兄弟姐妹都很喜歡看網球比賽。 — A todos nosotros, hermanos y hermanas, nos gusta mucho ver partidos de tenis."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l7_zuijin",
            "tradicional": "最近",
            "pinyin": "zuìjìn",
            "zhuyin": "ㄗㄨㄟˋ ㄐㄧㄣˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Últimamente, recientemente",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l5_zui"
                },
                {
                    "type": "ref",
                    "id": "id_l6_jin"
                }
            ],
            "notas": "Sustantivo temporal que significa «últimamente / recientemente». Como todo sustantivo de tiempo, puede ir antes o después del sujeto.",
            "ejemplos": [
                "陳小姐最近常做越南菜。 — Últimamente la señorita Chen suele preparar comida vietnamita."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_l7_shufa",
            "tradicional": "書法",
            "pinyin": "shūfǎ",
            "zhuyin": "ㄕㄨ ㄈㄚˇ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Caligrafía",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty002_shu"
                },
                {
                    "type": "text",
                    "value": "法 (fǎ - método/arte)"
                }
            ],
            "notas": "Literalmente «el método o arte de la escritura». Practicar caligrafía se dice 寫書法; clase de caligrafía es 書法課.",
            "ejemplos": [
                "很多人都覺得書法很美。 — Mucha gente opina que la caligrafía es muy bella."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_ke",
            "espanol": "Clase, lección",
            "tradicional": "課",
            "pinyin": "kè",
            "zhuyin": "ㄎㄜˋ",
            "categoria": "N",
            "clasificador": "id_clf_men",
            "radicales": [
                {
                    "type": "text",
                    "value": "言 (yán - palabra)"
                },
                {
                    "type": "text",
                    "value": "果 (guǒ - fruto)"
                }
            ],
            "notas": "Clase, asignatura o lección (ej. 中文課 clase de chino, 書法課 clase de caligrafía, 上課 entrar a clase, 下課 salir de clase).",
            "ejemplos": [
                "你每天都有中文課嗎？ — ¿Tienes clase de chino todos los días?"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_l7_zi",
            "tradicional": "字",
            "pinyin": "zì",
            "zhuyin": "ㄗˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "libro": 1,
            "leccion": 7,
            "espanol": "Carácter, letra",
            "radicales": [
                {
                    "type": "text",
                    "value": "宀 (mián - techo)"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - hijo/niño)"
                }
            ],
            "notas": "Carácter escrito o letra (ej. 中文字 caracteres chinos, 寫字 escribir caracteres). Clasificador: 個 (ge).",
            "ejemplos": [
                "我的中文字寫得不好看。 — Mis caracteres chinos no quedan bonitos al escribirlos."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_voc_shenmeshihou",
            "espanol": "¿Cuándo?",
            "tradicional": "什麼時候",
            "pinyin": "shénme shíhòu",
            "zhuyin": "ㄕㄣˊ ㄇㄜ˙ ㄕˊ ㄏㄡˋ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msr4m3d5_07106"
                },
                {
                    "type": "text",
                    "value": "時 (shí - tiempo)"
                },
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "矢 (shǐ - flecha)"
                }
            ],
            "notas": "Fórmula interrogativa temporal que se sitúa antes del verbo: 你什麼時候下課？ (¿Cuándo terminas la clase?).",
            "ejemplos": [
                "你什麼時候下課？ — ¿Cuándo sales de clase?",
                "你們什麼時候去學校？ — ¿Cuándo van a la escuela?"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time",
                "question"
            ]
        },
        {
            "id": "id_voc_jidian",
            "espanol": "¿A qué hora?",
            "tradicional": "幾點",
            "pinyin": "jǐ diǎn",
            "zhuyin": "ㄐㄧˇ ㄉㄧㄢˇ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msr4k90m_ji"
                },
                {
                    "type": "ref",
                    "id": "id_clf_dian"
                }
            ],
            "notas": "Pregunta directa para consultar la hora en punto del reloj: 現在幾點？ (¿Qué hora es ahora?).",
            "ejemplos": [
                "請問，現在幾點？ — Disculpe, ¿qué hora es ahora?",
                "你幾點去學校？ — ¿A qué hora vas a la escuela?"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "N",
            "semanticTags": [
                "time",
                "question"
            ]
        },
        {
            "id": "id_l5_choudoufu",
            "espanol": "Tofu apestoso, tofu fermentado",
            "tradicional": "臭豆腐",
            "pinyin": "chòu dòufǔ",
            "zhuyin": "ㄔㄡˋ ㄉㄡˋ ˙ㄈㄨ",
            "categoria": "N",
            "clasificador": "id_clf_kuai",
            "radicales": [
                {
                    "type": "text",
                    "value": "臭 (chòu - olor fuerte)"
                },
                {
                    "type": "text",
                    "value": "豆 (dòu - soja)"
                },
                {
                    "type": "text",
                    "value": "腐 (fǔ - fermentado)"
                }
            ],
            "notas": "Plato callejero tradicional taiwanés de tofu fermentado.",
            "ejemplos": [
                "臭豆腐是臺灣有名的小吃。 — El tofu fermentado es un bocadillo tradicional famoso de Taiwán.",
                "臺灣夜市的臭豆腐很好吃 — El tofu apestoso de los mercados nocturnos de Taiwán es muy rico",
                "你敢吃臭豆腐嗎？ — ¿Te atreves a comer tofu apestoso?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l5_xiaolongbao",
            "espanol": "Xiaolongbao (panecillos rellenos cocidos al vapor en canasta de bambú)",
            "tradicional": "小籠包",
            "pinyin": "xiǎolóngbāo",
            "zhuyin": "ㄒㄧㄠˇ ㄌㄨㄥˊ ㄅㄠ",
            "categoria": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "radicales": [
                {
                    "type": "text",
                    "value": "小 (xiǎo - pequeño)"
                },
                {
                    "type": "text",
                    "value": "籠 (lóng - cesta de bambú)"
                },
                {
                    "type": "text",
                    "value": "包 (bāo - bollo)"
                }
            ],
            "notas": "Bollitos al vapor rellenos de carne y caldo cocidos en cesta de bambú.",
            "ejemplos": [
                "我爸爸最喜歡吃小籠包。 — Lo que más le gusta comer a mi papá son los xiaolongbao.",
                "這家餐廳的小籠包很有名 — Los xiaolongbao de este restaurante son muy famosos",
                "我們點兩籠小籠包吧 — Pidamos dos canastas de xiaolongbao"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "N",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l7_xiaci",
            "tradicional": "下次",
            "pinyin": "xià cì",
            "zhuyin": "ㄒㄧㄚˋ ㄘˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "La próxima vez",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - siguiente/abajo)"
                },
                {
                    "type": "text",
                    "value": "次 (cì - vez)"
                }
            ],
            "notas": "Expresión temporal que significa «la próxima vez» (antónimo: 上次 shàng cì, la vez pasada).",
            "ejemplos": [
                "下次你想什麼時候來臺灣？ — ¿Cuándo te gustaría venir a Taiwán la próxima vez?"
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_l8_huoche",
            "tradicional": "火車",
            "pinyin": "huǒchē",
            "zhuyin": "ㄏㄨㄛˇ ㄔㄜ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Tren",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0536g_z9es3"
                },
                {
                    "type": "text",
                    "value": "車 (chē - vehículo)"
                }
            ],
            "notas": "Literalmente «vehículo de fuego» (por las antiguas locomotoras de vapor). Designa el tren convencional (a diferencia del 高鐵).",
            "ejemplos": [
                "他們想坐火車去花蓮找朋友。 — Ellos quieren tomar el tren para ir a Hualien a buscar a unos amigos."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_zhongtou",
            "tradicional": "鐘頭",
            "pinyin": "zhōngtóu",
            "zhuyin": "ㄓㄨㄥ ㄊㄡˊ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "libro": 1,
            "leccion": 8,
            "espanol": "Hora (duración)",
            "radicales": [
                {
                    "type": "text",
                    "value": "鐘 (zhōng - reloj/campana)"
                },
                {
                    "type": "text",
                    "value": "頭 (tóu - cabeza/sufijo nominal)"
                }
            ],
            "notas": "Sustantivo que expresa horas de duración (a diferencia de 點 que marca la hora del reloj). Usa el clasificador 個 (ej. 一個鐘頭 una hora, 半個鐘頭 media hora).",
            "ejemplos": [
                "從我家到學校附近的咖啡店要半個鐘頭。 — Desde mi casa hasta la cafetería cerca de la escuela toma media hora."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "time",
                "timeMeasure"
            ]
        },
        {
            "id": "id_l8_chepiao",
            "tradicional": "車票",
            "pinyin": "chēpiào",
            "zhuyin": "ㄔㄜ ㄆㄧㄠˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_mty004_zhang",
            "libro": 1,
            "leccion": 8,
            "espanol": "Boleto, billete (de tren o autobús)",
            "radicales": [
                {
                    "type": "text",
                    "value": "車 (chē - vehículo)"
                },
                {
                    "type": "text",
                    "value": "票 (piào - boleto/billete)"
                }
            ],
            "notas": "Boleto o pasaje para transporte terrestre (tren, HSR, metro o autobús). Clasificador: 張 (zhāng).",
            "ejemplos": [
                "我常在網路上買高鐵車票。 — Suelo comprar boletos del tren de alta velocidad en internet."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_zhan",
            "tradicional": "站",
            "pinyin": "zhàn",
            "zhuyin": "ㄓㄢˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Estación, parada",
            "radicales": [
                {
                    "type": "text",
                    "value": "立 (lì - estar de pie)"
                },
                {
                    "type": "text",
                    "value": "占 (zhān - ocupar)"
                }
            ],
            "notas": "Estación o parada de transporte público (ej. 火車站 estación de tren, 捷運站 estación de metro, 高鐵站 estación de HSR, 公車站 parada de autobús).",
            "ejemplos": [
                "這個火車站附近有很多商店。 — Cerca de esta estación de tren hay muchas tiendas."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_l8_tainan",
            "tradicional": "臺南",
            "pinyin": "Táinán",
            "zhuyin": "ㄊㄞˊ ㄋㄢˊ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Tainan (ciudad en el suroeste de Taiwán)",
            "radicales": [
                {
                    "type": "text",
                    "value": "臺 (tái - Taiwán)"
                },
                {
                    "type": "text",
                    "value": "南 (nán - sur)"
                }
            ],
            "notas": "Antigua capital histórica y cultural en el suroeste de Taiwán, célebre por sus templos y bocadillos tradicionales (小吃).",
            "ejemplos": [
                "聽說臺南有不少有名的小吃。 — Oí decir que en Tainan hay bastantes bocadillos tradicionales famosos."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l8_gaotie",
            "tradicional": "高鐵",
            "pinyin": "gāotiě",
            "zhuyin": "ㄍㄠ ㄊㄧㄝˇ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Tren de Alta Velocidad (HSR)",
            "radicales": [
                {
                    "type": "text",
                    "value": "高 (gāo - alto)"
                },
                {
                    "type": "text",
                    "value": "鐵 (tiě - hierro/ferrocarril)"
                }
            ],
            "notas": "Abreviatura de 高速鐵路 (ferrocarril de alta velocidad), que recorre la costa oeste de Taiwán de Taipéi a Kaohsiung.",
            "ejemplos": [
                "我不常坐火車，比較常坐高鐵。 — No suelo tomar el tren convencional; tomo con más frecuencia el tren de alta velocidad."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_tongxue",
            "tradicional": "同學",
            "pinyin": "tóngxué",
            "zhuyin": "ㄊㄨㄥˊ ㄒㄩㄝˊ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "libro": 1,
            "leccion": 8,
            "espanol": "Compañero de clase",
            "radicales": [
                {
                    "type": "text",
                    "value": "同 (tóng - mismo/juntos)"
                },
                {
                    "type": "ref",
                    "id": "id_l3_xue"
                }
            ],
            "notas": "Literalmente «estudiar juntos». Significa compañero de clase o de escuela; también se usa como vocativo hacia estudiantes.",
            "ejemplos": [
                "A：這是我的同學，他姓林。 B：林先生，你好。 — A: Este es mi compañero de clase, se apellida Lin. B: Señor Lin, hola."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "person"
            ]
        },
        {
            "id": "id_l8_gudai",
            "tradicional": "古代",
            "pinyin": "gǔdài",
            "zhuyin": "ㄍㄨˇ ㄉㄞˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Antigüedad, tiempos antiguos",
            "radicales": [
                {
                    "type": "text",
                    "value": "古 (gǔ - antiguo)"
                },
                {
                    "type": "text",
                    "value": "代 (dài - época/era)"
                }
            ],
            "notas": "Sustantivo que designa la antigüedad o épocas históricas remotas (ej. 古代的書 libros de la antigüedad).",
            "ejemplos": [
                "那個圖書館有很多古代的書。 — Esa biblioteca tiene muchos libros antiguos."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_l8_jiche",
            "tradicional": "機車",
            "pinyin": "jīchē",
            "zhuyin": "ㄐㄧ ㄔㄜ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Motocicleta, motoneta (scooter)",
            "radicales": [
                {
                    "type": "text",
                    "value": "機 (jī - motor/máquina)"
                },
                {
                    "type": "text",
                    "value": "車 (chē - vehículo)"
                }
            ],
            "notas": "Término estándar en el mandarín de Taiwán para motocicleta o scooter.",
            "ejemplos": [
                "我覺得張先生騎機車騎得太快了。 — Creo que el señor Zhang conduce la motocicleta demasiado rápido."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_jieyun",
            "tradicional": "捷運",
            "pinyin": "jiéyùn",
            "zhuyin": "ㄐㄧㄝˊ ㄩㄣˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Metro, tren metropolitano (MRT)",
            "radicales": [
                {
                    "type": "text",
                    "value": "捷 (jié - rápido/ágil)"
                },
                {
                    "type": "text",
                    "value": "運 (yùn - transporte)"
                }
            ],
            "notas": "Sistema de transporte metropolitano rápido (metro / MRT) de Taiwán.",
            "ejemplos": [
                "他家附近沒有捷運站，所以他不常坐捷運。 — Cerca de su casa no hay estación de metro, así que no suele tomar el MRT."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_gugong",
            "tradicional": "故宮",
            "pinyin": "Gùgōng",
            "zhuyin": "ㄍㄨˋ ㄍㄨㄥ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Museo Nacional del Palacio",
            "radicales": [
                {
                    "type": "text",
                    "value": "故宮 (Gùgōng - Antiguo Palacio)"
                },
                {
                    "type": "text",
                    "value": "博物院 (Bówùyuàn - Museo)"
                }
            ],
            "notas": "Forma abreviada y habitual de 故宮博物院 (Gùgōng Bówùyuàn, Museo Nacional del Palacio), célebre museo en Taipéi que alberga la colección imperial de arte e historia.",
            "ejemplos": [
                "我今天有空，想跟朋友去參觀故宮博物院。 — Hoy tengo tiempo libre y quiero ir con mis amigos a visitar el Museo Nacional del Palacio."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "n5",
            "espanol": "China",
            "tradicional": "中國",
            "pinyin": "Zhōngguó",
            "zhuyin": "ㄓㄨㄥ ㄍㄨㄛˊ",
            "categoria": "N",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn2p70_9qg74"
                },
                {
                    "type": "text",
                    "value": "國 (guó - país)"
                }
            ],
            "notas": "Literalmente «País del Centro».",
            "ejemplos": [
                "他說中國的高鐵又快又舒服。 — Él dice que el tren de alta velocidad de China es tanto rápido como cómodo."
            ],
            "posSymbol": "N",
            "semanticTags": [
                "place"
            ],
            "libro": 1,
            "leccion": 8
        },
        {
            "id": "id_l9_dianshi",
            "tradicional": "電視",
            "pinyin": "diànshì",
            "zhuyin": "ㄉㄧㄢˋ ㄕˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Televisión, televisor (TV)",
            "radicales": [
                {
                    "type": "text",
                    "value": "電 (diàn - electricidad)"
                },
                {
                    "type": "text",
                    "value": "視 (shì - visión/mirar)"
                }
            ],
            "notas": "Literalmente «visión eléctrica». Se combina con el verbo 看 (kàn): 看電視 (ver televisión).",
            "ejemplos": [
                "我有空的時候，常常在家看電視。 — Cuando tengo tiempo libre, a menudo veo televisión en casa."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l9_yingpian",
            "tradicional": "影片",
            "pinyin": "yǐngpiàn",
            "zhuyin": "ㄧㄥˇ ㄆㄧㄢˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Película, video, film",
            "radicales": [
                {
                    "type": "text",
                    "value": "影 (yǐng - imagen/sombra)"
                },
                {
                    "type": "text",
                    "value": "片 (piàn - cinta/lámina)"
                }
            ],
            "notas": "Designa tanto películas o filmes como clips de video (por ejemplo, videos en internet o YouTube).",
            "ejemplos": [
                "你喜歡看什麼影片？ — ¿Qué películas o videos te gusta ver?"
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l9_gongke",
            "tradicional": "功課",
            "pinyin": "gōngkè",
            "zhuyin": "ㄍㄨㄥ ㄎㄜˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Tarea, deberes escolares",
            "radicales": [
                {
                    "type": "text",
                    "value": "功 (gōng - trabajo/mérito)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Tareas o trabajos escolares asignados a los estudiantes. Se usa frecuentemente con el verbo 寫 (xiě) o 做 (zuò): 寫功課 / 做功課 (hacer la tarea).",
            "ejemplos": [
                "我每天都要寫很多功課。 — Todos los días tengo que hacer mucha tarea."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l9_taidong",
            "tradicional": "臺東",
            "pinyin": "Táidōng",
            "zhuyin": "ㄊㄞˊ ㄉㄨㄥ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Taitung (ciudad importante en la costa sureste de Taiwán)",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvgjyyx_mz8uu"
                },
                {
                    "type": "text",
                    "value": "東 (dōng - este)"
                }
            ],
            "notas": "Importante ciudad y condado ubicado en la costa sureste de Taiwán, célebre por sus paisajes naturales, océano y aguas termales.",
            "ejemplos": [
                "臺東是一個風景非常漂亮的地方。 — Taitung es un lugar con un paisaje sumamente hermoso."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_clf_hao",
            "tradicional": "號",
            "pinyin": "hào",
            "zhuyin": "ㄏㄠˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Fecha, día del mes (número + 號)",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "虎 (hǔ - tigre)"
                }
            ],
            "notas": "Precedido de un número indica la fecha o día del mes en el habla cotidiana (ej. 八月十七號 17 de agosto). En la lengua escrita o formal suele usarse 日 (rì).",
            "ejemplos": [
                "A：你想什麼時候去參觀故宮博物院？ B：八月十七號。 — A: ¿Cuándo quieres ir a visitar el Museo Nacional del Palacio? B: El 17 de agosto."
            ],
            "fechaCreacion": "2026-09-28",
            "semanticTags": [
                "time",
                "timeMeasure"
            ]
        },
        {
            "id": "id_l9_jianyi",
            "tradicional": "建議",
            "pinyin": "jiànyì",
            "zhuyin": "ㄐㄧㄢˋ ㄧˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "libro": 1,
            "leccion": 9,
            "espanol": "Sugerencia, recomendación",
            "radicales": [
                {
                    "type": "text",
                    "value": "建 (jiàn - construir/proponer)"
                },
                {
                    "type": "text",
                    "value": "議 (yì - discutir/opinión)"
                }
            ],
            "notas": "Sustantivo que significa «sugerencia» o «recomendación» (ej. 你有什麼建議？ ¿Tienes alguna sugerencia?). Clasificador: 個.",
            "ejemplos": [
                "A：我想去花蓮玩，你有什麼建議？ B：我覺得坐火車去不錯，又便宜又可以看風景。 — A: Quiero ir a Hualien a divertirme, ¿tienes alguna sugerencia? B: Creo que ir en tren está muy bien, es barato y además se puede ver el paisaje."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l9_yeshi",
            "tradicional": "夜市",
            "pinyin": "yèshì",
            "zhuyin": "ㄧㄝˋ ㄕˋ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_mtfhewfx_gtw3b",
            "libro": 1,
            "leccion": 9,
            "espanol": "Mercado nocturno",
            "radicales": [
                {
                    "type": "text",
                    "value": "夜 (yè - noche)"
                },
                {
                    "type": "text",
                    "value": "市 (shì - mercado/ciudad)"
                }
            ],
            "notas": "Mercado al aire libre que abre por la noche, parte esencial de la cultura gastronómica y recreativa de Taiwán. Se combina con 逛 (guàng): 逛夜市 (pasear por el mercado nocturno).",
            "ejemplos": [
                "臺灣有很多有名的夜市。 — En Taiwán hay muchos mercados nocturnos famosos."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_l9_chaguan",
            "tradicional": "茶館",
            "pinyin": "cháguǎn",
            "zhuyin": "ㄔㄚˊ ㄍㄨㄢˇ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "id_clf_jia_shop",
            "libro": 1,
            "leccion": 9,
            "espanol": "Casa de té, salón de té",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvh97ru_97ysy"
                },
                {
                    "type": "text",
                    "value": "館 (guǎn - establecimiento/salón)"
                }
            ],
            "notas": "Establecimiento tradicional donde se prepara y degusta té y bocadillos (muy populares en zonas montañosas como 貓空 Māokōng). Clasificador: 家 (jiā).",
            "ejemplos": [
                "我最近不忙，常去山上的茶館喝茶。 — Últimamente no estoy ocupado y suelo ir a la casa de té en la montaña a tomar té."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_l9_maokong",
            "tradicional": "貓空",
            "pinyin": "Māokōng",
            "zhuyin": "ㄇㄠ ㄎㄨㄥ",
            "categoria": "N",
            "posSymbol": "N",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Maokong (zona montañosa en Taipéi famosa por su té y paisajes)",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n8"
                },
                {
                    "type": "text",
                    "value": "空 (kōng - hueco/cielo)"
                }
            ],
            "notas": "Lugar imprescindible para visitar en las montañas del sur de Taipéi (distrito de Wenshan), famoso por sus casas de té (茶館), cultivo de té y vistas panorámicas.",
            "ejemplos": [
                "貓空的風景很美，那裡的茶也很好喝。 — El paisaje de Maokong es muy hermoso, y el té de allí también es muy rico."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "place"
            ]
        }
    ],
    "verbos": [
        {
            "id": "v1",
            "espanol": "Ser",
            "tradicional": "是",
            "pinyin": "shì",
            "zhuyin": "ㄕˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                },
                {
                    "type": "text",
                    "value": "正 (zhèng - recto)"
                }
            ],
            "notas": "El sol en el cenit como símbolo de verdad y rectitud. Copulativo 'ser'. Nunca une sujeto con adjetivo calificativo simple.",
            "ejemplos": [
                "我是李先生 — Yo soy el señor Li",
                "他是美國人 — Él es estadounidense"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState",
                "copula"
            ]
        },
        {
            "id": "v2",
            "espanol": "Amar",
            "tradicional": "愛",
            "pinyin": "ài",
            "zhuyin": "ㄞˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "爫 (zhǎo - garra)"
                },
                {
                    "type": "text",
                    "value": "冖 (mì - cubierta)"
                },
                {
                    "type": "ref",
                    "id": "id_mtlt07kj_ddod0"
                },
                {
                    "type": "text",
                    "value": "友 (yǒu - amigo)"
                }
            ],
            "notas": "En la grafía tradicional cobija un corazón 心 en su centro (el amor nace del corazón y se comparte con afecto).",
            "ejemplos": [
                "我愛你 — Te amo / Te quiero",
                "我們都愛臺灣 — Todos amamos Taiwán"
            ],
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ]
        },
        {
            "espanol": "Tener, haber",
            "tradicional": "有",
            "pinyin": "yǒu",
            "zhuyin": "ㄧㄡˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "𠂇 (yòu - mano)"
                },
                {
                    "type": "text",
                    "value": "月 (ròu - carne)"
                }
            ],
            "notas": "Una mano sosteniendo una porción de carne como provisión. Su negación es invariablemente 沒有 (méiyǒu), nunca 不有.",
            "ejemplos": [
                "你家有烏龍茶嗎？ — ¿En tu casa tienen té Oolong?",
                "我有三張照片 — Tengo tres fotos",
                "你有沒有兄弟？ — ¿Tienes hermanos varones?"
            ],
            "id": "id_msikgc9s_g7seh",
            "fechaCreacion": "2026-08-07",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "action",
                "possession",
                "existential"
            ]
        },
        {
            "espanol": "No tener",
            "tradicional": "沒有",
            "pinyin": "méiyǒu",
            "zhuyin": "ㄇㄟˊ ㄧㄡˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty032_mei"
                },
                {
                    "type": "ref",
                    "id": "id_msikgc9s_g7seh"
                }
            ],
            "notas": "Negación obligatoria de 有 ('no tener' o 'no haber'). Se usa también como respuesta breve: 沒有 (todavía no / no).",
            "ejemplos": [
                "我沒有書 — No tengo libros",
                "他沒有兄弟姐妹 — Él no tiene hermanos ni hermanas"
            ],
            "id": "id_msikk3ee_c6734",
            "fechaCreacion": "2026-08-07",
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action",
                "possession",
                "existential"
            ]
        },
        {
            "espanol": "Comer",
            "tradicional": "吃",
            "pinyin": "chī",
            "zhuyin": "ㄔ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "乞 (qǐ - pedir)"
                }
            ],
            "notas": "La boca 口 abierta esperando el alimento. Verbo básico para ingerir comida sólida.",
            "id": "id_mspmonrk_kj3kn",
            "fechaCreacion": "2026-08-12",
            "ejemplos": [
                "我很喜歡吃越南菜和日本菜。 — Me gusta mucho comer comida vietnamita y comida japonesa.",
                "你吃牛肉嗎？ — ¿Comes carne de res?",
                "我不吃肉 — No como carne"
            ],
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "espanol": "Beber / Tomar",
            "tradicional": "喝",
            "pinyin": "hē",
            "zhuyin": "ㄏㄜ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "曷 (hé - sed)"
                }
            ],
            "notas": "La boca 口 que busca saciar la sed 曷. Verbo exclusivo para ingerir bebidas y líquidos (agua, té, café).",
            "id": "id_msr421dy_83jqz",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "你喝什麼？ — ¿Qué bebes?",
                "我不喝茶 — Yo no tomo té"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "espanol": "Gustar",
            "tradicional": "喜歡",
            "pinyin": "xǐhuān",
            "zhuyin": "ㄒㄧˇ ㄏㄨㄢ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "喜 (xǐ - alegría)"
                },
                {
                    "type": "text",
                    "value": "歡 (huān - regocijo)"
                }
            ],
            "notas": "Doble expresión de júbilo y celebración. Acepta tanto sustantivos (喜歡茶) como cláusulas verbales (喜歡看電影).",
            "id": "id_msr45d21_4cgg5",
            "fechaCreacion": "2026-08-13",
            "ejemplos": [
                "陳小姐很喜歡臺灣 — A la señorita Chen le gusta mucho Taiwán",
                "臺灣人喜歡喝烏龍茶 — A los taiwaneses les gusta tomar té Oolong"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState",
                "hasDegree"
            ]
        },
        {
            "espanol": "Venir",
            "tradicional": "來",
            "pinyin": "lái",
            "zhuyin": "ㄌㄞˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "木 (mù - árbol)"
                }
            ],
            "notas": "Pictograma arcaico de una espiga de trigo que llegó de tierras lejanas. Verbo de desplazamiento hacia donde está el hablante.",
            "id": "id_mtvfh8aa_8aaax",
            "fechaCreacion": "2026-09-10",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ],
            "ejemplos": [
                "陳小姐來臺灣 — la señorita Chen viene a Taiwán",
                "李先生來接我 — el señor Li viene a recogerme"
            ]
        },
        {
            "espanol": "Llamarse",
            "tradicional": "叫",
            "pinyin": "jiào",
            "zhuyin": "ㄐㄧㄠˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "丩 (jiū - sonido)"
                }
            ],
            "notas": "Verbo estativo transitivo (Vst): \"llamarse\" (nombre de pila o nombre completo). En negación requiere conservar el nombre (不叫王先生, nunca *不叫 aislado).",
            "id": "id_mtvggz7s_l22ll",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "我姓王，叫王先生 — Me apellido Wang y me llamo el señor Wang",
                "他不叫王先生 — Él no se llama el señor Wang"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ]
        },
        {
            "espanol": "Por favor / Invitar",
            "tradicional": "請",
            "pinyin": "qǐng",
            "zhuyin": "ㄑㄧㄥˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "言 (yán - palabra)"
                },
                {
                    "type": "text",
                    "value": "青 (qīng - verde)"
                }
            ],
            "notas": "Palabras amables y diáfanas. Ante un verbo denota cortesía (請坐 = siéntese); seguido de persona denota invitar (我請你).",
            "id": "id_mtvh6q8e_qg8ox",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "李先生，請喝茶 — Señor Li, por favor tome té"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "espanol": "Querer",
            "tradicional": "要",
            "pinyin": "yào",
            "zhuyin": "ㄧㄠˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "覀 (yà - cubrir)"
                },
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                }
            ],
            "notas": "Pictograma de una mujer con las manos en la cintura señalando lo esencial. Expresa voluntad o futuro inmediato; negación: 不要.",
            "id": "id_mtvifgj8_j51mk",
            "fechaCreacion": "2026-09-10",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "semanticTags": [
                "modal"
            ],
            "ejemplos": [
                "請問你要喝什麼？ — Disculpe, ¿qué quiere beber?",
                "王先生要不要喝咖啡？ — ¿el señor Wang quiere o no tomar café?"
            ]
        },
        {
            "id": "id_mty001_kan",
            "espanol": "Mirar, ver",
            "tradicional": "看",
            "pinyin": "kàn",
            "zhuyin": "ㄎㄢˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "手 (shǒu - mano)"
                },
                {
                    "type": "text",
                    "value": "目 (mù - ojo)"
                }
            ],
            "notas": "Una mano 手 puesta sobre el ojo 目 a modo de visera para otear a la distancia. Abarca ver, mirar y leer (看書).",
            "ejemplos": [
                "我週末常去看電影。 — Los fines de semana suelo ir a ver películas.",
                "你看！ — ¡Mira!",
                "我看書 — Yo leo un libro",
                "我看書法展覽 — Miro la exposición de caligrafía"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_mty022_zuo",
            "espanol": "Sentarse",
            "tradicional": "坐",
            "pinyin": "zuò",
            "zhuyin": "ㄗㄨㄛˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                }
            ],
            "notas": "Ideograma explícito: dos personas 人 sentadas frente a frente sobre la tierra 土 conversando amistosamente.",
            "ejemplos": [
                "歡迎你們來，請坐。 — Bienvenidos, tomen asiento por favor.",
                "請坐 — Por favor, tome asiento / siéntese",
                "請進，請坐 — Por favor pase, tome asiento"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "semanticTags": [
                "action",
                "intransitive",
                "allowsPostPlace"
            ]
        },
        {
            "id": "id_mty025_zhaoxiang",
            "espanol": "Tomar fotos",
            "tradicional": "照相",
            "pinyin": "zhàoxiàng",
            "zhuyin": "ㄓㄠˋ ㄒㄧㄤˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msk0536g_z9es3"
                },
                {
                    "type": "text",
                    "value": "相 (xiàng - apariencia)"
                }
            ],
            "notas": "Iluminar con fuego 灬 la apariencia 相 de las cosas. Verbo separable (V-O): al cuantificar se separa (照一張相).",
            "ejemplos": [
                "你們要不要照相？ — ¿Quieren tomarse una foto o no?",
                "我們要照相 — Queremos tomarnos fotos",
                "照一張相 — Tomar una foto"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "照",
                "相"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "id": "id_mty031_kanshu",
            "espanol": "Leer (libros), estudiar",
            "tradicional": "看書",
            "pinyin": "kànshū",
            "zhuyin": "ㄎㄢˋ ㄕㄨ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty001_kan"
                },
                {
                    "type": "ref",
                    "id": "id_mty002_shu"
                }
            ],
            "notas": "Mirar 看 caracteres impresos en un libro 書. Estructura separable: 看一本好書 (leer un buen libro).",
            "ejemplos": [
                "我家的人都不喜歡看書。 — A nadie en mi familia le gusta leer libros.",
                "我喜歡看書 — Me gusta leer",
                "他在家看書 — Él lee libros en casa"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "看",
                "書"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "espanol": "Recoger (a alguien)",
            "tradicional": "接",
            "pinyin": "jiē",
            "zhuyin": "ㄐㄧㄝ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "扌 (shǒu - mano)"
                },
                {
                    "type": "text",
                    "value": "妾 (qiè - doncella)"
                }
            ],
            "notas": "Extender la mano para recibir a quien llega. Frecuente al acudir al aeropuerto o estación a recoger a alguien.",
            "id": "id_mtvfxlqp_7ey6d",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "李先生來接我 — el señor Li viene a recogerme",
                "你來接我們嗎？ — ¿Vienes a recogernos?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_xiuxi",
            "espanol": "Descansar",
            "tradicional": "休息",
            "pinyin": "xiūxí",
            "zhuyin": "ㄒㄧㄡ ㄒㄧˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "休 (xiū - descansar)"
                },
                {
                    "type": "text",
                    "value": "息 (xí - aliento)"
                }
            ],
            "notas": "Una persona recostada a la sombra de un árbol 木 mientras su corazón 心 y respiración recobran la calma.",
            "ejemplos": [
                "我們休息十分鐘 — Descansamos diez minutos",
                "請好好休息 — Por favor descansa bien"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "semanticTags": [
                "action",
                "intransitive"
            ]
        },
        {
            "id": "id_voc_shuo",
            "espanol": "Decir, hablar",
            "tradicional": "說",
            "pinyin": "shuō",
            "zhuyin": "ㄕㄨㄛ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "言 (yán - palabra)"
                },
                {
                    "type": "text",
                    "value": "兌 (duì - comunicar)"
                }
            ],
            "notas": "Palabras 言 que abren el entendimiento 兌 de quien escucha. Verbo nuclear para emitir lenguaje: 說中文, 請再說一次.",
            "ejemplos": [
                "王先生說：「我是美國人。」 — el señor Wang dijo: «Soy estadounidense».",
                "請說中文 — Por favor hable en chino",
                "他說得很清楚 — Él lo dice muy claramente"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_mai",
            "espanol": "Comprar",
            "tradicional": "買",
            "pinyin": "mǎi",
            "zhuyin": "ㄇㄞˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "罒 (wǎng - red)"
                },
                {
                    "type": "text",
                    "value": "貝 (bèi - concha/moneda)"
                }
            ],
            "notas": "Una red que recoge conchas monetarias 貝. Tono 3 (mǎi). No confundir con 賣 (mài, tono 4, vender).",
            "ejemplos": [
                "我想買臺灣的烏龍茶。 — Quiero comprar té Oolong de Taiwán.",
                "你要買什麼？ — ¿Qué deseas comprar?",
                "我在書店買了一本漢字書 — Compré un libro de caracteres chinos en la librería"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_zuo",
            "espanol": "Hacer",
            "tradicional": "做",
            "pinyin": "zuò",
            "zhuyin": "ㄗㄨㄛˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "故 (gù - causa)"
                }
            ],
            "notas": "Una persona en actividad práctica transformando las cosas. Verbo nuclear para realizar o elaborar: 做菜, 做作業.",
            "ejemplos": [
                "他在做什麼？ — ¿Qué está haciendo él?",
                "我喜歡做菜 — Me gusta cocinar / preparar comida"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_cha",
            "espanol": "Faltar (para la hora)",
            "tradicional": "差",
            "pinyin": "chà",
            "zhuyin": "ㄔㄚ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "羊 (yáng - oveja)"
                },
                {
                    "type": "text",
                    "value": "工 (gōng - trabajo)"
                }
            ],
            "notas": "Discrepancia o falta en una medida. En la hora indica los minutos que faltan para la hora siguiente: 差五分八點 (7:55).",
            "ejemplos": [
                "差十分兩點 — Diez para las dos (1:50)",
                "這兩個東西差不多 — Estas dos cosas son casi iguales"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Vpt",
            "verbSubtype": "Vpt",
            "semanticTags": [
                "process",
                "transitiveProcess"
            ]
        },
        {
            "id": "id_voc_jian_see",
            "espanol": "Verse",
            "tradicional": "見",
            "pinyin": "jiàn",
            "zhuyin": "ㄐㄧㄢˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "目 (mù - ojo)"
                },
                {
                    "type": "ref",
                    "id": "n7"
                }
            ],
            "notas": "Un ojo 目 prominente sobre piernas 儿 en marcha. Verbo de contacto visual y encuentro; clave en despedidas: 明天見.",
            "ejemplos": [
                "明天見！ — ¡Nos vemos mañana!",
                "下個禮拜見 — Nos vemos la próxima semana"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_qu",
            "espanol": "Ir",
            "tradicional": "去",
            "pinyin": "qù",
            "zhuyin": "ㄑㄩˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                },
                {
                    "type": "text",
                    "value": "厶 (sī - privado)"
                }
            ],
            "notas": "Una persona que se aleja de su morada en la tierra. Verbo de movimiento que se aleja del punto del hablante hacia un destino.",
            "ejemplos": [
                "我明天去接陳小姐。 — Mañana voy a recoger a la señorita Chen.",
                "你去教室做什麼？ — ¿A qué vas al salón de clases?",
                "我明天去臺灣 — Mañana voy a Taiwán"
            ],
            "fechaCreacion": "2026-09-28",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action",
                "intransitive",
                "directionalVerb"
            ]
        },
        {
            "id": "id_voc_chibao",
            "espanol": "Llenarse (comer)",
            "tradicional": "吃飽",
            "pinyin": "chī bǎo",
            "zhuyin": "ㄔ ㄅㄠˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mspmonrk_kj3kn"
                },
                {
                    "type": "ref",
                    "id": "id_voc_bao"
                }
            ],
            "notas": "Construcción de acción 吃 y resultado 飽 (saciado). Da origen al saludo más emblemático de Taiwán: 你吃飽了嗎？",
            "ejemplos": [
                "你吃飽了嗎？ — ¿Ya comiste? / ¿Quedaste satisfecho?",
                "大家都吃飽了 — Todos ya comieron y quedaron satisfechos"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Vp",
            "verbSubtype": "Vp",
            "semanticTags": [
                "process"
            ]
        },
        {
            "id": "id_voc_shangke",
            "espanol": "Asistir a clases, tener clase",
            "tradicional": "上課",
            "pinyin": "shàngkè",
            "zhuyin": "ㄕㄤˋ ㄎㄜˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - arriba)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Acudir a la tarima escolar a recibir la enseñanza. Antónimo exacto de 下課 (terminar la clase).",
            "ejemplos": [
                "你明天早上要去學校上課嗎？ — ¿Mañana por la mañana vas a ir a la escuela a clases?",
                "我們要一起去上課 — Vamos a ir a clase juntos"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "上",
                "課"
            ],
            "semanticTags": [
                "separable",
                "action"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_voc_shang",
            "espanol": "Subir / Cursar",
            "tradicional": "上",
            "pinyin": "shàng",
            "zhuyin": "ㄕㄤˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "卜 (bǔ - adivinar)"
                }
            ],
            "notas": "Un trazo vertical situado por encima de una línea de referencia. Como verbo denota subir o asistir a clase (上書法課).",
            "ejemplos": [
                "他上兩門選修課 — Él cursa dos materias electivas",
                "我們上課了 — Empezamos la clase"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_xia",
            "espanol": "Bajar / Terminar",
            "tradicional": "下",
            "pinyin": "xià",
            "zhuyin": "ㄒㄧㄚˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "卜 (bǔ - adivinar)"
                }
            ],
            "notas": "Un trazo situado por debajo de la línea horizontal. Como verbo denota descender o finalizar una sesión lectiva (下課).",
            "ejemplos": [
                "我們十二點下課 — Terminamos la clase a las 12:00",
                "下星期見 — Nos vemos la próxima semana"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_juede",
            "espanol": "Opinar, sentir, creer",
            "tradicional": "覺得",
            "pinyin": "juéde",
            "zhuyin": "ㄐㄩㄝˊ ˙ㄉㄜ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "見 (jiàn - percibir)"
                },
                {
                    "type": "text",
                    "value": "彳 (chì - paso)"
                }
            ],
            "notas": "Verbo de valoración y juicio personal: Sujeto + 覺得 + Opinión (ej. 我覺得很好; 你覺得怎麼樣？).",
            "ejemplos": [
                "我覺得這張照片很漂亮。 — Creo que esta foto es muy bonita.",
                "我覺得中文很有意思 — Pienso que el idioma chino es muy interesante",
                "你覺得這本書怎麼樣？ — ¿Qué te parece este libro?",
                "我覺得今天很冷 — Siento / pienso que hoy hace mucho frío"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ]
        },
        {
            "id": "id_l3_ting",
            "espanol": "Escuchar",
            "tradicional": "聽",
            "pinyin": "tīng",
            "zhuyin": "ㄊㄧㄥ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "耳 (ěr - oreja)"
                },
                {
                    "type": "text",
                    "value": "心 (xīn - corazón)"
                }
            ],
            "notas": "Escuchar con el oído 耳 atento y con el corazón 心 presente. Acción principal de percepción auditiva: 聽音樂 (escuchar música).",
            "ejemplos": [
                "林先生不喜歡聽音樂。 — A el señor Lin no le gusta escuchar música.",
                "林先生不喜歡聽音樂 — A el señor Lin no le gusta escuchar música",
                "我喜歡聽音樂和打網球 — Me gusta escuchar música y jugar al tenis"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l3_yundong",
            "espanol": "Hacer ejercicio",
            "tradicional": "運動",
            "pinyin": "yùndòng",
            "zhuyin": "ㄩㄣˋ ㄉㄨㄥˋ",
            "categoria": "V",
            "clasificador": "id_clf_ci",
            "radicales": [
                {
                    "type": "text",
                    "value": "運 (yùn - mover)"
                },
                {
                    "type": "text",
                    "value": "動 (dòng - acción)"
                }
            ],
            "notas": "Mover y transportar la energía del cuerpo con fuerza y vigor. Funciona como verbo ('ejercitarse') y como sustantivo ('el deporte').",
            "ejemplos": [
                "我爸爸、媽媽都不喜歡運動。 — Ni a mi papá ni a mi mamá les gusta hacer ejercicio.",
                "我爸爸、媽媽都不喜歡運動 — A mi papá y a mi mamá no les gusta hacer ejercicio",
                "我今天要去運動，不去你家 — Hoy voy a hacer ejercicio, no iré a tu casa"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l3_da",
            "espanol": "Jugar (deportes con las manos / pelota)",
            "tradicional": "打",
            "pinyin": "dǎ",
            "zhuyin": "ㄉㄚˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "扌 (shǒu - mano)"
                },
                {
                    "type": "text",
                    "value": "丁 (dīng - clavo)"
                }
            ],
            "notas": "Una mano en acción motriz. En deportes de pelota se aplica a disciplinas jugadas con manos, palos o raquetas (打網球, 打棒球).",
            "ejemplos": [
                "林先生喜歡打棒球。 — A el señor Lin le gusta jugar béisbol.",
                "林先生喜歡打棒球 — A el señor Lin le gusta jugar al béisbol",
                "你喜歡打網球嗎？ — ¿Te gusta jugar al tenis?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l3_youyong",
            "espanol": "Nadar",
            "tradicional": "游泳",
            "pinyin": "yóuyǒng",
            "zhuyin": "ㄧㄡˊ ㄩㄥˇ",
            "categoria": "V",
            "clasificador": "id_clf_ci",
            "radicales": [
                {
                    "type": "text",
                    "value": "游 (yóu - nadar)"
                },
                {
                    "type": "text",
                    "value": "泳 (yǒng - nado)"
                }
            ],
            "notas": "Ambos caracteres portan el radical de agua 氵. Verbo separable (V-O): 游個泳 (darse un baño de natación).",
            "ejemplos": [
                "A：你喜歡不喜歡游泳？ B：我不喜歡。 — A: ¿Te gusta o no nadar? B: No me gusta.",
                "我想學游泳，也想學打網球 — Quiero aprender a nadar y también aprender a jugar al tenis",
                "你喜歡不喜歡游泳？ — ¿Te gusta nadar?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "游",
                "泳"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "id": "id_l3_ti",
            "espanol": "Patear (jugar deportes con el pie)",
            "tradicional": "踢",
            "pinyin": "tī",
            "zhuyin": "ㄊㄧ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "足 (zú - pie)"
                },
                {
                    "type": "text",
                    "value": "易 (yì - ágil)"
                }
            ],
            "notas": "Movimiento ágil del pie 足. Verbo asignado de manera casi universal al fútbol: 踢足球.",
            "ejemplos": [
                "他喜歡踢足球。 — A él le gusta jugar fútbol.",
                "他喜歡踢足球 — A él le gusta jugar al fútbol",
                "李先生不常踢足球 — el señor Li no juega al fútbol muy seguido"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l3_xiang",
            "espanol": "Desear, tener ganas de, pensar",
            "tradicional": "想",
            "pinyin": "xiǎng",
            "zhuyin": "ㄒㄧㄤˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "相 (xiāng - imagen)"
                },
                {
                    "type": "text",
                    "value": "心 (xīn - corazón)"
                }
            ],
            "notas": "Contemplar una imagen en el corazón y desearla. Como auxiliar modal (想 + V) expresa intención voluntaria ('tener ganas de').",
            "ejemplos": [
                "今天晚上我想吃越南菜。 — Esta noche tengo ganas de comer comida vietnamita.",
                "今天晚上我想吃越南菜 — Esta noche tengo ganas de comer comida vietnamita",
                "美國電影、臺灣電影，我都想看 — Quiero ver tanto películas estadounidenses como taiwanesas"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_l3_keyi",
            "espanol": "Poder (posibilidad / capacidad)",
            "tradicional": "可以",
            "pinyin": "kěyǐ",
            "zhuyin": "ㄎㄜˇ ㄧˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - poder)"
                },
                {
                    "type": "text",
                    "value": "以 (yǐ - mediante)"
                }
            ],
            "notas": "Auxiliar modal de viabilidad y permiso: Sujeto + 可以 + Verbo ('se puede'). Negación prohibitiva: 不可以.",
            "ejemplos": [
                "陳小姐覺得臺灣電影可以學中文。 — la señorita Chen cree que con las películas taiwanesas se puede aprender chino.",
                "看電影可以學中文 — Ver películas sirve para aprender chino / se puede aprender chino viendo cine",
                "陳小姐覺得看臺灣電影可以學中文 — la señorita Chen piensa que viendo películas taiwanesas se puede aprender chino"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_l3_xue",
            "espanol": "Aprender, estudiar",
            "tradicional": "學",
            "pinyin": "xué",
            "zhuyin": "ㄒㄩㄝˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "𦥯 (xué - estudio)"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - hijo)"
                }
            ],
            "notas": "Un niño 子 bajo un techo escolar asimilando el conocimiento. Rige destrezas y materias: 學中文, 學游泳.",
            "ejemplos": [
                "我想學游泳，也想學打網球。 — Quiero aprender a nadar y también quiero aprender a jugar tenis.",
                "我想學游泳，也想學打網球 — Quiero aprender a nadar y también aprender a jugar al tenis",
                "看電影可以學中文 — Ver películas ayuda a aprender chino"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l4_neng",
            "espanol": "Poder, ser capaz de",
            "tradicional": "能",
            "pinyin": "néng",
            "zhuyin": "ㄋㄥˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "月 (ròu - carne)"
                },
                {
                    "type": "text",
                    "value": "匕 (bǐ - cuchara/cuchillo)"
                }
            ],
            "notas": "Verbo modal que denota capacidad física intrínseca o posibilidad por circunstancias externas (distinto a 會 que indica destreza aprendida).",
            "ejemplos": [
                "帶來的手機都能照相也能聽音樂。 — Los celulares que trajeron pueden todos tomar fotos y también escuchar música.",
                "這支舊手機不能上網。 — Este celular viejo no puede navegar por internet.",
                "你能幫我買一杯熱咖啡嗎？ — ¿Puedes ayudarme comprándome una taza de café caliente?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_l4_shangwang",
            "espanol": "Conectarse a internet, navegar por internet",
            "tradicional": "上網",
            "pinyin": "shàngwǎng",
            "zhuyin": "ㄕㄤˋ ㄨㄤˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "上 (shàng - arriba/subir)"
                },
                {
                    "type": "text",
                    "value": "網 (wǎng - red/malla)"
                }
            ],
            "notas": "Literalmente 'subir a la red'. Verbo separable que describe la acción de entrar o navegar en internet.",
            "ejemplos": [
                "你爸爸媽媽常常上網嗎？ — ¿Tus papás navegan por internet seguido?",
                "我想上網買東西。 — Quiero conectarme a internet para comprar cosas.",
                "他的手機可以在這裡上網。 — Su celular puede conectarse a internet aquí."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "上",
                "網"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "id": "id_l4_mai_vender",
            "espanol": "Vender",
            "tradicional": "賣",
            "pinyin": "mài",
            "zhuyin": "ㄇㄞˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "士 (shì - erudito/caballero)"
                },
                {
                    "type": "text",
                    "value": "貝 (bèi - concha/dinero antiguo)"
                }
            ],
            "notas": "Vender (tono 4: mài). Tiene una cruz/erudito arriba. No confundir con 買 (mǎi - tono 3, comprar).",
            "ejemplos": [
                "一杯烏龍茶賣五百多塊，太貴了。 — Una taza de té Oolong se vende a más de quinientos dólares, es demasiado cara.",
                "請問你們賣熱咖啡嗎？ — Disculpe, ¿ustedes venden café caliente?",
                "這家店賣的手機很便宜。 — Los teléfonos que vende esta tienda son muy económicos."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l4_weibo",
            "espanol": "Calentar en microondas",
            "tradicional": "微波",
            "pinyin": "wéibō",
            "zhuyin": "ㄨㄟˊ ㄅㄛ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "彳 (chì - paso)"
                },
                {
                    "type": "text",
                    "value": "氵 (shuǐ - agua)"
                },
                {
                    "type": "text",
                    "value": "皮 (pí - piel)"
                }
            ],
            "notas": "Microondas o calentar con microondas. En las tiendas de conveniencia taiwanesas (7-Eleven, FamilyMart) es la frase reina: '要微波嗎？'.",
            "ejemplos": [
                "這杯咖啡，請不要微波。 — Esta taza de café, por favor no la caliente en el microondas.",
                "老闆，請幫我微波一下。 — Jefe, por favor caliéntemelo un momento en el microondas.",
                "這個便當需要微波。 — Este bento necesita calentarse en microondas."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_v_dian_order",
            "espanol": "Pedir, ordenar (comida o bebida)",
            "tradicional": "點",
            "pinyin": "diǎn",
            "zhuyin": "ㄉㄧㄢˇ",
            "categoria": "V",
            "radicales": [
                {
                    "type": "text",
                    "value": "黑 (hēi - negro)"
                },
                {
                    "type": "text",
                    "value": "占 (zhàn - adivinar)"
                }
            ],
            "notas": "Verbo para pedir u ordenar platos o bebidas (ej. 點菜).",
            "ejemplos": [
                "我常常點牛肉麵。 — Yo pido fideos con carne de res a menudo.",
                "我們點菜吧 — Vamos a pedir platos",
                "你想點什麼？ — ¿Qué quieres pedir?"
            ],
            "libro": 1,
            "leccion": 5,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l5_zhidao",
            "espanol": "Saber, tener conocimiento de",
            "tradicional": "知道",
            "pinyin": "zhīdào",
            "zhuyin": "ㄓ ㄉㄠˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "知 (zhī - conocer)"
                },
                {
                    "type": "text",
                    "value": "道 (dào - camino/verdad)"
                }
            ],
            "notas": "Verbo transitivo para saber información o tener conocimiento de algo.",
            "ejemplos": [
                "你知道他是哪國人嗎？ — ¿Sabes de qué país es él?",
                "你知道這家店在哪裡嗎？ — ¿Sabes dónde queda esta tienda?",
                "我不知道他明天來不來 — No sé si él vendrá mañana"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ]
        },
        {
            "id": "id_l5_pa",
            "espanol": "No gustar de, no tolerar bien, temer",
            "tradicional": "怕",
            "pinyin": "pà",
            "zhuyin": "ㄆㄚˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "忄 (xīn - corazón)"
                },
                {
                    "type": "text",
                    "value": "白 (bái - blanco)"
                }
            ],
            "notas": "Verbo de estado psicológico: temer o no gustarle algo (ej. 怕辣 = no tolerar el picante).",
            "ejemplos": [
                "我妹妹很怕辣。 — Mi hermana menor no tolera nada bien el picante.",
                "我很怕辣，不能吃這個菜 — Le temo mucho al picante, no puedo comer este plato",
                "你怕冷還是怕熱？ — ¿Le temes al frío o al calor?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ]
        },
        {
            "id": "id_l5_zuofan",
            "espanol": "Cocinar, preparar la comida",
            "tradicional": "做飯",
            "pinyin": "zuòfàn",
            "zhuyin": "ㄗㄨㄛˋ ㄈㄢˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "做 (zuò - hacer)"
                },
                {
                    "type": "text",
                    "value": "飯 (fàn - comida/arroz)"
                }
            ],
            "notas": "Verbo separable (V-sep): preparar comida o cocinar.",
            "ejemplos": [
                "我很喜歡做飯。 — Me gusta mucho cocinar.",
                "你會做飯嗎？ — ¿Sabes cocinar?",
                "他做飯做得很不錯 — Él cocina bastante bien"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "做",
                "飯"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "id": "id_l5_hui",
            "espanol": "Saber, ser capaz de (por aprendizaje o práctica)",
            "tradicional": "會",
            "pinyin": "huì",
            "zhuyin": "ㄏㄨㄟˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "人 (rén - persona)"
                },
                {
                    "type": "text",
                    "value": "云 (yún - decir/nube)"
                }
            ],
            "notas": "Verbo auxiliar modal que denota una habilidad adquirida por aprendizaje o práctica.",
            "ejemplos": [
                "王先生不會做小籠包，我也不會。 — El Sr. Wang no sabe hacer xiaolongbao, y yo tampoco.",
                "你會做臺灣菜嗎？ — ¿Sabes cocinar comida taiwanesa?",
                "我會說一點中文 — Sé hablar un poco de chino"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_l5_keyi",
            "espanol": "Poder (posibilidad)",
            "tradicional": "可以",
            "pinyin": "kěyǐ",
            "zhuyin": "ㄎㄜˇ ㄧˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - poder)"
                },
                {
                    "type": "text",
                    "value": "以 (yǐ - mediante)"
                }
            ],
            "notas": "Auxiliar modal que expresa posibilidad o solicitud cortés ('¿podrías...?').",
            "ejemplos": [
                "A：這個週末我可以不可以去你家看書？ B：可以啊，我們一起學中文。 — A: ¿Este fin de semana puedo ir a tu casa a estudiar? B: ¡Claro que puedes! Estudiemos chino juntos.",
                "你可以教我做飯嗎？ — ¿Podrías enseñarme a cocinar?",
                "有空的話我們可以去夜市 — Si tienes tiempo libre podemos ir al mercado nocturno"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_l5_jiao",
            "espanol": "Enseñar",
            "tradicional": "教",
            "pinyin": "jiāo",
            "zhuyin": "ㄐㄧㄠ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "孝 (xiào - piedad filial)"
                },
                {
                    "type": "text",
                    "value": "攵 (pū - acción/golpecito)"
                }
            ],
            "notas": "Verbo transitivo para impartir conocimientos o habilidades a alguien.",
            "ejemplos": [
                "我不會做甜點，你可以教我做嗎？ — No sé hacer postres, ¿puedes enseñarme a hacerlos?",
                "請你教我做牛肉麵 — Por favor enséñame a preparar fideos con carne de res",
                "李老師在大學教中文 — El profesor Li enseña chino en la universidad"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_voc_henduo",
            "espanol": "Muchos",
            "tradicional": "很多",
            "pinyin": "hěn duō",
            "zhuyin": "ㄏㄣˇ ㄉㄨㄛ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjnbg7d_2ozn7"
                },
                {
                    "type": "ref",
                    "id": "id_mty023_duo"
                }
            ],
            "notas": "Frase cuantitativa que antecede directamente al sustantivo sin requerir clasificador intermedio: 很多人, 很多問題.",
            "ejemplos": [
                "我們學校有很多外國學生 — Nuestra escuela tiene muchos alumnos extranjeros",
                "他有很多漂亮的照片 — Él tiene muchas fotos hermosas"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Vs-pred",
            "verbSubtype": "Vs-pred",
            "semanticTags": [
                "state",
                "predicativeOnly",
                "hasDegree"
            ]
        },
        {
            "id": "id_voc_wenwenti",
            "espanol": "Hacer preguntas",
            "tradicional": "問問題",
            "pinyin": "wèn wèntí",
            "zhuyin": "ㄨㄣˋ ㄨㄣˋ ㄊㄧˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_voc_wen"
                },
                {
                    "type": "ref",
                    "id": "id_voc_wenti"
                }
            ],
            "notas": "Estructura de verbo y objeto cognado (preguntar preguntas) para plantear dudas en clase.",
            "ejemplos": [
                "老師，我要問問題 — Profesor/a, quiero hacer una pregunta",
                "有問題可以問老師 — Si tienen dudas pueden preguntarle al profesor"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "問",
                "問題"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "id": "id_l3_zenmeyang",
            "espanol": "¿Qué tal?, ¿cómo te parece?",
            "tradicional": "怎麼樣",
            "pinyin": "zěnmeyàng",
            "zhuyin": "ㄗㄣˇ ˙ㄇㄜ ㄧㄤˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "怎 (zěn - cómo)"
                },
                {
                    "type": "text",
                    "value": "麼 (me - sufijo)"
                },
                {
                    "type": "text",
                    "value": "樣 (yàng - aspecto)"
                }
            ],
            "notas": "Al cierre de una propuesta recaba la conformidad del interlocutor ('¿qué tal? / ¿qué te parece?').",
            "ejemplos": [
                "A：我們週末去打籃球，怎麼樣？ B：對不起，我要看書。 — A: Vamos a jugar baloncesto el fin de semana, ¿qué te parece? B: Lo siento, tengo que estudiar.",
                "我們週末去打籃球，怎麼樣？ — ¿Qué tal si vamos a jugar al baloncesto el fin de semana?",
                "你覺得這張照片怎麼樣？ — ¿Qué te parece esta foto?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "question",
                "hasDegree"
            ]
        },
        {
            "espanol": "Pequeño",
            "tradicional": "小",
            "pinyin": "xiǎo",
            "zhuyin": "ㄒㄧㄠˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "小 (xiǎo - pequeño)"
                }
            ],
            "notas": "Pictograma de tres diminutas partículas divididas. Antónimo directo de 大 (dà).",
            "id": "id_mtjn1fxk_bdhc0",
            "fechaCreacion": "2026-09-02",
            "ejemplos": [
                "你喜歡大房子還是小房子？ — ¿Te gustan las casas grandes o las casas pequeñas?",
                "那隻貓很小 — Ese gato es muy pequeño",
                "小心！ — ¡Cuidado!",
                "那間教室很小 — Aquella aula es muy pequeña"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "espanol": "Grande",
            "tradicional": "大",
            "pinyin": "dà",
            "zhuyin": "ㄉㄚˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "大 (dà - grande)"
                }
            ],
            "notas": "Pictograma frontal de un ser humano con brazos y piernas abiertos ocupando espacio. Antónimo de 小 (xiǎo).",
            "id": "id_mtjn41m4_7ohc2",
            "fechaCreacion": "2026-09-02",
            "ejemplos": [
                "這個房子很大也很漂亮。 — Esta casa es muy grande y también muy bonita.",
                "這棟房子很大 — Esta casa es muy grande",
                "大人 — Adulto",
                "這間教室很大 — Esta aula es muy grande"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "espanol": "Mediano",
            "tradicional": "中",
            "pinyin": "zhōng",
            "zhuyin": "ㄓㄨㄥ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "中 (zhōng - centro)"
                }
            ],
            "notas": "Pictograma de una flecha clavada en el centro exacto de un blanco. Base de 中國 (China) y 中文 (idioma chino).",
            "id": "id_mtjn2p70_9qg74",
            "fechaCreacion": "2026-09-02",
            "ejemplos": [
                "陳小姐要中杯的熱咖啡嗎？ — ¿La señorita Chen quiere un café caliente mediano?",
                "中國 — China",
                "中午 — Mediodía"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs-attr",
            "verbSubtype": "Vs-attr",
            "semanticTags": [
                "state",
                "attributiveOnly"
            ]
        },
        {
            "espanol": "Cuidado",
            "tradicional": "小心",
            "pinyin": "xiǎoxīn",
            "zhuyin": "ㄒㄧㄠˇ ㄒㄧㄣ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn1fxk_bdhc0"
                },
                {
                    "type": "ref",
                    "id": "id_mtlt07kj_ddod0"
                }
            ],
            "notas": "Mnemotecnia: mantener el corazón atento a los pequeños detalles para no tropezar. Expresión habitual: 請小心 (ten cuidado).",
            "id": "id_mtlt4lvg_tyx86",
            "fechaCreacion": "2026-09-03",
            "posSymbol": "Vs-sep",
            "verbSubtype": "Vs-sep",
            "sepParts": [
                "小",
                "心"
            ],
            "semanticTags": [
                "separable",
                "state"
            ]
        },
        {
            "espanol": "Bien / Bueno",
            "tradicional": "好",
            "pinyin": "hǎo",
            "zhuyin": "ㄏㄠˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - hijo)"
                }
            ],
            "notas": "Una madre 女 con su hijo 子 en brazos simbolizando armonía. Ante verbos denota placer sensorial: 好看 (lindo), 好吃 (rico).",
            "id": "id_mtvg8jtu_74jmp",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "你好嗎？ — ¿Cómo estás?",
                "我很好 — Estoy muy bien"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_mty009_haohe",
            "espanol": "Sabroso (bebida)",
            "tradicional": "好喝",
            "pinyin": "hǎohē",
            "zhuyin": "ㄏㄠˇ ㄏㄜ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvg8jtu_74jmp"
                },
                {
                    "type": "ref",
                    "id": "id_msr421dy_83jqz"
                }
            ],
            "notas": "Compuesto por 好 (bueno) y 喝 (beber). Se aplica exclusivamente al sabor agradable de líquidos y bebidas (té, café, zumos).",
            "ejemplos": [
                "這是什麼茶？很好喝 — ¿Qué té es este? Es muy rico",
                "烏龍茶很好喝 — El té Oolong sabe muy bien"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_mty021_piaoliang",
            "espanol": "Bonito/a, hermoso/a",
            "tradicional": "漂亮",
            "pinyin": "piàoliàng",
            "zhuyin": "ㄆㄧㄠˋ ㄌㄧㄤˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_agua_1786603351443"
                },
                {
                    "type": "text",
                    "value": "票 (piào - billete)"
                },
                {
                    "type": "text",
                    "value": "亮 (liàng - brillante)"
                }
            ],
            "notas": "Originalmente agua que fluye brillante y clara. Adjetivo habitual para personas, ropa, paisajes o fotos atractivas.",
            "ejemplos": [
                "他家漂亮不漂亮？ — ¿Su casa es bonita o no?",
                "你家很漂亮 — Tu casa es muy linda",
                "這張照片很漂亮 — Esta foto es muy hermosa"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_mty023_duo",
            "espanol": "Mucho/a/s",
            "tradicional": "多",
            "pinyin": "duō",
            "zhuyin": "ㄉㄨㄛ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "夕 (xī - tarde/luna)"
                },
                {
                    "type": "text",
                    "value": "夕 (xī - tarde/luna)"
                }
            ],
            "notas": "Dos cuartos crecientes de luna superpuestos simbolizando acumulación y abundancia. Antónimo de 少 (shǎo).",
            "ejemplos": [
                "李小姐有很多房子。 — La señorita Li tiene muchas casas.",
                "他有很多書 — Él tiene muchos libros",
                "這裡人很多 — Aquí hay mucha gente"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Vs-pred",
            "verbSubtype": "Vs-pred",
            "semanticTags": [
                "state",
                "predicativeOnly"
            ]
        },
        {
            "id": "id_mty026_haokan",
            "espanol": "Atractivo/a, bonito/a, de buen ver",
            "tradicional": "好看",
            "pinyin": "hǎokàn",
            "zhuyin": "ㄏㄠˇ ㄎㄢˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvg8jtu_74jmp"
                },
                {
                    "type": "ref",
                    "id": "id_mty001_kan"
                }
            ],
            "notas": "Compuesto por 好 (bueno) y 看 (mirar). Se aplica a películas entretenidas, ropa atractiva o personas de buen ver.",
            "ejemplos": [
                "陳小姐很好看。 — La señorita Chen es muy atractiva.",
                "這張照片很好看 — Esta foto es muy linda",
                "這本書很好看 — Este libro es muy bueno/interesante"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_keai",
            "espanol": "Tierno",
            "tradicional": "可愛",
            "pinyin": "kě'ài",
            "zhuyin": "ㄎㄜˇ ㄞˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - poder)"
                },
                {
                    "type": "ref",
                    "id": "v2"
                }
            ],
            "notas": "Literalmente 'merecedor de ser amado'. Describe ternura y encanto en mascotas, niños o gestos afectuosos.",
            "ejemplos": [
                "這隻小貓真可愛 — Este gatito es verdaderamente adorable",
                "她笑起來很可愛 — Ella es muy tierna al sonreír"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_gui",
            "espanol": "Caro, costoso",
            "tradicional": "貴",
            "pinyin": "guì",
            "zhuyin": "ㄍㄨㄟˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "中 (zhōng - centro)"
                },
                {
                    "type": "text",
                    "value": "貝 (bèi - concha/moneda)"
                }
            ],
            "notas": "Conchas monetarias guardadas en un cofre. Además de precio alto, denota nobleza en fórmulas de cortesía: 您貴姓？",
            "ejemplos": [
                "這支手機不貴，你要買嗎？ — Este teléfono celular no es caro, ¿quieres comprarlo?",
                "這本書很貴 — Este libro es muy caro",
                "這棟房子太貴了 — Esta casa es demasiado costosa"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_pianyi",
            "espanol": "Barato, económico",
            "tradicional": "便宜",
            "pinyin": "piányí",
            "zhuyin": "ㄆㄧㄢˊ ㄧˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "便 (biàn - conveniente)"
                },
                {
                    "type": "text",
                    "value": "宜 (yí - adecuado)"
                }
            ],
            "notas": "Una transacción conveniente para la persona. Nótese que 便 se pronuncia pián en tono 2 (en fāngbiàn se pronuncia biàn).",
            "ejemplos": [
                "一個包子賣二十塊，我覺得很便宜。 — Un panecillo al vapor se vende a veinte dólares, me parece muy barato.",
                "這杯茶很便宜 — Esta taza de té es muy barata",
                "臺灣的水果又好吃又便宜 — Las frutas de Taiwán son ricas y además económicas"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_gao",
            "espanol": "Alto",
            "tradicional": "高",
            "pinyin": "gāo",
            "zhuyin": "ㄍㄠ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "高 (gāo - alto)"
                }
            ],
            "notas": "Pictograma de una torre o mirador elevado con techo y base. Antónimo para estatura humana: 矮 (ǎi); para objetos: 低 (dī).",
            "ejemplos": [
                "他的哥哥很高 — Su hermano mayor es muy alto",
                "這棟樓真高 — Este edificio es sumamente alto"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_ai",
            "espanol": "Bajo (estatura)",
            "tradicional": "矮",
            "pinyin": "ǎi",
            "zhuyin": "ㄞˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "矢 (shǐ - flecha)"
                },
                {
                    "type": "text",
                    "value": "委 (wěi - ceder)"
                }
            ],
            "notas": "La longitud corta de una flecha 矢 junto a una mujer inclinada 委. Antónimo exclusivo de 高 para estatura de personas o muebles.",
            "ejemplos": [
                "弟弟比哥哥矮一點 — El hermano menor es un poco más bajo que el mayor",
                "這張桌子太矮了 — Esta mesa es demasiado baja"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_xin",
            "espanol": "Nuevo",
            "tradicional": "新",
            "pinyin": "xīn",
            "zhuyin": "ㄒㄧㄣ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "亲 (qīn - árbol)"
                },
                {
                    "type": "text",
                    "value": "斤 (jīn - hacha)"
                }
            ],
            "notas": "Cortar madera fresca del bosque con un hacha 斤. Antónimo directo para objetos usados o ropa: 舊 (jiù).",
            "ejemplos": [
                "房子，你喜歡新的還是舊的？ — En cuanto a casas, ¿te gustan las nuevas o las viejas?",
                "這是一本新書 — Este es un libro nuevo",
                "我們學校的教室都很新 — Las aulas de nuestra escuela son todas muy nuevas"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_jiu",
            "espanol": "Viejo, usado",
            "tradicional": "舊",
            "pinyin": "jiù",
            "zhuyin": "ㄐㄧㄡˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "臼 (jiù - mortero)"
                },
                {
                    "type": "text",
                    "value": "隹 (zhuī - ave)"
                }
            ],
            "notas": "Mortero desgastado por el tiempo. Exclusivo para objetos inanimados; para personas ancianas se debe usar 老 (lǎo), nunca 舊.",
            "ejemplos": [
                "王先生的家有很多舊書。 — En la casa del Sr. Wang hay muchos libros viejos.",
                "這本書很舊，但是很有意思 — Este libro es viejo/usado, pero muy interesante",
                "那棟舊房子在學校後面 — Aquella casa vieja está detrás de la escuela"
            ],
            "fechaCreacion": "2026-09-27",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_voc_bao",
            "espanol": "Lleno (comida)",
            "tradicional": "飽",
            "pinyin": "bǎo",
            "zhuyin": "ㄅㄠˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "飠(shí - comida)"
                },
                {
                    "type": "text",
                    "value": "包 (bāo - envolver)"
                }
            ],
            "notas": "El estómago envuelto y repleto de comida. Forma el saludo habitual de cortesía en Taiwán: 吃飽了嗎？",
            "ejemplos": [
                "我吃得很飽 — Quedé muy satisfecho / comí muy bien",
                "你飽了嗎？ — ¿Quedaste satisfecho?"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Vp",
            "verbSubtype": "Vp",
            "semanticTags": [
                "process"
            ]
        },
        {
            "id": "id_voc_shao",
            "espanol": "Poco, escaso en número",
            "tradicional": "少",
            "pinyin": "shǎo",
            "zhuyin": "ㄕㄠˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn1fxk_bdhc0"
                },
                {
                    "type": "text",
                    "value": "丿 (piě - trazo)"
                }
            ],
            "notas": "Un trazo oblicuo que resta aún más a lo pequeño 小. Antónimo de 多 (duō).",
            "ejemplos": [
                "我有不少家人的照片。 — Tengo bastantes (no pocas) fotos de mi familia.",
                "今天教室裡的學生很少 — Hoy hay pocos estudiantes en el salón",
                "你喝很少茶 — Bebes muy poco té"
            ],
            "fechaCreacion": "2026-09-28",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vs-pred",
            "verbSubtype": "Vs-pred",
            "semanticTags": [
                "state",
                "predicativeOnly"
            ]
        },
        {
            "id": "id_l3_haowan",
            "espanol": "Divertido, entretenido",
            "tradicional": "好玩",
            "pinyin": "hǎowán",
            "zhuyin": "ㄏㄠˇ ㄨㄢˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "好 (hǎo - bueno)"
                },
                {
                    "type": "text",
                    "value": "玩 (wán - jugar)"
                }
            ],
            "notas": "Compuesto por 好 (bueno) y 玩 (jugar). Se predica con 很 para calificar actividades o experiencias entretenidas: 很好玩.",
            "ejemplos": [
                "打棒球和踢足球都很好玩。 — Tanto jugar béisbol como jugar fútbol son muy divertidos.",
                "打棒球和踢足球都很好玩 — Tanto el béisbol como el fútbol son muy divertidos",
                "我覺得中文很好玩 — Pienso que el idioma chino es muy divertido y entretenido"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_l4_re",
            "espanol": "Caliente",
            "tradicional": "熱",
            "pinyin": "rè",
            "zhuyin": "ㄖㄜˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "灬 (huǒ - fuego en base)"
                },
                {
                    "type": "text",
                    "value": "執 (zhí - sostener/ejecutar)"
                }
            ],
            "notas": "Caliente. Se usa tanto para clima (天氣很熱) como para bebidas y comida (熱咖啡, 熱茶, 熱包子). Opuesto a 冷 (lěng) o 冰 (bīng).",
            "ejemplos": [
                "我想喝熱咖啡，也想喝熱茶。 — Quiero tomar café caliente y también té caliente.",
                "我喜歡喝熱茶，不喜歡喝冰咖啡。 — Me gusta tomar té caliente, no me gusta tomar café helado.",
                "今天的熱包子真好吃！ — ¡Los baozis calientes de hoy están verdaderamente ricos!"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_l5_haochi",
            "espanol": "Delicioso, rico",
            "tradicional": "好吃",
            "pinyin": "hǎochī",
            "zhuyin": "ㄏㄠˇ ㄔ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "好 (bueno)"
                },
                {
                    "type": "text",
                    "value": "吃 (comer)"
                }
            ],
            "notas": "Adjetivo para comida sabrosa o deliciosa.",
            "ejemplos": [
                "我覺得臺灣菜太好吃了。 — Creo que la comida taiwanesa es riquísima.",
                "臭豆腐非常好吃 — El tofu apestoso es sumamente delicioso",
                "小籠包好吃嗎？ — ¿Están deliciosos los xiaolongbao?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_l5_youming",
            "espanol": "Famoso, conocido",
            "tradicional": "有名",
            "pinyin": "yǒumíng",
            "zhuyin": "ㄧㄡˇ ㄇㄧㄥˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "有 (yǒu - tener)"
                },
                {
                    "type": "text",
                    "value": "名 (míng - nombre/fama)"
                }
            ],
            "notas": "Adjetivo para lugares, personas o platos célebres.",
            "ejemplos": [
                "臺灣的烏龍茶很有名。 — El té Oolong de Taiwán es muy famoso.",
                "這家餐廳在臺北很有名 — Este restaurante es muy famoso en Taipéi",
                "臺灣什麼小吃最有名？ — ¿Qué bocadillo de Taiwán es el más famoso?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "sepParts": [
                "有",
                "名"
            ],
            "semanticTags": [
                "separable",
                "state"
            ]
        },
        {
            "id": "id_l5_la",
            "espanol": "Picante",
            "tradicional": "辣",
            "pinyin": "là",
            "zhuyin": "ㄌㄚˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "辛 (xīn - picante)"
                },
                {
                    "type": "text",
                    "value": "束 (shù - atar)"
                }
            ],
            "notas": "Adjetivo descriptivo del sabor picante.",
            "ejemplos": [
                "我喜歡吃辣的臭豆腐。 — Me gusta comer tofu fermentado picante.",
                "這個牛肉麵太辣了！ — ¡Estos fideos con carne de res están demasiado picantes!",
                "你怕辣嗎？我不怕辣 — ¿Le temes al picante? No le temo al picante"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_l5_bucuo",
            "espanol": "Nada mal, bastante bien, bueno",
            "tradicional": "不錯",
            "pinyin": "búcuò",
            "zhuyin": "ㄅㄨˊ ㄘㄨㄛˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "不 (bù - no)"
                },
                {
                    "type": "text",
                    "value": "錯 (cuò - error)"
                }
            ],
            "notas": "Adjetivo de evaluación positiva: bueno o bastante bien.",
            "ejemplos": [
                "陳小姐會做甜點，也做得不錯。 — la señorita Chen sabe hacer postres y también los prepara bastante bien.",
                "他的廚藝很不錯 — Sus habilidades culinarias son bastante buenas",
                "這家店的麵真不錯 — Los fideos de esta tienda están muy buenos"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l6_zai_vst",
            "espanol": "Estar ubicado en, encontrarse en",
            "tradicional": "在",
            "pinyin": "zài",
            "zhuyin": "ㄗㄞˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "𠂇 (yòu - mano)"
                },
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                }
            ],
            "notas": "Verbo estativo transitivo (Vst) que indica ubicación (\"estar ubicado en\"): Sujeto + 在 + Lugar.",
            "ejemplos": [
                "請問我的手機在不在你家？ — Disculpa, ¿mi teléfono celular está o no en tu casa?",
                "他們學校在花蓮的山上 — Su escuela está en las montañas de Hualien"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "Vst",
            "verbSubtype": "Vst",
            "semanticTags": [
                "state",
                "transitiveState",
                "locativeVerb"
            ]
        },
        {
            "id": "id_l6_yuan",
            "espanol": "Lejos, lejano",
            "tradicional": "遠",
            "pinyin": "yuǎn",
            "zhuyin": "ㄩㄢˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "辶 (chuò - caminar)"
                },
                {
                    "type": "text",
                    "value": "袁 (yuán - túnica larga)"
                }
            ],
            "notas": "Verbo de estado (Vs) para distancia lejana. Antónimo: 近 (jìn).",
            "ejemplos": [
                "那家餐廳有一點遠，我不想去。 — Ese restaurante queda un poco lejos, no quiero ir.",
                "那家餐廳有一點遠，我不想去 — Ese restaurante está un poco lejos, no quiero ir",
                "他們學校在哪裡？遠不遠？ — ¿Dónde está su escuela? ¿Está lejos?"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l6_mei",
            "espanol": "Hermoso, bello",
            "tradicional": "美",
            "pinyin": "měi",
            "zhuyin": "ㄇㄟˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "羊 (yáng - oveja)"
                },
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                }
            ],
            "notas": "Una oveja 羊 grande 大 era símbolo ancestral de abundancia y belleza.",
            "ejemplos": [
                "很多人都說我姐姐很美。 — Mucha gente dice que mi hermana mayor es muy hermosa.",
                "很多人都說我姐姐很美 — Mucha gente dice que mi hermana mayor es muy hermosa",
                "山上的風景一定很美 — El paisaje en la montaña definitivamente es muy hermoso"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l6_zhao",
            "espanol": "Buscar, reunirse con, ver a alguien",
            "tradicional": "找",
            "pinyin": "zhǎo",
            "zhuyin": "ㄓㄠˇ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "扌 (shǒu - mano)"
                },
                {
                    "type": "text",
                    "value": "戈 (gē - alabarda)"
                }
            ],
            "notas": "Verbo de acción transitivo que significa buscar algo o ir a encontrarse con alguien.",
            "ejemplos": [
                "A：你們要去哪裡？ B：我們要去學校找王老師。 — A: ¿Adónde van ustedes? B: Vamos a la escuela a buscar al profesor Wang.",
                "我們要去學校找王老師 — Vamos a ir a la escuela a buscar al profesor Wang",
                "我去樓下找朋友，我們要一起去上課 — Voy abajo a buscar a un amigo, vamos a ir a clase juntos"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l6_jin",
            "espanol": "Cerca, cercano",
            "tradicional": "近",
            "pinyin": "jìn",
            "zhuyin": "ㄐㄧㄣˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "辶 (chuò - caminar)"
                },
                {
                    "type": "text",
                    "value": "斤 (jīn - hacha)"
                }
            ],
            "notas": "Verbo de estado (Vs) para corta distancia (\"estar cerca\"). Antónimo: 遠 (yuǎn).",
            "ejemplos": [
                "A：我家很近，來我家喝咖啡吧！ B：好啊。 — A: Mi casa queda muy cerca, ¡ven a mi casa a tomar café! B: ¡Claro!",
                "我家很近，來我家喝咖啡吧！ — Mi casa está muy cerca, ¡ven a mi casa a tomar café!",
                "你們學校不是很近，有一點不方便 — Su escuela no está muy cerca, es un poco inconveniente"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l6_fangbian",
            "espanol": "Conveniente, práctico, cómodo",
            "tradicional": "方便",
            "pinyin": "fāngbiàn",
            "zhuyin": "ㄈㄤ ㄅㄧㄢˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "方 (fāng - método/dirección)"
                },
                {
                    "type": "text",
                    "value": "便 (biàn - cómodo/fácil)"
                }
            ],
            "notas": "Verbo de estado (Vs) que describe algo práctico, accesible o cómodo. Su negación es 不方便 (inconveniente).",
            "ejemplos": [
                "老師的家在山上，很漂亮，可是不方便。 — La casa del profesor está en la montaña; es muy bonita, pero no es conveniente.",
                "老師的家在山上，很漂亮，可是不方便 — La casa del profesor está en la montaña, es muy bonita, pero no es conveniente",
                "我家附近很多餐廳，吃飯很方便 — Cerca de mi casa hay muchos restaurantes, comer es muy práctico"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l6_chifan",
            "espanol": "Comer, tomar una comida",
            "tradicional": "吃飯",
            "pinyin": "chīfàn",
            "zhuyin": "ㄔ ㄈㄢˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mspmonrk_kj3kn"
                },
                {
                    "type": "text",
                    "value": "飯 (fàn - arroz cocido/comida)"
                }
            ],
            "notas": "Verbo separable (V-sep): 吃 (comer) + 飯 (arroz/comida). Significa tomar una comida en general.",
            "ejemplos": [
                "我家附近很多餐廳，吃飯很方便，所以我不常自己做飯。 — Cerca de mi casa hay muchos restaurantes y es muy práctico comer, así que no cocino a menudo.",
                "我家附近很多餐廳，吃飯很方便，所以我不常自己做飯 — Cerca de mi casa hay muchos restaurantes, comer es muy conveniente, así que no suelo cocinar yo mismo",
                "我和朋友想在那家餐廳吃飯 — Mi amigo y yo queremos comer en ese restaurante"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "吃",
                "飯"
            ],
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "espanol": "Apellidarse",
            "tradicional": "姓",
            "pinyin": "xìng",
            "zhuyin": "ㄒㄧㄥˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_mujer_1786603351443"
                }
            ],
            "notas": "Verbo estativo transitivo (Vst): \"apellidarse\". En respuestas negativas requiere mantener el apellido (ej. 不姓陳, nunca *不姓 aislado).",
            "id": "id_mtvgdcy9_754wt",
            "fechaCreacion": "2026-09-10",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ],
            "verbSubtype": "Vst",
            "ejemplos": [
                "我姓陳 — Me apellido Chen",
                "我姓王，叫王先生 — Me apellido Wang y me llamo el señor Wang"
            ]
        },
        {
            "id": "id_l4_yao_v",
            "espanol": "Querer, pedir, requerir",
            "tradicional": "要",
            "pinyin": "yào",
            "zhuyin": "ㄧㄠˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "西 (xī - cubrir)"
                },
                {
                    "type": "text",
                    "value": "女 (nǚ - mujer)"
                }
            ],
            "notas": "Funciona como verbo transitivo (V) con el sentido de «querer / pedir» seguido directamente de un sustantivo (ej. 他要兩個包子).",
            "ejemplos": [
                "他要兩個包子。 — Él quiere dos panecillos al vapor."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "V",
            "semanticTags": [
                "desire"
            ],
            "verbSubtype": "V"
        },
        {
            "id": "id_l4_yao_vst",
            "espanol": "Costar, requerir",
            "tradicional": "要",
            "pinyin": "yào",
            "zhuyin": "ㄧㄠˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "西 (xī - cubrir)"
                },
                {
                    "type": "text",
                    "value": "女 (nǚ - mujer)"
                }
            ],
            "notas": "Funciona como verbo de estado transitivo (Vst) para expresar cuánto cuesta o requiere un artículo (ej. 一杯要六百塊錢).",
            "ejemplos": [
                "那種咖啡很好喝，一杯要六百塊錢。 — Ese tipo de café es muy rico; una taza cuesta seiscientos dólares taiwaneses."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vst",
            "semanticTags": [
                "cost"
            ],
            "verbSubtype": "Vst"
        },
        {
            "id": "id_vsep_changge",
            "tradicional": "唱歌",
            "pinyin": "chànggē",
            "zhuyin": "ㄔㄤˋ ㄍㄜ",
            "espanol": "Cantar",
            "categoria": "V",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "唱",
                "歌"
            ],
            "semanticTags": [
                "separable",
                "action"
            ],
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "唱 (chàng - cantar)"
                },
                {
                    "type": "text",
                    "value": "歌 (gē - canción)"
                }
            ],
            "notas": "Verbo separable (V-sep): 唱 (cantar) + 歌 (canción). Los especificadores de la canción se intercalan en medio (ej. 唱中文歌).",
            "libro": 1,
            "leccion": 7,
            "ejemplos": [
                "我媽媽很喜歡唱歌。 — A mi mamá le gusta mucho cantar.",
                "陳小姐常唱中文歌。 — la señorita Chen suele cantar canciones en chino."
            ]
        },
        {
            "id": "id_l7_jianmian",
            "tradicional": "見面",
            "pinyin": "jiànmiàn",
            "zhuyin": "ㄐㄧㄢˋ ㄇㄧㄢˋ",
            "categoria": "V",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "見",
                "面"
            ],
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Verse, reunirse, encontrarse",
            "radicales": [
                {
                    "type": "text",
                    "value": "見 (jiàn - ver)"
                },
                {
                    "type": "text",
                    "value": "面 (miàn - cara)"
                }
            ],
            "notas": "Verbo separable (V-sep): literalmente «verse cara a cara». No admite objeto directo detrás; se usa 跟/和 + Persona + 見面.",
            "ejemplos": [
                "A：明天我們幾點見面？ B：晚上六點。 — A: ¿A qué hora nos vemos mañana? B: A las seis de la tarde."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "separable",
                "action"
            ]
        },
        {
            "id": "id_l7_dei",
            "tradicional": "得",
            "pinyin": "děi",
            "zhuyin": "ㄉㄟˇ",
            "categoria": "V",
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Tener que, deber",
            "radicales": [
                {
                    "type": "text",
                    "value": "彳 (chì - paso)"
                },
                {
                    "type": "text",
                    "value": "旦 (dàn - amanecer)"
                },
                {
                    "type": "text",
                    "value": "寸 (cùn - pulgada)"
                }
            ],
            "notas": "Verbo auxiliar modal (pronunciado děi) que expresa obligación («tener que / deber»). Su negación habitual es 不用 o 不必 (nunca *不得).",
            "ejemplos": [
                "這個週末，我得在家做飯。 — Este fin de semana, tengo que cocinar en casa."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_l7_zai_va",
            "tradicional": "在",
            "pinyin": "zài",
            "zhuyin": "ㄗㄞˋ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Estar [haciendo algo] (verbo de aspecto progresivo)",
            "radicales": [
                {
                    "type": "text",
                    "value": "𠂇 (yòu - mano)"
                },
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                }
            ],
            "notas": "Verbo de aspecto progresivo (Vs) colocado antes de un verbo de acción (在 + V) para indicar que la acción está en curso. Se niega comúnmente con 不是在 + V. Nunca se usa con verbos de estado (Vs).",
            "ejemplos": [
                "A：你在做什麼？ B：我在照相啊，這裡的風景真漂亮。 — A: ¿Qué estás haciendo? B: Estoy tomando fotos, el paisaje de aquí es realmente hermoso."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "aspect",
                "progressive",
                "modal"
            ]
        },
        {
            "id": "id_voc_xiake",
            "espanol": "Terminar la clase, salir de clase",
            "tradicional": "下課",
            "pinyin": "xiàkè",
            "zhuyin": "ㄒㄧㄚˋ ㄎㄜˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - bajar/terminar)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_ke"
                }
            ],
            "notas": "Verbo separable (V-sep) que indica concluir la clase o salir de clases. Antónimo directo: 上課 (shàngkè).",
            "ejemplos": [
                "我中午十二點下課。 — Salgo de clase a las doce del mediodía."
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "下",
                "課"
            ],
            "semanticTags": [
                "separable",
                "action"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_l7_jieshu",
            "tradicional": "結束",
            "pinyin": "jiéshù",
            "zhuyin": "ㄐㄧㄝˊ ㄕㄨˋ",
            "categoria": "V",
            "posSymbol": "Vp",
            "verbSubtype": "Vp",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Terminar, finalizar, concluir",
            "radicales": [
                {
                    "type": "text",
                    "value": "結 (jié - atar/concluir)"
                },
                {
                    "type": "text",
                    "value": "束 (shù - atado/finalizar)"
                }
            ],
            "notas": "Verbo de proceso intransitivo (Vp) que significa «terminar / finalizar» un evento, clase o partido (antónimo: 開始 kāishǐ, empezar).",
            "ejemplos": [
                "你今天的中文課幾點結束？ — ¿A qué hora termina tu clase de chino de hoy?"
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "process",
                "action"
            ]
        },
        {
            "id": "id_l7_mang",
            "tradicional": "忙",
            "pinyin": "máng",
            "zhuyin": "ㄇㄤˊ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Ocupado",
            "radicales": [
                {
                    "type": "text",
                    "value": "忄 (xīn - corazón)"
                },
                {
                    "type": "text",
                    "value": "亡 (wáng - perder/huir)"
                }
            ],
            "notas": "Verbo de estado (Vs) que significa «estar ocupado» (ej. 很忙 muy ocupado, 不忙 desocupado).",
            "ejemplos": [
                "週末不忙，所以我常常自己做飯。 — El fin de semana no estoy ocupado, así que a menudo cocino yo mismo."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l7_kaishi",
            "tradicional": "開始",
            "pinyin": "kāishǐ",
            "zhuyin": "ㄎㄞ ㄕˇ",
            "categoria": "V",
            "posSymbol": "Vp",
            "verbSubtype": "Vp",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Empezar, comenzar",
            "radicales": [
                {
                    "type": "text",
                    "value": "開 (kāi - abrir/iniciar)"
                },
                {
                    "type": "text",
                    "value": "始 (shǐ - principio/empezar)"
                }
            ],
            "notas": "Verbo de proceso (Vp) que significa «empezar / comenzar» (antónimo: 結束 jiéshù, terminar). Puede ir seguido de otra acción (開始學中文).",
            "ejemplos": [
                "A：今天的籃球比賽幾點開始？我想去看。 B：下午兩點半。 — A: ¿A qué hora empieza el partido de baloncesto de hoy? Quiero ir a verlo. B: A las dos y media de la tarde."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "process",
                "action"
            ]
        },
        {
            "id": "id_l7_xie",
            "tradicional": "寫",
            "pinyin": "xiě",
            "zhuyin": "ㄒㄧㄝˇ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Escribir",
            "radicales": [
                {
                    "type": "text",
                    "value": "宀 (mián - techo)"
                },
                {
                    "type": "text",
                    "value": "舄 (xì - urraca/calzado)"
                }
            ],
            "notas": "Verbo de acción transitivo que significa «escribir» (ej. 寫中文字 escribir caracteres chinos, 寫書法 escribir caligrafía).",
            "ejemplos": [
                "我喜歡學中文，也喜歡寫中文字。 — Me gusta estudiar chino y también me gusta escribir caracteres chinos."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l7_keyi",
            "tradicional": "可以",
            "pinyin": "kěyǐ",
            "zhuyin": "ㄎㄜˇ ㄧˇ",
            "categoria": "V",
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Poder (permiso)",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - aprobar/poder)"
                },
                {
                    "type": "text",
                    "value": "以 (yǐ - mediante)"
                }
            ],
            "notas": "Verbo auxiliar modal (Vaux) que indica permiso para realizar una acción («poder / tener permiso»). Su forma negativa 不可以 indica exclusivamente prohibición («no se permite / no puedes»).",
            "ejemplos": [
                "聽說你在上書法課，我可以去看嗎？ — Oí que estás en clase de caligrafía, ¿puedo ir a ver?"
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "modal"
            ]
        },
        {
            "id": "id_voc_wen",
            "espanol": "Preguntar",
            "tradicional": "問",
            "pinyin": "wèn",
            "zhuyin": "ㄨㄣˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "門 (mén - puerta)"
                },
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                }
            ],
            "notas": "Una boca 口 en el umbral de una puerta 門 haciendo una consulta. Verbo transitivo («preguntar a alguien»).",
            "ejemplos": [
                "陳老師很會做甜點，我想問他，可以不可以教我？ — El profesor Chen sabe hacer muy bien postres; quiero preguntarle si me puede enseñar."
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "espanol": "Bienvenido / Dar la bienvenida",
            "tradicional": "歡迎",
            "pinyin": "huānyíng",
            "zhuyin": "ㄏㄨㄢ ㄧㄥˊ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "歡 (huān - alegre)"
                },
                {
                    "type": "text",
                    "value": "迎 (yíng - recibir)"
                }
            ],
            "notas": "Salir al encuentro con alegría. Fórmula de acogida: 歡迎 + Sujeto + 來 + Lugar (ej. 歡迎你來臺灣！).",
            "id": "id_mtvgtotw_2spn1",
            "fechaCreacion": "2026-09-10",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Vst",
            "semanticTags": [
                "state",
                "transitiveState"
            ],
            "ejemplos": [
                "王小姐，歡迎你來臺灣 — Señorita Wang, bienvenida a Taiwán",
                "歡迎你們來 — Bienvenidos"
            ],
            "verbSubtype": "Vst"
        },
        {
            "id": "id_l4_neiyong",
            "espanol": "Para consumir aquí / en el local",
            "tradicional": "內用",
            "pinyin": "nèiyòng",
            "zhuyin": "ㄋㄟˋ ㄩㄥˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "內 (nèi - dentro/interior)"
                },
                {
                    "type": "text",
                    "value": "用 (yòng - usar/consumir)"
                }
            ],
            "notas": "Consumir dentro del restaurante o cafetería. Contraparte directa de 外帶 (para llevar).",
            "ejemplos": [
                "A：兩杯小杯的熱咖啡，一杯外帶，一杯內用。 B：好的。 — A: Dos cafés calientes pequeños, uno para llevar y uno para tomar aquí. B: De acuerdo.",
                "我們兩個人要內用。 — Nosotros dos vamos a comer aquí en el local.",
                "請問您要內用還是外帶？ — ¿Desea consumir en el local o para llevar?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "semanticTags": [
                "action",
                "intransitive"
            ]
        },
        {
            "id": "id_l4_waidai",
            "espanol": "Para llevar",
            "tradicional": "外帶",
            "pinyin": "wàidài",
            "zhuyin": "ㄨㄞˋ ㄉㄞˋ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "外 (wài - afuera/exterior)"
                },
                {
                    "type": "text",
                    "value": "帶 (dài - llevar/cinturón)"
                }
            ],
            "notas": "Para llevar. Pregunta típica en todos los comercios gastronómicos taiwaneses: '內用還是外帶？' (¿Para aquí o para llevar?).",
            "ejemplos": [
                "我要外帶三杯熱咖啡和一杯熱茶。 — Quiero tres tazas de café caliente y una de té caliente para llevar.",
                "我要外帶兩杯大杯熱咖啡。 — Quiero dos tazas grandes de café caliente para llevar.",
                "老闆，這三個包子外帶，謝謝！ — ¡Jefe, estos tres baozis para llevar, gracias!"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "semanticTags": [
                "action",
                "intransitive"
            ]
        },
        {
            "id": "id_l6_tingshuo",
            "espanol": "Escuchar decir que, oír que",
            "tradicional": "聽說",
            "pinyin": "tīngshuō",
            "zhuyin": "ㄊㄧㄥ ㄕㄨㄛ",
            "categoria": "V",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l3_ting"
                },
                {
                    "type": "ref",
                    "id": "id_voc_shuo"
                }
            ],
            "notas": "Expresión verbal (\"se dice que / escuché que\") que se coloca al inicio de la oración para introducir información oída.",
            "ejemplos": [
                "聽說你做飯做得很好，可以教我嗎？ — Oí decir que cocinas muy bien, ¿puedes enseñarme?",
                "聽說張小姐的學校很漂亮 — Oí decir que la escuela de la señorita Zhang es muy bonita"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "V",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l7_youkong",
            "tradicional": "有空",
            "pinyin": "yǒu kòng",
            "zhuyin": "ㄧㄡˇ ㄎㄨㄥˋ",
            "categoria": "V",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "有",
                "空"
            ],
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Tener tiempo libre, estar libre",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msikgc9s_g7seh"
                },
                {
                    "type": "text",
                    "value": "空 (kòng - tiempo libre/hueco)"
                }
            ],
            "notas": "Nótese que 空 se pronuncia en 4.º tono (kòng) cuando significa «tiempo libre» (a diferencia de kōng «vacío/cielo»). Se niega con 沒（有）空.",
            "ejemplos": [
                "A：你什麼時候有空？我們去吃越南菜。 B：我後天中午有空。 — A: ¿Cuándo tienes tiempo libre? Vamos a comer comida vietnamita. B: Pasado mañana al mediodía tengo tiempo libre."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "separable",
                "state"
            ]
        },
        {
            "id": "id_l7_youshi",
            "tradicional": "有事",
            "pinyin": "yǒu shì",
            "zhuyin": "ㄧㄡˇ ㄕˋ",
            "categoria": "V",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "有",
                "事"
            ],
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Tener cosas que hacer, estar ocupado, tener un compromiso",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msikgc9s_g7seh"
                },
                {
                    "type": "text",
                    "value": "事 (shì - asunto/cosa)"
                }
            ],
            "notas": "Literalmente «tener asuntos que atender», es decir, tener un compromiso o estar ocupado. Se niega con 沒（有）事.",
            "ejemplos": [
                "A：你明天下午有事嗎？我們去看電影，好不好？ B：對不起，我最近很忙，沒有空。 — A: ¿Tienes algo que hacer mañana por la tarde? Vamos a ver una película, ¿te parece? B: Lo siento, últimamente estoy muy ocupado y no tengo tiempo libre."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "separable",
                "state"
            ]
        },
        {
            "id": "id_l7_youyisi",
            "tradicional": "有意思",
            "pinyin": "yǒu yìsi",
            "zhuyin": "ㄧㄡˇ ㄧˋ ˙ㄙ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Ser interesante, ser entretenido",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msikgc9s_g7seh"
                },
                {
                    "type": "text",
                    "value": "意 (yì - sentido)"
                },
                {
                    "type": "text",
                    "value": "思 (sī - pensamiento)"
                }
            ],
            "notas": "Expresión de estado que significa «ser interesante / entretenido». Admite adverbios de grado como 很 o 真 (很有意思). Negación: 沒（有）意思 (aburrido).",
            "ejemplos": [
                "林先生覺得踢足球很有意思。 — el señor Lin opina que jugar fútbol es muy interesante."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l8_zuo_v",
            "tradicional": "坐",
            "pinyin": "zuò",
            "zhuyin": "ㄗㄨㄛˋ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Tomar, viajar en (medio de transporte)",
            "radicales": [
                {
                    "type": "text",
                    "value": "人 (rén - persona)"
                },
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                }
            ],
            "notas": "Verbo de acción transitivo (V) empleado para medios de transporte en los que se viaja sentado dentro (坐火車, 坐高鐵, 坐捷運, 坐公車, 坐計程車).",
            "ejemplos": [
                "我每天坐火車去學校上課。 — Todos los días tomo el tren para ir a la escuela a clases."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l8_wan",
            "tradicional": "玩",
            "pinyin": "wán",
            "zhuyin": "ㄨㄢˊ",
            "categoria": "V",
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Divertirse, pasear, jugar",
            "radicales": [
                {
                    "type": "text",
                    "value": "王 (yù - jade)"
                },
                {
                    "type": "text",
                    "value": "元 (yuán - origen)"
                }
            ],
            "notas": "Verbo de acción intransitivo (Vi) que significa «divertirse / pasear / pasar el rato» (ej. 去哪裡玩？).",
            "ejemplos": [
                "你週末想去哪裡玩？ — ¿A dónde quieres ir a divertirte el fin de semana?"
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "action",
                "intransitive"
            ]
        },
        {
            "id": "id_l8_man",
            "tradicional": "慢",
            "pinyin": "màn",
            "zhuyin": "ㄇㄢˋ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Lento",
            "radicales": [
                {
                    "type": "text",
                    "value": "忄 (xīn - corazón)"
                },
                {
                    "type": "text",
                    "value": "曼 (màn - prolongado)"
                }
            ],
            "notas": "Verbo de estado (Vs) que significa «ser lento» (antónimo: 快 kuài, rápido).",
            "ejemplos": [
                "他吃飯吃得很慢。 — Él come muy lento."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l8_kuai",
            "tradicional": "快",
            "pinyin": "kuài",
            "zhuyin": "ㄎㄨㄞˋ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Rápido",
            "radicales": [
                {
                    "type": "text",
                    "value": "忄 (xīn - corazón)"
                },
                {
                    "type": "text",
                    "value": "夬 (guài - decisivo)"
                }
            ],
            "notas": "Verbo de estado (Vs) que significa «ser rápido / veloz» (antónimo: 慢 màn, lento).",
            "ejemplos": [
                "他寫字寫得很快。 — Él escribe caracteres muy rápido."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l8_shufu",
            "tradicional": "舒服",
            "pinyin": "shūfú",
            "zhuyin": "ㄕㄨ ㄈㄨˊ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Cómodo, confortable",
            "radicales": [
                {
                    "type": "text",
                    "value": "舒 (shū - distender/relajar)"
                },
                {
                    "type": "text",
                    "value": "服 (fú - adaptarse)"
                }
            ],
            "notas": "Verbo de estado (Vs) que significa «ser cómodo / agradable» (para lugares, asientos o clima) o «sentirse bien» (físicamente).",
            "ejemplos": [
                "我們學校的圖書館又大又舒服，很多學生喜歡去那裡看書。 — La biblioteca de nuestra escuela es tanto grande como cómoda; a muchos estudiantes les gusta ir allí a leer."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l8_canguan",
            "tradicional": "參觀",
            "pinyin": "cānguān",
            "zhuyin": "ㄘㄢ ㄍㄨㄢ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Visitar (una institución, museo o escuela)",
            "radicales": [
                {
                    "type": "text",
                    "value": "參 (cān - participar/inspeccionar)"
                },
                {
                    "type": "text",
                    "value": "觀 (guān - observar/contemplar)"
                }
            ],
            "notas": "Verbo transitivo que significa recorrer o visitar una institución, museo o edificio para observarlo (nunca se usa para visitar personas).",
            "ejemplos": [
                "聽說你們學校的大樓都很漂亮，我們想去參觀，可以嗎？ — Oí que todos los edificios de su escuela son muy bonitos; queremos ir a visitarlos, ¿se puede?"
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l8_qi",
            "tradicional": "騎",
            "pinyin": "qí",
            "zhuyin": "ㄑㄧˊ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Montar, andar en (motocicleta, bicicleta)",
            "radicales": [
                {
                    "type": "text",
                    "value": "馬 (mǎ - caballo)"
                },
                {
                    "type": "text",
                    "value": "奇 (qí - a horcajadas)"
                }
            ],
            "notas": "Verbo de acción transitivo empleado para vehículos o monturas en los que se va a horcajadas (騎機車 andar en moto, 騎腳踏車 andar en bici).",
            "ejemplos": [
                "我們家每個人都會騎機車。 — En nuestra familia todos saben andar en motocicleta."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l8_zai_ride",
            "tradicional": "載",
            "pinyin": "zài",
            "zhuyin": "ㄗㄞˋ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Llevar a alguien (en un vehículo, ej. moto, bici o auto)",
            "radicales": [
                {
                    "type": "text",
                    "value": "十 + 戈 (gē - alabarda)"
                },
                {
                    "type": "text",
                    "value": "車 (chē - vehículo)"
                }
            ],
            "notas": "Verbo transitivo que significa transportar a un pasajero o llevar a alguien en moto, bicicleta o auto (載 + Persona + 去 + Lugar).",
            "ejemplos": [
                "A：你可以騎機車載我去火車站嗎？ B：沒問題。 — A: ¿Puedes llevarme en motocicleta a la estación de tren? B: No hay problema."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l9_huiguo",
            "tradicional": "回國",
            "pinyin": "huíguó",
            "zhuyin": "ㄏㄨㄟˊ ㄍㄨㄛˊ",
            "categoria": "V",
            "posSymbol": "V-sep",
            "verbSubtype": "V-sep",
            "sepParts": [
                "回",
                "國"
            ],
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Regresar a su país",
            "radicales": [
                {
                    "type": "text",
                    "value": "回 (huí - volver/regresar)"
                },
                {
                    "type": "text",
                    "value": "國 (guó - país/nación)"
                }
            ],
            "notas": "Verbo separable (V-sep: 回 + 國) que significa volver al país natal o de origen. Para especificar otro país se dice 回 + [País] (ej. 回美國, 回日本).",
            "ejemplos": [
                "你想什麼時候回國？ — ¿Cuándo quieres regresar a tu país?"
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "action",
                "separable",
                "intransitive"
            ]
        },
        {
            "id": "id_l9_dasuan",
            "tradicional": "打算",
            "pinyin": "dǎsuàn",
            "zhuyin": "ㄉㄚˇ ㄙㄨㄢˋ",
            "categoria": "V",
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Planear, tener planeado",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l3_da"
                },
                {
                    "type": "text",
                    "value": "算 (suàn - calcular/contar)"
                }
            ],
            "notas": "Verbo auxiliar modal (Vaux) que precede al sintagma verbal para indicar un plan o intención («planear hacer algo / tener pensado»).",
            "ejemplos": [
                "我同學這個週末打算去參觀他朋友的學校。 — Mi compañero de clase planea ir a visitar la escuela de su amigo este fin de semana."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "auxiliary"
            ]
        },
        {
            "id": "id_l9_luxing",
            "tradicional": "旅行",
            "pinyin": "lǚxíng",
            "zhuyin": "ㄌㄩˇ ㄒㄧㄥˊ",
            "categoria": "V",
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Viajar",
            "radicales": [
                {
                    "type": "text",
                    "value": "旅 (lǚ - viaje/viajero)"
                },
                {
                    "type": "text",
                    "value": "行 (xíng - caminar/ir)"
                }
            ],
            "notas": "Verbo de acción intransitivo (Vi). No toma destino directamente detrás; el destino se introduce antes con 去 o 到 (ej. 去日本旅行, 到臺東旅行).",
            "ejemplos": [
                "在臺灣坐高鐵旅行，又方便又舒服。 — Viajar en el tren de alta velocidad en Taiwán es tanto conveniente como cómodo."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "action",
                "intransitive"
            ]
        },
        {
            "id": "id_l9_chuqu",
            "tradicional": "出去",
            "pinyin": "chūqù",
            "zhuyin": "ㄔㄨ ㄑㄩˋ",
            "categoria": "V",
            "posSymbol": "Vi",
            "verbSubtype": "Vi",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Salir",
            "radicales": [
                {
                    "type": "text",
                    "value": "出 (chū - salir)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_qu"
                }
            ],
            "notas": "Verbo intransitivo direccional (Vi) que indica salir de un lugar hacia afuera (alejándose del punto de referencia), frecuentemente seguido de un propósito: 出去玩 (salir a divertirse), 出去運動 (salir a hacer ejercicio).",
            "ejemplos": [
                "明華打算星期三下午出去運動。 — Minghua planea salir a hacer ejercicio el miércoles por la tarde."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "action",
                "intransitive"
            ]
        },
        {
            "id": "id_l9_dai",
            "tradicional": "帶",
            "pinyin": "dài",
            "zhuyin": "ㄉㄞˋ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Llevar (a alguien a un lugar o algo consigo)",
            "radicales": [
                {
                    "type": "text",
                    "value": "巾 (jīn - tela/faja)"
                },
                {
                    "type": "text",
                    "value": "带 (dài - cinturón/llevar)"
                }
            ],
            "notas": "Verbo transitivo (V) que significa llevar o conducir a alguien a hacer algo (帶 + Persona + 去 + VP) o llevar un objeto consigo.",
            "ejemplos": [
                "我昨天晚上帶爸爸媽媽去吃越南菜。 — Anoche llevé a mi papá y a mi mamá a comer comida vietnamita."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l9_yinggai",
            "tradicional": "應該",
            "pinyin": "yīnggāi",
            "zhuyin": "ㄧㄥ ㄍㄞ",
            "categoria": "V",
            "posSymbol": "Vaux",
            "verbSubtype": "Vaux",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Debería, deber (recomendación o deber)",
            "radicales": [
                {
                    "type": "text",
                    "value": "應 (yīng - deber/responder)"
                },
                {
                    "type": "text",
                    "value": "該 (gāi - deber/corresponder)"
                }
            ],
            "notas": "Verbo auxiliar modal (Vaux) que expresa recomendación, consejo o deber moral/lógico («debería / tendría que»). Se niega como 不應該.",
            "ejemplos": [
                "來臺灣旅行，我覺得應該去逛逛夜市。 — Al venir de viaje a Taiwán, creo que uno debería ir a pasear por el mercado nocturno."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "auxiliary"
            ]
        },
        {
            "id": "id_l9_guang",
            "tradicional": "逛",
            "pinyin": "guàng",
            "zhuyin": "ㄍㄨㄤˋ",
            "categoria": "V",
            "posSymbol": "V",
            "verbSubtype": "V",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Pasear por, recorrer, mirar tiendas",
            "radicales": [
                {
                    "type": "text",
                    "value": "辶 (chuò - caminar)"
                },
                {
                    "type": "text",
                    "value": "狂 (kuáng - fonético)"
                }
            ],
            "notas": "Verbo de acción (V) que significa pasear sin prisa mirando tiendas o puestos (ej. 逛夜市 pasear por el mercado nocturno, 逛商店 recorrer tiendas). Se reduplica a menudo como 逛逛.",
            "ejemplos": [
                "聽說你們學校附近的商店都很有意思，我有空想去逛逛。 — Escuché que las tiendas cerca de su escuela son todas muy interesantes; cuando tenga tiempo libre quiero ir a dar una vuelta."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l9_tebie",
            "tradicional": "特別",
            "pinyin": "tèbié",
            "zhuyin": "ㄊㄜˋ ㄅㄧㄝˊ",
            "categoria": "V",
            "posSymbol": "Vs",
            "verbSubtype": "Vs",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Especial, particular",
            "radicales": [
                {
                    "type": "text",
                    "value": "特 (tè - especial/único)"
                },
                {
                    "type": "text",
                    "value": "別 (bié - distinguir/otro)"
                }
            ],
            "notas": "Verbo de estado (Vs) que significa «ser especial / particular / fuera de lo común» (ej. 很特別 muy especial).",
            "ejemplos": [
                "很多人都說那家店的牛肉麵很特別，我打算明天下課去吃。 — Mucha gente dice que los fideos con carne de res de esa tienda son muy especiales; planeo ir a comerlos mañana al salir de clase."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l9_jueding",
            "tradicional": "決定",
            "pinyin": "juédìng",
            "zhuyin": "ㄐㄩㄝˊ ㄉㄧㄥˋ",
            "categoria": "V",
            "posSymbol": "Vp",
            "verbSubtype": "Vp",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Decidir",
            "radicales": [
                {
                    "type": "text",
                    "value": "決 (jué - decidir/resolver)"
                },
                {
                    "type": "text",
                    "value": "定 (dìng - fijar/establecer)"
                }
            ],
            "notas": "Verbo de proceso (Vp) que significa tomar una decisión («decidir hacer algo»).",
            "ejemplos": [
                "你決定什麼時候開始教我中文？ — ¿Cuándo decidiste empezar a enseñarme chino?"
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "process",
                "action"
            ]
        }
    ],
    "adverbios": [
        {
            "id": "a1",
            "espanol": "No",
            "tradicional": "不",
            "pinyin": "bù",
            "zhuyin": "ㄅㄨˋ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "不 (bù - negación)"
                }
            ],
            "notas": "Pictograma de una semilla bajo tierra que aún no brota. Cambia a 2º tono (bú) antes de otro 4º tono (不是 bú shì). Para negar 有 se usa 沒.",
            "ejemplos": [
                "我不喝茶 — Yo no tomo té",
                "王先生不是日本人 — el señor Wang no es japonés"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Adv",
            "semanticTags": [
                "negation"
            ]
        },
        {
            "id": "a2",
            "espanol": "Todos/as, ambos/as",
            "tradicional": "都",
            "pinyin": "dōu",
            "zhuyin": "ㄉㄡ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "者 (zhě - persona)"
                },
                {
                    "type": "text",
                    "value": "阝 (yì - ciudad)"
                }
            ],
            "notas": "Representa a los habitantes reunidos en la ciudad. Se coloca siempre entre el sujeto plural y el verbo: Sujeto + 都 + Verbo.",
            "ejemplos": [
                "你們都是美國人嗎？ — ¿Son todos ustedes estadounidenses?",
                "我們都愛臺灣 — Todos nosotros amamos Taiwán",
                "他們都不喝咖啡 — Ninguno de ellos toma café"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Adv",
            "semanticTags": [
                "scope",
                "all"
            ]
        },
        {
            "espanol": "También",
            "tradicional": "也",
            "pinyin": "yě",
            "zhuyin": "ㄧㄝˇ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "乙 (yǐ - brote)"
                }
            ],
            "notas": "Representa un brote curvo que añade una rama. Siempre va tras el sujeto y antes del verbo: 我也是 (yo también soy). Si se combina con 都, va primero: 也都.",
            "ejemplos": [
                "我常喝咖啡，也常喝茶。 — Tomo café seguido y también tomo té seguido.",
                "我也是學生 — Yo también soy estudiante",
                "他也愛喝茶 — A él también le encanta tomar té"
            ],
            "id": "id_msk0pp4g_bdeqd",
            "fechaCreacion": "2026-08-08",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Adv",
            "semanticTags": [
                "scope",
                "additive"
            ]
        },
        {
            "espanol": "Muy",
            "tradicional": "很",
            "pinyin": "hěn",
            "zhuyin": "ㄏㄣˇ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "彳 (chì - paso)"
                },
                {
                    "type": "text",
                    "value": "艮 (gèn - detener)"
                }
            ],
            "notas": "En Sujeto + 很 + Adjetivo actúa como estabilizador predicativo neutro obligatorio, sin implicar necesariamente grado superlativo.",
            "id": "id_mtjnbg7d_2ozn7",
            "fechaCreacion": "2026-09-02",
            "ejemplos": [
                "我很喜歡喝茶 — Me gusta mucho tomar té",
                "烏龍茶很好喝 — El té Oolong es muy rico"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree"
            ]
        },
        {
            "id": "id_mty032_mei",
            "espanol": "No (negación de 有)",
            "tradicional": "沒",
            "pinyin": "méi",
            "zhuyin": "ㄇㄟˊ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "rad_agua_1786603351443"
                },
                {
                    "type": "text",
                    "value": "殳 (shū - arma)"
                }
            ],
            "notas": "Representa sumergirse y desaparecer en el agua. Negación obligatoria del verbo 有 (沒有 = no tener/haber) y de acciones completadas.",
            "ejemplos": [
                "他家沒有書。 — En su casa no hay libros.",
                "我沒有書 — No tengo libros",
                "他沒有照片 — Él no tiene fotos"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Adv",
            "semanticTags": [
                "negation",
                "pastNegation"
            ]
        },
        {
            "id": "id_voc_zai_again",
            "espanol": "Otra vez",
            "tradicional": "再",
            "pinyin": "zài",
            "zhuyin": "ㄗㄞˋ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "再 (zài - otra vez)"
                }
            ],
            "notas": "Simboliza una segunda estructura superpuesta. Expresa la repetición de una acción hacia el futuro: 請再說一次 (dilo otra vez).",
            "ejemplos": [
                "請再說一次 — Por favor repítalo una vez más",
                "歡迎再來 — Bienvenidos nuevamente"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Adv",
            "semanticTags": [
                "frequency",
                "repetition"
            ]
        },
        {
            "id": "id_l3_chang",
            "espanol": "Seguido, a menudo",
            "tradicional": "常",
            "pinyin": "cháng",
            "zhuyin": "ㄔㄤˊ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "巾 (jīn - tela)"
                },
                {
                    "type": "text",
                    "value": "尚 (shàng - noble)"
                }
            ],
            "notas": "Una vestidura usada con regularidad. Adverbio preverbal de hábito o frecuencia (S + 常 + V). Su negación es 不常 (rara vez).",
            "ejemplos": [
                "王先生常喝茶。 — el señor Wang toma té seguido.",
                "我常打籃球，也常踢足球 — A menudo juego al baloncesto y también suelo jugar al fútbol",
                "王先生常喝茶 — el señor Wang bebe té a menudo"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Adv",
            "semanticTags": [
                "frequency"
            ]
        },
        {
            "id": "id_l3_yiqi",
            "espanol": "Juntos",
            "tradicional": "一起",
            "pinyin": "yìqǐ",
            "zhuyin": "ㄧˋ ㄑㄧˇ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "一 (yī - uno)"
                },
                {
                    "type": "text",
                    "value": "起 (qǐ - levantarse)"
                }
            ],
            "notas": "Levantarse y ponerse en marcha como una sola unidad. Se coloca antes del verbo para indicar acción compartida: 我們一起看書.",
            "ejemplos": [
                "週末我們要不要一起看書？ — ¿El fin de semana leemos/estudiamos juntos o no?",
                "晚上要不要一起吃晚飯？ — ¿Quieres que cenemos juntos esta noche?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Adv",
            "semanticTags": [
                "manner",
                "together"
            ]
        },
        {
            "id": "id_l4_yigong",
            "espanol": "En total",
            "tradicional": "一共",
            "pinyin": "yígòng",
            "zhuyin": "ㄧˊ ㄍㄨㄥˋ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "一 (yī - uno)"
                },
                {
                    "type": "text",
                    "value": "共 (gòng - juntos/común)"
                }
            ],
            "notas": "Indica suma global o total acumulado. Imprescindible para pedir la cuenta o calcular compras (一共多少錢？).",
            "ejemplos": [
                "A：我們明天要一起去打籃球。 B：一共多少人要去？ — A: Mañana vamos a ir juntos a jugar baloncesto. B: ¿Cuántas personas van a ir en total?",
                "三杯熱茶一共一百五十塊。 — Tres tazas de té caliente son en total ciento cincuenta dólares.",
                "我們一共五個人去看電影。 — En total fuimos cinco personas a ver la película."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Adv",
            "semanticTags": [
                "scope",
                "total"
            ]
        },
        {
            "id": "id_l5_zhen",
            "espanol": "Realmente, de verdad",
            "tradicional": "真",
            "pinyin": "zhēn",
            "zhuyin": "ㄓㄣ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "目 (mù - ojo)"
                },
                {
                    "type": "text",
                    "value": "十 (shí - diez)"
                }
            ],
            "notas": "Adverbio enfático ante adjetivos (真 + Adjetivo = '¡realmente...!').",
            "ejemplos": [
                "這種手機一支要五萬塊，真貴！ — Este tipo de celular cuesta cincuenta mil dólares cada uno, ¡qué caro!",
                "臺灣的小吃真好吃 — Los aperitivos de Taiwán son realmente deliciosos",
                "你做飯做得真好 — Cocinas realmente bien"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree"
            ]
        },
        {
            "id": "id_l5_zui",
            "espanol": "El más, lo que más",
            "tradicional": "最",
            "pinyin": "zuì",
            "zhuyin": "ㄗㄨㄟˋ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                },
                {
                    "type": "text",
                    "value": "取 (qǔ - tomar)"
                }
            ],
            "notas": "Adverbio superlativo antepuesto a adjetivos o verbos de agrado.",
            "ejemplos": [
                "我哥哥最喜歡看書。 — A mi hermano mayor lo que más le gusta es leer.",
                "哪一家餐廳的菜最好吃？ — ¿La comida de qué restaurante es la más deliciosa?",
                "我最喜歡吃小籠包 — Lo que más me gusta comer son los xiaolongbao"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree",
                "superlative"
            ]
        },
        {
            "id": "id_l5_zheme",
            "espanol": "Tan, así de",
            "tradicional": "這麼",
            "pinyin": "zhème",
            "zhuyin": "ㄓㄜˋ ˙ㄇㄜ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "這 (zhè - este)"
                },
                {
                    "type": "text",
                    "value": "麼 (me - partícula)"
                }
            ],
            "notas": "Adverbio demostrativo de grado (這麼 + Adjetivo = 'tan...').",
            "ejemplos": [
                "這種手機這麼貴，我不要買。 — Este tipo de celular es tan caro que no lo voy a comprar.",
                "這家店的菜怎麼這麼好吃！ — ¡Por qué la comida de esta tienda es tan deliciosa!",
                "牛肉麵這麼貴嗎？ — ¿Los fideos con carne de res son así de caros?"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree"
            ]
        },
        {
            "id": "id_l5_yiding",
            "espanol": "Definitivamente, de seguro, sin falta",
            "tradicional": "一定",
            "pinyin": "yídìng",
            "zhuyin": "ㄧˊ ㄉㄧㄥˋ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "一 (yī - uno)"
                },
                {
                    "type": "text",
                    "value": "定 (dìng - fijar/seguro)"
                }
            ],
            "notas": "Adverbio modal de certeza o necesidad ('seguramente', 'sin falta').",
            "ejemplos": [
                "很多人都說那個電影很好看，我一定要去看。 — Mucha gente dice que esa película es muy buena; definitivamente tengo que ir a verla.",
                "你一定要吃這家的小籠包 — Sin falta tienes que comer los xiaolongbao de este lugar",
                "明天他不一定會來 — No necesariamente vendrá mañana"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Adv",
            "semanticTags": [
                "modalAdv",
                "certainty"
            ]
        },
        {
            "id": "id_l4_tai_le",
            "espanol": "Demasiado",
            "tradicional": "太",
            "pinyin": "tài",
            "zhuyin": "ㄊㄞˋ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "大 (dà - grande)"
                },
                {
                    "type": "text",
                    "value": "丶 (diǎn - punto)"
                },
                {
                    "type": "text",
                    "value": "了 (le - partícula de cambio/exceso)"
                }
            ],
            "notas": "Adverbio de exceso o grado: 太 + Verbo de estado (+ 了) para indicar demasía o exceso (ej. 太貴了 = demasiado caro; 不喜歡太熱的茶 = no me gusta el té demasiado caliente).",
            "ejemplos": [
                "我不喜歡喝太熱的茶。 — No me gusta tomar té demasiado caliente."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree",
                "frameTaiLe"
            ]
        },
        {
            "id": "id_l6_zhende",
            "espanol": "De verdad, realmente",
            "tradicional": "真的",
            "pinyin": "zhēnde",
            "zhuyin": "ㄓㄣ ˙ㄉㄜ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l5_zhen"
                },
                {
                    "type": "ref",
                    "id": "id_msk1glsh_kfv6m"
                }
            ],
            "notas": "Adverbio enfático que confirma la veracidad o intensidad de una afirmación (\"de verdad\", \"realmente\").",
            "ejemplos": [
                "A：那家店的牛肉麵真的很好吃。 B：我一定要去吃。 — A: Los fideos con carne de esa tienda son de verdad muy ricos. B: Sin falta tengo que ir a comerlos.",
                "那家店的牛肉麵真的很好吃 — Los fideos con carne de res de esa tienda son de verdad muy ricos",
                "那裡真的是一個很漂亮的地方 — Allí realmente es un lugar muy bonito"
            ],
            "fechaCreacion": "2026-10-24",
            "libro": 1,
            "leccion": 6,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree",
                "modalAdv"
            ]
        },
        {
            "id": "id_l7_gang",
            "tradicional": "剛",
            "pinyin": "gāng",
            "zhuyin": "ㄍㄤ",
            "categoria": "Adv",
            "posSymbol": "Adv",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Acabar de, recién",
            "radicales": [
                {
                    "type": "text",
                    "value": "岡 (gāng - cresta)"
                },
                {
                    "type": "text",
                    "value": "刂 (dāo - cuchillo)"
                }
            ],
            "notas": "Adverbio temporal colocado justo antes del verbo para indicar que la acción acaba de ocurrir hace muy poco («recién / acabar de»).",
            "ejemplos": [
                "我剛開始學中文，所以中文不好。 — Acabo de empezar a estudiar chino, así que mi chino no es bueno."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "time",
                "frequency"
            ]
        },
        {
            "id": "id_l4_weishenme",
            "espanol": "¿Por qué?",
            "tradicional": "為什麼",
            "pinyin": "wèishénme",
            "zhuyin": "ㄨㄟˋ ㄕㄜˊ ˙ㄇㄜ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "為 (wèi - por/causa)"
                },
                {
                    "type": "text",
                    "value": "什 (shén - qué)"
                },
                {
                    "type": "text",
                    "value": "麼 (me - sufijo interrogativo)"
                }
            ],
            "notas": "Pronombre interrogativo que pregunta la causa o motivo. Se responde generalmente con 因為... (porque...).",
            "ejemplos": [
                "A：你為什麼想去臺灣？ B：我要學中文。 — A: ¿Por qué quieres ir a Taiwán? B: Quiero estudiar chino.",
                "你為什麼想買那支新手機？ — ¿Por qué quieres comprar ese teléfono nuevo?",
                "你為什麼不喜歡喝烏龍茶？ — ¿Por qué no te gusta tomar té Oolong?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Adv",
            "semanticTags": [
                "questionAdv",
                "question"
            ]
        },
        {
            "id": "id_l5_youyidian",
            "espanol": "Un poco, algo (ante matices negativos o desagradables)",
            "tradicional": "有一點",
            "pinyin": "yǒu yì diǎn",
            "zhuyin": "ㄧㄡˇ ㄧˋ ㄉㄧㄢˇ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "有 (yǒu - haber)"
                },
                {
                    "type": "text",
                    "value": "一 (yī - un)"
                },
                {
                    "type": "text",
                    "value": "點 (diǎn - poco/gota)"
                }
            ],
            "notas": "Adverbio antepuesto a adjetivos que denota moderado exceso o disgusto.",
            "ejemplos": [
                "這個菜有一點辣，我不喜歡。 — Este plato está un poco picante, no me gusta.",
                "這碗湯有一點辣 — Este tazón de sopa está un poco picante",
                "我今天有一點累 — Hoy estoy un poco cansado"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Adv",
            "semanticTags": [
                "degree",
                "negativeDegree"
            ]
        },
        {
            "id": "id_voc_zenme",
            "espanol": "Cómo, ¿cómo?",
            "tradicional": "怎麼",
            "pinyin": "zěnme",
            "zhuyin": "ㄗㄣˇ ˙ㄇㄜ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "乍 (zhà - de repente)"
                },
                {
                    "type": "ref",
                    "id": "id_mtlt07kj_ddod0"
                },
                {
                    "type": "text",
                    "value": "麼 (me - sufijo)"
                }
            ],
            "notas": "Adverbio interrogativo colocado directamente antes del verbo para preguntar el modo o medio («¿cómo?», ej. 怎麼說, 怎麼去). Distinto de 怎麼樣 (verbo de estado: «¿qué tal?»).",
            "ejemplos": [
                "請問，這個東西中文怎麼說？ — Disculpe, ¿cómo se dice esta cosa en chino?"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Adv",
            "semanticTags": [
                "questionAdv",
                "question"
            ],
            "libro": 1,
            "leccion": 8
        },
        {
            "id": "id_l8_bijiao",
            "tradicional": "比較",
            "pinyin": "bǐjiào",
            "zhuyin": "ㄅㄧˇ ㄐㄧㄠˋ",
            "categoria": "Adv",
            "posSymbol": "Adv",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "(Comparativamente) más",
            "radicales": [
                {
                    "type": "text",
                    "value": "比 (bǐ - comparar)"
                },
                {
                    "type": "text",
                    "value": "較 (jiào - comparar/más)"
                }
            ],
            "notas": "Adverbio que expresa una comparación implícita («comparativamente más / preferir»). La negación se ubica después de 比較 (比較不熱, 比較沒有空).",
            "ejemplos": [
                "我最近比較忙，沒有空去找你。 — Últimamente estoy comparativamente más ocupado, no tengo tiempo libre para ir a buscarte."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "degree"
            ]
        },
        {
            "id": "id_voc_feichang",
            "espanol": "Muy, sumamente, extraordinariamente",
            "tradicional": "非常",
            "pinyin": "fēicháng",
            "zhuyin": "ㄈㄟ ㄔㄤˊ",
            "categoria": "Adv",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "非 (fēi - no/más allá de)"
                },
                {
                    "type": "ref",
                    "id": "id_l3_chang"
                }
            ],
            "notas": "Literalmente «fuera de lo común». Adverbio de grado superior a 很 («muy / sumamente / extraordinariamente»).",
            "ejemplos": [
                "那家店的牛肉麵非常好吃，你一定要去吃。 — Los fideos con carne de res de ese local son sumamente deliciosos, definitivamente tienes que ir a comerlos."
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Adv",
            "semanticTags": [
                "degree"
            ],
            "libro": 1,
            "leccion": 8
        },
        {
            "id": "id_l8_you",
            "tradicional": "又",
            "pinyin": "yòu",
            "zhuyin": "ㄧㄡˋ",
            "categoria": "Adv",
            "posSymbol": "Adv",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Tanto... como..., a la vez... y...",
            "radicales": [
                {
                    "type": "text",
                    "value": "又 (yòu - mano derecha/además)"
                }
            ],
            "notas": "Empleado en la estructura correlativa 又 A 又 B («tanto A como B / a la vez A y B») para unir dos cualidades o acciones paralelas.",
            "ejemplos": [
                "這家店的小籠包又便宜又好吃。 — Los xiaolongbao de este local son a la vez baratos y deliciosos."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "scope",
                "additive"
            ]
        },
        {
            "id": "id_l9_dagai",
            "tradicional": "大概",
            "pinyin": "dàgài",
            "zhuyin": "ㄉㄚˋ ㄍㄞˋ",
            "categoria": "Adv",
            "posSymbol": "Adv",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Aproximadamente, más o menos, probablemente",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                },
                {
                    "type": "text",
                    "value": "概 (gài - general/aproximado)"
                }
            ],
            "notas": "Adverbio que indica una estimación aproximada de cantidad/tiempo («aproximadamente / alrededor de») o una conjetura («probablemente»). Se ubica antes del verbo o de la expresión numérica.",
            "ejemplos": [
                "我一天大概上六、七個鐘頭的網。 — Navego en internet aproximadamente seis o siete horas al día."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "scope"
            ]
        },
        {
            "id": "id_l9_hai",
            "tradicional": "還",
            "pinyin": "hái",
            "zhuyin": "ㄏㄞˊ",
            "categoria": "Adv",
            "posSymbol": "Adv",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Además, también, todavía, aún",
            "radicales": [
                {
                    "type": "text",
                    "value": "辶 (chuò - caminar)"
                },
                {
                    "type": "text",
                    "value": "睘 (qióng - mirada/fonético)"
                }
            ],
            "notas": "Adverbio que añade una acción adicional («además / también», ej. 還得... además tengo que...) o indica continuidad temporal («todavía / aún»).",
            "ejemplos": [
                "我明天早上得去銀行，還得跟朋友見面。 — Mañana por la mañana tengo que ir al banco y además tengo que reunirme con un amigo."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "scope",
                "additive"
            ]
        },
        {
            "id": "id_l9_jiu",
            "tradicional": "就",
            "pinyin": "jiù",
            "zhuyin": "ㄐㄧㄡˋ",
            "categoria": "Adv",
            "posSymbol": "Adv",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Entonces (consecuencia)",
            "radicales": [
                {
                    "type": "text",
                    "value": "京 (jīng - capital)"
                },
                {
                    "type": "text",
                    "value": "尤 (yóu - especial)"
                }
            ],
            "notas": "Adverbio correlativo que introduce la consecuencia en la segunda cláusula del patrón condicional 要是…，(S +) 就 + VP («si..., entonces...»). Siempre va DESPUÉS del sujeto de la segunda cláusula.",
            "ejemplos": [
                "要是你想吃臺灣小吃，就去臺南吧！ — Si quieres comer bocadillos típicos taiwaneses, ¡entonces ve a Tainan!"
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "scope",
                "consequence"
            ]
        }
    ],
    "conjunciones": [
        {
            "espanol": "Y, con",
            "tradicional": "和",
            "pinyin": "hàn",
            "zhuyin": "ㄏㄢˋ",
            "categoria": "Conj",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "禾 (hé - cereal)"
                },
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                }
            ],
            "notas": "En Taiwán se pronuncia hàn (ㄏㄢˋ). Conjunción copulativa que SOLO enlaza sustantivos o pronombres (我和你). Nunca conecta verbos ni oraciones completas.",
            "id": "id_mspmr8gz_rjl1e",
            "fechaCreacion": "2026-08-12",
            "ejemplos": [
                "我喜歡聽音樂和打網球。 — Me gusta escuchar música y jugar tenis.",
                "我和你 — Tú y yo",
                "我有貓和狗 — Tengo gato y perro"
            ],
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Conj",
            "semanticTags": [
                "conjunction",
                "nounLinker"
            ]
        },
        {
            "id": "id_l5_keshi",
            "espanol": "Pero, sin embargo",
            "tradicional": "可是",
            "pinyin": "kěshì",
            "zhuyin": "ㄎㄜˇ ㄕˋ",
            "categoria": "Conj",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "可 (kě - poder/permitir)"
                },
                {
                    "type": "text",
                    "value": "是 (shì - ser)"
                }
            ],
            "notas": "Conjunción adversativa que introduce un contraste suave ('pero', 'sin embargo').",
            "ejemplos": [
                "這種手機很好，可是太貴了。 — Este tipo de teléfono celular es muy bueno, pero es demasiado caro.",
                "這家餐廳很好吃，可是有一點貴 — Este restaurante es muy rico, pero es un poco caro",
                "我想去，可是今天沒有時間 — Quiero ir, pero hoy no tengo tiempo"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Conj",
            "semanticTags": [
                "conjunction"
            ]
        },
        {
            "id": "id_l5_suoyi",
            "espanol": "Por lo tanto, así que",
            "tradicional": "所以",
            "pinyin": "suǒyǐ",
            "zhuyin": "ㄙㄨㄛˇ ㄧˇ",
            "categoria": "Conj",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "所 (suǒ - lugar/lo que)"
                },
                {
                    "type": "text",
                    "value": "以 (yǐ - mediante)"
                }
            ],
            "notas": "Conjunción consecutiva empleada a menudo con 因為 (porque... por lo tanto...).",
            "ejemplos": [
                "越南菜很好吃，所以我常常吃。 — La comida vietnamita es muy rica, así que la como a menudo.",
                "因為我很怕辣，所以不吃牛肉麵 — Porque le temo al picante, por eso no como fideos con carne de res",
                "他喜歡臺灣，所以來學中文 — Le gusta Taiwán, por lo tanto vino a aprender chino"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Conj",
            "semanticTags": [
                "conjunction"
            ]
        },
        {
            "id": "id_l3_haishi",
            "espanol": "O (utilizado en preguntas disyuntivas)",
            "tradicional": "還是",
            "pinyin": "háishì",
            "zhuyin": "ㄏㄞˊ ㄕˋ",
            "categoria": "Conj",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "還 (hái - aún)"
                },
                {
                    "type": "text",
                    "value": "是 (shì - ser)"
                }
            ],
            "notas": "Conjunción disyuntiva ('¿o?') exclusiva para preguntas con alternativas (¿A 還是 B?). En afirmaciones se utiliza 或者 (huòzhě).",
            "ejemplos": [
                "妳週末想看書還是想去看電影？ — ¿El fin de semana quieres leer o ir a ver una película?",
                "妳想看美國電影還是臺灣電影？ — ¿Quieres ver una película estadounidense o una taiwanesa?",
                "今天晚上我們吃越南菜還是臺灣菜？ — ¿Esta noche comemos comida vietnamita o comida taiwanesa?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Conj",
            "semanticTags": [
                "conjunction",
                "questionChoice",
                "question"
            ]
        },
        {
            "id": "id_l8_danshi",
            "tradicional": "但是",
            "pinyin": "dànshì",
            "zhuyin": "ㄉㄢˋ ㄕˋ",
            "categoria": "Conj",
            "posSymbol": "Conj",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Pero, sin embargo",
            "radicales": [
                {
                    "type": "text",
                    "value": "但 (dàn - solo/pero)"
                },
                {
                    "type": "ref",
                    "id": "v1"
                }
            ],
            "notas": "Conjunción adversativa («pero / sin embargo»), intercambiable con 可是 (kěshì).",
            "ejemplos": [
                "我想跟你們去看籃球比賽，但是等一下我得去上課。 — Quiero ir con ustedes a ver el partido de baloncesto, pero más tarde tengo que ir a clase."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "conjunction"
            ]
        },
        {
            "id": "id_l8_huoshi",
            "tradicional": "或是",
            "pinyin": "huòshì",
            "zhuyin": "ㄏㄨㄛˋ ㄕˋ",
            "categoria": "Conj",
            "posSymbol": "Conj",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "O (en afirmaciones)",
            "radicales": [
                {
                    "type": "text",
                    "value": "或 (huò - o/quizás)"
                },
                {
                    "type": "ref",
                    "id": "v1"
                }
            ],
            "notas": "Conjunción disyuntiva («o») empleada en oraciones declarativas o afirmativas (a diferencia de 還是 háishì, que se usa en preguntas).",
            "ejemplos": [
                "A：你想什麼時候去游泳？ B：早上或是下午都可以。 — A: ¿Cuándo quieres ir a nadar? B: Por la mañana o por la tarde está bien."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "conjunction"
            ]
        },
        {
            "id": "id_l9_yaoshi",
            "tradicional": "要是",
            "pinyin": "yàoshi",
            "zhuyin": "ㄧㄠˋ ˙ㄕ",
            "categoria": "Conj",
            "posSymbol": "Conj",
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Si (condicional)",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_l4_yao_v"
                },
                {
                    "type": "ref",
                    "id": "v1"
                }
            ],
            "notas": "Conjunción condicional («si...») que forma el patrón 要是…，(S +) 就… Puede colocarse antes o después del sujeto de la primera cláusula (要是我有空… = 我要是有空…).",
            "ejemplos": [
                "你要是星期天沒事，歡迎來我家坐坐。 — Si el domingo no tienes compromisos, bienvenido a mi casa a sentarte un rato."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "conjunction",
                "conditional"
            ]
        }
    ],
    "preposiciones": [
        {
            "id": "id_voc_zai_loc",
            "espanol": "En (preposición de lugar)",
            "tradicional": "在",
            "pinyin": "zài",
            "zhuyin": "ㄗㄞˋ",
            "categoria": "Prep",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "𠂇 (yòu - mano)"
                },
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                }
            ],
            "notas": "Preposición locativa que introduce el lugar donde se realiza una acción: Sujeto + 在 + Lugar + Verbo.",
            "ejemplos": [
                "我和朋友想在那家餐廳吃飯。 — Mi amigo y yo queremos comer en ese restaurante.",
                "我和朋友想在那家餐廳吃飯 — Mi amigo y yo queremos comer en ese restaurante",
                "這裡的學生在哪裡買東西？ — ¿Dónde compran cosas los estudiantes de aquí?"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Prep",
            "semanticTags": [
                "prepPlace"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_l4_bang",
            "espanol": "Por, a favor de, ayudar a",
            "tradicional": "幫",
            "pinyin": "bāng",
            "zhuyin": "ㄅㄤ",
            "categoria": "Prep",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "巾 (jīn - tela/paño)"
                },
                {
                    "type": "text",
                    "value": "邦 (bāng - nación/estado)"
                }
            ],
            "notas": "Significa ayudar a alguien o actuar como preposición de servicio: 幫 + Persona + Verbo (hacer algo por o en lugar de alguien).",
            "ejemplos": [
                "請問可以不可以幫我們照相？ — Disculpe, ¿podría tomarnos una foto?",
                "請幫我微波這個包子。 — Por favor ayúdame calentando este baozi en el microondas.",
                "他常幫朋友買好喝的茶。 — Él suele ayudar a sus amigos comprándoles té delicioso."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Prep",
            "semanticTags": [
                "prepBeneficiary",
                "action"
            ]
        },
        {
            "espanol": "Correcto",
            "tradicional": "對",
            "pinyin": "duì",
            "zhuyin": "ㄉㄨㄟˋ",
            "categoria": "Prep",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "丵 (zhuó - hierba)"
                },
                {
                    "type": "text",
                    "value": "寸 (cùn - pulgada)"
                }
            ],
            "notas": "Medir con la regla 寸 para asegurar exactitud. Interjección de conformidad: '¡correcto!' / '¡así es!'. Negación: 不對.",
            "id": "id_mtviiuc4_o7je6",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "對，我是學生 — Correcto, soy estudiante",
                "你說得對 — Dices la verdad / Tienes razón"
            ],
            "posSymbol": "Prep",
            "semanticTags": [
                "prepTarget",
                "stateResponse"
            ]
        },
        {
            "id": "id_prep_gei",
            "tradicional": "給",
            "pinyin": "gěi",
            "zhuyin": "ㄍㄟˇ",
            "espanol": "A / Para (dar)",
            "categoria": "Prep",
            "posSymbol": "Prep",
            "semanticTags": [
                "prepRecipient",
                "action"
            ],
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "糸 (Seda)"
                },
                {
                    "type": "text",
                    "value": "合 (Unir)"
                }
            ],
            "notas": "Preposición (介詞) de destinatario o verbo dar."
        },
        {
            "id": "id_l5_dao",
            "espanol": "A, hacia (un destino o lugar)",
            "tradicional": "到",
            "pinyin": "dào",
            "zhuyin": "ㄉㄠˋ",
            "categoria": "Prep",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "至 (zhì - llegar)"
                },
                {
                    "type": "text",
                    "value": "刂 (dāo - cuchillo/límite)"
                }
            ],
            "notas": "Verbo o preposición de destino: llegar a un lugar o ir hasta un sitio.",
            "ejemplos": [
                "我們昨天晚上到那家餐廳吃晚飯。 — Ayer por la noche fuimos a ese restaurante a cenar.",
                "明天你到我家來做飯吧 — Mañana ven a mi casa a cocinar",
                "坐捷運可以到那家餐廳 — Tomando el metro se puede llegar a ese restaurante"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Prep",
            "verbSubtype": "Vpt",
            "semanticTags": [
                "process",
                "transitiveProcess"
            ]
        },
        {
            "id": "id_prep_cong",
            "tradicional": "從",
            "pinyin": "cóng",
            "zhuyin": "ㄘㄨㄥˊ",
            "espanol": "Desde",
            "categoria": "Prep",
            "posSymbol": "Prep",
            "semanticTags": [
                "prepSource",
                "prepTime"
            ],
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "彳 (chì - paso)"
                },
                {
                    "type": "text",
                    "value": "从 (cóng - seguir)"
                }
            ],
            "notas": "Preposición que indica el punto de partida en el tiempo o en el espacio; suele combinarse con 到 (從 A 到 B = desde A hasta B).",
            "libro": 1,
            "leccion": 7,
            "ejemplos": [
                "林先生從他們宿舍到圖書館去看書。 — el señor Lin va desde su dormitorio hasta la biblioteca a leer."
            ]
        },
        {
            "id": "id_prep_gen",
            "tradicional": "跟",
            "pinyin": "gēn",
            "zhuyin": "ㄍㄣ",
            "espanol": "Con",
            "categoria": "Prep",
            "posSymbol": "Prep",
            "semanticTags": [
                "prepCompany",
                "nounLinker"
            ],
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "足 (zú - pie)"
                },
                {
                    "type": "text",
                    "value": "艮 (gèn - talón/firme)"
                }
            ],
            "notas": "Preposición que introduce a la persona con quien se realiza una acción (S + 跟 + Persona + [一起] + VP). La negación 不 se coloca antes de 跟.",
            "libro": 1,
            "leccion": 8,
            "ejemplos": [
                "我等一下要跟朋友見面。 — Más tarde voy a reunirme con un amigo."
            ]
        },
        {
            "id": "id_l8_bi",
            "tradicional": "比",
            "pinyin": "bǐ",
            "zhuyin": "ㄅㄧˇ",
            "categoria": "Prep",
            "posSymbol": "Prep",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "(Más...) que (preposición de comparación)",
            "radicales": [
                {
                    "type": "text",
                    "value": "比 (bǐ - dos personas lado a lado comparándose)"
                }
            ],
            "notas": "Preposición de comparación explícita (A 比 B + Vs). En esta estructura nunca se usan adverbios de grado como 很, 真 o 非常 antes del verbo de estado.",
            "ejemplos": [
                "我的同學都覺得打籃球比打棒球好玩。 — Todos mis compañeros de clase opinan que jugar baloncesto es más divertido que jugar béisbol."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "prepComparison"
            ]
        }
    ],
    "clasificadores": [
        {
            "id": "id_mtfhewfx_gtw3b",
            "espanol": "Clasificador general",
            "tradicional": "個",
            "pinyin": "ge",
            "zhuyin": "˙ㄍㄜ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "固 (gù - sólido)"
                }
            ],
            "notas": "Clasificador universal para personas y objetos generales sin clasificador específico. Se pronuncia en tono neutro leve (ge) o cuarto (gè).",
            "ejemplos": [
                "這個房子很漂亮。 — Esta casa es muy bonita.",
                "我有三個家人 — Tengo tres familiares en mi casa",
                "這個人是老師 — Esta persona es profesor",
                "一個學生 — Un estudiante"
            ],
            "fechaCreacion": "2026-08-30",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_mty004_zhang",
            "espanol": "Clasificador para superficies planas (fotos, papel, boletos)",
            "tradicional": "張",
            "pinyin": "zhāng",
            "zhuyin": "ㄓㄤ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "弓 (gōng - arco)"
                },
                {
                    "type": "text",
                    "value": "長 (cháng - largo)"
                }
            ],
            "notas": "Mnemotecnia: tensar un arco largo. Clasificador para objetos delgados y con superficie plana (fotos, hojas, mesas, billetes).",
            "ejemplos": [
                "王先生不喜歡這張照片。 — Al Sr. Wang no le gusta esta foto.",
                "一張照片 — Una foto",
                "你有幾張照片？ — ¿Cuántas fotos tienes?",
                "請給我一張紙 — Por favor dame una hoja de papel"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_mtfigeht_eqxfj",
            "espanol": "Clasificador para animales y objetos en pares",
            "tradicional": "隻",
            "pinyin": "zhī",
            "zhuyin": "ㄓ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "隹 (zhuī - ave)"
                },
                {
                    "type": "text",
                    "value": "又 (yòu - mano)"
                }
            ],
            "notas": "Pictograma de una mano sosteniendo un ave. Clasificador para animales y para un elemento de un par natural (una mano, un zapato).",
            "ejemplos": [
                "我家有一隻貓和一隻狗 — En mi casa hay un gato y un perro",
                "那一隻貓很可愛 — Ese gato es muy tierno",
                "這隻狗是誰的？ — ¿De quién es este perro?"
            ],
            "fechaCreacion": "2026-08-30",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_ben",
            "espanol": "Clasificador para libros, cuadernos y tomos encuadernados",
            "tradicional": "本",
            "pinyin": "běn",
            "zhuyin": "ㄅㄣˇ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "木 (mù - árbol)"
                },
                {
                    "type": "text",
                    "value": "一 (yī - uno)"
                }
            ],
            "notas": "El trazo inferior marca la raíz o base del árbol. Clasificador para volúmenes encuadernados: libros, cuadernos y diccionarios.",
            "ejemplos": [
                "一本書 — Un libro",
                "這本書是我的 — Este libro es mío",
                "你有幾本書？ — ¿Cuántos libros tienes?"
            ],
            "fechaCreacion": "2026-09-26",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_bei",
            "espanol": "Clasificador para vasos/tazas",
            "tradicional": "杯",
            "pinyin": "bēi",
            "zhuyin": "ㄅㄟ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "木 (mù - madera)"
                },
                {
                    "type": "ref",
                    "id": "a1"
                }
            ],
            "notas": "Antiguamente las copas eran de madera 木 con 不 como elemento fonético. Clasificador para bebidas servidas en tazas o vasos.",
            "ejemplos": [
                "A：請問你覺得這杯咖啡怎麼樣？ B：很好喝啊。 — A: Disculpe, ¿qué le parece esta taza de café? B: ¡Muy rica!",
                "請給我一杯茶 — Por favor dame una taza de té",
                "我喝了一杯烏龍茶 — Tomé una taza de té Oolong",
                "你要喝幾杯咖啡？ — ¿Cuántas tazas de café quieres tomar?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_wei",
            "espanol": "Clasificador formal de personas",
            "tradicional": "位",
            "pinyin": "wèi",
            "zhuyin": "ㄨㄟˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "立 (lì - erguido)"
                }
            ],
            "notas": "Una persona de pie en su puesto oficial. Clasificador de cortesía para personas respetables (profesores, clientes). Nunca se usa para uno mismo.",
            "ejemplos": [
                "幾位？ — ¿Cuántas personas son?",
                "這幾位是我的朋友 — Estas personas son mis amigos",
                "他是一位好老師 — Él es un buen profesor"
            ],
            "fechaCreacion": "2026-09-26",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_ping",
            "espanol": "Clasificador para botellas de líquido",
            "tradicional": "瓶",
            "pinyin": "píng",
            "zhuyin": "ㄆㄧㄥˊ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "并 (bìng - juntar)"
                },
                {
                    "type": "text",
                    "value": "瓦 (wǎ - vasija)"
                }
            ],
            "notas": "Alude a vasijas cerámicas unidas. Clasificador de recipiente para botellas de agua, vino, cerveza o refrescos.",
            "ejemplos": [
                "請給我一瓶水 — Por favor dame una botella de agua",
                "他買了三瓶烏龍茶 — Él compró tres botellas de té Oolong",
                "你想喝一瓶啤酒嗎？ — ¿Quieres tomar una botella de cerveza?"
            ],
            "fechaCreacion": "2026-09-26",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_dong",
            "espanol": "Clasificador para edificios",
            "tradicional": "棟",
            "pinyin": "dòng",
            "zhuyin": "ㄉㄨㄥˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "木 (mù - madera)"
                },
                {
                    "type": "text",
                    "value": "東 (dōng - oriente)"
                }
            ],
            "notas": "Representa la viga cumbrera de madera que sostiene el techo. Clasificador arquitectónico para casas o edificios enteros.",
            "ejemplos": [
                "張小姐想在那棟大樓的前面照相。 — La señorita Zhang quiere tomarse fotos enfrente de ese edificio.",
                "張小姐想在那棟大樓的前面照相 — La señorita Zhang quiere tomar fotos frente a ese edificio",
                "前面這棟大樓很漂亮 — Este edificio de enfrente es muy bonito"
            ],
            "fechaCreacion": "2026-09-26",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ],
            "libro": 1,
            "leccion": 6
        },
        {
            "id": "id_mtgn2mv8_7ji91",
            "espanol": "Años de edad",
            "tradicional": "歲",
            "pinyin": "suì",
            "zhuyin": "ㄙㄨㄟˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "止 (zhǐ - pie)"
                },
                {
                    "type": "text",
                    "value": "戌 (xū - hacha)"
                },
                {
                    "type": "text",
                    "value": "步 (bù - paso)"
                }
            ],
            "notas": "Alude al paso del tiempo marcado por el ciclo de Júpiter. En chino la edad se expresa directamente con el número y 歲, sin verbo 'tener'.",
            "ejemplos": [
                "你幾歲？ — ¿Cuántos años tienes?",
                "我二十歲 — Tengo 20 años",
                "她十八歲 — Ella tiene 18 años"
            ],
            "fechaCreacion": "2026-08-31",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "timeMeasure",
                "time"
            ]
        },
        {
            "id": "id_clf_ke",
            "espanol": "Clasificador de objetos redondos",
            "tradicional": "顆",
            "pinyin": "kē",
            "zhuyin": "ㄎㄜ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "果 (guǒ - fruta)"
                },
                {
                    "type": "text",
                    "value": "頁 (yè - cabeza)"
                }
            ],
            "notas": "Compuesto por fruta redonda y cabeza. Clasificador para objetos esféricos o pequeños: semillas, perlas, dientes y el corazón (一顆心).",
            "ejemplos": [
                "一顆心 — Un corazón",
                "一顆糖 — Un caramelo",
                "天上有一顆很亮的星星 — En el cielo hay una estrella muy brillante"
            ],
            "fechaCreacion": "2026-09-26",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_jian",
            "espanol": "Clasificador para habitaciones, aulas y tiendas",
            "tradicional": "間",
            "pinyin": "jiān",
            "zhuyin": "ㄐㄧㄢ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "門 (mén - puerta)"
                },
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                }
            ],
            "notas": "Pictograma del sol brillando a través de la rendija de una puerta. Clasificador para habitaciones, aulas y tiendas.",
            "ejemplos": [
                "我們學校有三十間教室 — Nuestra escuela tiene 30 aulas",
                "那間商店很大 — Esa tienda es muy grande"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_duo",
            "espanol": "Clasificador para flores y nubes",
            "tradicional": "朵",
            "pinyin": "duǒ",
            "zhuyin": "ㄉㄨㄛˇ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "几 (jī - soporte)"
                },
                {
                    "type": "text",
                    "value": "木 (mù - madera)"
                }
            ],
            "notas": "Representa flores colgando de una rama. Clasificador botánico para flores individuales y para nubes flotantes (一朵雲).",
            "ejemplos": [
                "這朵花真漂亮 — Esta flor es verdaderamente hermosa",
                "他買了一朵花送媽媽 — Él compró una flor para mamá"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_men",
            "espanol": "Clasificador para asignaturas, materias académicas y cursos",
            "tradicional": "門",
            "pinyin": "mén",
            "zhuyin": "ㄇㄣˊ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "門 (mén - puerta)"
                }
            ],
            "notas": "Pictograma de las dos hojas de una puerta de entrada al saber. Clasificador para asignaturas académicas y cursos escolares.",
            "ejemplos": [
                "這個學期我選了四門課 — Este semestre elegí cuatro materias",
                "這是一門很有意思的選修課 — Esta es una materia electiva muy interesante"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_ci",
            "espanol": "Veces (clasificador)",
            "tradicional": "次",
            "pinyin": "cì",
            "zhuyin": "ㄘˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "冫 (bīng - hielo)"
                },
                {
                    "type": "text",
                    "value": "欠 (qiàn - aliento)"
                }
            ],
            "notas": "Indica orden sucesivo o repetición. Clasificador verbal pospuesto al verbo para señalar número de veces: 去過三次, 一天兩次.",
            "ejemplos": [
                "請再說一次 — Por favor repítalo una vez más",
                "我一天喝三次茶 — Tomo té tres veces al día"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "verbalMeasure"
            ]
        },
        {
            "id": "id_clf_ke_time",
            "espanol": "Cuarto de hora (15 min)",
            "tradicional": "刻",
            "pinyin": "kè",
            "zhuyin": "ㄎㄜˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "亥 (hài - jabalí)"
                },
                {
                    "type": "text",
                    "value": "刂 (dāo - cuchillo)"
                }
            ],
            "notas": "Una marca grabada con cuchillo en el cuadrante de un reloj de sol. Clasificador tradicional para cuartos de hora (15 minutos).",
            "ejemplos": [
                "現在是十點一刻 — Ahora son las diez y cuarto (10:15)",
                "差一刻十二點 — Falta un cuarto para las doce (11:45)"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "timeMeasure",
                "time"
            ]
        },
        {
            "id": "id_clf_ri",
            "espanol": "Día (calendario)",
            "tradicional": "日",
            "pinyin": "rì",
            "zhuyin": "ㄖˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "日 (rì - sol)"
                }
            ],
            "notas": "Pictograma directo del disco solar. Clasificador formal y escrito para el día del mes (en lenguaje oral cotidiano se usa 號).",
            "ejemplos": [
                "今天是九月二十七日 — Hoy es 27 de septiembre",
                "十月十日是國慶日 — El 10 de octubre es el Día Nacional"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "timeMeasure",
                "time"
            ]
        },
        {
            "id": "id_clf_xie",
            "espanol": "Unos pocos (plural)",
            "tradicional": "些",
            "pinyin": "xiē",
            "zhuyin": "ㄒㄧㄝ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "此 (cǐ - este)"
                },
                {
                    "type": "text",
                    "value": "二 (èr - dos)"
                }
            ],
            "notas": "Compuesto por 'este' y 'dos' simbolizando multiplicidad. Clasificador plural indefinido para cantidades pequeñas: 一些, 這些, 那些.",
            "ejemplos": [
                "我想買一些花 — Quiero comprar algunas flores",
                "這些書都很新 — Estos libros son muy nuevos"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_zhi_phone",
            "espanol": "Clasificador para teléfonos celulares/móviles",
            "tradicional": "支",
            "pinyin": "zhī",
            "zhuyin": "ㄓ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "十 (shí - diez)"
                },
                {
                    "type": "text",
                    "value": "又 (yòu - mano/otra vez)"
                }
            ],
            "notas": "Clasificador fundamental en Taiwán para teléfonos móviles (手機), bolígrafos (筆) y botellas cilíndricas.",
            "ejemplos": [
                "你喜歡哪一支手機？ — ¿Cuál teléfono celular te gusta?",
                "我想買一支新手機。 — Quiero comprar un teléfono celular nuevo.",
                "這支手機要多少錢？ — ¿Cuánto cuesta este teléfono móvil?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_kuai",
            "espanol": "Clasificador para moneda china/taiwanesa (unidad monetaria)",
            "tradicional": "塊",
            "pinyin": "kuài",
            "zhuyin": "ㄎㄨㄞˋ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "土 (tǔ - tierra)"
                },
                {
                    "type": "text",
                    "value": "鬼 (guǐ - fantasma/espíritu)"
                }
            ],
            "notas": "Clasificador por excelencia de la moneda hablada en Taiwán (equivalente a NT$ / dólares / pesos), y para trozos o pedazos (una porción de pastel: 一塊蛋糕).",
            "ejemplos": [
                "一杯咖啡兩百塊，很貴。 — Una taza de café a doscientos dólares es muy cara.",
                "一杯熱茶三十五塊。 — Una taza de té caliente cuesta treinta y cinco dólares.",
                "這本書兩百塊錢。 — Este libro cuesta doscientos dólares."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_zhong",
            "espanol": "Clase, tipo, variedad",
            "tradicional": "種",
            "pinyin": "zhǒng",
            "zhuyin": "ㄓㄨㄥˇ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "禾 (hé - cereal/grano)"
                },
                {
                    "type": "text",
                    "value": "重 (zhòng - pesado)"
                }
            ],
            "notas": "Clasificador para indicar tipos o clases de cosas o personas: 這種類 (este tipo), 很多種 (muchos tipos).",
            "ejemplos": [
                "你喜歡喝哪種茶？ — ¿Qué tipo de té te gusta tomar?",
                "這家咖啡店有五種茶。 — Esta cafetería tiene cinco tipos de té.",
                "那種手機賣得非常好。 — Ese tipo de teléfono se vende muy bien."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_jia_shop",
            "espanol": "Clasificador para restaurantes, tiendas, locales comerciales",
            "tradicional": "家",
            "pinyin": "jiā",
            "zhuyin": "ㄐㄧㄚ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "宀 (mián - techo)"
                },
                {
                    "type": "text",
                    "value": "豕 (shǐ - cerdo)"
                }
            ],
            "notas": "Clasificador para establecimientos comerciales, empresas, tiendas y restaurantes.",
            "ejemplos": [
                "這家店的咖啡真好喝。 — El café de esta tienda es realmente rico.",
                "這家餐廳的小吃很有名 — Los aperitivos de este restaurante son muy famosos",
                "我想去那家店買茶 — Quiero ir a esa tienda a comprar té"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_wan",
            "espanol": "Clasificador: un tazón de, un cuenco de",
            "tradicional": "碗",
            "pinyin": "wǎn",
            "zhuyin": "ㄨㄢˇ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "石 (shí - piedra)"
                },
                {
                    "type": "text",
                    "value": "宛 (wǎn - cuenco)"
                }
            ],
            "notas": "Clasificador contenedor para porciones de comida o sopa servidas en cuencos o tazones.",
            "ejemplos": [
                "我爸爸說今天晚上要喝兩碗牛肉湯。 — Mi papá dijo que esta noche va a tomar dos tazones de sopa de res.",
                "我要一碗牛肉麵 — Quiero un tazón de fideos con carne de res",
                "請給他一碗熱湯 — Por favor dale un tazón de sopa caliente"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "M",
            "semanticTags": [
                "measure"
            ]
        },
        {
            "id": "id_clf_dian",
            "espanol": "Punto, en punto (hora)",
            "tradicional": "點",
            "pinyin": "diǎn",
            "zhuyin": "ㄉㄧㄢˇ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "黑 (hēi - negro)"
                },
                {
                    "type": "text",
                    "value": "占 (zhān - adivinar)"
                }
            ],
            "notas": "Clasificador para las horas del reloj («en punto», ej. 十點 = las diez en punto).",
            "ejemplos": [
                "他們明天早上十點要去打籃球。 — Ellos van a ir a jugar baloncesto mañana a las diez de la mañana.",
                "現在幾點？現在十點 — ¿Qué hora es ahora? Son las diez"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "timeMeasure",
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_clf_fen",
            "espanol": "Minuto",
            "tradicional": "分",
            "pinyin": "fēn",
            "zhuyin": "ㄈㄣ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "八 (bā - dividir)"
                },
                {
                    "type": "text",
                    "value": "刀 (dāo - cuchillo)"
                }
            ],
            "notas": "Clasificador para los minutos de la hora en el reloj (ej. 八點十分 = las 8:10).",
            "ejemplos": [
                "我早上八點十分上課。 — Entro a clase a las ocho y diez de la mañana.",
                "現在是三點十五分 — Ahora son las tres con quince minutos"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "timeMeasure",
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_voc_tian",
            "espanol": "Clasificador para día, día",
            "tradicional": "天",
            "pinyin": "tiān",
            "zhuyin": "ㄊㄧㄢ",
            "categoria": "M",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtfhl7d1_9g4op"
                },
                {
                    "type": "ref",
                    "id": "id_mtjn41m4_7ohc2"
                }
            ],
            "notas": "Actúa directamente como clasificador para días (ej. 每天 = 每一天 cada día / todos los días, 三天 tres días); no lleva otro clasificador como 個.",
            "ejemplos": [
                "我媽媽每天都做晚飯。 — Mi mamá prepara la cena todos los días."
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "M",
            "semanticTags": [
                "measure",
                "timeMeasure",
                "time"
            ],
            "libro": 1,
            "leccion": 7
        }
    ],
    "particulas": [
        {
            "id": "pt1",
            "espanol": "(plural)",
            "tradicional": "們",
            "pinyin": "men",
            "zhuyin": "ㄇㄣ˙",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "門 (mén - puerta)"
                }
            ],
            "notas": "Persona 亻 junto a una puerta 門 que congrega a la multitud. Sufijo de plural para pronombres (我們, 你們, 他們) y personas.",
            "ejemplos": [
                "我們都是學生 — Todos nosotros somos estudiantes",
                "你們要喝什麼？ — ¿Qué quieren beber ustedes?"
            ],
            "posSymbol": "Ptc",
            "semanticTags": [
                "pluralSuffix"
            ]
        },
        {
            "espanol": "Marcador posesivo o modificador (de)",
            "tradicional": "的",
            "pinyin": "de",
            "zhuyin": "˙ㄉㄜ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "白 (bái - blanco)"
                },
                {
                    "type": "text",
                    "value": "勺 (sháo - cuchara)"
                }
            ],
            "notas": "El blanco al centro de una diana. Partícula estructural de posesión (Poseedor + 的 + Sustantivo) y modificador adjetival en tono neutro.",
            "ejemplos": [
                "你們的茶很好喝。 — El té de ustedes es muy rico.",
                "這是我的家 — Esta es mi casa",
                "那是我爸爸的照片 — Aquella es la foto de mi papá"
            ],
            "id": "id_msk1glsh_kfv6m",
            "fechaCreacion": "2026-08-08",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Ptc",
            "semanticTags": [
                "structural",
                "attributiveDe"
            ]
        },
        {
            "espanol": "(Partícula de pregunta)",
            "tradicional": "嗎",
            "pinyin": "ma",
            "zhuyin": "˙ㄇㄚ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "馬 (mǎ - caballo)"
                }
            ],
            "notas": "La boca pregunta y 馬 aporta el sonido ma. Se añade al final de cualquier afirmación para convertirla en pregunta de sí o no.",
            "id": "id_msm98kaa_25bw4",
            "fechaCreacion": "2026-08-09",
            "ejemplos": [
                "你是陳小姐嗎？ — ¿Eres la señorita Chen?",
                "你好嗎？ — ¿Cómo estás?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Ptc",
            "semanticTags": [
                "finalModal",
                "question"
            ]
        },
        {
            "id": "id_mty010_ne",
            "espanol": "¿Y...? (partícula final)",
            "tradicional": "呢",
            "pinyin": "ne",
            "zhuyin": "˙ㄋㄜ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "尼 (ní - monja)"
                }
            ],
            "notas": "Partícula modal elíptica de rebote en tono neutro para devolver la pregunta en curso: 你呢？ (¿Y tú?).",
            "ejemplos": [
                "我喜歡喝茶，你呢？ — Me gusta tomar té, ¿y a ti?",
                "你喜歡喝茶，咖啡呢？ — Te gusta tomar té, ¿y el café?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Ptc",
            "semanticTags": [
                "finalModal",
                "question"
            ]
        },
        {
            "id": "id_l3_a",
            "espanol": "Partícula modal final de frase",
            "tradicional": "啊",
            "pinyin": "a",
            "zhuyin": "˙ㄚ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "阿 (ē - colina)"
                }
            ],
            "notas": "Partícula final en tono neutro que aporta calidez, entusiasmo o suavidad al enunciado (好啊！ = ¡claro que sí!).",
            "ejemplos": [
                "A：這是什麼茶？ B：烏龍茶啊！ — A: ¿Qué té es este? B: ¡Pues té Oolong!",
                "好啊！ — ¡Claro que sí! / ¡De acuerdo!",
                "這是什麼茶？烏龍茶啊！ — ¿Qué té es este? ¡Pues té Oolong!"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Ptc",
            "semanticTags": [
                "finalModal",
                "emphasis"
            ]
        },
        {
            "id": "id_l3_ba",
            "espanol": "Partícula final para sugerencias",
            "tradicional": "吧",
            "pinyin": "ba",
            "zhuyin": "˙ㄅㄚ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "text",
                    "value": "巴 (bā - serpiente)"
                }
            ],
            "notas": "Partícula final en tono neutro que convierte una idea en sugerencia amable o invitación compartida: 我們走吧 (vamos).",
            "ejemplos": [
                "A：今天晚上我們吃越南菜還是臺灣菜？ B：臺灣菜，我常吃，今天晚上我們吃越南菜吧！ — A: ¿Esta noche comemos comida vietnamita o taiwanesa? B: Comida taiwanesa como seguido; ¡esta noche comamos comida vietnamita!",
                "我們看臺灣電影吧！ — ¡Veamos una película taiwanesa!",
                "今天晚上我們吃越南菜吧！ — ¡Cenemos comida vietnamita esta noche!"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Ptc",
            "semanticTags": [
                "finalModal",
                "suggestion"
            ]
        },
        {
            "id": "id_l5_de",
            "espanol": "Partícula estructural de complemento de grado / manera",
            "tradicional": "得",
            "pinyin": "de",
            "zhuyin": "˙ㄉㄜ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "彳 (chì - paso)"
                },
                {
                    "type": "text",
                    "value": "旦 (dàn - amanecer)"
                },
                {
                    "type": "text",
                    "value": "寸 (cùn - regla)"
                }
            ],
            "notas": "Partícula estructural de complemento de grado o evaluación (Verbo + 得 + Adjetivo).",
            "ejemplos": [
                "我姐姐照相照得很好。 — Mi hermana mayor toma muy buenas fotos.",
                "他中文說得很好 — Él habla chino muy bien",
                "這道菜做得很不錯 — Este plato está preparado bastante bien"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Ptc",
            "semanticTags": [
                "structural",
                "complementDe"
            ]
        },
        {
            "id": "id_ptc_le",
            "tradicional": "了",
            "pinyin": "le",
            "zhuyin": "˙ㄌㄜ",
            "espanol": "Partícula final de certeza del hablante",
            "categoria": "Ptc",
            "posSymbol": "Ptc",
            "semanticTags": [
                "aspect",
                "finalModal"
            ],
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "亅 (Gancho)"
                }
            ],
            "notas": "Partícula modal final de frase (語氣助詞) que denota la certeza, constatación o juicio directo del hablante (ej. 這支手機太大了，我不喜歡).",
            "libro": 1,
            "leccion": 4,
            "ejemplos": [
                "這支手機太大了，我不喜歡。 — Este teléfono celular es demasiado grande, no me gusta."
            ]
        },
        {
            "id": "id_ptc_guo",
            "tradicional": "過",
            "pinyin": "guò",
            "zhuyin": "ㄍㄨㄛˋ",
            "espanol": "(Experiencia pasada)",
            "categoria": "Ptc",
            "posSymbol": "Ptc",
            "semanticTags": [
                "aspect",
                "experiential"
            ],
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "辶 (Caminar)"
                },
                {
                    "type": "text",
                    "value": "咼"
                }
            ],
            "notas": "Partícula aspectual (助詞) que se une después del verbo para indicar experiencia vivida (去過台灣)."
        },
        {
            "id": "id_l2_hao_ptc",
            "espanol": "De acuerdo, está bien (OK)",
            "tradicional": "好",
            "pinyin": "hǎo",
            "zhuyin": "ㄏㄠˇ",
            "categoria": "Ptc",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "女 (nǚ - mujer)"
                },
                {
                    "type": "text",
                    "value": "子 (zǐ - hijo)"
                }
            ],
            "notas": "En la Lección 2 funciona como partícula de asentimiento o acuerdo («OK», «de acuerdo», «está bien») para aceptar una propuesta o ofrecimiento.",
            "ejemplos": [
                "A：你要喝咖啡嗎？ B：好，謝謝。 — A: ¿Quieres tomar café? B: Bueno (OK), gracias."
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Ptc",
            "semanticTags": [
                "agreement"
            ]
        }
    ],
    "determinantes": [
        {
            "id": "id_voc_zhexie",
            "espanol": "Estos",
            "tradicional": "這些",
            "pinyin": "zhèxiē",
            "zhuyin": "ㄓㄜˋ ㄒㄧㄝ",
            "categoria": "Det",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msr4oeq7_zhe"
                },
                {
                    "type": "text",
                    "value": "些 (xiē - unos pocos)"
                }
            ],
            "notas": "Demostrativo plural cercano: 這些書 (estos libros).",
            "ejemplos": [
                "這些書都不貴 — Ninguno de estos libros es caro",
                "這些是我的照片 — Estas son mis fotos"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Det",
            "semanticTags": [
                "demonstrative",
                "hasMeasure"
            ]
        },
        {
            "id": "id_voc_naxie",
            "espanol": "Esos",
            "tradicional": "那些",
            "pinyin": "nàxiē",
            "zhuyin": "ㄋㄚˋ ㄒㄧㄝ",
            "categoria": "Det",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msr4qdf2_na"
                },
                {
                    "type": "text",
                    "value": "些 (xiē - unos pocos)"
                }
            ],
            "notas": "Demostrativo plural lejano: 那些人 (aquellas personas).",
            "ejemplos": [
                "那些花非常漂亮 — Aquellas flores son extremadamente hermosas",
                "那些不是我的書 — Esos no son mis libros"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Det",
            "semanticTags": [
                "demonstrative",
                "hasMeasure"
            ]
        },
        {
            "espanol": "Cuál",
            "tradicional": "哪",
            "pinyin": "nǎ / něi",
            "zhuyin": "ㄋㄚˇ / ㄋㄟˇ",
            "categoria": "Det",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "口 (kǒu - boca)"
                },
                {
                    "type": "ref",
                    "id": "id_msk0mdne_r4neq"
                }
            ],
            "notas": "Lleva boca 口 interrogativa junto a 那. Ante clasificador se pronuncia comúnmente něi: 哪本書？, 哪國人？",
            "id": "id_mtfgbr1v_3z8nx",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "他是哪國人？ — ¿De qué país es él?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Det",
            "semanticTags": [
                "demonstrative",
                "question"
            ]
        },
        {
            "espanol": "Este / Esto",
            "tradicional": "這",
            "pinyin": "zhè / zhèi",
            "zhuyin": "ㄓㄜˋ / ㄓㄟˋ",
            "categoria": "Det",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "辶 (chuò - caminar)"
                },
                {
                    "type": "text",
                    "value": "言 (yán - palabra)"
                }
            ],
            "notas": "Demostrativo de proximidad. Ante clasificadores se pronuncia frecuentemente zhèi en habla coloquial: 這個人, 這張照片.",
            "ejemplos": [
                "這是陳小姐 — Esta es la señorita Chen",
                "請問這是什麼茶？ — Disculpe, ¿qué té es este?"
            ],
            "id": "id_msk0jitk_kr6cx",
            "fechaCreacion": "2026-08-08",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Det",
            "semanticTags": [
                "demonstrative"
            ]
        },
        {
            "espanol": "Aquel, aquella, ese, esa, eso",
            "tradicional": "那",
            "pinyin": "nà / nèi",
            "zhuyin": "ㄋㄚˋ / ㄋㄟˋ",
            "categoria": "Det",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "冉 (rǎn - barba)"
                },
                {
                    "type": "text",
                    "value": "阝 (yì - ciudad)"
                }
            ],
            "notas": "Demostrativo de lejanía. Ante clasificadores se pronuncia comúnmente nèi en el habla cotidiana: 那個人, 那本書.",
            "ejemplos": [
                "那個人是誰？ — ¿Quién es esa persona?",
                "那是他的房子 — Aquella es su casa",
                "那是誰的照片？ — ¿De quién es esa foto?"
            ],
            "id": "id_msk0mdne_r4neq",
            "fechaCreacion": "2026-08-08",
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Det",
            "semanticTags": [
                "demonstrative"
            ]
        },
        {
            "id": "id_l7_mei",
            "tradicional": "每",
            "pinyin": "měi",
            "zhuyin": "ㄇㄟˇ",
            "categoria": "Det",
            "posSymbol": "Det",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Cada, todos",
            "radicales": [
                {
                    "type": "text",
                    "value": "𠂉 (persona)"
                },
                {
                    "type": "text",
                    "value": "母 (mǔ - madre)"
                }
            ],
            "notas": "Determinante que indica «cada / todos». Requiere clasificador antes del sustantivo y se acompaña de 都 (每 + M + N + 都...).",
            "ejemplos": [
                "你們學校每棟大樓都很好看。 — Cada edificio de su escuela se ve muy bien."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "demonstrative"
            ]
        }
    ],
    "numerales": [
        {
            "espanol": "Cuántos/as (usualmente para cantidades menores a 10)",
            "tradicional": "幾",
            "pinyin": "jǐ",
            "zhuyin": "ㄐㄧˇ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "幺 (yāo - hilo)"
                },
                {
                    "type": "text",
                    "value": "戈 (gē - lanza)"
                }
            ],
            "notas": "Pregunta por cantidades reducidas (habitualmente menos de 10). Estructura obligatoria: 幾 + Clasificador + Sustantivo.",
            "id": "id_mtgn0eti_2z3vp",
            "fechaCreacion": "2026-08-31",
            "ejemplos": [
                "你有幾張家人的照片？ — ¿Cuántas fotos de tu familia tienes?",
                "你有幾張照片？ — ¿Cuántas fotos tienes?",
                "你有幾個兄弟？ — ¿Cuántos hermanos varones tienes?"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral",
                "question"
            ]
        },
        {
            "espanol": "Cinco (5)",
            "tradicional": "五",
            "pinyin": "wǔ",
            "zhuyin": "ㄨˇ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtfhmm38_dxhfq"
                },
                {
                    "type": "text",
                    "value": "乂 (yì - cruce)"
                }
            ],
            "notas": "Las dos líneas 二 representan cielo y tierra, y 乂 el cruce armónico de los 5 elementos.",
            "id": "id_mtfhp4rg_j765n",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "哪五個人要喝咖啡？ — ¿Cuáles cinco personas quieren tomar café?",
                "五本書 — Cinco libros",
                "我有五個家人 — En mi familia somos cinco personas"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Dos (usado con clasificadores o cantidades)",
            "tradicional": "兩",
            "pinyin": "liǎng",
            "zhuyin": "ㄌㄧㄤˇ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtfhl7d1_9g4op"
                },
                {
                    "type": "text",
                    "value": "兩 (liǎng - dos)"
                }
            ],
            "notas": "Balanza de dos pesas en equilibrio. Se usa obligatoriamente antes de clasificadores: 兩個人, 兩張照片.",
            "id": "id_mtfhneyq_qzbbd",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "李先生有兩個妹妹。 — El Sr. Li tiene dos hermanas menores.",
                "我有兩個兄弟 — Tengo dos hermanos varones",
                "請給我兩杯茶 — Por favor deme dos tazas de té"
            ],
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "id": "id_l4_duoshao",
            "espanol": "Cuánto, cuántos",
            "tradicional": "多少",
            "pinyin": "duōshǎo",
            "zhuyin": "ㄉㄨㄛ ㄕㄠˇ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "多 (duō - mucho)"
                },
                {
                    "type": "text",
                    "value": "少 (shǎo - poco)"
                }
            ],
            "notas": "Palabra interrogativa para cantidades indefinidas o mayores a 10. Especialmente usada con 錢: 多少錢？ (¿Cuánto cuesta?).",
            "ejemplos": [
                "你有多少張家人的照片？ — ¿Cuántas fotos de tu familia tienes?",
                "老闆，這支手機多少錢？ — Jefe, ¿cuánto cuesta este celular?",
                "請問一共多少錢？ — Disculpe, ¿cuánto es en total?"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral",
                "question"
            ]
        },
        {
            "id": "id_l4_wan",
            "espanol": "Diez mil (10 000)",
            "tradicional": "萬",
            "pinyin": "wàn",
            "zhuyin": "ㄨㄢˋ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "艹 (cǎo - hierba)"
                },
                {
                    "type": "text",
                    "value": "禸 (róu - huella)"
                }
            ],
            "notas": "Unidad numérica china fundamental: diez mil (10.000). En chino los números grandes se agrupan en múltiplos de cuatro ceros (一萬 = 10.000).",
            "ejemplos": [
                "這種手機很新也很好看，一支要四萬多塊。 — Este tipo de celular es muy nuevo y bonito; uno cuesta más de cuarenta mil dólares.",
                "這支新手機要一萬塊。 — Este celular nuevo cuesta diez mil dólares.",
                "那間房子要兩千萬。 — Esa casa cuesta veinte millones."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Mil (1000)",
            "tradicional": "千",
            "pinyin": "qiān",
            "zhuyin": "ㄑㄧㄢ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtfikvkd_74gu4"
                },
                {
                    "type": "text",
                    "value": "丿 (piě - trazo)"
                }
            ],
            "notas": "Compuesto por 十 (diez) con un trazo oblicuo superior 丿 que multiplica la cifra.",
            "id": "id_mtfiof0b_eq6u5",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "A：這支新手機賣九千多塊，不貴，我們買吧。 B：好啊。 — A: Este celular nuevo se vende por más de nueve mil dólares, no es caro, comprémoslo. B: ¡Vale!",
                "一千 — Mil",
                "兩千 — Dos mil"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Cien, cientos",
            "tradicional": "百",
            "pinyin": "bǎi",
            "zhuyin": "ㄅㄞˇ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtfhl7d1_9g4op"
                },
                {
                    "type": "text",
                    "value": "白 (bái - blanco)"
                }
            ],
            "notas": "Compuesto por 一 (uno) y 白 (bái = hablar claro / blanco).",
            "id": "id_mtfimiho_d6pa7",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "A：今天多少人去運動？ B：一百五十個人。 — A: ¿Cuántas personas van a hacer ejercicio hoy? B: Ciento cincuenta personas.",
                "一百 — Cien",
                "一百塊 — Cien dólares / monedas"
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "id": "id_voc_ban",
            "espanol": "Media, mitad",
            "tradicional": "半",
            "pinyin": "bàn",
            "zhuyin": "ㄅㄢˋ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "八 (bā - dividir)"
                },
                {
                    "type": "text",
                    "value": "干 (gān - tronco)"
                }
            ],
            "notas": "Colocado tras 點 indica «y media» en la hora del reloj (ej. 九點半 = las nueve y media, equivalente a 三十分).",
            "ejemplos": [
                "現在是晚上九點半。 — Ahora son las nueve y media de la noche."
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Num",
            "semanticTags": [
                "numeral",
                "time"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "espanol": "Uno",
            "tradicional": "一",
            "pinyin": "yī",
            "zhuyin": "ㄧ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "一 (yī - uno)"
                }
            ],
            "notas": "Cambia a 4º tono (yì) ante tonos 1, 2 y 3; y cambia a 2º tono (yí) ante otro 4º tono (一個 yí ge).",
            "id": "id_mtfhl7d1_9g4op",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "一個人 — Una persona",
                "一張照片 — Una foto"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Dos",
            "tradicional": "二",
            "pinyin": "èr",
            "zhuyin": "ㄦˋ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "二 (èr - dos)"
                }
            ],
            "notas": "Para contar o números abstractos (二月, 第二). Para cantidades con clasificador se usa 兩 (liǎng).",
            "id": "id_mtfhmm38_dxhfq",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "第二課 — Lección dos",
                "二月 — Febrero"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Tres",
            "tradicional": "三",
            "pinyin": "sān",
            "zhuyin": "ㄙㄢ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "三 (sān - tres)"
                }
            ],
            "notas": "Representa la tríada tradicional china: Cielo (arriba), Hombre (centro) y Tierra (abajo).",
            "id": "id_mtfho0pr_vvcsx",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "三個家人 — Tres familiares",
                "三本書 — Tres libros"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Cuatro",
            "tradicional": "四",
            "pinyin": "sì",
            "zhuyin": "ㄙˋ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "四 (sì - cuatro)"
                }
            ],
            "notas": "Aliento 八 que escapa dentro de un recinto cerrado 囗.",
            "id": "id_mtfhola6_hpc0l",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "我家有四個人 — En mi casa hay cuatro personas"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Seis",
            "tradicional": "六",
            "pinyin": "liù",
            "zhuyin": "ㄌㄧㄡˋ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "六 (liù - seis)"
                }
            ],
            "notas": "Número de gran fortuna en la cultura china porque suena parecido a 流 (liú = fluir suavemente).",
            "id": "id_mtfhppx6_xkjcv",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "六本書 — Seis libros",
                "六個人 — Seis personas"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Siete",
            "tradicional": "七",
            "pinyin": "qī",
            "zhuyin": "ㄑㄧ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "七 (qī - siete)"
                }
            ],
            "notas": "Pictograma arcaico de un corte transversal con una espada.",
            "id": "id_mtfhql3k_jx2ub",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "七天 — Siete días",
                "七杯茶 — Siete tazas de té"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Ocho",
            "tradicional": "八",
            "pinyin": "bā",
            "zhuyin": "ㄅㄚ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "八 (bā - ocho)"
                }
            ],
            "notas": "Dos trazos que se abren. Número de máxima prosperidad porque 八 (bā) suena similar a 發 (fā = prosperar).",
            "id": "id_mtfhr3n5_6xcbj",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "八張照片 — Ocho fotos",
                "八個人 — Ocho personas"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Nueve",
            "tradicional": "九",
            "pinyin": "jiǔ",
            "zhuyin": "ㄐㄧㄡˇ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "九 (jiǔ - nueve)"
                }
            ],
            "notas": "Brazo doblado con fuerza. Asociado a la longevidad y al emperador porque suena igual que 久 (jiǔ = duradero).",
            "id": "id_mtfhrrgs_bcgj8",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "九本書 — Nueve libros",
                "九個月 — Nueve meses"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "espanol": "Diez",
            "tradicional": "十",
            "pinyin": "shí",
            "zhuyin": "ㄕˊ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "十 (shí - diez)"
                }
            ],
            "notas": "Cruce perfecto de la línea horizontal y vertical simbolizando la plenitud y totalidad.",
            "id": "id_mtfikvkd_74gu4",
            "fechaCreacion": "2026-08-30",
            "ejemplos": [
                "十個人 — Diez personas",
                "十本書 — Diez libros"
            ],
            "posSymbol": "Num",
            "semanticTags": [
                "numeral"
            ]
        },
        {
            "id": "id_voc_yici",
            "espanol": "Una vez",
            "tradicional": "一次",
            "pinyin": "yí cì",
            "zhuyin": "ㄧˊ ㄘˋ",
            "categoria": "Num",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "一 (yī - uno)"
                },
                {
                    "type": "ref",
                    "id": "id_clf_ci"
                }
            ],
            "notas": "Complemento de frecuencia que se pospone al verbo: 請再說一次 (dilo una vez más); 一天一次 (una vez al día).",
            "ejemplos": [
                "請再說一次 — Por favor repítalo una vez más",
                "我一天吃一次蘋果 — Como manzana una vez al día"
            ],
            "fechaCreacion": "2026-09-28",
            "posSymbol": "Num",
            "semanticTags": [
                "numeral",
                "frequencyPhrase"
            ]
        }
    ],
    "frases": [
        {
            "id": "id_voc_woyaowenwenti",
            "espanol": "Quiero hacer una pregunta",
            "tradicional": "我要問問題",
            "pinyin": "wǒ yào wèn wèntí",
            "zhuyin": "ㄨㄛˇ ㄧㄠˋ ㄨㄣˋ ㄨㄣˋ ㄊㄧˊ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p1"
                },
                {
                    "type": "ref",
                    "id": "id_mtvifgj8_j51mk"
                },
                {
                    "type": "ref",
                    "id": "id_voc_wenti"
                }
            ],
            "notas": "Frase formal de aula para solicitar el turno de palabra al docente o en conferencia.",
            "ejemplos": [
                "老師，我要問問題 — Profesor, quiero hacer una pregunta",
                "請問，我要問一個問題 — Disculpe, quisiera hacer una pregunta"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_voc_haolema",
            "espanol": "¿Listo?",
            "tradicional": "好了嗎？",
            "pinyin": "hǎo le ma?",
            "zhuyin": "ㄏㄠˇ ˙ㄌㄜ ˙ㄇㄚ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvg8jtu_74jmp"
                },
                {
                    "type": "text",
                    "value": "了 (le - culminación)"
                },
                {
                    "type": "ref",
                    "id": "id_msm98kaa_25bw4"
                }
            ],
            "notas": "Pregunta coloquial para verificar si el interlocutor ha concluido una tarea o está preparado para comenzar.",
            "ejemplos": [
                "大家都好了嗎？ — ¿Ya están todos listos?",
                "好了嗎？我們要出發了 — ¿Estás listo? Ya vamos a salir"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_voc_qingzaishuoyici",
            "espanol": "Por favor repítalo una vez más",
            "tradicional": "請再說一次",
            "pinyin": "qǐng zài shuō yí cì",
            "zhuyin": "ㄑㄧㄥˇ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄘˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvh6q8e_qg8ox"
                },
                {
                    "type": "text",
                    "value": "再 (zài - otra vez)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_shuo"
                },
                {
                    "type": "ref",
                    "id": "id_mtfhl7d1_9g4op"
                }
            ],
            "notas": "Petición cortés indispensable para solicitar que se repita una frase no comprendida con claridad.",
            "ejemplos": [
                "對不起，請再說一次 — Disculpe, por favor dígalo una vez más",
                "老師，請再說一次好嗎？ — Profesor, ¿podría por favor repetirlo una vez más?"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_voc_xiagelibaijian",
            "espanol": "Nos vemos la próxima semana",
            "tradicional": "下個禮拜見",
            "pinyin": "xià ge lǐbài jiàn",
            "zhuyin": "ㄒㄧㄚˋ ˙ㄍㄜ ㄌㄧˇ ㄅㄞˋ ㄐㄧㄢˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "下 (xià - posterior)"
                },
                {
                    "type": "text",
                    "value": "見 (jiàn - ver)"
                }
            ],
            "notas": "Despedida habitual de los viernes o al cerrar el ciclo semanal de lecciones.",
            "ejemplos": [
                "老師再見，下個禮拜見！ — ¡Adiós profesor, nos vemos la próxima semana!",
                "下個禮拜見，週末愉快 — Nos vemos la próxima semana, ¡buen fin de semana!"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_voc_mingtianjian",
            "espanol": "Nos vemos mañana",
            "tradicional": "明天見",
            "pinyin": "míngtiān jiàn",
            "zhuyin": "ㄇㄧㄥˊ ㄊㄧㄢ ㄐㄧㄢˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_voc_mingtian"
                },
                {
                    "type": "text",
                    "value": "見 (jiàn - ver)"
                }
            ],
            "notas": "Despedida estándar cuando el reencuentro ocurrirá al día siguiente.",
            "ejemplos": [
                "下課了，明天見！ — ¡Terminó la clase, nos vemos mañana!",
                "明天見，晚安 — Nos vemos mañana, ¡buenas noches!"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_voc_chibaolema",
            "espanol": "¿Ya comiste?",
            "tradicional": "吃飽了嗎？",
            "pinyin": "chī bǎo le ma?",
            "zhuyin": "ㄔ ㄅㄠˇ ˙ㄌㄜ ˙ㄇㄚ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mspmonrk_kj3kn"
                },
                {
                    "type": "text",
                    "value": "飽 (bǎo - lleno)"
                },
                {
                    "type": "ref",
                    "id": "id_msm98kaa_25bw4"
                }
            ],
            "notas": "Saludo tradicional de afecto y cortesía en Taiwán equivalente a interesarse por el bienestar del otro. Respuesta: 吃了.",
            "ejemplos": [
                "張先生，吃飽了嗎？ — Señor Zhang, ¿ya comió?",
                "你吃飽了嗎？我們一起去散步 — ¿Ya terminaste de comer? Vamos a caminar juntos"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_voc_nichilema",
            "espanol": "¿Ya comiste?",
            "tradicional": "你吃了嗎？",
            "pinyin": "nǐ chī le ma?",
            "zhuyin": "ㄋㄧˇ ㄔ ˙ㄌㄜ ˙ㄇㄚ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p2"
                },
                {
                    "type": "ref",
                    "id": "id_mspmonrk_kj3kn"
                },
                {
                    "type": "ref",
                    "id": "id_msm98kaa_25bw4"
                }
            ],
            "notas": "Variante directa y cercana del saludo tradicional sobre la comida entre amigos y compañeros.",
            "ejemplos": [
                "李小姐，你吃了嗎？ — Señorita Li, ¿ya comió?",
                "你吃了嗎？還沒的話我們一起吃 — ¿Ya comiste? Si todavía no, comamos juntos"
            ],
            "fechaCreacion": "2026-09-27",
            "posSymbol": "Phr",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "e1",
            "espanol": "Hola / ¿Cómo estás?",
            "tradicional": "你好",
            "pinyin": "nǐ hǎo",
            "zhuyin": "ㄋㄧˇ ㄏㄠˇ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "p2"
                },
                {
                    "type": "ref",
                    "id": "id_mtvg8jtu_74jmp"
                }
            ],
            "notas": "Por sandhi tonal, cuando dos 3º tonos se unen, 你 cambia a 2º tono (ní hǎo). Registro respetuoso: 您好.",
            "ejemplos": [
                "這是王先生。 — 你好。我是李先生 — Este es el señor Wang. — Hola, soy el señor Li"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "espanol": "Gracias",
            "tradicional": "謝謝",
            "pinyin": "xièxie",
            "zhuyin": "ㄒㄧㄝˋ ˙ㄒㄧㄝ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "言 (yán - palabra)"
                },
                {
                    "type": "text",
                    "value": "射 (shè - disparar)"
                }
            ],
            "notas": "Palabras de gratitud proyectadas hacia el otro. La duplicación atenúa el tono; el segundo carácter es neutro (xièxie).",
            "id": "id_mth0xr8v_bdnhu",
            "fechaCreacion": "2026-08-31",
            "ejemplos": [
                "李先生，謝謝你來接我 — el señor Li, gracias por venir a recogerme",
                "謝謝你來接我們 — Gracias por venir a recogernos"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "espanol": "De nada",
            "tradicional": "不客氣",
            "pinyin": "búkèqì",
            "zhuyin": "ㄅㄨˊ ㄎㄜˋ ㄑㄧˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "a1"
                },
                {
                    "type": "text",
                    "value": "客 (kè - huésped)"
                },
                {
                    "type": "text",
                    "value": "氣 (qì - modales)"
                }
            ],
            "notas": "Literalmente 'no actúes ceremonioso como un huésped'. Respuesta cortés estándar ante 謝謝.",
            "id": "id_mth0z0bf_1gpqj",
            "fechaCreacion": "2026-08-31",
            "ejemplos": [
                "謝謝你來接我們。 — 不客氣 — Gracias por venir a recogernos. — De nada"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "sepParts": [
                "客",
                "氣"
            ],
            "semanticTags": [
                "separable",
                "state",
                "conversationalExpression"
            ]
        },
        {
            "espanol": "Disculpe / ¿Puedo preguntar...?",
            "tradicional": "請問",
            "pinyin": "qǐngwèn",
            "zhuyin": "ㄑㄧㄥˇ ㄨㄣˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvh6q8e_qg8ox"
                },
                {
                    "type": "text",
                    "value": "問 (wèn - preguntar)"
                }
            ],
            "notas": "Fórmula de máxima cortesía al inicio de una consulta: 'Disculpe, ¿puedo preguntar...?': 請問，你姓什麼？",
            "id": "id_mtvh2939_yzopt",
            "fechaCreacion": "2026-09-10",
            "ejemplos": [
                "請問你是王先生嗎？ — Disculpe, ¿es usted el señor Wang?",
                "請問你是哪國人？ — Disculpe, ¿de qué país es usted?"
            ],
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_mty014_duibuqi",
            "espanol": "Lo siento / Disculpe",
            "tradicional": "對不起",
            "pinyin": "duìbùqǐ",
            "zhuyin": "ㄉㄨㄟˋ ㄅㄨˋ ㄑㄧˇ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtviiuc4_o7je6"
                },
                {
                    "type": "ref",
                    "id": "a1"
                },
                {
                    "type": "text",
                    "value": "起 (qǐ - levantar)"
                }
            ],
            "notas": "Literalmente 'no puedo mirarte cara a cara con rectitud'. Disculpa común; respuesta habitual: 沒關係 (méi guānxi).",
            "ejemplos": [
                "這是烏龍茶，很好喝。 — 對不起，我不喝茶 — Este es té Oolong, es muy rico. — Lo siento, no tomo té"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_mty008_shide",
            "espanol": "Sí",
            "tradicional": "是的",
            "pinyin": "shìde",
            "zhuyin": "ㄕˋ ˙ㄉㄜ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "v1"
                },
                {
                    "type": "ref",
                    "id": "id_msk1glsh_kfv6m"
                }
            ],
            "notas": "Fórmula afirmativa de ratificación cortés: 'sí, ciertamente es así'.",
            "ejemplos": [
                "請問你是陳小姐嗎？ — 是的 — Disculpe, ¿es usted la señorita Chen? — Sí"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_mty012_naguo",
            "espanol": "¿De qué país?",
            "tradicional": "哪國",
            "pinyin": "nǎ guó / něi guó",
            "zhuyin": "ㄋㄚˇ ㄍㄨㄛˊ / ㄋㄟˇ ㄍㄨㄛˊ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtfgbr1v_3z8nx"
                },
                {
                    "type": "text",
                    "value": "國 (guó - país)"
                }
            ],
            "notas": "Construcción interrogativa fija para consultar procedencia y nacionalidad: 你是哪國人？ (¿De qué país eres?).",
            "ejemplos": [
                "請問你是哪國人？ — Disculpe, ¿de qué país es usted?",
                "他是哪國人？ — ¿De qué país es él?"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 1,
            "posSymbol": "Phr",
            "semanticTags": [
                "demonstrative",
                "question"
            ]
        },
        {
            "id": "id_mty027_qingjin",
            "espanol": "¡Pase / adelante!",
            "tradicional": "請進",
            "pinyin": "qǐng jìn",
            "zhuyin": "ㄑㄧㄥˇ ㄐㄧㄣˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mtvh6q8e_qg8ox"
                },
                {
                    "type": "text",
                    "value": "進 (jìn - entrar)"
                }
            ],
            "notas": "Hospitalidad tradicional para franquear el paso a un visitante: '¡adelante, pase por favor!'.",
            "ejemplos": [
                "A：歡迎，歡迎，請進。 B：謝謝。 — A: Bienvenido, bienvenido, pase por favor. B: Gracias.",
                "請進，請坐 — Por favor pase, tome asiento"
            ],
            "fechaCreacion": "2026-09-26",
            "libro": 1,
            "leccion": 2,
            "posSymbol": "Phr",
            "verbSubtype": "V",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_l3_haobuhao",
            "espanol": "¿Te parece?, ¿qué tal?",
            "tradicional": "好不好",
            "pinyin": "hǎo bù hǎo",
            "zhuyin": "ㄏㄠˇ ㄅㄨˋ ㄏㄠˇ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "好 (hǎo - bueno)"
                }
            ],
            "notas": "Fórmula disyuntiva afirmativa-negativa colocada al final para buscar consenso amable sobre un plan.",
            "ejemplos": [
                "A：我們週末晚上去看電影，好不好？ B：對不起，我想聽音樂。 — A: Vamos a ver una película el fin de semana por la noche, ¿te parece? B: Disculpa, quiero escuchar música.",
                "今天晚上我們去看電影，好不好？ — Vamos al cine esta noche, ¿te parece bien?",
                "我們週末晚上去看電影，好不好？ — ¿Vamos al cine el fin de semana por la noche, qué tal?"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Phr",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "question",
                "hasDegree"
            ]
        },
        {
            "id": "id_l3_hao_a",
            "espanol": "¡Bien!, ¡de acuerdo!",
            "tradicional": "好啊",
            "pinyin": "hǎo a",
            "zhuyin": "ㄏㄠˇ ˙ㄚ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "好 (hǎo - bueno)"
                }
            ],
            "notas": "Aceptación cordial y entusiasta ante una propuesta o invitación cotidiana: '¡vale!' / '¡por supuesto!'.",
            "ejemplos": [
                "A：我家的烏龍茶很好喝，你要不要喝？ B：好啊。謝謝。 — A: El té Oolong de mi casa es muy rico, ¿quieres tomar? B: ¡Claro que sí! Gracias.",
                "我們看臺灣電影吧！好啊！ — ¡Veamos cine taiwanés! ¡Claro que sí!",
                "晚上要不要一起吃晚飯？好啊！ — ¿Cenamos juntos esta noche? ¡De acuerdo!"
            ],
            "fechaCreacion": "2026-09-30",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Phr",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_voc_zuoshenme",
            "espanol": "¿Hacer qué?",
            "tradicional": "做什麼",
            "pinyin": "zuò shénme",
            "zhuyin": "ㄗㄨㄛˋ ㄕㄜˊ ˙ㄇㄜ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "ref",
                    "id": "n7"
                },
                {
                    "type": "text",
                    "value": "故 (gù - causa)"
                },
                {
                    "type": "ref",
                    "id": "id_msr4m3d5_07106"
                }
            ],
            "notas": "Pregunta por la actividad o motivo de una acción: 你去教室做什麼？ (¿A qué vas al aula?).",
            "ejemplos": [
                "A：你週末常做什麼？ B：我週末常聽音樂。 — A: ¿Qué sueles hacer el fin de semana? B: El fin de semana suelo escuchar música.",
                "你去教室做什麼？ — ¿A qué vas al salón de clases?",
                "你在做什麼？ — ¿Qué estás haciendo?"
            ],
            "fechaCreacion": "2026-09-28",
            "libro": 1,
            "leccion": 3,
            "posSymbol": "Phr",
            "verbSubtype": "V",
            "semanticTags": [
                "action"
            ]
        },
        {
            "id": "id_l4_haode",
            "espanol": "De acuerdo, muy bien, vale",
            "tradicional": "好的",
            "pinyin": "hǎode",
            "zhuyin": "ㄏㄠˇ ˙ㄉㄜ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "好 (hǎo - bueno)"
                },
                {
                    "type": "text",
                    "value": "的 (de - posesión/afirmación)"
                }
            ],
            "notas": "Respuesta cotidiana cortés de confirmación y conformidad ('Muy bien', 'De acuerdo', 'Entendido').",
            "ejemplos": [
                "A：請問包子要微波嗎？ B：好的，謝謝你。 — A: Disculpe, ¿quiere calentar el panecillo en el microondas? B: Sí, de acuerdo, gracias.",
                "好的，馬上為您準備。 — De acuerdo, enseguida se lo preparo.",
                "好的，我們明天早上見。 — Muy bien, nos vemos mañana por la mañana."
            ],
            "libro": 1,
            "leccion": 4,
            "posSymbol": "Phr",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l5_buhao",
            "espanol": "No bien, mal",
            "tradicional": "不好",
            "pinyin": "bù hǎo",
            "zhuyin": "ㄅㄨˋ ㄏㄠˇ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "不 (bù - no)"
                },
                {
                    "type": "text",
                    "value": "好 (bueno)"
                }
            ],
            "notas": "Expresión de valoración negativa: no estar bien o desempeñarse de forma deficiente.",
            "ejemplos": [
                "我覺得我做飯做得不好。 — Creo que no cocino bien.",
                "我做飯做得很不好 — Cocino muy mal",
                "這個味道不太好 — Este sabor no está muy bueno"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Phr",
            "verbSubtype": "Vs",
            "semanticTags": [
                "state",
                "hasDegree"
            ]
        },
        {
            "id": "id_l5_taihaole",
            "espanol": "¡Excelente!, ¡qué bien!, ¡fantástico!",
            "tradicional": "太好了",
            "pinyin": "tài hǎo le",
            "zhuyin": "ㄊㄞˋ ㄏㄠˇ ˙ㄌㄜ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "太 (tài - muy/demasiado)"
                },
                {
                    "type": "text",
                    "value": "好 (bueno)"
                },
                {
                    "type": "text",
                    "value": "了 (partícula)"
                }
            ],
            "notas": "Expresión de entusiasmo y satisfacción ante una buena noticia.",
            "ejemplos": [
                "A：我知道一家很好吃的牛肉麵店，我們明天去吃，怎麼樣？ B：太好了！我要點大碗的。 — A: Conozco un restaurante de fideos con carne riquísimo, ¿vamos mañana? B: ¡Excelente! Voy a pedir un tazón grande.",
                "明天我們一起去吃牛肉麵！太好了！ — ¡Mañana vamos juntos a comer fideos con carne de res! ¡Qué bien!",
                "你可以教我做飯嗎？太好了 — ¿Puedes enseñarme a cocinar? ¡Excelente!"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Phr",
            "verbSubtype": "V",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_l5_shia",
            "espanol": "Así es, es verdad, claro",
            "tradicional": "是啊",
            "pinyin": "shì a",
            "zhuyin": "ㄕˋ ˙ㄚ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "是 (shì - ser/así)"
                },
                {
                    "type": "text",
                    "value": "啊 (a - partícula de asenso)"
                }
            ],
            "notas": "Expresión para asentir o confirmar lo dicho por el interlocutor.",
            "ejemplos": [
                "A：李先生是不是很喜歡看電影？ B：是啊！美國電影、臺灣電影，他都喜歡看。 — A: ¿A el señor Li le gusta mucho ver películas, verdad? B: ¡Así es! Tanto las películas estadounidenses como las taiwanesas le gustan.",
                "這家店很有名吧？是啊！ — ¿Esta tienda es muy famosa, verdad? ¡Así es!",
                "小籠包真好吃！是啊，我很喜歡 — ¡Los xiaolongbao son riquísimos! Así es, me encantan"
            ],
            "fechaCreacion": "2026-10-19",
            "libro": 1,
            "leccion": 5,
            "posSymbol": "Phr",
            "verbSubtype": "V",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_l7_meiwenti",
            "tradicional": "沒問題",
            "pinyin": "méi wèntí",
            "zhuyin": "ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "No hay problema, sin problema",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty032_mei"
                },
                {
                    "type": "ref",
                    "id": "id_voc_wen"
                },
                {
                    "type": "text",
                    "value": "題 (tí - tema/cuestión)"
                }
            ],
            "notas": "Expresión conversacional muy común para aceptar con gusto una petición o invitación («¡No hay problema!»).",
            "ejemplos": [
                "A：我們週末要去KTV唱歌，你一定要來。 B：沒問題。 — A: Este fin de semana vamos a ir al KTV a cantar, tienes que venir sin falta. B: No hay problema."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "id_l7_duile",
            "tradicional": "對了",
            "pinyin": "duìle",
            "zhuyin": "ㄉㄨㄟˋ ˙ㄌㄜ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Por cierto, a propósito",
            "radicales": [
                {
                    "type": "text",
                    "value": "對 (duì - correcto)"
                },
                {
                    "type": "ref",
                    "id": "id_ptc_le"
                }
            ],
            "notas": "Marcador conversacional empleado al recordar algo de repente o introducir un tema nuevo en la charla («¡Ah, por cierto!...»).",
            "ejemplos": [
                "A：我哥哥昨天來臺灣找我。 B：真好。對了，他想學中文嗎？ — A: Mi hermano mayor vino ayer a Taiwán a buscarme. B: ¡Qué bien! Por cierto, ¿él quiere estudiar chino?"
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "conversationalExpression"
            ]
        },
        {
            "id": "e2",
            "espanol": "Adiós, hasta luego",
            "tradicional": "再見",
            "pinyin": "zàijiàn",
            "zhuyin": "ㄗㄞˋ ㄐㄧㄢˋ",
            "categoria": "Phr",
            "clasificador": "",
            "radicales": [
                {
                    "type": "text",
                    "value": "再 (zài - otra vez)"
                },
                {
                    "type": "text",
                    "value": "見 (jiàn - ver)"
                }
            ],
            "notas": "Literalmente «vernos de nuevo». Despedida estándar en mandarín.",
            "ejemplos": [
                "A：明天早上九點我們去打網球，怎麼樣？ B：沒問題，再見。 — A: Mañana a las nueve de la mañana vamos a jugar tenis, ¿qué te parece? B: No hay problema, hasta luego."
            ],
            "posSymbol": "Phr",
            "semanticTags": [
                "action",
                "conversationalExpression"
            ],
            "libro": 1,
            "leccion": 7
        },
        {
            "id": "id_l7_dengyixia",
            "tradicional": "等一下",
            "pinyin": "děng yíxià",
            "zhuyin": "ㄉㄥˇ ㄧˊ ㄒㄧㄚˋ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "",
            "libro": 1,
            "leccion": 7,
            "espanol": "Más tarde, en un momento",
            "radicales": [
                {
                    "type": "text",
                    "value": "等 (děng - esperar)"
                },
                {
                    "type": "ref",
                    "id": "id_mtfhl7d1_9g4op"
                },
                {
                    "type": "text",
                    "value": "下 (xià - momento/vez)"
                }
            ],
            "notas": "Como expresión temporal antes del verbo significa «más tarde / dentro de un rato»; aislada también significa «espera un momento».",
            "ejemplos": [
                "我等一下要去看棒球比賽。 — Más tarde voy a ir a ver un partido de béisbol."
            ],
            "fechaCreacion": "2026-11-02",
            "semanticTags": [
                "time",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_l8_wanglushang",
            "tradicional": "網路上",
            "pinyin": "wǎnglù shàng",
            "zhuyin": "ㄨㄤˇ ㄌㄨˋ ㄕㄤˋ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "En internet",
            "radicales": [
                {
                    "type": "text",
                    "value": "網 (wǎng - red)"
                },
                {
                    "type": "text",
                    "value": "路 (lù - vía/red)"
                },
                {
                    "type": "text",
                    "value": "上 (shàng - en/sobre)"
                }
            ],
            "notas": "Se combina con 在 para expresar acciones realizadas en línea (在網路上買東西, 在網路上買車票).",
            "ejemplos": [
                "你常在網路上買東西嗎？ — ¿Sueles comprar cosas en internet?"
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "place"
            ]
        },
        {
            "id": "id_l8_bianlishangdian",
            "tradicional": "便利商店",
            "pinyin": "biànlì shāngdiàn",
            "zhuyin": "ㄅㄧㄢˋ ㄌㄧˋ ㄕㄤ ㄉㄧㄢˋ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "id_clf_jia_shop",
            "libro": 1,
            "leccion": 8,
            "espanol": "Tienda de conveniencia",
            "radicales": [
                {
                    "type": "text",
                    "value": "便利 (biànlì - conveniente/práctico)"
                },
                {
                    "type": "ref",
                    "id": "id_l6_shangdian"
                }
            ],
            "notas": "Tienda de conveniencia abierta las 24 horas (como 7-Eleven o FamilyMart), omnipresente en la vida diaria de Taiwán. Clasificador: 家 (jiā).",
            "ejemplos": [
                "學校裡面有兩家便利商店，真方便。 — Dentro de la escuela hay dos tiendas de conveniencia, es realmente práctico."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "place",
                "object"
            ]
        },
        {
            "id": "id_l8_gongche",
            "tradicional": "公車",
            "pinyin": "gōngchē",
            "zhuyin": "ㄍㄨㄥ ㄔㄜ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Autobús, camión",
            "radicales": [
                {
                    "type": "text",
                    "value": "公共 (gōnggòng - público)"
                },
                {
                    "type": "text",
                    "value": "汽車 (qìchē - automóvil)"
                }
            ],
            "notas": "Autobús público (forma abreviada de 公共汽車 gōnggòng qìchē). En Taiwán se emplea casi siempre 公車 en el habla cotidiana.",
            "ejemplos": [
                "他每天坐公車去學校上課。 — Él toma el autobús todos los días para ir a la escuela a clases."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_buxing",
            "tradicional": "不行",
            "pinyin": "bù xíng",
            "zhuyin": "ㄅㄨˋ ㄒㄧㄥˊ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "verbSubtype": null,
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "No se puede, no está permitido, no vale",
            "radicales": [
                {
                    "type": "ref",
                    "id": "a1"
                },
                {
                    "type": "text",
                    "value": "行 (xíng - ser viable/permitido)"
                }
            ],
            "notas": "Expresión que indica que algo no está permitido, no funciona o no es posible («no se puede / no vale»).",
            "ejemplos": [
                "A：請問我們可以在這裡照相嗎？ B：對不起，不行。 — A: Disculpe, ¿podemos tomar fotos aquí? B: Lo siento, no se puede."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "state",
                "conversationalExpression"
            ]
        },
        {
            "id": "id_l8_jichengche",
            "tradicional": "計程車",
            "pinyin": "jìchéngchē",
            "zhuyin": "ㄐㄧˋ ㄔㄥˊ ㄔㄜ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Taxi",
            "radicales": [
                {
                    "type": "text",
                    "value": "計 (jì - calcular)"
                },
                {
                    "type": "text",
                    "value": "程 (chéng - trayecto)"
                },
                {
                    "type": "text",
                    "value": "車 (chē - vehículo)"
                }
            ],
            "notas": "Literalmente «vehículo que contabiliza la distancia». Término estándar en Taiwán para el taxi.",
            "ejemplos": [
                "現在去那個地方，坐計程車比坐捷運慢。 — Para ir a ese lugar ahora, tomar un taxi es más lento que tomar el metro."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "object"
            ]
        },
        {
            "id": "id_l8_chabuduo",
            "tradicional": "差不多",
            "pinyin": "chābùduō",
            "zhuyin": "ㄔㄚ ㄅㄨˋ ㄉㄨㄛ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "verbSubtype": null,
            "clasificador": "",
            "libro": 1,
            "leccion": 8,
            "espanol": "Casi igual, más o menos lo mismo",
            "radicales": [
                {
                    "type": "text",
                    "value": "差 (chà - diferir)"
                },
                {
                    "type": "ref",
                    "id": "a1"
                },
                {
                    "type": "text",
                    "value": "多 (duō - mucho)"
                }
            ],
            "notas": "Literalmente «la diferencia no es mucha». Funciona como predicado con el sentido de «casi igual / más o menos lo mismo».",
            "ejemplos": [
                "A：你覺得張小姐和陳小姐，誰唱歌唱得比較好？ B：我覺得差不多。 — A: Entre la señorita Zhang y la señorita Chen, ¿quién crees que canta mejor? B: Creo que cantan más o menos igual."
            ],
            "fechaCreacion": "2026-11-03",
            "semanticTags": [
                "state"
            ]
        },
        {
            "id": "id_l9_fangjia",
            "tradicional": "放假",
            "pinyin": "fàngjià",
            "zhuyin": "ㄈㄤˋ ㄐㄧㄚˋ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "verbSubtype": null,
            "sepParts": [
                "放",
                "假"
            ],
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "Tener vacaciones, salir de vacaciones",
            "radicales": [
                {
                    "type": "text",
                    "value": "放 (fàng - soltar/dar)"
                },
                {
                    "type": "text",
                    "value": "假 (jià - vacaciones/permiso)"
                }
            ],
            "notas": "Expresión verbal separable (放 + 假) que significa tener vacaciones o días libres. Para indicar la duración de las vacaciones, el tiempo se inserta en medio: 放四天的假 (tener cuatro días de vacaciones).",
            "ejemplos": [
                "放假的時候，我喜歡在家聽聽音樂、上上網。 — Cuando estoy de vacaciones, me gusta escuchar música y navegar un rato en internet en casa."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "action",
                "separable"
            ]
        },
        {
            "id": "id_voc_xiagexingqi",
            "tradicional": "下個星期",
            "pinyin": "xià ge xīngqí",
            "zhuyin": "ㄒㄧㄚˋ ˙ㄍㄜ ㄒㄧㄥ ㄑㄧˊ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "verbSubtype": null,
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "La próxima semana",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_voc_xia"
                },
                {
                    "type": "text",
                    "value": "個 (ge - clasificador)"
                },
                {
                    "type": "ref",
                    "id": "id_voc_xingqi"
                }
            ],
            "notas": "Expresión de punto temporal (Time-When) que señala la semana siguiente a la actual. También puede decirse 下個禮拜 (xià ge lǐbài).",
            "ejemplos": [
                "下個星期放四天的假，我打算跟家人去旅行。 — La próxima semana tenemos cuatro días de vacaciones; planeo ir de viaje con mi familia."
            ],
            "fechaCreacion": "2026-09-27",
            "semanticTags": [
                "time"
            ]
        },
        {
            "id": "id_l9_youshihou",
            "tradicional": "有時候",
            "pinyin": "yǒu shíhòu",
            "zhuyin": "ㄧㄡˇ ㄕˊ ㄏㄡˋ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "verbSubtype": null,
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "A veces, en ocasiones",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_msikgc9s_g7seh"
                },
                {
                    "type": "ref",
                    "id": "id_voc_shihou"
                }
            ],
            "notas": "Se emplea frecuentemente en pares correlativos (有時候…，有時候… «a veces..., y a veces...») para presentar dos actividades que se alternan según la ocasión.",
            "ejemplos": [
                "我沒課的時候，有時候在家看影片，有時候出去玩。 — Cuando no tengo clases, a veces veo videos en casa y a veces salgo a divertirme."
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "time",
                "frequency"
            ]
        },
        {
            "id": "id_l9_duojiu",
            "tradicional": "多久",
            "pinyin": "duō jiǔ",
            "zhuyin": "ㄉㄨㄛ ㄐㄧㄡˇ",
            "categoria": "Phr",
            "posSymbol": "Phr",
            "verbSubtype": null,
            "clasificador": "",
            "libro": 1,
            "leccion": 9,
            "espanol": "¿Cuánto tiempo?",
            "radicales": [
                {
                    "type": "ref",
                    "id": "id_mty023_duo"
                },
                {
                    "type": "text",
                    "value": "久 (jiǔ - largo tiempo/duradero)"
                }
            ],
            "notas": "Expresión interrogativa de duración temporal («¿cuánto tiempo?»). Se coloca en la misma posición postverbal o interna donde iría la respuesta de duración (ej. 學多久的中文).",
            "ejemplos": [
                "你大概想學多久的中文？ — ¿Por cuánto tiempo aproximadamente quieres estudiar chino?"
            ],
            "fechaCreacion": "2026-11-13",
            "semanticTags": [
                "time",
                "timeMeasure",
                "question"
            ]
        }
    ],
    "estructuras": [
        {
            "id": "struct_l1_a_not_a",
            "libro": 1,
            "leccion": 1,
            "nombre": "I.A · Preguntas afirmativo-negativas «A-not-A» y abreviación disilábica (XY)",
            "formula": "S + V + 不 + V (+ O)？ / S + X(Y) + 不 + XY (+ O)？",
            "ejemplo_tradicional": "臺灣人喜歡不喜歡喝茶？ / 你喜不喜歡我？",
            "ejemplo_pinyin": "Táiwān rén xǐhuān bù xǐhuān hē chá? / Nǐ xǐ bù xǐhuān wǒ?",
            "ejemplo_espanol": "¿A los taiwaneses les gusta o no tomar té? / ¿Te gusto o no?",
            "notas": "Forma neutral para preguntas de sí/no sin presuposición previa. «A» es el primer elemento verbal del predicado: verbo simple (他喝不喝咖啡？), verbo 是 (你是不是日本人？), desplazamiento (他來不來臺灣？) o auxiliar (王先生要不要喝咖啡？). Regla disilábica (XY): en verbos de dos sílabas como 喜歡 se puede omitir la segunda sílaba en la primera mención (喜不喜歡 = 喜歡不喜歡)."
        },
        {
            "id": "struct_l1_ma_question",
            "libro": 1,
            "leccion": 1,
            "nombre": "I.B · Preguntas con la partícula final 嗎 (ma) y contraste con A-not-A",
            "formula": "Oración declarativa (afirmativa o negativa) + 嗎？",
            "ejemplo_tradicional": "你來接我們嗎？ / 你不是臺灣人嗎？",
            "ejemplo_pinyin": "Nǐ lái jiē wǒmen ma? / Nǐ bú shì Táiwān rén ma?",
            "ejemplo_espanol": "¿Vienes a recogernos? / ¿Acaso no eres taiwanés?",
            "notas": "Transforma cualquier oración declarativa en pregunta directa: afirmativa (你好嗎？, 他是日本人嗎？) o negativa de confirmación (他不姓陳嗎？, 他不喝咖啡嗎？). Contraste con A-not-A: A-not-A plantea una disyuntiva pura sin expectativa; jamás deben combinarse ambas en la misma oración (es agramatical decir *這是不是茶嗎？)."
        },
        {
            "id": "struct_l1_affirmative_reply",
            "libro": 1,
            "leccion": 1,
            "nombre": "II.A · Respuestas afirmativas (completas y breves)",
            "formula": "Completa: V，S + V (+ O) / Breve: V",
            "ejemplo_tradicional": "喜歡，我喜歡臺灣。 / 是，他是臺灣人。",
            "ejemplo_pinyin": "Xǐhuān, wǒ xǐhuān Táiwān. / Shì, tā shì Táiwān rén.",
            "ejemplo_espanol": "Sí, me gusta Taiwán. / Sí, él es taiwanés.",
            "notas": "La afirmación completa reitera el verbo principal de la pregunta seguido del resto de la frase (是，他是臺灣人 / 喝，他喝烏龍茶). En la respuesta breve basta con repetir únicamente el verbo rector de la interrogación (是 / 來 / 喜歡)."
        },
        {
            "id": "struct_l1_negative_reply",
            "libro": 1,
            "leccion": 1,
            "nombre": "II.B · Respuestas negativas con 不 (bù) y excepción de 姓 / 叫",
            "formula": "Completa: 不 + V，S + 不 + V (+ O) / Breve: 不 + V (Excepción: 不姓 + Apellido / 不叫 + Nombre)",
            "ejemplo_tradicional": "不是，他不是李先生。 / 不姓李 / 不叫王先生",
            "ejemplo_pinyin": "Bú shì, tā bú shì Lǐ xiānshēng. / Bú xìng Lǐ / Bú jiào Wáng xiānsheng",
            "ejemplo_espanol": "No, él no es el señor Li. / No se apellida Li / No se llama el señor Wang",
            "notas": "Se antepone 不 (bù/bú) al verbo principal: respuesta completa (不，他不喝) o breve (不要, 不喜歡, 不是). Excepción léxica obligatoria: los verbos 姓 (apellidarse) y 叫 (llamarse) NO permiten respuestas cortas aisladas como *不姓 o *不叫; exigen conservar el apellido o nombre (不姓李, 不叫王先生)."
        },
        {
            "id": "struct_l1_hen_state",
            "libro": 1,
            "leccion": 1,
            "nombre": "III · Marcador de modificación 很 (hěn) con verbos de estado (Vs / Vst)",
            "formula": "S + 很 + Vs / Vst (+ O)",
            "ejemplo_tradicional": "烏龍茶很好喝。 / 他很喜歡臺灣。",
            "ejemplo_pinyin": "Wūlóng chá hěn hǎohē. / Tā hěn xǐhuān Táiwān.",
            "ejemplo_espanol": "El té Oolong es sabroso. / A él le gusta mucho Taiwán.",
            "notas": "En mandarín, un verbo de estado (Vs como 好, 好喝 o Vst psicológico como 喜歡) que actúa como predicado suele requerir un modificador previo (como 很 o la negación 不) para no sonar incompleto ni implicar contraste. Cuando no lleva énfasis tonal, 很 funciona como soporte estructural neutro (\"débil\") sin traducirse necesariamente como \"muy\"; con énfasis tonal sí expresa intensidad (\"muy\")."
        },
        {
            "id": "s_l1_ne",
            "libro": 1,
            "leccion": 1,
            "nombre": "IV · Preguntas de seguimiento y contraste con 呢 (ne)",
            "formula": "1) S1 + Predicado，S2 + 呢？ / 2) S + V + O1，O2 + 呢？",
            "ejemplo_tradicional": "他是美國人，你呢？ / 你喜歡喝茶，咖啡呢？",
            "ejemplo_pinyin": "Tā shì Měiguó rén, nǐ ne? / Nǐ xǐhuān hē chá, kāfēi ne?",
            "ejemplo_espanol": "Él es estadounidense, ¿y tú? / Te gusta tomar té, ¿y el café?",
            "notas": "La partícula final 呢 plantea preguntas cortas de seguimiento (\"¿y tú?\", \"¿qué hay de...?\") en dos patrones: 1) Mismo predicado con distintos sujetos: Sujeto 1 + Predicado, Sujeto 2 + 呢？ (我要喝茶，你呢？). 2) Mismo sujeto con distintos objetos: Sujeto + Verbo + Objeto 1, Objeto 2 + 呢？ (他不喝咖啡，茶呢？)."
        },
        {
            "id": "struct_l2_de_posesivo",
            "libro": 1,
            "leccion": 2,
            "nombre": "I · 的 (de) posesivo y reglas de omisión",
            "formula": "Poseedor + (的) + Objeto poseído",
            "ejemplo_tradicional": "我的書 / 李老師的姐姐 / 我媽媽 / 我們老師 / 他們家",
            "ejemplo_pinyin": "wǒ de shū / Lǐ lǎoshī de jiějie / wǒ māma / wǒmen lǎoshī / tāmen jiā",
            "ejemplo_espanol": "mi libro / la hermana mayor del profesor Li / mi mamá / nuestro profesor / la casa de él (ellos)",
            "notas": "的 (de) indica posesión entre el poseedor y lo poseído (你們的照片, 哥哥的老師). Reglas de omisión: 1) Relación cercana: con familiares directos o el hogar (我爸爸, 我哥哥, 我家), 的 puede omitirse SOLO si el poseedor es un pronombre (correcto: 李先生的爸爸; incorrecto: *李先生爸爸). 2) Pertenencia a un grupo o colectivo: al conectar a un individuo con su familia, institución o país, suele preferirse el pronombre plural (他們家 «su casa [de él]», 我們日本 «nuestro Japón»)."
        },
        {
            "id": "struct_l2_de_modificador",
            "libro": 1,
            "leccion": 2,
            "nombre": "II · Marcador modificador 的 (de) con frases descriptivas",
            "formula": "Modificador (Vs / Adv + Vs) + 的 + Sustantivo núcleo",
            "ejemplo_tradicional": "漂亮的小姐 / 好喝的咖啡 / 很好看的房子",
            "ejemplo_pinyin": "piàoliàng de xiǎojiě / hǎohē de kāfēi / hěn hǎokàn de fángzi",
            "ejemplo_espanol": "señorita bonita / café sabroso / casa muy bonita",
            "notas": "的 (de) enlaza un elemento modificador (adjetivo o frase descriptiva con 很) con el sustantivo núcleo al que describe. Regla de omisión: 的 se omite cuando el modificador y el sustantivo forman colocaciones fijas o habituales, como nacionalidad u origen (哪國人 něi guó rén y 臺灣人 Táiwān rén, nunca *哪國的人 ni *臺灣的人)."
        },
        {
            "id": "struct_l2_you_posesion",
            "libro": 1,
            "leccion": 2,
            "nombre": "III · Verbo 有 (yǒu) posesivo, negación con 沒 (méi) y pregunta 有沒有",
            "formula": "Afirm.: S + 有 + O | Neg.: S + 沒有 + O | Preg.: S + 有沒有 + O？",
            "ejemplo_tradicional": "我有很多照片。 / 他沒有房子。 / 你們有沒有好喝的咖啡？",
            "ejemplo_pinyin": "Wǒ yǒu hěn duō zhàopiàn. / Tā méi yǒu fángzi. / Nǐmen yǒu méi yǒu hǎohē de kāfēi?",
            "ejemplo_espanol": "Tengo muchas fotos. / Él no tiene casa. / ¿Tienen ustedes café sabroso?",
            "notas": "El verbo 有 (yǒu) expresa posesión o existencia («tener» / «haber», ej. 他們有好喝的茶). Regla estricta de negación: 有 SIEMPRE se niega con 沒 (méi), jamás con 不 (bù) (我沒有書, 我們沒有烏龍茶, 我沒有兄弟姐妹). Interrogación: su forma A-not-A es 有沒有 (yǒu méi yǒu); también admite 嗎 (你們有烏龍茶嗎？) o pronombres interrogativos como 幾 (你有幾張照片？)."
        },
        {
            "id": "struct_l2_dou_afirm_preg",
            "libro": 1,
            "leccion": 2,
            "nombre": "IV.A · Adverbio de totalidad 都 (dōu): estructura, preguntas y restricciones",
            "formula": "S (plural) + 都 + Frase Verbal / Vs (+ 嗎？)",
            "ejemplo_tradicional": "我們都是美國人。 / 他的兄弟姐妹都很好看。 / 李老師、王老師，我都喜歡。",
            "ejemplo_pinyin": "Wǒmen dōu shì Měiguó rén. / Tā de xiōngdì jiěmèi dōu hěn hǎokàn. / Lǐ lǎoshī, Wáng lǎoshī, wǒ dōu xǐhuān.",
            "ejemplo_espanol": "Todos nosotros somos estadounidenses. / Todos sus hermanos y hermanas son atractivos. / Tanto el profesor Li como el profesor Wang me agradan.",
            "notas": "都 (dōu, «todos / ambos») se coloca siempre DESPUÉS del sustantivo plural al que cuantifica y ANTES del predicado verbal (我們都姓陳, 這兩個房子都是他的, 你爸爸媽媽都要喝咖啡). Restricciones: 1) Nunca puede ir al inicio antes del sujeto (*都我們是臺灣人 es incorrecto). 2) Los elementos abarcados deben aparecer antes de 都 (si es el objeto, se topicaliza al inicio: 李老師、王老師，我都喜歡, nunca *我都喜歡李老師、王老師). 3) En preguntas se usa con 嗎 (你們都是美國人嗎？), pero NO se combina con estructuras A-not-A (*你們都姓不姓王？ es incorrecto)."
        },
        {
            "id": "struct_l2_dou_negacion",
            "libro": 1,
            "leccion": 2,
            "nombre": "IV.B · Negación con 都: total (都不 / 都沒) vs. parcial (不都)",
            "formula": "Total: S + 都 + 不/沒 + V (ninguno) | Parcial: S + 不都 + V (no todos)",
            "ejemplo_tradicional": "我們都不是美國人。 / 我們都沒有哥哥。 / 他們不都是臺灣人。",
            "ejemplo_pinyin": "Wǒmen dōu bú shì Měiguó rén. / Wǒmen dōu méi yǒu gēge. / Tāmen bù dōu shì Táiwān rén.",
            "ejemplo_espanol": "Ninguno de nosotros es estadounidense. / Ninguno de nosotros tiene hermano mayor. / No todos ellos son taiwaneses.",
            "notas": "El orden entre 都 y la negación cambia el significado: 1) Negación total («ninguno / nadie»): Sustantivo + 都 + 不 / 沒 + Frase Verbal (我哥哥、我姊姊都不喜歡照相 «ni a mi hermano ni a mi hermana les gusta tomar fotos»). 2) Negación parcial («no todos»): Sustantivo + 不都 + Frase Verbal (他們不都是臺灣人 «no todos ellos son taiwaneses, solo algunos»)."
        },
        {
            "id": "struct_l2_clasificadores",
            "libro": 1,
            "leccion": 2,
            "nombre": "V · Clasificadores nominales 個 (ge) y 張 (zhāng) y uso de 兩 (liǎng)",
            "formula": "(Det: 這 / 哪 +) Número / 幾 + Clasificador (個 / 張) + Sustantivo",
            "ejemplo_tradicional": "兩個妹妹 / 兩張好看的照片 / 幾個老師？ / 哪三個人？ / 哪（一）張照片？",
            "ejemplo_pinyin": "liǎng ge mèimei / liǎng zhāng hǎokàn de zhàopiàn / Jǐ ge lǎoshī? / Nǎ sān ge rén? / Nǎ (yì) zhāng zhàopiàn?",
            "ejemplo_espanol": "dos hermanas menores / dos fotos bonitas / ¿cuántos profesores? / ¿cuáles tres personas? / ¿cuál foto?",
            "notas": "En chino, entre un número/determinante y el sustantivo es obligatorio insertar el clasificador correspondiente: 個 (ge) es el clasificador general (一個哥哥, 三個人, 兩個日本人) y 張 (zhāng) se usa para objetos planos (兩張照片, 幾張照片？). Reglas clave: 1) Ante un clasificador, para la cantidad «dos» SIEMPRE se usa 兩 (liǎng) y nunca 二 (èr). 2) Cuando a 哪 (nǎ) le sigue 一 (yī), el número 一 suele omitirse: 哪一個人？ = 哪個人？ (Něi ge rén?)."
        },
        {
            "id": "struct_l3_time_placement",
            "libro": 1,
            "leccion": 3,
            "nombre": "I · Posición de las palabras de tiempo y orden temporal (Mayor → Menor)",
            "formula": "S + [Tiempo] + VP / [Tiempo] + S + VP (Unidad mayor + Unidad menor)",
            "ejemplo_tradicional": "我們今天去看電影。 / 週末他要去打籃球。 / 明天晚上 / 週末早上",
            "ejemplo_pinyin": "Wǒmen jīntiān qù kàn diànyǐng. / Zhōumò tā yào qù dǎ lánqiú. / míngtiān wǎnshàng / zhōumò zǎoshàng",
            "ejemplo_espanol": "Hoy vamos a ver una película. / Este fin de semana él va a ir a jugar baloncesto. / mañana por la noche / el fin de semana por la mañana",
            "notas": "Las palabras de tiempo se ubican mayormente DESPUÉS del sujeto (你明天想去游泳嗎？) o antes del sujeto al inicio de la frase (明天你想做什麼？), pero NUNCA al final de la oración. Regla de orden temporal: al combinar varias unidades de tiempo sucesivas, van siempre de la unidad más grande a la más pequeña (明天晚上 míngtiān wǎnshàng y 週末早上 zhōumò zǎoshàng; es incorrecto *晚上明天 o *早上週末)."
        },
        {
            "id": "struct_l3_qu_vp",
            "libro": 1,
            "leccion": 3,
            "nombre": "II · Expresar ir a hacer algo con 去 (qù + Frase Verbal)",
            "formula": "S (+ Tiempo) (+ Neg: 不 / Vaux: 要, 想 / Adv: 都, 常) + 去 + VP",
            "ejemplo_tradicional": "我去打網球。 / 我不去打籃球。 / 你要去看電影嗎？ / 你們常去吃越南菜嗎？",
            "ejemplo_pinyin": "Wǒ qù dǎ wǎngqiú. / Wǒ bú qù dǎ lánqiú. / Nǐ yào qù kàn diànyǐng ma? / Nǐmen cháng qù chī Yuènán cài ma?",
            "ejemplo_espanol": "Voy a jugar tenis. / No voy a ir a jugar baloncesto. / ¿Quieres ir a ver una película? / ¿Van seguido a comer comida vietnamita?",
            "notas": "La estructura 去 (qù) + Frase Verbal (VP) expresa desplazarse a otro lugar con el propósito de realizar una acción (他去踢足球, 我們和老師都去看電影). Regla de posición: los marcadores de negación (不), verbos auxiliares (要, 想) y adverbios (都, 常) se colocan SIEMPRE delante de 去 (明天早上我不去游泳, 他不去打棒球嗎？)."
        },
        {
            "id": "struct_l3_topic_sentences",
            "libro": 1,
            "leccion": 3,
            "nombre": "III · Oraciones con tópico (Tópico-Comentario) y uso obligatorio de 都",
            "formula": "Tópico (Objeto / Frase Verbal)，S (+ 都) + Comentario (VP)",
            "ejemplo_tradicional": "烏龍茶，臺灣人都喜歡喝。 / 美國電影、臺灣電影，我都想看。 / 打棒球，我不喜歡。",
            "ejemplo_pinyin": "Wūlóng chá, Táiwān rén dōu xǐhuān hē. / Měiguó diànyǐng, Táiwān diànyǐng, wǒ dōu xiǎng kàn. / Dǎ bàngqiú, wǒ bù xǐhuān.",
            "ejemplo_espanol": "El té Oolong, a todos los taiwaneses les gusta tomarlo. / Películas estadounidenses y taiwanesas, quiero ver ambas. / Jugar béisbol, no me gusta.",
            "notas": "Para destacar, describir o evaluar un objeto o actividad, se coloca al inicio absoluto de la oración como tópico y el resto actúa como comentario (越南菜，我常吃 / 這張照片，我覺得很好看). Regla con 都 (dōu): si el objeto topicalizado al inicio es un sustantivo colectivo o abarca dos o más sustantivos, es OBLIGATORIO usar 都 en el comentario (中國菜，我都喜歡吃 / 哥哥、姐姐，我都沒有 / 弟弟、妹妹，我都有)."
        },
        {
            "id": "struct_l3_adverbs_ye_dou_chang",
            "libro": 1,
            "leccion": 3,
            "nombre": "IV · Orden y negación de los adverbios 也 (yě), 都 (dōu) y 常 (cháng)",
            "formula": "Afirm.: S + 也 + 都 + (很 / 常) + VP | Neg.: 也 + 不/沒 | 不常 | 都不 vs. 不都",
            "ejemplo_tradicional": "他們也都是日本人。 / 我們也都常踢足球。 / 他也不是日本人。 / 我不常看電影。",
            "ejemplo_pinyin": "Tāmen yě dōu shì Rìběn rén. / Wǒmen yě dōu cháng tī zúqiú. / Tā yě bú shì Rìběn rén. / Wǒ bù cháng kàn diànyǐng.",
            "ejemplo_espanol": "Ellos también son todos japoneses. / Todos nosotros también jugamos fútbol seguido. / Él tampoco es japonés. / No veo películas a menudo.",
            "notas": "1) Coocurrencia afirmativa: cuando 也 coincide con 都 o 常, 也 SIEMPRE va primero: 也都 (他家人也都喜歡照相), 也都很 (我們也都很喜歡吃越南菜), 也常 (我也常喝咖啡), 也都常 (我們也都常踢足球). 2) En oraciones negativas: • 也 va SIEMPRE antes de 不/沒 (我沒有弟弟，也沒有妹妹 / 我也不喜歡看電影). • 常 va DESPUÉS de 不 formando 不常 («no muy seguido»). • 都 antes de 不/沒 es negación total (我們都不是美國人 «ninguno»), y después de 不 es negación parcial (他們不都是美國人 «no todos»)."
        },
        {
            "id": "struct_l3_ba_suggestion",
            "libro": 1,
            "leccion": 3,
            "nombre": "V · Hacer sugerencias y suavizar imperativos con la partícula final 吧 (ba)",
            "formula": "Oración de propuesta / Imperativo + 吧！",
            "ejemplo_tradicional": "我們去喝咖啡吧。 / 我們去看臺灣電影吧！ / 我們打網球吧！ / 喝吧！",
            "ejemplo_pinyin": "Wǒmen qù hē kāfēi ba. / Wǒmen qù kàn Táiwān diànyǐng ba! / Wǒmen dǎ wǎngqiú ba! / Hē ba!",
            "ejemplo_espanol": "Vayamos a tomar café. / ¡Vayamos a ver una película taiwanesa! / ¡Juguemos tenis! / ¡Bebe / tómalo!",
            "notas": "La partícula 吧 (ba) se ubica al final absoluto de la oración para expresar una sugerencia, invitación o propuesta del hablante («vamos a...», «¿por qué no...?»). Uso en imperativos: al dar una indicación o mandato, añadir 吧 suaviza el tono (喝吧 «tómalo, por favor»); sin 吧 (¡喝!) suena brusco o descortés."
        },
        {
            "id": "struct_l4_clasificadores",
            "libro": 1,
            "leccion": 4,
            "nombre": "I · Clasificadores 塊 (kuài), 杯 (bēi), 支 (zhī) y 種 (zhǒng)",
            "formula": "(Det: 這 / 那 / 哪 +) Número + Clasificador (塊 / 杯 / 支 / 種) + Sustantivo",
            "ejemplo_tradicional": "一杯咖啡 / 十支手機 / 這兩杯熱咖啡一共多少錢？ / 那三支手機太舊了。 / 哪（一）種手機不貴？",
            "ejemplo_pinyin": "yì bēi kāfēi / shí zhī shǒujī / Zhè liǎng bēi rè kāfēi yígòng duōshǎo qián? / Nà sān zhī shǒujī tài jiù le. / Nǎ (yì) zhǒng shǒujī bú guì?",
            "ejemplo_espanol": "una taza de café / diez teléfonos celulares / ¿Cuánto cuestan en total estas dos tazas de café caliente? / Esos tres celulares son demasiado viejos. / ¿Qué tipo de celular no es caro?",
            "notas": "1) Estructura 1 (Número + Clasificador + Sustantivo): todo sustantivo cuantificado por un número requiere su clasificador específico: 杯 (bēi) para tazas/vasos, 支 (zhī) para teléfonos celulares u objetos alargados, 塊 (kuài) para unidades monetarias y 種 (zhǒng) para tipos o variedades. 2) Estructura 2 (Determinante + Número + Clasificador + Sustantivo): 這 (este), 那 (ese/aquel) y 哪 (cuál) preceden al número y clasificador; cuando el número es 一 (yī), suele omitirse (哪種茶 = 哪一種茶)."
        },
        {
            "id": "struct_l4_prep_bang",
            "libro": 1,
            "leccion": 4,
            "nombre": "II · Preposición 幫 (bāng, «por / a favor de / ayudar a»)",
            "formula": "Afirm.: (S +) 幫 + Beneficiario + VP | Neg.: S + 不 + 幫 + Beneficiario + VP",
            "ejemplo_tradicional": "請幫我微波包子。 / 他不幫我微波包子。 / 你幫不幫他買手機？ / 誰能幫林先生微波包子？",
            "ejemplo_pinyin": "Qǐng bāng wǒ wéibō bāozi. / Tā bù bāng wǒ wéibō bāozi. / Nǐ bāng bù bāng tā mǎi shǒujī? / Shéi néng bāng Lín xiānsheng wéibō bāozi?",
            "ejemplo_espanol": "Por favor calienta el panecillo al vapor por mí. / Él no calienta el panecillo por mí. / ¿Vas a comprar un celular por él? / ¿Quién puede calentarle el panecillo a el señor Lin?",
            "notas": "La preposición 幫 (bāng) introduce al beneficiario de una acción (請幫我買一杯咖啡, 請幫我照相). Regla de negación e interrogación: el marcador negativo 不 (bù) y la forma A-not-A (幫不幫) se aplican SIEMPRE sobre la preposición 幫, y NUNCA sobre el verbo principal (correcto: 姐姐不幫弟弟買咖啡 / 王先生不幫我照相; incorrecto: *姐姐幫弟弟不買咖啡 / *他幫我不微波包子)."
        },
        {
            "id": "struct_l4_de_omision_sustantivo",
            "libro": 1,
            "leccion": 4,
            "nombre": "III · Frases con 的 (de) con omisión del sustantivo núcleo",
            "formula": "Modificador (Vs) + 的 (+ [Sustantivo núcleo omitido por contexto])",
            "ejemplo_tradicional": "我要新的，不要舊的。 / 新的很貴。 / 這杯咖啡不熱，我要熱的。 / 房子，你喜歡新的嗎？",
            "ejemplo_pinyin": "Wǒ yào xīn de, bú yào jiù de. / Xīn de hěn guì. / Zhè bēi kāfēi bú rè, wǒ yào rè de. / Fángzi, nǐ xǐhuān xīn de ma?",
            "ejemplo_espanol": "Quiero uno nuevo, no quiero uno viejo. / Los nuevos son muy caros. / Esta taza de café no está caliente, quiero una caliente. / En cuanto a casas, ¿te gustan las nuevas?",
            "notas": "En la estructura Modificador + 的 + Sustantivo núcleo, cuando el sustantivo ya se conoce por el contexto previo, se omite dejando la frase terminada en 的 (ej. 新手機 → 新的 «el nuevo / los nuevos»; 舊手機 → 舊的 «el viejo»; 大房子 → 大的 «una grande»). Funciona en afirmaciones, negaciones (你的手機不是新的, 房子很貴，我不買大的) y preguntas (手機，他買不買舊的？ / 咖啡，你要熱的嗎？)."
        },
        {
            "id": "struct_l4_tai_vs_le",
            "libro": 1,
            "leccion": 4,
            "nombre": "IV · Exceso con 太 (tài) ... 了 (le) («demasiado...»)",
            "formula": "(S +) 太 + Vs + 了 (subjetivo/queja) vs. 太 + Vs (descriptivo)",
            "ejemplo_tradicional": "太貴了。 / 那支手機太大了。 / 我不喜歡喝太熱的茶。",
            "ejemplo_pinyin": "Tài guì le. / Nà zhī shǒujī tài dà le. / Wǒ bù xǐhuān hē tài rè de chá.",
            "ejemplo_espanol": "¡Demasiado caro! / Ese celular es demasiado grande. / No me gusta tomar té demasiado caliente.",
            "notas": "El patrón 太 (tài) ... 了 (le) expresa un exceso indeseado («demasiado»), transmitiendo una queja u observación subjetiva desfavorable del hablante (太貴了, 太大了, 太熱了). Contraste de uso: 1) 太 + Vs (sin 了) describe un grado excesivo de manera más objetiva o como modificador nominal (那支手機太貴, 太熱的茶). 2) 太 + Vs + 了 añade énfasis subjetivo o disgusto directo (那支手機太貴了)."
        },
        {
            "id": "struct_l4_aux_neng",
            "libro": 1,
            "leccion": 4,
            "nombre": "V · Capacidad o aptitud con el verbo auxiliar 能 (néng)",
            "formula": "Afirm.: S + 能 + VP | Neg.: S + 不能 + VP | Preg.: S + 能不能 + VP？",
            "ejemplo_tradicional": "新機能上網。 / 我的手機不能上網。 / 你的手機能不能照相？",
            "ejemplo_pinyin": "Xīn shǒujī néng shàngwǎng. / Wǒ de shǒujī bù néng shàngwǎng. / Nǐ de shǒujī néng bù néng zhàoxiàng?",
            "ejemplo_espanol": "Los celulares nuevos pueden navegar en internet. / Mi celular no puede navegar en internet. / ¿Tu teléfono celular puede tomar fotos?",
            "notas": "El verbo auxiliar 能 (néng) indica la capacidad, aptitud o posibilidad funcional del sujeto para realizar una acción (那支手機能照相). Negación: 不 (bù) se coloca siempre ANTES de 能 formando 不能 (誰的手機不能照相？). Interrogación A-not-A: se duplica el auxiliar formando 能不能 (舊的能不能上網？ / 那支手機能不能上網？)."
        },
        {
            "id": "struct_l4_aproximado_duo",
            "libro": 1,
            "leccion": 4,
            "nombre": "VI · Cantidades aproximadas con 多 (duō, «más de... / y pico»)",
            "formula": "1) Decenas/centenas cerradas (≥10): Num + 多 + M + N | 2) Unidades (<10): Num + M + 多 (+ N)",
            "ejemplo_tradicional": "二十多個人 / 五百多個包子 / 三萬四千多塊錢 / 五塊多（錢） / 一塊多（錢）",
            "ejemplo_pinyin": "èrshí duō ge rén / wǔbǎi duō ge bāozi / sānwàn sìqiān duō kuài qián / wǔ kuài duō (qián) / yí kuài duō (qián)",
            "ejemplo_espanol": "más de 20 personas (21–29) / más de 500 panecillos (501–599) / más de 34 000 dólares / cinco dólares y pico / un dólar y pico",
            "notas": "La posición de 多 (duō) depende del tipo de cifra: 1) Estructura 1 (Numeral cerrado ≥ 10 terminado en cero: 10, 20, 500, 1000, 50 000): 多 va ENTRE el número y el clasificador (Num + 多 + M + N) e indica un remanente entero menor al siguiente orden (一千多支手機 = entre 1001 y 1999 celulares). 2) Estructura 2 (Número menor a 10 o con fracción/moneda suelta): 多 va DESPUÉS del clasificador (Num + M + 多 + N), indicando una fracción de esa unidad (五塊多錢 = entre 5 y 6 dólares)."
        },
        {
            "id": "struct_l5_youyidian_grado",
            "libro": 1,
            "leccion": 5,
            "nombre": "I · Expresar un matiz leve desfavorable con 有一點 (yǒu yìdiǎn + Vs)",
            "formula": "S + 有一點 + Verbo de estado (Vs con connotación negativa)",
            "ejemplo_tradicional": "這碗牛肉麵有一點辣。 / 那支手機有一點貴。 / 他的房子有一點舊。",
            "ejemplo_pinyin": "Zhè wǎn niúròu miàn yǒu yìdiǎn là. / Nà zhī shǒujī yǒu yìdiǎn guì. / Tā de fángzi yǒu yìdiǎn jiù.",
            "ejemplo_espanol": "Este tazón de fideos con carne está un poco picante. / Ese celular está un poco caro. / Su casa está un poco vieja.",
            "notas": "La construcción 有一點 (yǒu yìdiǎn) + Vs expresa una valoración levemente negativa o queja moderada («está un poco...»). Reglas estrictas: 1) No posee forma negativa. 2) NO se combina con adjetivos o verbos de estado de connotación positiva (es correcto 這張照片有一點舊, pero es agramatical *他妹妹有一點漂亮)."
        },
        {
            "id": "struct_l5_de_evaluacion",
            "libro": 1,
            "leccion": 5,
            "nombre": "II.A · Marcador de complemento de grado o manera 得 (de): repetición verbal y topicalización",
            "formula": "1) S + V + O + V + 得 + Adv + Vs | 2) O (Tópico)，S + V + 得 + Adv + Vs",
            "ejemplo_tradicional": "他學中文學得不錯。 / 你做飯做得真好吃。 / 飯，他做得真好吃。 / 中文，你說得很好。",
            "ejemplo_pinyin": "Tā xué Zhōngwén xué de búcuò. / Nǐ zuò fàn zuò de zhēn hǎochī. / Fàn, tā zuò de zhēn hǎochī. / Zhōngwén, nǐ shuō de hěn hǎo.",
            "ejemplo_espanol": "Él aprende chino bastante bien. / Cocinas realmente rico. / La comida, él la prepara verdaderamente rica. / El chino, lo hablas muy bien.",
            "notas": "得 (de) se sitúa inmediatamente después del verbo para introducir un complemento que evalúa el modo o resultado de la acción (你做得很好, 這種手機賣得很好). Con verbos transitivos que llevan objeto existen dos estructuras: 1) Repetición del verbo (V + O + V + 得 + Complemento): 王伯母做越南菜做得很好 / 我的老師教中文教得很好. 2) Topicalización del objeto al inicio (O, S + V + 得 + Complemento), donde el verbo NO se repite: 這種甜點，他做得很好吃 / 這支手機賣得很便宜."
        },
        {
            "id": "struct_l5_de_zenmeyang",
            "libro": 1,
            "leccion": 5,
            "nombre": "II.B · Negación e interrogación del complemento de grado con 得 (de)",
            "formula": "Neg.: ... V + 得 + 不 + Vs | Preg.: ... V + 得 + 怎麼樣 / Vs + 嗎 / Vs + 不 + Vs？",
            "ejemplo_tradicional": "他做甜點做得不好。 / 越南菜，這家店做得不好吃。 / 他做飯做得怎麼樣？ / 中文，他說得好不好？",
            "ejemplo_pinyin": "Tā zuò tiándiǎn zuò de bù hǎo. / Yuènán cài, zhè jiā diàn zuò de bù hǎochī. / Tā zuò fàn zuò de zěnmeyàng? / Zhōngwén, tā shuō de hǎo bù hǎo?",
            "ejemplo_espanol": "Él no hace bien los postres. / Comida vietnamita, este local no la prepara rica. / ¿Qué tal cocina él? / El chino, ¿lo habla bien o no?",
            "notas": "1) Regla de negación: el marcador negativo 不 (bù) se coloca ÚNICAMENTE dentro del complemento evaluativo después de 得, jamás antes del verbo principal (王先生打網球打得不好 / 他的咖啡賣得不好). 2) Interrogación: se pregunta sobre el complemento después de 得 usando 怎麼樣 (他做飯做得怎麼樣？), 嗎 (他打籃球打得好嗎？) o A-not-A en el adjetivo (中文，他說得好不好？)."
        },
        {
            "id": "struct_l5_hui_habilidad",
            "libro": 1,
            "leccion": 5,
            "nombre": "III · Habilidades aprendidas con el verbo auxiliar 會 (huì, «saber hacer»)",
            "formula": "Afirm.: S + 會 + VP | Neg.: S + 不會 + VP | Preg.: S + 會不會 + VP？ / S + 會 + VP + 嗎？",
            "ejemplo_tradicional": "陳小姐會做飯。 / 我媽媽不會做甜點。 / 你會做甜點嗎？ / 你會不會說中文？",
            "ejemplo_pinyin": "Chén xiǎojiě huì zuòfàn. / Wǒ māma bú huì zuò tiándiǎn. / Nǐ huì zuò tiándiǎn ma? / Nǐ huì bú huì shuō Zhōngwén?",
            "ejemplo_espanol": "La Srta. Chen sabe cocinar. / Mi mamá no sabe preparar postres. / ¿Sabes hacer postres? / ¿Sabes o no hablar chino?",
            "notas": "El verbo auxiliar 會 (huì) expresa habilidades o destrezas adquiridas mediante aprendizaje, estudio o práctica (他哥哥會踢足球, 他們兄弟姊妹都會游泳). Se niega anteponiendo 不 → 不會 (他的媽媽不會做飯, 我的家人都不會打棒球) y forma preguntas con 嗎 (他弟弟會踢足球嗎？) o A-not-A sobre el auxiliar: 會不會 (你的姐姐會不會做飯？)."
        },
        {
            "id": "struct_l5_dao_lugar_laiqu",
            "libro": 1,
            "leccion": 5,
            "nombre": "IV · Marcador de destino 到 (dào): estructura con 來/去 y uso verbal en Taiwán",
            "formula": "Estándar: S + (不)到 + Destino + 來/去 | Preg.: 到不到 + Destino + 來/去？ | Taiwán: S + 到 + Destino",
            "ejemplo_tradicional": "他這個週末到臺灣來。 / 王先生明天不到臺北來。 / 你妹妹到不到臺灣來？ / 歡迎你到我家。",
            "ejemplo_pinyin": "Tā zhè ge zhōumò dào Táiwān lái. / Wáng xiānshēng míngtiān bú dào Táiběi lái. / Nǐ mèimei dào bú dào Táiwān lái? / Huānyíng nǐ dào wǒ jiā.",
            "ejemplo_espanol": "Él viene a Taiwán este fin de semana. / El Sr. Wang no vendrá a Taipéi mañana. / ¿Vendrá o no tu hermana menor a Taiwán? / Bienvenido a mi casa.",
            "notas": "1) Estructura estándar (到 + Destino + 來/去): 到 introduce el destino físico (明天我們可以到那家店去 / 明天到我家來吧！). 2) Negación e interrogación: 不 se coloca ANTES de 到 (他們不到那家餐廳去 / 他晚上去看電影，不到我家來) y la pregunta A-not-A es 到不到 (他們到不到我家來？). 3) Uso coloquial en Taiwán y el sur de China: 到 funciona frecuentemente como verbo principal («ir a / llegar a») sin añadir 來 ni 去 al final (這麼多家餐廳，我們要到哪一家？ / 他們明天晚上要到王老師家)."
        },
        {
            "id": "struct_l6_zai_locativo",
            "libro": 1,
            "leccion": 6,
            "nombre": "I · Marcador locativo 在 (zài, «estar en»): Tipos A, B, C y reglas de localizadores",
            "formula": "S + 在 (zài) + Ubicación (A: Lugar | B: Localizador | C: Referencia + (的) + Localizador)",
            "ejemplo_tradicional": "他們學校在花蓮。 / 他在外面。 / 咖啡店在宿舍的旁邊，不在裡面。 / 他在房子裡面。",
            "ejemplo_pinyin": "Tāmen xuéxiào zài Huālián. / Tā zài wàimiàn. / Kāfēidiàn zài sùshè de pángbiān, bú zài lǐmiàn. / Tā zài fángzi lǐmiàn.",
            "ejemplo_espanol": "Su escuela está en Hualien. / Él está afuera. / La cafetería está al lado del dormitorio, no adentro. / Él está dentro de la casa.",
            "notas": "Tres tipos de ubicación tras 在: A) Nombres propios geográficos o instituciones (我們學校在臺北, 我爸爸早上在學校). B) Localizadores absolutos (上/下/前/後/裡/外 + 面/邊, 旁邊, 附近: 圖書館在後面). C) Ubicación relativa respecto a un objeto (我在宿舍裡面, 游泳池在圖書館的後面). Reglas: 1) Sustantivos comunes físicos requieren localizador (他在房子裡面, nunca *他在房子). 2) Nombres geográficos nunca llevan 裡面 (他在臺灣, nunca *他在臺灣裡面). 3) Orden: 房子的前面 («delante de la casa») vs. 前面的房子 («la casa de enfrente»). 4) Contracciones fijas sin 的: 樓下, 地上; al omitir 的, 面 puede abreviarse (房子裡, 杯子上)."
        },
        {
            "id": "struct_l6_you_existencia",
            "libro": 1,
            "leccion": 6,
            "nombre": "II · Oraciones de existencia con 有 (yǒu, «haber») y contraste con 在 (zài)",
            "formula": "Afirm.: Ubicación + 有 + Sustantivo | Neg.: Ubicación + 沒有 + Sustantivo | Preg.: ... 有沒有 ...？",
            "ejemplo_tradicional": "山上有兩家很有名的咖啡店。 / 教室裡面沒有學生。 / 樓下有圖書館。 vs. 圖書館在樓下。",
            "ejemplo_pinyin": "Shānshàng yǒu liǎng jiā hěn yǒumíng de kāfēidiàn. / Jiàoshì lǐmiàn méi yǒu xuéshēng. / Lóuxià yǒu túshūguǎn. vs. Túshūguǎn zài lóuxià.",
            "ejemplo_espanol": "En la montaña hay dos cafeterías muy famosas. / Dentro del aula no hay alumnos. / Abajo hay una biblioteca vs. La biblioteca está abajo.",
            "notas": "Ubicación + 有 + Sustantivo expresa la existencia de algo o alguien (usualmente indefinido o información nueva) en un lugar (我家附近有圖書館, 樓下有一家商店). Se niega siempre con 沒有 (他家附近沒有游泳池, 那棟大樓的後面沒有餐廳) y pregunta con 嗎 (你家附近有海嗎？) o 有沒有 (學校後面有沒有好吃的牛肉麵店？). Contraste de perspectiva: 樓下有圖書館 (existencial: qué hay en ese lugar) vs. 圖書館在樓下 (locativa: dónde está una entidad ya conocida)."
        },
        {
            "id": "struct_l6_reduplicacion_v",
            "libro": 1,
            "leccion": 6,
            "nombre": "III · Suavizar la acción o petición mediante reduplicación verbal: V (一) V y V-sep AAB",
            "formula": "Verbo simple: V + (一) + V | Verbo separable (V-O): V + V + O (AAB)",
            "ejemplo_tradicional": "我想去看（一）看。 / 請教教我。 / 在家看看書、喝喝咖啡、上上網。 / 你可不可以教教我？",
            "ejemplo_pinyin": "Wǒ xiǎng qù kàn (yí) kàn. / Qǐng jiāo jiāo wǒ. / Zài jiā kàn kàn shū, hē hē kāfēi, shàng shàng wǎng. / Nǐ kě bù kěyǐ jiāo jiāo wǒ?",
            "ejemplo_espanol": "Quiero ir a echar un vistazo. / Por favor enséñame un poco. / En casa leo un poco, tomo algo de café y navego un rato en internet. / ¿Podrías enseñarme un poco?",
            "notas": "La reduplicación de verbos dinámicos (看, 吃, 喝, 想, 做, 打, 找, 買, 教, 幫) indica corta duración, poco esfuerzo («un rato / un poco») y suaviza peticiones o sugerencias (我想一想). En preguntas se usa con coletillas (請幫幫我，好不好？ / 請你教教我，可以嗎？) o auxiliares A-not-A (你要不要在家看看書？). Regla para verbos separables (V-O): solo se duplica la raíz verbal (AAB): 上網 → 上上網, 做飯 → 做做飯."
        },
        {
            "id": "struct_l6_bushi_asuncion",
            "libro": 1,
            "leccion": 6,
            "nombre": "IV · Negación de asunción o expectativa con 不是 (bú shì, «no es que...»)",
            "formula": "S + 不是 + (不 +) VP / Vs (refuta una presuposición previa)",
            "ejemplo_tradicional": "我覺得不是很貴。 / 他不是點大碗的牛肉麵。他點小碗的。 / 我不是不來，我週末來。",
            "ejemplo_pinyin": "Wǒ juéde bú shì hěn guì. / Tā bú shì diǎn dà wǎn de niúròumiàn. Tā diǎn xiǎo wǎn de. / Wǒ bú shì bù lái, wǒ zhōumò lái.",
            "ejemplo_espanol": "Opino que no es tan caro. / No es que haya pedido el tazón grande; pidió el pequeño. / No es que no vaya a venir; vendré el fin de semana.",
            "notas": "不是 (bú shì) refuta una afirmación previa, suposición o malentendido del interlocutor (餐廳不是在學校裡面，在學校外面 / 他們不是在樓下喝咖啡，他們在樓下買書). Combinado con otra negación (不是不...) atenúa la frase («no es que no...»: 我不是不喜歡吃牛肉麵，可是這家的牛肉麵太辣了). Contraste con 不: 他不要買包子 («no quiere comprar baozi») vs. 他不是要買包子，他要買臭豆腐 («no es que quiera comprar baozi [como creías], sino tofu apestoso»)."
        },
        {
            "id": "struct_l6_ubicacion_actividad",
            "libro": 1,
            "leccion": 6,
            "nombre": "V · Ubicación donde se desarrolla una actividad: S + (不) + [在 / 到 + Lugar] + VP",
            "formula": "Afirm.: S + [在 / 到 + Lugar] + V (+ O) | Neg.: S + 不 + [在 / 到 + Lugar] + V (+ O)",
            "ejemplo_tradicional": "我爸爸在家做飯。 / 他在家學中文。 / 他們今天不在家吃晚飯。 / 你們在哪裡打籃球？",
            "ejemplo_pinyin": "Wǒ bàba zài jiā zuòfàn. / Tā zài jiā xué Zhōngwén. / Tāmen jīntiān bú zài jiā chī wǎnfàn. / Nǐmen zài nǎlǐ dǎ lánqiú?",
            "ejemplo_espanol": "Mi papá cocina en casa. / Él estudia chino en casa. / Hoy ellos no cenan en casa. / ¿En dónde juegan baloncesto ustedes?",
            "notas": "1) Regla fundamental de orden sintáctico: el marco locativo introducido por 在 (en) o 到 (a/hacia) precede OBLIGATORIAMENTE al verbo de la acción (他和朋友到七樓的教室上網 / 我們很喜歡在這家餐廳吃牛肉麵; es agramatical colocarlo al final: *他學中文在家). 2) Regla de negación: 不 (bù/bú) se ubica SIEMPRE delante de la preposición 在 o 到, jamás delante del verbo principal (他現在不在宿舍看書 / 他不在家上網)."
        },
        {
            "id": "struct_shangke",
            "nombre": "Tomar / llevar una clase (上...課)",
            "formula": "S + 上 + [Materia] (課)",
            "ejemplo_tradicional": "我上書法課",
            "ejemplo_pinyin": "wǒ shàng shūfǎkè",
            "ejemplo_espanol": "Tomo la clase de caligrafía",
            "notas": "上 (shàng) actúa como verbo para indicar asistir o cursar una materia. Puede usarse con el nombre completo de la asignatura (上書法課) o de forma general: 上課 (entrar a clase / tener clase)."
        },
        {
            "id": "struct_wenwenti",
            "nombre": "Hacer una pregunta (我要問問題)",
            "formula": "S + 要 + 問問題",
            "ejemplo_tradicional": "老師，我要問問題",
            "ejemplo_pinyin": "lǎoshī, wǒ yào wèn wèntí",
            "ejemplo_espanol": "Profesor/a, quiero hacer una pregunta",
            "notas": "問 (wèn) es el verbo preguntar y 問題 (wèntí) es el sustantivo pregunta o problema. En chino se utiliza el objeto cognado 'preguntar una pregunta' (問問題)."
        },
        {
            "id": "struct_haolema",
            "nombre": "Preguntar si está listo / completado (好了嗎？)",
            "formula": "(S +) 好了嗎？",
            "ejemplo_tradicional": "你們好了嗎？",
            "ejemplo_pinyin": "nǐmen hǎo le ma?",
            "ejemplo_espanol": "¿Están listos ustedes? / ¿Ya está listo?",
            "notas": "好 funciona como complemento de resultado para indicar que una preparación o acción ha finalizado con éxito. Se responde afirmativamente con 好了 (¡listo!) o con 還沒 (todavía no)."
        },
        {
            "id": "struct_zaishuoyici",
            "nombre": "Pedir repetición (請再說一次)",
            "formula": "請 + 再 + V + 一次",
            "ejemplo_tradicional": "請再說一次",
            "ejemplo_pinyin": "qǐng zài shuō yí cì",
            "ejemplo_espanol": "Por favor repítalo una vez más",
            "notas": "再 (zài) señala la repetición de una acción hacia el futuro ('otra vez'). 一次 (yí cì) significa 'una vez'."
        },
        {
            "id": "struct_xiagelibaijian",
            "nombre": "Despedida con marco temporal (下個禮拜見)",
            "formula": "[Tiempo] + 見",
            "ejemplo_tradicional": "下個禮拜見",
            "ejemplo_pinyin": "xià ge lǐbài jiàn",
            "ejemplo_espanol": "Nos vemos la próxima semana",
            "notas": "禮拜 (lǐbài) se usa coloquialmente en Taiwán como sinónimo exacto de 星期 (xīngqī, semana). 見 significa verse o encontrarse."
        },
        {
            "id": "struct_mingtianjian",
            "nombre": "Despedida para el día siguiente (明天見)",
            "formula": "明天 + 見",
            "ejemplo_tradicional": "明天見",
            "ejemplo_pinyin": "míngtiān jiàn",
            "ejemplo_espanol": "Nos vemos mañana",
            "notas": "Fórmula fija de despedida cotidiana en chino que especifica cuándo se volverán a encontrar."
        },
        {
            "id": "struct_fecha_minguo",
            "nombre": "Fecha en calendario republicano de Taiwán (民國紀年)",
            "formula": "民國 + [Año] + 年 + [Mes] + 月 + [Día] + 日 (號)",
            "ejemplo_tradicional": "今天是民國115年9月27日",
            "ejemplo_pinyin": "jīntiān shì Mínguó yībǎi yīshíwǔ nián jiǔ yuè èrshíqī rì",
            "ejemplo_espanol": "Hoy es 27 de septiembre del año 115 de la República de China",
            "notas": "El calendario de la República de China (Minguo) comienza en 1912 (año 1). Año Minguo = Año gregoriano - 1911 (ej: 2026 - 1911 = 115). En el habla cotidiana oral suele preferirse 號 (hào) en vez de 日 (rì)."
        },
        {
            "id": "struct_fecha_estandar",
            "nombre": "Fecha estándar gregoriana (Año-Mes-Día)",
            "formula": "[Año] + 年 + [Mes] + 月 + [Día] + 日 (號)",
            "ejemplo_tradicional": "今天是2026年9月27日",
            "ejemplo_pinyin": "jīntiān shì èrlíng'èrliù nián jiǔ yuè èrshíqī rì",
            "ejemplo_espanol": "Hoy es 27 de septiembre de 2026",
            "notas": "El orden temporal en chino va siempre de mayor a menor: 年 (año) → 月 (mes) → 日/號 (día). Los años se leen dígito por dígito."
        },
        {
            "id": "struct_shenmeshihou",
            "nombre": "Preguntar el momento con 什麼時候 (¿Cuándo?)",
            "formula": "S + 什麼時候 + V (+ O)？",
            "ejemplo_tradicional": "你什麼時候下課？",
            "ejemplo_pinyin": "nǐ shénme shíhòu xiàkè?",
            "ejemplo_espanol": "¿Cuándo sales de clase?",
            "notas": "En la gramática china, la pregunta de tiempo 什麼時候 se coloca siempre ANTES del verbo, nunca al final de la oración."
        },
        {
            "id": "struct_zenmequ_do",
            "nombre": "Preguntar medio de transporte y propósito (怎麼去...做...)",
            "formula": "S + 怎麼 + 去 + [Lugar] + V (+ O)？",
            "ejemplo_tradicional": "你怎麼去學校上課？",
            "ejemplo_pinyin": "nǐ zěnme qù xuéxiào shàngkè?",
            "ejemplo_espanol": "¿Cómo vas a la escuela a tomar clases?",
            "notas": "怎麼 (zěnme) interroga el modo o medio de transporte. Va antes de 去 (qù - ir), y el verbo de propósito (上課) se ubica al final."
        },
        {
            "id": "struct_zenmequ_place",
            "nombre": "Preguntar cómo llegar a un lugar (怎麼去...)",
            "formula": "S + 怎麼 + 去 + [Lugar]？",
            "ejemplo_tradicional": "請問，怎麼去教室？",
            "ejemplo_pinyin": "qǐngwèn, zěnme qù jiàoshì?",
            "ejemplo_espanol": "Disculpe, ¿cómo se va al salón de clases?",
            "notas": "Patrón esencial para solicitar direcciones y rutas hacia un punto específico de destino."
        },
        {
            "id": "struct_frecuencia_ci",
            "nombre": "Frecuencia temporal de acciones (Período + V + No. + 次)",
            "formula": "S + [Período] + V + [Número] + 次",
            "ejemplo_tradicional": "我一天喝三次茶",
            "ejemplo_pinyin": "wǒ yì tiān hē sān cì chá",
            "ejemplo_espanol": "Tomo té tres veces al día",
            "notas": "次 (cì) actúa como clasificador verbal de veces/repeticiones. El marco de tiempo (一天 = un día) antecede al verbo, y el complemento cuantitativo verbal ([No.] 次) le sigue."
        },
        {
            "id": "struct_chibaolema",
            "nombre": "Saludo tradicional sobre comida (吃飽了嗎？)",
            "formula": "(你 +) 吃飽了嗎？",
            "ejemplo_tradicional": "你吃飽了嗎？",
            "ejemplo_pinyin": "nǐ chī bǎo le ma?",
            "ejemplo_espanol": "¿Ya comiste? / ¿Quedaste satisfecho?",
            "notas": "飽 (bǎo) expresa estar saciado. En la cultura tradicional taiwanesa y china, preguntar si alguien comió o quedó satisfecho es un saludo afectuoso de cortesía y cercanía."
        },
        {
            "id": "struct_nichilema",
            "nombre": "Saludo cotidiano de comida (你吃了嗎？)",
            "formula": "你 + 吃了嗎？",
            "ejemplo_tradicional": "你吃了嗎？",
            "ejemplo_pinyin": "nǐ chī le ma?",
            "ejemplo_espanol": "¿Ya comiste?",
            "notas": "Fórmula coloquial común que funciona de modo similar a '¿qué tal?' o '¿cómo estás?' en momentos cercanos al almuerzo o a la cena."
        },
        {
            "id": "struct_l7_tiempo_lugar_evento",
            "libro": 1,
            "leccion": 7,
            "nombre": "I · Tiempo y lugar de los eventos: Tiempo + Lugar + Evento (VP)",
            "formula": "Afirm.: S + Tiempo + Lugar + VP (o Tiempo + S + Lugar + VP) | Neg.: S + Tiempo + 不 + [在 / 到 / 去 / 來 + Lugar] + VP",
            "ejemplo_tradicional": "他和他朋友下午在教室寫書法。 / 我昨天晚上到我家附近的咖啡店喝咖啡。 / 我們這個週末去圖書館看書。 / 我晚上不在家吃飯。",
            "ejemplo_pinyin": "Tā hàn tā péngyǒu xiàwǔ zài jiàoshì xiě shūfǎ. / Wǒ zuótiān wǎnshàng dào wǒ jiā fùjìn de kāfēidiàn hē kāfēi. / Wǒmen zhège zhōumò qù túshūguǎn kànshū. / Wǒ wǎnshàng bú zài jiā chīfàn.",
            "ejemplo_espanol": "Él y su amigo escriben caligrafía en el aula por la tarde. / Ayer por la noche fui a la cafetería cerca de mi casa a tomar café. / Nosotros vamos a la biblioteca a leer este fin de semana. / No ceno en casa por la noche.",
            "notas": "1) Función y Orden: El tiempo y el lugar de los eventos se especifican siguiendo siempre la secuencia Tiempo + Lugar + Evento (VP). El sujeto puede ubicarse delante o detrás del Tiempo (你們明天早上十一點到我家來吃牛肉麵). El tiempo jamás va al final (*我不在家吃飯晚上). 2) Negación: El marcador negativo 不 (bù) aparece ANTES de los elementos de lugar: 我晚上不在家吃飯 / 他和他哥哥最近都不來學校上課 / 他們這個週末不去山上看看風景. 3) Preguntas: 你下午要不要來學校打籃球？ / 你們現在在我家附近的商店買手機嗎？ / 你朋友晚上幾點去KTV唱歌？ / 他們什麼時候到花蓮看籃球比賽？ / 你和你妹妹明天早上要去哪裡看電影？ 4) Uso en Taiwán: La secuencia 去/來 + Lugar + VP es intercambiable con 到 + Lugar + 去/來 + VP (我們晚上去KTV唱歌 = 我們晚上到KTV去唱歌, siendo la primera más común en Taiwán)."
        },
        {
            "id": "struct_l7_cong_dao",
            "libro": 1,
            "leccion": 7,
            "nombre": "II · 從 (cóng)... 到 (dào)... (de A a B: distancia espacial o duración temporal)",
            "formula": "Afirm.: S + 從 + A + 到 + B + VP | Neg.: S + 不是 + 從 A 到 B + VP (o 從 A 到 B + 都沒/不 + VP)",
            "ejemplo_tradicional": "我從早上十點二十分到下午一點十分有中文課。 / 從我家到那個游泳池有一點遠。 / 我從我朋友家到這個地方來。 / 我們的書法課不是從九點到十一點。",
            "ejemplo_pinyin": "Wǒ cóng zǎoshàng shí diǎn èrshí fēn dào xiàwǔ yì diǎn shí fēn yǒu Zhōngwén kè. / Cóng wǒ jiā dào nàge yóuyǒngchí yǒu yìdiǎn yuǎn. / Wǒ cóng wǒ péngyǒu jiā dào zhège dìfāng lái. / Wǒmen de shūfǎ kè bú shì cóng jiǔ diǎn dào shíyī diǎn.",
            "ejemplo_espanol": "Tengo clase de chino desde las 10:20 a.m. hasta la 1:10 p.m. / Desde mi casa hasta esa piscina está un poco lejos. / Vengo a este lugar desde la casa de mi amigo. / Nuestra clase de caligrafía no es de nueve a once.",
            "notas": "1) Función: Indica la distancia espacial «desde... hasta...» entre dos lugares (他從圖書館到那家餐廳去吃飯) o la duración temporal «desde... hasta...» de un evento (我今天從早上到晚上都有空，歡迎你們來我家). A y B pueden referirse a tiempos o lugares, pero NUNCA a personas. 2) Negación: 我們的書法課不是從九點到十一點 / 陳先生的媽媽昨天不是從早上到晚上都很忙 / 我今天從早上到晚上都沒有空，可是明天可以 / 從這棟大樓到那家KTV不遠 / 我不想從學校到那裡去，想從我家去. 3) Tres patrones de pregunta: (嗎) 你們老師後天從早上到下午都有空嗎？ | (A-no-A) 請問從圖書館到你們宿舍遠不遠？ | (還是) 他們想從宿舍還是圖書館到教室去上課？"
        },
        {
            "id": "struct_l7_zai_progresivo",
            "libro": 1,
            "leccion": 7,
            "nombre": "III · Verbo de aspecto progresivo 在 (zài, «estar haciendo»)",
            "formula": "Afirm.: S + 在 + V (+ O) | Neg.: S + 不是 + 在 + V (+ O) | Preg.: S + 在 + V (+ O) + 嗎？ / S + 在 + V + 什麼？",
            "ejemplo_tradicional": "他不是在看書，他在看籃球比賽。 / 我不是在照相，我的手機不能照相。 / 你們在喝什麼？ / 他們老師在上課嗎？ / 他們在打籃球嗎？",
            "ejemplo_pinyin": "Tā bú shì zài kànshū, tā zài kàn lánqiú bǐsài. / Wǒ bú shì zài zhàoxiàng, wǒ de shǒujī bù néng zhàoxiàng. / Nǐmen zài hē shénme? / Tāmen lǎoshī zài shàngkè ma? / Tāmen zài dǎ lánqiú ma?",
            "ejemplo_espanol": "Él no está leyendo un libro, está viendo un partido de baloncesto. / No estoy tomando fotos, mi teléfono no puede tomar fotos. / ¿Qué están bebiendo? / ¿Su profesor está en clase? / ¿Ellos están jugando baloncesto?",
            "notas": "1) Función: El verbo de aspecto progresivo 在 (zài) precede a un verbo de acción para indicar que la actividad está en curso en ese momento. 2) Negación: La forma negativa 不是 (búshì) + 在 + V (他不是在看書 / 我不是在照相) es mucho más común que usar solo 不. 3) Restricción de uso: Solo los verbos de acción dinámica pueden usarse con la estructura progresiva 在; los verbos de estado (Vs) NO pueden ir con 在 (es incorrecto decir *手機在貴)."
        },
        {
            "id": "struct_l7_mei_dou",
            "libro": 1,
            "leccion": 7,
            "nombre": "IV · Determinante 每 (měi, «cada / todos») con el adverbio 都 (dōu)",
            "formula": "Afirm.: 每 + (一 +) M + (N +) 都 + VP | Neg. total: 每 + M + N + 都 + 不/沒 + VP | Neg. parcial: 不是 + 每 + M + N + 都 + VP",
            "ejemplo_tradicional": "他妹妹每天都有空。 / 他朋友每個週末都去學校附近的游泳池游泳。 / 他每天都不忙。 / 他朋友不是每天都去看電影。",
            "ejemplo_pinyin": "Tā mèimei měi tiān dōu yǒu kòng. / Tā péngyǒu měi ge zhōumò dōu qù xuéxiào fùjìn de yóuyǒngchí yóuyǒng. / Tā měi tiān dōu bù máng. / Tā péngyǒu bú shì měi tiān dōu qù kàn diànyǐng.",
            "ejemplo_espanol": "Su hermana menor tiene tiempo libre todos los días. / Su amigo va a nadar a la piscina cerca de la escuela cada fin de semana. / Él no está ocupado ningún día. / No es el caso que su amigo vaya a ver una película todos los días.",
            "notas": "1) Estructura: Las oraciones con 每 («cada uno / todos») casi siempre incluyen el adverbio 都 (dōu, «todos») para reforzar el sentido de «sin excepción»: 每一棟大樓都可以上網 / 他家人，每個人都會做甜點. A menudo se omite 一: 每天 = 每一天, 每個 = 每一個. 2) Dos tipos de negación: (a) Negación total («ninguno»): 不 o 沒 aparece DESPUÉS de 都 y antes del verbo (他每天都不忙 / 我媽媽每個週末都沒空 / 這家商店，每支手機都不便宜). (b) Negación parcial («no es el caso que todos...»): 不是 se coloca ANTES de 每 y de 都 (他朋友不是每天都去看電影 / 我們不是每天都有書法課 / 他的兄弟姐妹不是每個人都喜歡打球). 3) Preguntas: 他每個週末都去哪裡運動？ / 你爸爸每天都在家吃晚飯嗎？ / 他的照片，每張都很好看嗎？"
        },
        {
            "id": "struct_l7_keyi_permiso",
            "libro": 1,
            "leccion": 7,
            "nombre": "V · Verbo auxiliar 可以 (kěyǐ) para expresar permiso",
            "formula": "Afirm.: S + 可以 + VP | Prohibición: S + 不可以 + VP | Preg.: S + 可以不可以 (o 可不可以) + VP？ / ...，可以嗎？",
            "ejemplo_tradicional": "我媽媽說，你們可以來我家打籃球。 / 你不可以在圖書館裡面吃東西。 / 我可以不可以去看你們的籃球比賽？ / 這是你的書嗎？我可以看看嗎？",
            "ejemplo_pinyin": "Wǒ māma shuō, nǐmen kěyǐ lái wǒ jiā dǎ lánqiú. / Nǐ bù kěyǐ zài túshūguǎn lǐmiàn chī dōngxi. / Wǒ kěyǐ bù kěyǐ qù kàn nǐmen de lánqiú bǐsài? / Zhè shì nǐ de shū ma? Wǒ kěyǐ kànkàn ma?",
            "ejemplo_espanol": "Mi mamá dice que ustedes pueden venir a mi casa a jugar baloncesto. / No puedes comer dentro de la biblioteca. / ¿Puedo ir a ver su partido de baloncesto? / ¿Es este tu libro? ¿Puedo echarle un vistazo?",
            "notas": "1) Función: 可以 es un verbo auxiliar que precede al verbo principal para otorgar o pedir permiso (爸爸說，我可以買這支手機 / 我叫林先生，你可以叫我小林; contraste con L3 y L5 donde indica posibilidad). 2) Negación (Prohibición): 不可以 (bù kěyǐ) SOLO puede usarse para indicar falta de permiso o prohibición, nunca falta de posibilidad (媽媽說，我不可以買這支手機 / 先生，對不起，你不可以在這裡照相 / 你不可以說老闆不好). 3) Preguntas y respuestas cortas: Las formas A-no-A 可不可以 o 可以不可以 pueden indicar tanto permiso (我可以不可以買一支新手機？) como posibilidad (你可不可以明天來？). También se pregunta con 可以嗎？ (我想吃你的包子，可以嗎？ — 可以啊) y se responde bastando decir 可以 o 沒問題."
        },
        {
            "id": "struct_l8_gen_compania",
            "libro": 1,
            "leccion": 8,
            "nombre": "I · Compañía con la preposición 跟 (gēn, «con»)",
            "formula": "Afirm.: S + 跟 + Persona + (一起 +) VP | Neg.: S + 不 + 跟 + Persona + (一起 +) VP | Preg.: ... 跟誰 ...？ / ... 跟不跟 ...？",
            "ejemplo_tradicional": "我常跟哥哥去看棒球比賽。 / 我跟朋友在餐廳吃飯。 / 我週末要跟同學去參觀故宮。 / 我今天不跟同學去上書法課。",
            "ejemplo_pinyin": "Wǒ cháng gēn gēge qù kàn bàngqiú bǐsài. / Wǒ gēn péngyǒu zài cāntīng chīfàn. / Wǒ zhōumò yào gēn tóngxué qù cānguān Gùgōng. / Wǒ jīntiān bù gēn tóngxué qù shàng shūfǎ kè.",
            "ejemplo_espanol": "A menudo voy con mi hermano mayor a ver partidos de béisbol. / Como con mis amigos en el restaurante. / Voy a visitar el Museo del Palacio con mis compañeros de clase este fin de semana. / Hoy no voy a la clase de caligrafía con mis compañeros de clase.",
            "notas": "1) Función y Estructura: La preposición 跟 (gēn) introduce a la persona con la que uno hace algo y aparece ANTES del sintagma verbal (VP). El adverbio 一起 (yìqǐ) se asocia comúnmente con 跟 y se coloca delante del verbo principal. 2) Negación: El marcador de negación 不 (bù) se coloca ANTES de 跟: 我今天不跟同學去上書法課 / 他不跟我一起去KTV唱歌 / 妹妹不跟我去吃越南菜. 3) Preguntas: 你要跟他去日本嗎？ / 你常跟誰去看電影？ / 你想跟我去打網球嗎？ / 你跟不跟我去圖書館看書？"
        },
        {
            "id": "struct_l8_zenme_como",
            "libro": 1,
            "leccion": 8,
            "nombre": "II · Preguntando «¿Cómo?» con el adverbio interrogativo 怎麼 (zěnme)",
            "formula": "S + 怎麼 + V (+ O)？ (Contraste: S + 怎麼樣？)",
            "ejemplo_tradicional": "你們怎麼去？ / 這個菜怎麼做？ / 這個歌怎麼唱？ / 這支新手機怎麼上網？",
            "ejemplo_pinyin": "Nǐmen zěnme qù? / Zhège cài zěnme zuò? / Zhège gē zěnme chàng? / Zhè zhī xīn shǒujī zěnme shàngwǎng?",
            "ejemplo_espanol": "¿Cómo van (ustedes)? / ¿Cómo se hace este plato? / ¿Cómo se canta esta canción? / ¿Cómo se conecta a internet este nuevo teléfono móvil?",
            "notas": "1) Función: 怎麼 (zěnme, «¿cómo?») es un adverbio interrogativo que se coloca directamente antes del verbo para preguntar cómo o por qué medio se realiza una acción. 2) Contraste clave entre 怎麼 y 怎麼樣: 怎麼 es un adverbio que modifica a un verbo de acción (這個菜怎麼做？ = ¿Cómo se prepara este plato?), mientras que 怎麼樣 es un verbo de estado que funciona como predicado (這個菜怎麼樣？ = ¿Qué tal está este plato? / ¿Qué opinas de este plato?)."
        },
        {
            "id": "struct_l8_bijiao_comparacion",
            "libro": 1,
            "leccion": 8,
            "nombre": "III · Comparación implícita con el adverbio 比較 (bǐjiào, «comparativamente más»)",
            "formula": "Afirm.: S + 比較 + Vs / Vaux + VP | Neg.: S + 比較 + 不 / 沒(有) + Vs / V | Preg.: S + 比較 + Vs / Vaux + VP + 嗎？",
            "ejemplo_tradicional": "今天比較熱。 / 越南餐廳很遠。坐捷運比較快。 / 我們家，姐姐比較會做飯。 / 昨天比較不熱。 / 他比較不喜歡游泳。",
            "ejemplo_pinyin": "Jīntiān bǐjiào rè. / Yuènán cāntīng hěn yuǎn. Zuò jiéyùn bǐjiào kuài. / Wǒmen jiā, jiějie bǐjiào huì zuòfàn. / Zuótiān bǐjiào bú rè. / Tā bǐjiào bù xǐhuān yóuyǒng.",
            "ejemplo_espanol": "Hoy hace (comparativamente) más calor. / El restaurante vietnamita está muy lejos. Tomar el MRT es más rápido. / En nuestra familia, mi hermana mayor cocina mejor. / Ayer no hizo tanto calor. / A él no le gusta tanto nadar.",
            "notas": "1) Función: El adverbio 比較 transmite una comparación implícita basada en el contexto. 2) Regla de negación: Los adverbios no toman la negación directamente; la negación 不 o 沒(有) va DESPUÉS de 比較, junto al verbo principal: 昨天比較不熱 / 他比較不喜歡游泳 / 我最近比較沒有空. 3) Preguntas: 咖啡和茶，你比較喜歡喝咖啡嗎？ / 你和哥哥，你比較會打棒球嗎？ / 他比較想去看美國電影還是日本電影？ 4) Uso en Taiwán: En China continental 比較 puede significar «bastante» sin comparar (他的法文說得比較好), pero en Taiwán 比較 siempre indica una comparación (哥哥和我，我比較高)."
        },
        {
            "id": "struct_l8_you_you",
            "libro": 1,
            "leccion": 8,
            "nombre": "IV · Patrón correlativo 又 (yòu)... 又 (yòu)... («tanto A como B»)",
            "formula": "Afirm.: S + 又 + Vs₁ / VP₁ + 又 + Vs₂ / VP₂ | Neg.: S + 又不 + Vs₁ / VP₁ + 又不 + Vs₂ / VP₂",
            "ejemplo_tradicional": "這家餐廳的菜，又便宜又好吃，所以我們常來吃。 / 坐高鐵又快又舒服，可是有一點貴。 / 老闆今天做的臭豆腐，又不臭又不辣。 / 我的舊手機又不能照相又不能上網。",
            "ejemplo_pinyin": "Zhè jiā cāntīng de cài, yòu piányí yòu hǎochī, suǒyǐ wǒmen cháng lái chī. / Zuò gāotiě yòu kuài yòu shūfú, kěshì yǒu yìdiǎn guì. / Lǎobǎn jīntiān zuò de chòudòufu, yòu bú chòu yòu bú là. / Wǒ de jiù shǒujī yòu bù néng zhàoxiàng yòu bù néng shàngwǎng.",
            "ejemplo_espanol": "La comida de este restaurante es a la vez barata y deliciosa, por eso venimos a comer a menudo. / Tomar el tren de alta velocidad es rápido y cómodo, pero un poco caro. / El tofu apestoso que hizo el jefe hoy no apesta y no es picante. / Mi teléfono viejo no puede tomar fotos y no puede conectarse a internet.",
            "notas": "1) Función: Se usa para indicar dos cualidades, situaciones o comportamientos simultáneos que son ciertos sobre la persona o cosa de la que se habla (我又想喝茶又想喝咖啡，但是這裡沒有便利商店). 2) Regla de negación: El marcador de negación 不 (bù) aparece DESPUÉS del primer 又 y del segundo 又, formando 又不... 又不... («ni A ni B»): 老闆今天做的臭豆腐，又不臭又不辣。我覺得不好吃 / 我的舊手機又不能照相又不能上網。我想買新的."
        },
        {
            "id": "struct_l8_bi_comparacion",
            "libro": 1,
            "leccion": 8,
            "nombre": "V · Comparación explícita con la preposición 比 (bǐ, «más... que»)",
            "formula": "Afirm.: A + 比 + B + Vs | Neg.: A + 不比 (o 不是比) + B + Vs | Preg.: A + 比 + B + Vs + 嗎？",
            "ejemplo_tradicional": "山上的風景比這裡漂亮。 / 我們學校比他們學校遠。 / 坐捷運比坐火車快。 / 在家上網不比在學校快。 / 坐公車不是比坐計程車快。",
            "ejemplo_pinyin": "Shānshàng de fēngjǐng bǐ zhèlǐ piàoliàng. / Wǒmen xuéxiào bǐ tāmen xuéxiào yuǎn. / Zuò jiéyùn bǐ zuò huǒchē kuài. / Zài jiā shàngwǎng bù bǐ zài xuéxiào kuài. / Zuò gōngchē bú shì bǐ zuò jìchéngchē kuài.",
            "ejemplo_espanol": "El paisaje en la montaña es más hermoso que aquí. / Nuestra escuela está más lejos que su escuela. / Tomar el MRT es más rápido que tomar el tren. / Navegar por internet en casa no es más rápido que en la escuela. / Tomar el autobús no es más rápido que tomar un taxi.",
            "notas": "1) Función: La preposición 比 indica una comparación explícita entre dos elementos (A 比 B Vs). 2) Negación: Puede ser negado por 不比 o 不是比 (在家上網不比在學校快 / 我的車不比他的車貴 / 坐公車不是比坐計程車快). 3) Preguntas: 他們學校比你們學校遠嗎？ / 這種手機比那種貴嗎？ 4) Prohibición de adverbios de grado: En el patrón con 比, los adverbios de grado como 很 (hěn), 真 (zhēn) y 非常 (fēicháng) NO pueden aparecer antes del verbo de estado Vs (es incorrecto decir *我的手機比他的很貴 o *坐高鐵比坐火車非常快)."
        },
        {
            "id": "struct_l9_time_when_vs_duration",
            "libro": 1,
            "leccion": 9,
            "nombre": "I · Punto en el tiempo (Time-When) vs. Duración de tiempo (Time-Duration)",
            "formula": "Time-When (cuándo ocurre: antes del V) vs. Time-Duration (cuánto dura: después del V)",
            "ejemplo_tradicional": "去年、今年、明年 / 上個月、這個月、下個月 / 上個星期、這個星期、下個星期 / 一年、一個月、一個星期、一天、一個鐘頭",
            "ejemplo_pinyin": "qùnián, jīnnián, míngnián / shàng ge yuè, zhè ge yuè, xià ge yuè / shàng ge xīngqí, zhè ge xīngqí, xià ge xīngqí / yì nián, yí ge yuè, yí ge xīngqí, yì tiān, yí ge zhōngtóu",
            "ejemplo_espanol": "el año pasado, este año, el próximo año / el mes pasado, este mes, el próximo mes / la semana pasada, esta semana, la próxima semana / un año, un mes, una semana, un día, una hora",
            "notas": "1) Función: Las expresiones Time-When indican CUÁNDO ocurre una acción (un punto en el tiempo, ej. 6:30 de esta mañana) y van antes del verbo. Las expresiones Time-Duration indican un lapso o duración de tiempo (ej. 2 horas) y van después del verbo. 2) Expresiones Time-When (Pasado | Presente | Futuro): • Año (年 nián): 去年 | 今年 | 明年. • Mes (月 yuè): 上個月 | 這個月 | 下個月. • Semana (星期 xīngqí / 禮拜 lǐbài): 上個星期／禮拜 | 這個星期／禮拜 | 下個星期／禮拜. • Día (天 tiān): 昨天 | 今天 | 明天. 3) Contraste Time-When vs. Time-Duration: • Año: 2013年、2014年、2015年… vs. 一年、兩年、三年… / 半年、一年半. • Mes: 一月、二月、三月… vs. 一個月、兩個月、三個月… / 半個月、一個半月. • Semana: 星期一、星期二… / 星期日／天 vs. 一個星期、兩個星期… • Día (日 rì / 號 hào): 1日（號）、2日、3日… vs. 一天、兩天、三天… / 半天、一天半. • Hora: 一點（鐘）、兩點（鐘）… / 六點半 vs. 一個鐘頭、兩個鐘頭… / 半個鐘頭、六個半鐘頭."
        },
        {
            "id": "struct_l9_time_duration_period",
            "libro": 1,
            "leccion": 9,
            "nombre": "II · Duración temporal («por un período de tiempo»): S + V + Duración",
            "formula": "1) S + V + Duración | 2) S + V + O + V + Duración | 3) S + Duración + 不/沒 + VP | 4) V-sep: V₁ + Duración + (的) + O₂",
            "ejemplo_tradicional": "我去花蓮玩一個星期。 / 這個電影很有意思，可是要看三個鐘頭。 / 中文，我想學一年半。 / 他打算教中文教一年。 / 他太忙了，所以他兩天不能來上課。 / 我每星期上五天的課。",
            "ejemplo_pinyin": "Wǒ qù Huālián wán yí ge xīngqí. / Zhège diànyǐng hěn yǒu yìsi, kěshì yào kàn sān ge zhōngtóu. / Zhōngwén, wǒ xiǎng xué yì nián bàn. / Tā dǎsuàn jiāo Zhōngwén jiāo yì nián. / Tā tài máng le, suǒyǐ tā liǎng tiān bù néng lái shàngkè. / Wǒ měi xīngqí shàng wǔ tiān de kè.",
            "ejemplo_espanol": "Voy a Hualien a divertirme por una semana. / Esta película es muy interesante, pero toma tres horas verla. / Chino, quiero estudiarlo por un año y medio. / Él planea enseñar chino por un año. / Él está demasiado ocupado, así que no puede venir a clase por dos días. / Tomo cinco días de clases cada semana.",
            "notas": "Función: Indica cuánto tiempo dura una acción. Cuatro estructuras esenciales: 1) Sin objeto tras el verbo (S + V + Duración): 我去日本旅行一個多星期 / 這麼多甜點，我們要吃一個星期 / 我想坐高鐵去臺南玩兩天 / 中文課，我們學校要上四年. 2) Si el verbo tiene objeto detrás, DEBE repetirse el verbo (S + V + O + V + Duración): 他打算教中文教一年 / 我每個星期學書法學兩天 / 今年我想在臺灣學中文學九個月. 3) En oraciones negativas, la duración se coloca DELANTE de la negación (S + Duración + 不/沒 + VP): 他太忙了，所以他兩天不能來上課 / 這裡沒有網路，所以我兩個星期不能上網 / 她要回美國，所以一個月不能上課. 4) Con verbos separables (V-sep), la duración se inserta en medio del verbo separable, con o sin 的: 我每星期上五天的課 / 學校下個月放三天的假 / 我們打算明天去KTV唱三個鐘頭的歌 / 你決定在臺灣學多久的中文？"
        },
        {
            "id": "struct_l9_de_shihou",
            "libro": 1,
            "leccion": 9,
            "nombre": "III · Cláusula temporal con …的時候 (de shíhòu, «cuando...»)",
            "formula": "[Evento / Situación] + 的時候，S + VP",
            "ejemplo_tradicional": "在山上看風景的時候，我覺得很舒服。 / 放假的時候，我喜歡去逛夜市。 / 你有空的時候，請到我家來玩。",
            "ejemplo_pinyin": "Zài shānshàng kàn fēngjǐng de shíhòu, wǒ juéde hěn shūfú. / Fàngjià de shíhòu, wǒ xǐhuān qù guàng yèshì. / Nǐ yǒu kòng de shíhòu, qǐng dào wǒ jiā lái wán.",
            "ejemplo_espanol": "Cuando veo el paisaje en la montaña, me siento muy cómodo. / Cuando estoy de vacaciones, me gusta ir a pasear al mercado nocturno. / Cuando tengas tiempo libre, por favor ven a mi casa a divertirte.",
            "notas": "Función: El patrón «…的時候…» indica el momento o circunstancia temporal en que un evento ocurre, ocurrió u ocurrirá («cuando... / al momento de...»). La oración o sintagma verbal se coloca antes de 的時候 actuando como modificador temporal al inicio de la oración."
        },
        {
            "id": "struct_l9_youshihou_youshihou",
            "libro": 1,
            "leccion": 9,
            "nombre": "IV · Alternancia con 有時候…，有時候… (yǒu shíhòu, «a veces..., y a veces...»)",
            "formula": "(Marco temporal / Lugar，) S + 有時候 + VP₁，有時候 + VP₂",
            "ejemplo_tradicional": "我有時候吃中國菜，有時候吃越南菜。 / 在圖書館的時候，我有時候看書，有時候上網。 / 放假的時候，我有時候在家寫功課，有時候出去玩。",
            "ejemplo_pinyin": "Wǒ yǒu shíhòu chī Zhōngguó cài, yǒu shíhòu chī Yuènán cài. / Zài túshūguǎn de shíhòu, wǒ yǒu shíhòu kànshū, yǒu shíhòu shàngwǎng. / Fàngjià de shíhòu, wǒ yǒu shíhòu zài jiā xiě gōngkè, yǒu shíhòu chūqù wán.",
            "ejemplo_espanol": "A veces como comida china y a veces como comida vietnamita. / Cuando estoy en la biblioteca, a veces leo libros y a veces navego en internet. / Cuando estoy de vacaciones, a veces hago la tarea en casa y a veces salgo a divertirme.",
            "notas": "Función: El patrón correlativo «有時候…，有時候…» presenta dos posibilidades o actividades alternas que se dan dentro de una situación determinada («a veces..., y otras veces...»)."
        },
        {
            "id": "struct_l9_yaoshi_jiu",
            "libro": 1,
            "leccion": 9,
            "nombre": "V · Condición y consecuencia con 要是 (yàoshi)… 就 (jiù)… («si..., entonces...»)",
            "formula": "要是 + S₁ + VP₁ (o S₁ + 要是 + VP₁)，S₂ + 就 + VP₂",
            "ejemplo_tradicional": "要是我有錢，我就買大房子。 / 我要是不回國，我就跟你們一起去玩。 / 要是我有空，我就跟朋友一起去KTV唱歌。 / 你要是星期日有空，你就跟我去旅行吧！ / 要是下個月不忙，她就回國。 / 你要是沒空，我們就不要去逛夜市。",
            "ejemplo_pinyin": "Yàoshi wǒ yǒu qián, wǒ jiù mǎi dà fángzi. / Wǒ yàoshi bù huíguó, wǒ jiù gēn nǐmen yìqǐ qù wán. / Yàoshi wǒ yǒu kòng, wǒ jiù gēn péngyǒu yìqǐ qù KTV chànggē. / Nǐ yàoshi xīngqírì yǒu kòng, nǐ jiù gēn wǒ qù lǚxíng ba! / Yàoshi xià ge yuè bù máng, tā jiù huíguó. / Nǐ yàoshi méi kòng, wǒmen jiù bú yào qù guàng yèshì.",
            "ejemplo_espanol": "Si tengo dinero, compraré una casa grande. / Si no regreso a mi país, iré a divertirme con ustedes. / Si tengo tiempo libre, iré con mis amigos a cantar al KTV. / Si tienes tiempo libre el domingo, ¡entonces ve de viaje conmigo! / Si el próximo mes no está ocupada, ella regresará a su país. / Si no tienes tiempo libre, entonces no vayamos a pasear al mercado nocturno.",
            "notas": "1) Función: En este patrón, 要是 (yàoshi) presenta la condición en la primera cláusula («si...»), mientras que 就 (jiù) introduce la consecuencia en la segunda cláusula («entonces...»). 2) Regla de posición sintáctica: 要是 es una conjunción y puede colocarse ANTES o DESPUÉS del sujeto de la primera cláusula (要是我有錢… / 我要是不回國… / 你要是星期日有空…). En cambio, en la segunda cláusula 就 es un adverbio y DEBE colocarse al inicio del predicado, es decir, DESPUÉS del sujeto (我就買大房子 / 她就回國 / 我們就不要去逛夜市; nunca antes del sujeto *就我...)."
        }
    ]
}

if (typeof window !== 'undefined') {
    window.SEED_DATA = SEED_DATA;
}
