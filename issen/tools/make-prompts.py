# Muse用の画像プロンプトを場面データから作る(出力: 画像プロンプト_Muse.md)
STYLE = ("Photorealistic photograph, shot on a full-frame DSLR with a 24mm lens, natural lighting, sharp focus everywhere "
         "(deep depth of field, no blur), wide 16:9 landscape, eye-level camera. All people are fictional and do not resemble "
         "any real or famous person. No text, no logos, no watermark.")
S = [
 ("01", "オフィスの午後",
  "A bright open-plan American office on a sunny afternoon. Large glass windows across the back wall show a downtown skyline. "
  "On the left is a small kitchenette with a counter, a stove and wall cabinets. In the center sits the main character: a young "
  "woman in a white blouse, typing on a laptop at her desk, facing slightly left. On the right is a male coworker's desk, a water "
  "cooler and a wall shelf. The edge of a wooden desk is visible along the bottom.",
  "the woman in the white blouse",
  [("top left","three cardboard boxes stacked on top of the wall cabinet","the top cardboard box sliding off the edge of the wall cabinet, tilted and about to fall"),
   ("top center","outside the window, a window washer on a hanging gondola, wiping the glass","the window washer outside has slipped off the gondola and hangs from its railing by one hand, legs dangling"),
   ("top right","a round wall clock hanging straight","the wall clock has come loose and hangs crooked from one corner, about to drop"),
   ("left","a silver kettle on the stove with a thin wisp of steam","the kettle is violently boiling over, lid popping up, a big burst of steam and water spilling down"),
   ("center","a white mug of coffee next to the woman's right hand","the coffee mug tipping over, coffee splashing out in mid-air"),
   ("right","the male coworker leaning back in his office chair","the male coworker tipping over backwards in his chair, arms flailing, about to fall"),
   ("bottom left","a power strip on the floor with many plugs","the power strip sparking violently with bright electric sparks and a puff of smoke"),
   ("bottom center","a tall stack of papers at the front of the desk","the tall stack of papers collapsing, sheets flying into the air"),
   ("bottom right","the water cooler with a big water bottle on top","the water bottle on the cooler tilting off, water gushing out"),
   ("center right","a large potted plant by the window","the large potted plant toppling over, soil spilling")],
  [("outside the window","a pigeon flying past outside the window"),("right","the male coworker stretching with both arms up, chair stays level"),("left","a small light turned on inside the microwave")]),
 ("02", "裏庭のバーベキュー",
  "A sunny American suburban backyard barbecue. In the back is a two-story house with an upstairs window and a big tree. On the left "
  "is a charcoal grill. In the center stands the main character: a big friendly man in a cowboy hat and apron holding a spatula. On "
  "the right is a picnic table with a family. Green lawn in the foreground.",
  "the man in the cowboy hat",
  [("top left","a birdhouse hanging on a tree branch","the birdhouse snapping off the branch, about to fall"),
   ("top center","a kid waving from the upstairs window","the kid leaning too far out of the upstairs window, about to fall out"),
   ("top right","a frisbee lying on the roof","the frisbee sliding off the edge of the roof"),
   ("left","burgers cooking on the grill","a huge burst of flame flaring up from the grill"),
   ("center","a burger patty resting on the man's spatula","the burger patty flipping high into the air off the spatula"),
   ("right","a glass pitcher of lemonade on the picnic table","the lemonade pitcher tipping over, lemonade splashing out"),
   ("bottom left","a lawn sprinkler, turned off","the sprinkler suddenly spraying a big jet of water"),
   ("bottom center","a ketchup bottle on the lawn next to a dog","the dog stepping on the ketchup bottle, ketchup squirting out"),
   ("bottom right","a cake on top of a cooler box","the cake sliding off the cooler, about to fall"),
   ("center right","a patio umbrella over the table","the patio umbrella lifting off in the wind, about to blow away")],
  [("bottom","the dog wagging its tail"),("sky","a cloud covering the sun, slightly dimmer light"),("right","a family member raising a glass for a toast")]),
 ("03", "1950年代のダイナー",
  "A retro 1950s American diner with red vinyl booths and a black-and-white checkered floor. In the back is the counter and a kitchen "
  "pass-through window with a cook. On the left is a glowing jukebox. In the center stands the main character: a waitress in a pink "
  "uniform carrying a round tray. On the right are customers in a booth.",
  "the waitress in the pink uniform",
  [("top left","a neon clock on the wall","the neon clock hanging loose from one side"),
   ("top center","the cook in the pass-through window holding a frying pan","a big flame bursting up from the cook's frying pan"),
   ("top right","a ceiling fan","the ceiling fan coming loose and tilting dangerously"),
   ("left","a milkshake glass on top of the jukebox","the milkshake glass tipping over on the jukebox"),
   ("center","a tall stack of pancakes on the waitress's tray","the stack of pancakes sliding off the tray"),
   ("right","a customer's big burger on the booth table","the burger's fillings sliding out and collapsing"),
   ("bottom left","a mop bucket on the floor","the mop bucket tipping over, water spreading"),
   ("bottom center","a kid sitting on a counter stool","the kid spinning on the stool and falling off"),
   ("bottom right","a ketchup bottle on a table","the ketchup bottle tipping over, ketchup squirting"),
   ("upper center","a pie display case on the counter","the pie display case lid slipping, a pie sliding out")],
  [("left","the jukebox lights flashing a different color"),("right","a customer opening a menu"),("back","a car passing by outside the window")]),
 ("04", "結婚式の会場",
  "An elegant American wedding reception hall with string lights and tall windows. On the left is a champagne tower. In the center "
  "stand the main characters: a smiling bride and groom. On the right is a three-tier wedding cake and guests at tables. Part of a "
  "flower arch in the foreground.",
  "the bride and groom",
  [("top left","a crystal chandelier","the chandelier swinging and tilting dangerously"),
   ("top center","a garland of string lights","one end of the light garland coming loose and drooping down"),
   ("top right","outside the window, a photographer on a ladder","the ladder outside tipping over with the photographer on it"),
   ("left","the champagne tower","the top glasses of the champagne tower tipping, tower collapsing"),
   ("center","a ring box in the groom's hand","the wedding ring popping out of the box into the air"),
   ("right","the three-tier wedding cake","the wedding cake leaning, about to topple"),
   ("bottom left","a flower girl's basket on the floor","the basket flipping over, petals scattering"),
   ("bottom center","a candle near the hem of the bride's dress","the candle flame touching the hem of the bride's dress"),
   ("bottom right","a wine glass on a guest table","the wine glass tipping over, wine splashing"),
   ("center right","a grandmother guest's big hat","the big hat flying off the grandmother's head")],
  [("right","guests clapping"),("bottom","candle flames flickering"),("back","a bird flying past the window")]),
 ("05", "美術館",
  "A grand quiet art museum gallery with marble floors and large paintings on the walls, a skylight in the ceiling. On the left is a "
  "marble statue. In the center stands the main character: an elderly security guard in uniform holding a coffee cup. On the right "
  "are visitors looking at the art.",
  "the elderly security guard",
  [("top left","a large painting on the wall","the large painting coming loose from one side, tilting off the wall"),
   ("top center","a worker repairing the skylight from above","the worker slipping through the skylight, about to fall"),
   ("top right","a hanging dinosaur skeleton display","part of the dinosaur skeleton breaking loose and dangling"),
   ("left","the head of a marble statue","the statue's head tilting and about to fall off"),
   ("center","the guard's coffee cup","the coffee cup tipping, coffee spilling"),
   ("right","a blue-and-white porcelain vase on a pedestal","the vase toppling off the pedestal"),
   ("bottom left","a stanchion post with a velvet rope","the stanchion post toppling over"),
   ("bottom center","a child holding a balloon","the balloon string slipping out of the child's hand"),
   ("bottom right","a crown in a glass display case","the glass display case cracking"),
   ("center left","a suit of armor display","the helmet falling off the suit of armor")],
  [("right","a visitor pointing at a painting"),("top","clouds drifting past the skylight"),("back","another guard walking by in the distance")]),
 ("06", "感謝祭のディナー",
  "A warm cozy American dining room at Thanksgiving dinner. In the back is a fireplace and a window. On the left is the kitchen doorway. "
  "In the center stands the main character: a dad in a sweater carrying a roast turkey on a platter. On the right the family sits at "
  "the dining table. The edge of the table is in the foreground.",
  "the dad in the sweater",
  [("top left","a photo frame on a shelf","the photo frame tipping off the shelf"),
   ("top center","a decorative plate on the mantel","the decorative plate sliding off the mantel"),
   ("top right","outside the window, a man on a ladder hanging decorations","the ladder outside tipping over with the man on it"),
   ("left","the oven in the kitchen","thick black smoke pouring out of the oven"),
   ("center","the roast turkey on the dad's platter","the turkey sliding off the platter"),
   ("right","a gravy boat on the table","the gravy boat tipping over, gravy spilling"),
   ("bottom left","a cat sleeping by a ball of yarn","the cat pulling the edge of the tablecloth"),
   ("bottom center","a pumpkin pie at the edge of the table","the pumpkin pie sliding off the table edge"),
   ("bottom right","grandpa sitting in his chair","grandpa tipping over backwards in his chair"),
   ("upper center","a candle on the table","the candle falling over, about to set the tablecloth on fire")],
  [("right","grandpa nodding"),("back","the fireplace flames flickering"),("right","a kid raising a glass")]),
]

def scene_block(desc, items):
    lines = [desc, "The scene contains these ten clearly visible details, spread across the whole frame:"]
    for i, (pos, normal, _) in enumerate(items, 1):
        lines.append(f"{i}. ({pos}) {normal}.")
    return "\n".join(lines)

out = ["# Muse用プロンプト(反射ゲーム・場面版)", "",
"## 使い方",
"- どのプロンプトも、それだけで通じるように書いてある。毎回、場面の全体と10か所の要素をすべて書いている。",
"- まず `bg`(背景)を作る。10か所が全部写っているか確かめて、足りなければ作り直す。",
"- 残りの15枚(e01〜e10・t1〜t3・good・bad)は、Museに参考画像を付けられるなら、できた背景を付けて生成する。付けられなくても、同じ文なので近い場面になる。",
"- 保存するファイル名は、各見出しの名前のとおりにする(例: `01_bg.png`)。",
"- 1場面は16枚: 背景1・事件10・罠3・成功1・失敗1。", ""]
for no, name, desc, hero, items, traps in S:
    blk = scene_block(desc, items)
    out += [f"---", f"# 場面{no} {name}", "",
            "| 番号 | 位置 | ふだん | 事件 |", "| --- | --- | --- | --- |"]
    out += [f"| e{i:02d} | {p} | {n} | {e} |" for i, (p, n, e) in enumerate(items, 1)]
    out += ["", f"### {no}_bg(背景)", "```", blk, "Everything is calm and normal. Nothing is falling or breaking.", STYLE, "```", ""]
    for i, (p, n, e) in enumerate(items, 1):
        out += [f"### {no}_e{i:02d}(事件: {p})", "```",
                "Same scene and same camera as the reference image.", blk,
                f"Everything stays exactly the same and calm EXCEPT ONE thing at the {p}: {e}. "
                "Capture this as a frozen split-second moment, dramatic and easy to notice.", STYLE, "```", ""]
    for i, (p, t) in enumerate(traps, 1):
        out += [f"### {no}_t{i}(罠: {p})", "```",
                "Same scene and same camera as the reference image.", blk,
                f"Everything stays exactly the same and calm EXCEPT ONE small harmless change at the {p}: {t}. Nothing is in danger.",
                STYLE, "```", ""]
    out += [f"### {no}_good(成功)", "```", "Same scene and same camera as the reference image.", blk,
            f"Everything stays the same and safe. {hero.capitalize()} turns toward the camera with a huge relieved grin and gives a big "
            "enthusiastic thumbs-up, like a proud hero.", STYLE, "```", "",
            f"### {no}_bad(失敗)", "```", "Same scene and same camera as the reference image.", blk,
            f"Something in the scene has just crashed and broken. {hero.capitalize()} turns toward the camera in total shock: eyeballs "
            "popping far out of the head like a classic American cartoon gag, jaw dropped to the chest. Keep the photo realistic; only "
            "the eyeballs are cartoonishly exaggerated.", STYLE, "```", ""]
open("画像プロンプト_Muse.md", "w").write("\n".join(out))
print(len(out), "lines")
