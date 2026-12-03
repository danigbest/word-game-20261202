// Anagram Avalanche — word list (common English words, 3-8 letters).
// Written from general vocabulary for this game; no list borrowed from
// any commercial word game. Used to validate words the player spells.
export const WORDS = new Set(
  ('act add age ago air all and ant ape are arm art ash ask ate ' +
    'bad bag bar bat bed bee beg bet big bin bit bow box boy bus but buy ' +
    'can cap car cat cow cry cup cut dad day den did die dig dim dip dog ' +
    'dot dry due egg ego end era eve eye fan far fat fee few fit fix fly ' +
    'fog for fun gap gas gem get gig got gum gun gut guy hat hay her hey ' +
    'hid him hip his hit hog hop hot how hub hue hug ice ill ink inn ion ' +
    'jam jar jaw jet job joy key kid kin kit lab lad lag lap law lay leg ' +
    'let lid lie lip log lot low mad man map may men met mom mud mug nap ' +
    'net new nil nod nor not now nut oak odd off oil old one opt ore our ' +
    'out owl own pad pal pan pat pay pen per pet pie pin pit ply pod pop ' +
    'pot pro put raw ray red rib rid rig rim rip rob rod rot row rub rug ' +
    'run sad sat saw say sea see set sew she shy sin sip sir sit six ski ' +
    'sky sly sob son sow soy spa spy sub sun tab tag tan tap tax tea ten ' +
    'the tie tin tip toe ton top tow toy try tub tug two use van vat vet ' +
    'via vow war was wax way web wed wet who why win wit woe won yak yam ' +
    'yap yaw yes yet you zip zoo ' +
    'able acid aged also area army away baby back bake ball band bank ' +
    'bare bark base bath beam bean bear beat beef been beer bell belt ' +
    'bend best bill bird bite blow blue boat body boil bold bolt bond ' +
    'bone book boot bore born boss both bowl bulk burn bush busy cage ' +
    'cake calf call calm came camp cane care cart case cash cast cave ' +
    'cell chap chat chef chin chip chop cite city clad clan clap claw ' +
    'clay clip club clue coal coat code coil coin cold colt comb come ' +
    'cook cool cope copy cord core cork corn cost cozy crab crew crib ' +
    'crop crow cube cuff cult curb cure curl cute dare dark dart data ' +
    'date dawn dead deal dear debt deck deed deep deer demo deny desk ' +
    'dial dice died diet dine ding dirt dish dive dock doll dome done ' +
    'door dose dove down drag draw drew drip drop drum duck dude dull ' +
    'dump dust duty earn ease east easy echo edge edit else emit empty ' +
    'enemy enjoy enter entry envy epic equal erase error essay even ever ' +
    'every exact exam exist exit expect expert extra face fact fail fair ' +
    'faith fall false fame family fan fancy farm fashion fast fate father ' +
    'fault favor fear feast feather feature feed feel feet fell fellow ' +
    'fence fever few field fierce fight figure file fill film final ' +
    'finance find fine finger finish fire firm first fish flag flame ' +
    'flash flat flavor flee fleet flesh flight float flood floor flour ' +
    'flow fluent fluid focus fold folk follow food fool foot force forest ' +
    'forget fork form formal former forth fortune forward found frame free ' +
    'freeze fresh friend frog front frost fruit fuel full fund funny gain ' +
    'game gap garage garden gate gather gear gem gender gene general ' +
    'gentle ghost giant gift girl give glad glass global glory glove glow ' +
    'glue goal goat gold golf good govern grab grace grade grain grand ' +
    'grant grape graph grasp grass grateful grave gray great green greet ' +
    'grief grin grip ground group grow growth guard guess guest guide ' +
    'guilty guitar ' +
    'about above abuse accent accept access accuse across action active ' +
    'actual acute adapt address admit adopt adult advance advice advise ' +
    'affair affect afford afraid after again agency agent agree ahead ' +
    'alarm album alert alike alive allow alone alpha alter always amateur ' +
    'amazing among amount ancient anger angle angry animal announce ' +
    'annual another answer anxiety anxious apart apology appeal appear ' +
    'apple apply appoint argue arise armed army around arrange arrest ' +
    'arrive arrow artist ashamed asleep aspect assess asset assign assist ' +
    'assume assure athlete attach attack attempt attend attract auction ' +
    'author autumn avenue average avoid awake award aware awful bacon ' +
    'badge baker balance banana bank bare bargain barrel barrier base ' +
    'basic basket battle beach beard beast beauty because become before ' +
    'begin behave behind belief bell belong below bench bend benefit ' +
    'beside better between beyond Bible billion biology birth birthday ' +
    'black blade blame blank blast blend bless blind block blood board ' +
    'boost border borrow bother bottle bottom bound brain branch brave ' +
    'bread break breath breeze brick bridge brief bright bring broad ' +
    'broken brother brown brush bubble bucket budget build bullet bunch ' +
    'burden burst bury business butter button buyer cabin cable camera ' +
    'cancel cancer candle capable capital captain capture carbon career ' +
    'careful carpet carry catch cattle cause cease ceiling celebrate ' +
    'center central century certain chain chair chalk chance change ' +
    'channel chaos chapter charge charity chart chase cheap check cheese ' +
    'chemical chest chicken chief child chill choice choose church circle ' +
    'citizen civil claim class clean clear clerk clever click client ' +
    'climate climb clinic clock close cloth cloud coach coast coffee ' +
    'collapse colleague collect college color column combine comfort comic ' +
    'command comment common company compare compete complain complete ' +
    'complex compose compound computer concentrate concept concern ' +
    'concert conclude condition conduct conference confidence confirm ' +
    'conflict confuse congress connect consider consist constant consult ' +
    'contact contain content contest context control cookie correct ' +
    'cottage cotton couch could count county couple course court cousin ' +
    'cover crack craft crash crazy cream create credit crime crisis ' +
    'criteria critic crucial cruel cultural curious current curtain curve ' +
    'custom cycle daily dairy damage dance danger daughter debate decade ' +
    'decide decision declare decline defeat defend define degree delay ' +
    'deliver demand depart depend deposit depth deputy derive describe ' +
    'desert design despite detail detect develop device devote diagram ' +
    'diamond diary differ difficult digital dinner direct dirty discover ' +
    'discuss disease dismiss display distance distinct divide doctor ' +
    'document dollar domain double doubt dozen draft drain drama dream ' +
    'dress drift drink drive eager early earth editor educate effect ' +
    'effort eight either elbow elder elect element elephant eleven else ' +
    'elsewhere email embrace emerge emit emotion employ enable enemy ' +
    'energy engage engine entire entry environment equation equip escape ' +
    'essential establish estate estimate ethics evidence evil examine ' +
    'example exceed except exchange excite excuse exercise expand expense ' +
    'explain explore export expose express extend extra extreme').split(' ')
);

// Supplement: everyday words players reach for first (gameplay words,
// the demo words STONE / TONE / RAIN / LIGHT / GALE / RIVER / MOUNTAIN,
// and common verbs and nouns).
for (const w of
  ('stone tone rain light gale river mountain star start state stand store ' +
    'storm story street strong student study stain stair stake stare station ' +
    'stay steady steak steal steam steel steep stem step stick still sting stir ' +
    'stock stomach stood stop straight strange straw stream stress stretch ' +
    'strict strike string strip stroke struggle studio stuff stupid style ' +
    'subject submit such sudden suffer sugar suggest suit summer super supply ' +
    'support suppose sure surface surprise surround survey survive suspect ' +
    'sustain swallow swear sweat sweep sweet swim swing switch symbol symptom ' +
    'system eat rat tar ran tea tie pie lie sea see set sit sat sun run fun ' +
    'car bar far ant net ten ear era one two six eye arm leg foot feet head ' +
    'hand land home house book read write sing song dance jump walk talk tell ' +
    'ask say get got let put cut hit call care share dare hard soft fast slow ' +
    'high low big small long short new old hot cold wet dry love live give ' +
    'take make find work look good great green blue red black white gold ' +
    'silver money power game play word tile fall snow peak rock wind fire ' +
    'water earth heart world night right sight fight might tight way day may ' +
    'pay lay bay hay jaw law raw saw paw cow how now bow wow toy joy sky cry ' +
    'try fly die vie sky pie eye ear nose mouth chin neck hair face back ' +
    'side front left right up down out off over under more less most best ' +
    'well will with this that what when where which who why how all any can ' +
    'had has have her his its our out own say she too use dad mom kid boy ' +
    'girl man men lady king queen prince royal crown jewel ring bell drum ' +
    'song bell ring king sing wing song long song king ring bell').split(' ')) {
  WORDS.add(w);
}

// Letter scores by rarity (Scrabble-style, simplified).
export const LETTER_SCORES = {
  E: 1, A: 1, I: 1, O: 1, N: 1, R: 1, T: 1, L: 1, S: 1, U: 1,
  D: 2, G: 2, B: 3, C: 3, M: 3, P: 3, F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5, J: 8, X: 8, Q: 10, Z: 10,
};

