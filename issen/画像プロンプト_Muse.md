# Muse用プロンプト(反射ゲーム・場面版)

## 使い方
- どのプロンプトも、それだけで通じるように書いてある。毎回、場面の全体と10か所の要素をすべて書いている。
- まず `bg`(背景)を作る。10か所が全部写っているか確かめて、足りなければ作り直す。
- 残りの15枚(e01〜e10・t1〜t3・good・bad)は、Museに参考画像を付けられるなら、できた背景を付けて生成する。付けられなくても、同じ文なので近い場面になる。
- 保存するファイル名は、各見出しの名前のとおりにする(例: `01_bg.png`)。
- 1場面は16枚: 背景1・事件10・罠3・成功1・失敗1。

---
# 場面01 オフィスの午後

| 番号 | 位置 | ふだん | 事件 |
| --- | --- | --- | --- |
| e01 | top left | three cardboard boxes stacked on top of the wall cabinet | the top cardboard box sliding off the edge of the wall cabinet, tilted and about to fall |
| e02 | top center | outside the window, a window washer on a hanging gondola, wiping the glass | the window washer outside has slipped off the gondola and hangs from its railing by one hand, legs dangling |
| e03 | top right | a round wall clock hanging straight | the wall clock has come loose and hangs crooked from one corner, about to drop |
| e04 | left | a silver kettle on the stove with a thin wisp of steam | the kettle is violently boiling over, lid popping up, a big burst of steam and water spilling down |
| e05 | center | a white mug of coffee next to the woman's right hand | the coffee mug tipping over, coffee splashing out in mid-air |
| e06 | right | the male coworker leaning back in his office chair | the male coworker tipping over backwards in his chair, arms flailing, about to fall |
| e07 | bottom left | a power strip on the floor with many plugs | the power strip sparking violently with bright electric sparks and a puff of smoke |
| e08 | bottom center | a tall stack of papers at the front of the desk | the tall stack of papers collapsing, sheets flying into the air |
| e09 | bottom right | the water cooler with a big water bottle on top | the water bottle on the cooler tilting off, water gushing out |
| e10 | center right | a large potted plant by the window | the large potted plant toppling over, soil spilling |

### 01_bg(背景)
```
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything is calm and normal. Nothing is falling or breaking.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e01(事件: top left)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the top left: the top cardboard box sliding off the edge of the wall cabinet, tilted and about to fall. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e02(事件: top center)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the top center: the window washer outside has slipped off the gondola and hangs from its railing by one hand, legs dangling. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e03(事件: top right)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the top right: the wall clock has come loose and hangs crooked from one corner, about to drop. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e04(事件: left)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the left: the kettle is violently boiling over, lid popping up, a big burst of steam and water spilling down. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e05(事件: center)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the center: the coffee mug tipping over, coffee splashing out in mid-air. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e06(事件: right)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the right: the male coworker tipping over backwards in his chair, arms flailing, about to fall. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e07(事件: bottom left)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom left: the power strip sparking violently with bright electric sparks and a puff of smoke. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e08(事件: bottom center)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom center: the tall stack of papers collapsing, sheets flying into the air. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e09(事件: bottom right)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom right: the water bottle on the cooler tilting off, water gushing out. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_e10(事件: center right)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE thing at the center right: the large potted plant toppling over, soil spilling. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_t1(罠: outside the window)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the outside the window: a pigeon flying past outside the window. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_t2(罠: right)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: the male coworker stretching with both arms up, chair stays level. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_t3(罠: left)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the left: a small light turned on inside the microwave. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_good(成功)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Everything stays the same and safe. The woman in the white blouse turns toward the camera with a huge relieved grin and gives a big enthusiastic thumbs-up, like a proud hero.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 01_bad(失敗)
```
Same scene and same camera as the reference image.
A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) three cardboard boxes stacked on top of the wall cabinet.
2. (top center) outside the window, a window washer on a hanging gondola, wiping the glass.
3. (top right) a round wall clock hanging straight.
4. (left) a silver kettle on the stove with a thin wisp of steam.
5. (center) a white mug of coffee next to the woman's right hand.
6. (right) the male coworker leaning back in his office chair.
7. (bottom left) a power strip on the floor with many plugs.
8. (bottom center) a tall stack of papers at the front of the desk.
9. (bottom right) the water cooler with a big water bottle on top.
10. (center right) a large potted plant by the window.
Something in the scene has just crashed and broken. The woman in the white blouse turns toward the camera in total shock: eyeballs popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only the eyeballs are cartoonishly exaggerated.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

---
# 場面02 裏庭のバーベキュー

| 番号 | 位置 | ふだん | 事件 |
| --- | --- | --- | --- |
| e01 | top left | a birdhouse hanging on a tree branch | the birdhouse snapping off the branch, about to fall |
| e02 | top center | a kid waving from the upstairs window | the kid leaning too far out of the upstairs window, about to fall out |
| e03 | top right | a frisbee lying on the roof | the frisbee sliding off the edge of the roof |
| e04 | left | burgers cooking on the grill | a huge burst of flame flaring up from the grill |
| e05 | center | a burger patty resting on the man's spatula | the burger patty flipping high into the air off the spatula |
| e06 | right | a glass pitcher of lemonade on the picnic table | the lemonade pitcher tipping over, lemonade splashing out |
| e07 | bottom left | a lawn sprinkler, turned off | the sprinkler suddenly spraying a big jet of water |
| e08 | bottom center | a ketchup bottle on the lawn next to a dog | the dog stepping on the ketchup bottle, ketchup squirting out |
| e09 | bottom right | a cake on top of a cooler box | the cake sliding off the cooler, about to fall |
| e10 | center right | a patio umbrella over the table | the patio umbrella lifting off in the wind, about to blow away |

### 02_bg(背景)
```
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything is calm and normal. Nothing is falling or breaking.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e01(事件: top left)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the top left: the birdhouse snapping off the branch, about to fall. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e02(事件: top center)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the top center: the kid leaning too far out of the upstairs window, about to fall out. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e03(事件: top right)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the top right: the frisbee sliding off the edge of the roof. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e04(事件: left)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the left: a huge burst of flame flaring up from the grill. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e05(事件: center)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the center: the burger patty flipping high into the air off the spatula. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e06(事件: right)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the right: the lemonade pitcher tipping over, lemonade splashing out. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e07(事件: bottom left)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom left: the sprinkler suddenly spraying a big jet of water. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e08(事件: bottom center)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom center: the dog stepping on the ketchup bottle, ketchup squirting out. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e09(事件: bottom right)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom right: the cake sliding off the cooler, about to fall. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_e10(事件: center right)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the center right: the patio umbrella lifting off in the wind, about to blow away. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_t1(罠: bottom)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the bottom: the dog wagging its tail. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_t2(罠: sky)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the sky: a cloud covering the sun, slightly dimmer light. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_t3(罠: right)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: a family member raising a glass for a toast. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_good(成功)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Everything stays the same and safe. The man in the cowboy hat turns toward the camera with a huge relieved grin and gives a big enthusiastic thumbs-up, like a proud hero.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 02_bad(失敗)
```
Same scene and same camera as the reference image.
A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On the right is a picnic table with a family. Green lawn in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a birdhouse hanging on a tree branch.
2. (top center) a kid waving from the upstairs window.
3. (top right) a frisbee lying on the roof.
4. (left) burgers cooking on the grill.
5. (center) a burger patty resting on the man's spatula.
6. (right) a glass pitcher of lemonade on the picnic table.
7. (bottom left) a lawn sprinkler, turned off.
8. (bottom center) a ketchup bottle on the lawn next to a dog.
9. (bottom right) a cake on top of a cooler box.
10. (center right) a patio umbrella over the table.
Something in the scene has just crashed and broken. The man in the cowboy hat turns toward the camera in total shock: eyeballs popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only the eyeballs are cartoonishly exaggerated.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

---
# 場面03 1950年代のダイナー

| 番号 | 位置 | ふだん | 事件 |
| --- | --- | --- | --- |
| e01 | top left | a neon clock on the wall | the neon clock hanging loose from one side |
| e02 | top center | the cook in the pass-through window holding a frying pan | a big flame bursting up from the cook's frying pan |
| e03 | top right | a ceiling fan | the ceiling fan coming loose and tilting dangerously |
| e04 | left | a milkshake glass on top of the jukebox | the milkshake glass tipping over on the jukebox |
| e05 | center | a tall stack of pancakes on the waitress's tray | the stack of pancakes sliding off the tray |
| e06 | right | a customer's big burger on the booth table | the burger's fillings sliding out and collapsing |
| e07 | bottom left | a mop bucket on the floor | the mop bucket tipping over, water spreading |
| e08 | bottom center | a kid sitting on a counter stool | the kid spinning on the stool and falling off |
| e09 | bottom right | a ketchup bottle on a table | the ketchup bottle tipping over, ketchup squirting |
| e10 | upper center | a pie display case on the counter | the pie display case lid slipping, a pie sliding out |

### 03_bg(背景)
```
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything is calm and normal. Nothing is falling or breaking.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e01(事件: top left)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the top left: the neon clock hanging loose from one side. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e02(事件: top center)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the top center: a big flame bursting up from the cook's frying pan. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e03(事件: top right)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the top right: the ceiling fan coming loose and tilting dangerously. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e04(事件: left)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the left: the milkshake glass tipping over on the jukebox. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e05(事件: center)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the center: the stack of pancakes sliding off the tray. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e06(事件: right)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the right: the burger's fillings sliding out and collapsing. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e07(事件: bottom left)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom left: the mop bucket tipping over, water spreading. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e08(事件: bottom center)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom center: the kid spinning on the stool and falling off. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e09(事件: bottom right)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom right: the ketchup bottle tipping over, ketchup squirting. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_e10(事件: upper center)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE thing at the upper center: the pie display case lid slipping, a pie sliding out. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_t1(罠: left)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the left: the jukebox lights flashing a different color. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_t2(罠: right)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: a customer opening a menu. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_t3(罠: back)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the back: a car passing by outside the window. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_good(成功)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Everything stays the same and safe. The waitress in the pink uniform turns toward the camera with a huge relieved grin and gives a big enthusiastic thumbs-up, like a proud hero.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 03_bad(失敗)
```
Same scene and same camera as the reference image.
A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink uniform carrying a round tray. On the right are customers in a booth.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a neon clock on the wall.
2. (top center) the cook in the pass-through window holding a frying pan.
3. (top right) a ceiling fan.
4. (left) a milkshake glass on top of the jukebox.
5. (center) a tall stack of pancakes on the waitress's tray.
6. (right) a customer's big burger on the booth table.
7. (bottom left) a mop bucket on the floor.
8. (bottom center) a kid sitting on a counter stool.
9. (bottom right) a ketchup bottle on a table.
10. (upper center) a pie display case on the counter.
Something in the scene has just crashed and broken. The waitress in the pink uniform turns toward the camera in total shock: eyeballs popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only the eyeballs are cartoonishly exaggerated.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

---
# 場面04 結婚式の会場

| 番号 | 位置 | ふだん | 事件 |
| --- | --- | --- | --- |
| e01 | top left | a crystal chandelier | the chandelier swinging and tilting dangerously |
| e02 | top center | a garland of string lights | one end of the light garland coming loose and drooping down |
| e03 | top right | outside the window, a photographer on a ladder | the ladder outside tipping over with the photographer on it |
| e04 | left | the champagne tower | the top glasses of the champagne tower tipping, tower collapsing |
| e05 | center | a ring box in the groom's hand | the wedding ring popping out of the box into the air |
| e06 | right | the three-tier wedding cake | the wedding cake leaning, about to topple |
| e07 | bottom left | a flower girl's basket on the floor | the basket flipping over, petals scattering |
| e08 | bottom center | a candle near the hem of the bride's dress | the candle flame touching the hem of the bride's dress |
| e09 | bottom right | a wine glass on a guest table | the wine glass tipping over, wine splashing |
| e10 | center right | a grandmother guest's big hat | the big hat flying off the grandmother's head |

### 04_bg(背景)
```
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything is calm and normal. Nothing is falling or breaking.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e01(事件: top left)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the top left: the chandelier swinging and tilting dangerously. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e02(事件: top center)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the top center: one end of the light garland coming loose and drooping down. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e03(事件: top right)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the top right: the ladder outside tipping over with the photographer on it. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e04(事件: left)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the left: the top glasses of the champagne tower tipping, tower collapsing. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e05(事件: center)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the center: the wedding ring popping out of the box into the air. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e06(事件: right)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the right: the wedding cake leaning, about to topple. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e07(事件: bottom left)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom left: the basket flipping over, petals scattering. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e08(事件: bottom center)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom center: the candle flame touching the hem of the bride's dress. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e09(事件: bottom right)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom right: the wine glass tipping over, wine splashing. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_e10(事件: center right)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE thing at the center right: the big hat flying off the grandmother's head. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_t1(罠: right)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: guests clapping. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_t2(罠: bottom)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the bottom: candle flames flickering. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_t3(罠: back)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the back: a bird flying past the window. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_good(成功)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Everything stays the same and safe. The bride and groom turns toward the camera with a huge relieved grin and gives a big enthusiastic thumbs-up, like a proud hero.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 04_bad(失敗)
```
Same scene and same camera as the reference image.
An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a flower arch in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a crystal chandelier.
2. (top center) a garland of string lights.
3. (top right) outside the window, a photographer on a ladder.
4. (left) the champagne tower.
5. (center) a ring box in the groom's hand.
6. (right) the three-tier wedding cake.
7. (bottom left) a flower girl's basket on the floor.
8. (bottom center) a candle near the hem of the bride's dress.
9. (bottom right) a wine glass on a guest table.
10. (center right) a grandmother guest's big hat.
Something in the scene has just crashed and broken. The bride and groom turns toward the camera in total shock: eyeballs popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only the eyeballs are cartoonishly exaggerated.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

---
# 場面05 美術館

| 番号 | 位置 | ふだん | 事件 |
| --- | --- | --- | --- |
| e01 | top left | a large painting on the wall | the large painting coming loose from one side, tilting off the wall |
| e02 | top center | a worker repairing the skylight from above | the worker slipping through the skylight, about to fall |
| e03 | top right | a hanging dinosaur skeleton display | part of the dinosaur skeleton breaking loose and dangling |
| e04 | left | the head of a marble statue | the statue's head tilting and about to fall off |
| e05 | center | the guard's coffee cup | the coffee cup tipping, coffee spilling |
| e06 | right | a blue-and-white porcelain vase on a pedestal | the vase toppling off the pedestal |
| e07 | bottom left | a stanchion post with a velvet rope | the stanchion post toppling over |
| e08 | bottom center | a child holding a balloon | the balloon string slipping out of the child's hand |
| e09 | bottom right | a crown in a glass display case | the glass display case cracking |
| e10 | center left | a suit of armor display | the helmet falling off the suit of armor |

### 05_bg(背景)
```
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything is calm and normal. Nothing is falling or breaking.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e01(事件: top left)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the top left: the large painting coming loose from one side, tilting off the wall. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e02(事件: top center)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the top center: the worker slipping through the skylight, about to fall. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e03(事件: top right)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the top right: part of the dinosaur skeleton breaking loose and dangling. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e04(事件: left)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the left: the statue's head tilting and about to fall off. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e05(事件: center)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the center: the coffee cup tipping, coffee spilling. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e06(事件: right)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the right: the vase toppling off the pedestal. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e07(事件: bottom left)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom left: the stanchion post toppling over. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e08(事件: bottom center)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom center: the balloon string slipping out of the child's hand. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e09(事件: bottom right)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom right: the glass display case cracking. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_e10(事件: center left)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE thing at the center left: the helmet falling off the suit of armor. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_t1(罠: right)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: a visitor pointing at a painting. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_t2(罠: top)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the top: clouds drifting past the skylight. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_t3(罠: back)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the back: another guard walking by in the distance. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_good(成功)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Everything stays the same and safe. The elderly security guard turns toward the camera with a huge relieved grin and gives a big enthusiastic thumbs-up, like a proud hero.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 05_bad(失敗)
```
Same scene and same camera as the reference image.
A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right are visitors looking at the art.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a large painting on the wall.
2. (top center) a worker repairing the skylight from above.
3. (top right) a hanging dinosaur skeleton display.
4. (left) the head of a marble statue.
5. (center) the guard's coffee cup.
6. (right) a blue-and-white porcelain vase on a pedestal.
7. (bottom left) a stanchion post with a velvet rope.
8. (bottom center) a child holding a balloon.
9. (bottom right) a crown in a glass display case.
10. (center left) a suit of armor display.
Something in the scene has just crashed and broken. The elderly security guard turns toward the camera in total shock: eyeballs popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only the eyeballs are cartoonishly exaggerated.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

---
# 場面06 感謝祭のディナー

| 番号 | 位置 | ふだん | 事件 |
| --- | --- | --- | --- |
| e01 | top left | a photo frame on a shelf | the photo frame tipping off the shelf |
| e02 | top center | a decorative plate on the mantel | the decorative plate sliding off the mantel |
| e03 | top right | outside the window, a man on a ladder hanging decorations | the ladder outside tipping over with the man on it |
| e04 | left | the oven in the kitchen | thick black smoke pouring out of the oven |
| e05 | center | the roast turkey on the dad's platter | the turkey sliding off the platter |
| e06 | right | a gravy boat on the table | the gravy boat tipping over, gravy spilling |
| e07 | bottom left | a cat sleeping by a ball of yarn | the cat pulling the edge of the tablecloth |
| e08 | bottom center | a pumpkin pie at the edge of the table | the pumpkin pie sliding off the table edge |
| e09 | bottom right | grandpa sitting in his chair | grandpa tipping over backwards in his chair |
| e10 | upper center | a candle on the table | the candle falling over, about to set the tablecloth on fire |

### 06_bg(背景)
```
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything is calm and normal. Nothing is falling or breaking.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e01(事件: top left)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the top left: the photo frame tipping off the shelf. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e02(事件: top center)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the top center: the decorative plate sliding off the mantel. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e03(事件: top right)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the top right: the ladder outside tipping over with the man on it. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e04(事件: left)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the left: thick black smoke pouring out of the oven. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e05(事件: center)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the center: the turkey sliding off the platter. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e06(事件: right)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the right: the gravy boat tipping over, gravy spilling. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e07(事件: bottom left)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom left: the cat pulling the edge of the tablecloth. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e08(事件: bottom center)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom center: the pumpkin pie sliding off the table edge. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e09(事件: bottom right)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the bottom right: grandpa tipping over backwards in his chair. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_e10(事件: upper center)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE thing at the upper center: the candle falling over, about to set the tablecloth on fire. Capture this as a frozen split-second moment, dramatic and easy to notice.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_t1(罠: right)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: grandpa nodding. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_t2(罠: back)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the back: the fireplace flames flickering. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_t3(罠: right)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays exactly the same and calm EXCEPT ONE small harmless change at the right: a kid raising a glass. Nothing is in danger.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_good(成功)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Everything stays the same and safe. The dad in the sweater turns toward the camera with a huge relieved grin and gives a big enthusiastic thumbs-up, like a proud hero.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```

### 06_bad(失敗)
```
Same scene and same camera as the reference image.
A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at the dining table. The edge of the table is in the foreground.
The scene contains these ten clearly visible details, spread across the whole frame:
1. (top left) a photo frame on a shelf.
2. (top center) a decorative plate on the mantel.
3. (top right) outside the window, a man on a ladder hanging decorations.
4. (left) the oven in the kitchen.
5. (center) the roast turkey on the dad's platter.
6. (right) a gravy boat on the table.
7. (bottom left) a cat sleeping by a ball of yarn.
8. (bottom center) a pumpkin pie at the edge of the table.
9. (bottom right) grandpa sitting in his chair.
10. (upper center) a candle on the table.
Something in the scene has just crashed and broken. The dad in the sweater turns toward the camera in total shock: eyeballs popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only the eyeballs are cartoonishly exaggerated.
Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere (deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble any real or famous person. No text, no logos, no watermark.
```
