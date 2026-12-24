// All values are generated in the browser. Nothing is sent or saved.
const PASSWORD_GROUPS = [
  ['upper', '大写字母', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  ['lower', '小写字母', 'abcdefghijklmnopqrstuvwxyz'],
  ['digits', '数字', '0123456789'],
  ['symbols', '符号', '!@#$%^&*()-_=+[]{};:,.?/\\|~`<>\'"'],
];
const SIMILAR_CHARACTERS = 'Il1Oo0|`';
// Whole, untoned Mandarin syllables. These are assembled locally, not transliterated identities.
const PINYIN_SYLLABLES = Array.from(new Set(('a e o ai ei ao ou an en ang eng er ' +
  'ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ' +
  'pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pu ' +
  'ma mai man mang mao mei men meng mi mian miao mie min ming mo mou mu ' +
  'fa fan fang fei fen feng fo fou fu ' +
  'da dai dan dang dao de deng di dian diao die ding dong dou du duan dui dun duo ' +
  'ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo ' +
  'na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo ' +
  'la lai lan lang lao le lei leng li lian liang liao lie lin ling liu long lou lu luan lun luo ' +
  'ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ' +
  'ka kai kan kang kao ke ken keng kong kou ku kua kuai kuan kuang kui kun kuo ' +
  'ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ' +
  'ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ' +
  'qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ' +
  'xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ' +
  'zha zhai zhan zhang zhao zhe zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo ' +
  'cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ' +
  'sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo ' +
  'ran rang rao re ren reng ri rong rou ru ruan rui run ruo ' +
  'za zai zan zang zao ze zei zen zeng zi zong zou zu zuan zui zun zuo ' +
  'ca cai can cang cao ce cen ceng ci cong cou cu cuan cui cun cuo ' +
  'sa sai san sang sao se sen seng si song sou su suan sui sun suo ' +
  'ya yan yang yao ye yi yin ying yong you yu yuan yue yun ' +
  'wa wai wan wang wei wen weng wo wu').split(' ')));
const SEPARATORS = ['', '_', '-', '.'];
const DEFAULT_SURNAMES = Array.from('赵钱孙李周吴郑王冯陈褚卫蒋沈韩杨朱秦许何吕施张孔曹严华金魏陶姜戚谢邹喻柏水窦章云苏潘葛奚范彭郎鲁韦马苗方俞任袁柳鲍史唐费廉岑薛雷贺倪汤滕殷罗毕郝邬安常乐于傅皮卞齐康伍余元卜顾孟平黄和穆萧尹姚邵湛汪祁毛禹狄米贝明臧计伏成戴谈宋茅庞熊纪舒屈项祝董梁杜阮蓝闵席季麻强贾路娄江童颜郭梅盛林刁钟徐邱骆高夏蔡田樊胡凌霍虞万支柯管卢莫房解应宗丁宣邓郁单杭洪包左石崔吉龚程邢裴陆荣翁荀羊惠甄曲封储靳段富巫乌焦巴弓牧山谷车侯全班仰秋仲伊宫宁仇栾甘厉祖武符刘景詹束龙叶幸司韶郜黎蓟薄印宿白怀蒲邰从鄂索咸籍赖卓蔺屠蒙池乔阴胥苍闻莘党翟谭贡劳姬申扶堵冉宰郦雍桑桂濮牛寿通边扈燕冀郏浦尚农温别庄晏柴瞿阎充慕连茹习宦艾鱼容向古易慎戈廖庾终暨居衡步都耿满弘匡国文寇广禄阙东殳沃利蔚越夔隆师巩厍聂晁勾敖融冷訾辛阚那简饶空曾毋沙乜养鞠须丰巢关蒯相查后荆红游竺权逯盖益桓公').concat(['欧阳', '司马', '上官', '诸葛', '夏侯', '东方', '皇甫', '南宫', '慕容', '令狐']);

// The lists are naming suggestions, rather than real identities or records.
const CHINESE_CHARACTERS = {
  modern: {
    male: '宇辰奕泽睿轩航宸铭皓俊昊博瀚朗瑞彦凯晨烨熙霖骏逸然景恒亦远承旭尧毅洋钧维峰越卓祺哲桐翊扬煜川柏林沐言翰勋尘屹晟韬朔森淳潇诺曜源昱墨骁楠璟嘉佑程屿知行禹启彬斐澈书可清云安成修怀庭予明初唯星一凡少希岩东立新衡以绍礼亦',
    female: '悦宁依禾沐昕语桐芮欣妍瑶晴涵萱琪璇诗羽婧雅思妤菲娜怡玥汐珂琳茉岚瑾伊可安初柠夏洛漫清舒恬希恩知若溪悠予嘉苒星艺凝蔓乔蔚鹿昀祎允芊沁晗澜婉笙彤玲珊珺如心云然芷歆亦南晚蓝微迎歌映月锦贝柔曼楚婕俞洁灵采文姝玉雪榆杏榕晨妙媛冰露琦静颖敏慧馨雯子乐',
  },
  classic: {
    male: '承书景怀修远明礼谦之逸文墨清言知行云川庭柏松鹤岳玄璋珩砚笙尘衡章庭绍崇敬弘正德贤仁义信忠良秉诚慎允邦国君伯仲季子如亦以则思齐颂卿温翰昭渊晏霁朴尧舜禹臻祯彦甫韶定荣康济卓庸达启佑光元和乐安宁儒淮澄越澈望秋枫溪海山星月风雨雷辰朗宥豫锦素琢然南北东青白一鸣',
    female: '婉清兰芷若云书瑾瑜锦棠知微静柔淑娴雅仪素贞惠慧诗韵琴棋画墨笙歌月雪霜露秋春夏冬桃杏梅荷莲菱蓉竹兰菊萍蕊芳芬华英玉珠珍玲珑璇琼瑶璃珂珊珮璧琬玟琦瑛琳琪琰瑗婕媛姝嫣妍妤昭宛如意宁安和昭容颜语言怀悠然兮心悦思南风江洛湘沅溪潇汀晚朝暮初映照采采薇苓荇',
  },
  cute: {
    male: '乐阳安星小可米豆团萌暖晴晨甜圆果橙桃松竹夏冬秋春喜欢笑朗奇宁诺言雨风云海山林森川河叶花树芽铃鹿熊虎龙麟羽飞凡多优悠淘灵初一二七九十百千万子元宥佑恩嘉宝贝瑞福康祥祺悦宁恺凯昂扬畅达天天天天明皓昊宇轩航辰晨夕月亮光彩知行书画诗歌墨笙清和润泽源泉淳朴真诚善良勇健逸',
    female: '萌甜朵桃米糖芽芮星月露晓羽铃雪晴小可乐欢喜圆果橙柚杏梨莓樱花草竹叶夏冬秋春暖喵团贝宝心悦依柔软绵绒笑乖灵巧妮妞姗珊点豆苗思念悠安宁青蓝白红粉橘茉莉洛希汐初沐云雨鹿彤佳薇萤燕莺鹭鹊鹃雁蝶莹萍萱蓉兰荷莲馨绮瑰琉璃珠璐璇璨璧琅琬珑琼',
  },
};

const ENGLISH_FIRST_NAMES = {
  modern: {
    male: 'Liam Noah Oliver Elijah Mateo Lucas Levi Ezra Asher Leo Luca Ethan Mason Logan Aiden Jackson James Owen Dylan Wyatt Henry Hudson Grayson Lincoln Nolan Caleb Miles Roman Isaac Julian Connor Adrian Austin Eli Carter Theo Silas Kai Rowan Wesley Adam Bennett Brooks Cameron Declan Emmett Felix Finn Harrison Jasper Jude Maxwell Micah Parker Ryder Sawyer Sebastian Theo Zachary'.split(' '),
    female: 'Olivia Emma Amelia Ava Sophia Charlotte Isabella Mia Evelyn Harper Luna Ella Aria Lily Aurora Scarlett Violet Hazel Chloe Layla Nora Mila Ellie Stella Isla Zoe Naomi Lucy Ivy Willow Elena Maya Ruby Athena Audrey Claire Alice Avery Nova Sadie Quinn Piper Eden Emery Iris Sienna Eliza Cora Freya Maeve Emilia Rose Summer Wren Harper Clara Juniper'.split(' '),
  },
  classic: {
    male: 'James William Henry Thomas Edward Charles George Arthur Joseph Daniel Samuel David Benjamin Alexander Andrew Christopher Frederick Philip Richard Robert Nicholas Nathaniel Jonathan Peter Paul John Patrick Louis Victor Vincent Walter Albert Alfred Lawrence Theodore Hugh Francis Simon Stephen Anthony Martin Leonard Michael Matthew Timothy Edmund Ernest Cecil Raymond Roger Douglas Gregory Oliver Oscar Julian'.split(' '),
    female: 'Elizabeth Catherine Margaret Eleanor Victoria Anne Mary Jane Alice Beatrice Caroline Cecilia Charlotte Clara Dorothy Edith Florence Frances Grace Helen Irene Josephine Julia Laura Louise Lucille Lydia Madeleine Marian Martha Matilda Miriam Nancy Nora Pauline Pearl Rose Ruth Sarah Sylvia Theresa Vera Virginia Vivian Winifred Adelaide Agnes Alma Audrey Augusta Bridget Diana Esther Evelyn Harriet Isabel Lillian Rosalind'.split(' '),
  },
  cute: {
    male: 'Milo Theo Teddy Alfie Archie Benji Billy Bobby Benny Charlie Danny Eddie Eli Finn Freddie Gus Harry Jamie Joey Johnny Leo Louie Max Ollie Ozzy Percy Pip Remy Ritchie Robbie Robin Ronnie Rory Sammy Sonny Stevie Toby Tommy Wally Andy Alex Ash Beau Chip Cody Dale Drew Frankie Hugo Jack Jay Jess Kit Lenny Nico Otis Rudy'.split(' '),
    female: 'Lily Daisy Poppy Rosie Millie Maisie Ellie Evie Elsie Emmy Annie Bella Bonnie Coco Dolly Dottie Edie Effie Fifi Flora Gigi Goldie Gracie Hattie Holly Honey Josie Kitty Lacey Lottie Lulu Maddie Maggie Minnie Molly Nellie Penny Polly Posie Romy Ruby Sadie Sally Sunny Tilly Winnie Birdie Callie Cece Cherry Cleo Della Dixie Faye Jessie Kiki Lexie'.split(' '),
  },
};
const ENGLISH_SURNAMES = 'Adams Allen Anderson Bailey Baker Barnes Bell Bennett Brooks Brown Campbell Carter Clark Cole Collins Cooper Davis Edwards Ellis Evans Fisher Foster Fox Freeman Gray Green Griffin Hall Harris Hayes Hill Howard Hughes Hunt James Johnson Jones Kelly King Knight Lane Lee Lewis Long Martin Miller Mitchell Moore Morgan Morris Murphy Nelson Parker Perry Peterson Phillips Powell Price Reed Reid Reynolds Richardson Rivera Roberts Robinson Rogers Ross Russell Sanders Scott Shaw Simmons Smith Spencer Stone Sullivan Taylor Thompson Turner Walker Ward Watson Wells West White Williams Wilson Wood Woods Wright Young'.split(' ');
const USERNAME_WORDS = {
  modern: {
    adjectives: 'bright lucid cosmic neon pixel vivid agile clear clever fresh swift silver golden lunar solar urban quiet bold blue teal coral amber azure electric dynamic radiant sleek gentle curious stellar'.split(' '),
    nouns: 'orbit nova vector pixel comet atlas prism echo zenith cloud spark horizon pulse wave river forest breeze meadow summit canyon harbor bridge willow cedar fern blossom pebble acorn sunrise sunset'.split(' '),
  },
  classic: {
    adjectives: 'noble gentle quiet wise grand graceful golden silver velvet royal ancient timeless serene fair brave kind patient calm earnest mellow humble subtle tranquil honest lucid autumn winter silent tender green'.split(' '),
    nouns: 'oak elm cedar willow laurel ivy rose iris raven swan falcon heron fox deer wolf lion meadow river valley hill brook grove garden harbor lantern compass quill parchment castle sonnet'.split(' '),
  },
  cute: {
    adjectives: 'happy cozy fluffy tiny sunny sweet bubbly merry sleepy bouncy peachy rosy little fuzzy soft lucky jolly playful cuddly cheerful dandy dreamy minty sparkly zippy cherry gentle warm giggly spry snuggly'.split(' '),
    nouns: 'panda bunny kitten puppy otter koala duckling penguin hamster hedgehog bear cub fox cubby peach mango berry cookie waffle muffin donut mochi pudding jelly marshmallow sprout petal daisy bubble button cloud'.split(' '),
  },
};

function option(value, fallback) {
  return value === undefined ? fallback : value;
}

function checkOptions(options) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new Error('生成选项必须是一个对象。');
  }
}

function integer(value, minimum, maximum, label) {
  if (!Number.isInteger(value) || value < minimum || value > maximum) {
    throw new Error(`${label}必须是 ${minimum}–${maximum} 之间的整数。`);
  }
  return value;
}

function oneOf(value, choices, label) {
  if (!choices.includes(value)) throw new Error(`${label}选项无效。`);
  return value;
}

function secureRandomInteger(maximum) {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('当前浏览器无法提供安全随机数，请使用新版浏览器访问。');
  }
  // Discard the incomplete interval, so every possible index has equal odds.
  const limit = Math.floor(0x100000000 / maximum) * maximum;
  const value = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(value);
  } while (value[0] >= limit);
  return value[0] % maximum;
}

function pick(values) {
  return values[secureRandomInteger(values.length)];
}

function formatOptions(options) {
  const format = oneOf(option(options.format, 'random'), ['random', 'pinyin'], '生成方式');
  const capitalizeFirst = option(options.capitalizeFirst, false);
  if (typeof capitalizeFirst !== 'boolean') throw new Error('首字母大写选项必须为布尔值。');
  return { format, capitalizeFirst };
}

function symbolPool(source, label) {
  if (typeof source !== 'string' || !source.length || /[^\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e]/.test(source)) {
    throw new Error(`${label}符号请填写 ASCII 可见标点，不能包含字母、数字、空白或中文。`);
  }
  return Array.from(new Set(source));
}

function generatePinyin({ length, count, excluded, capitalizeFirst, symbolCharacters, label }) {
  const digits = Array.from('0123456789').filter((character) => !excluded.has(character));
  if (!digits.length) throw new Error('数字已被全部排除，请修改排除字符。');
  const symbols = symbolPool(symbolCharacters, label).filter((character) => !excluded.has(character));
  if (!symbols.length) throw new Error('末位符号已被全部排除，请修改符号或排除字符。');
  const allowed = (value) => Array.from(value).every((character) => !excluded.has(character));
  const syllables = PINYIN_SYLLABLES.filter(allowed);
  const firstSyllables = PINYIN_SYLLABLES.map((syllable) => capitalizeFirst ? syllable[0].toUpperCase() + syllable.slice(1) : syllable).filter(allowed);
  // Each reachable length records a minimum whole-syllable composition and its capacity.
  // Reserving the digit block and final symbol bounds this table to at most 62 letters.
  const maximumPrefix = length - 2;
  const minimum = Array(maximumPrefix + 1).fill(Infinity);
  const ways = Array(maximumPrefix + 1).fill(0);
  minimum[0] = 0;
  ways[0] = 1;
  for (let size = 1; size <= maximumPrefix; size += 1) {
    for (const syllable of syllables) {
      if (syllable.length > size) continue;
      const candidate = minimum[size - syllable.length] + 1;
      if (candidate < minimum[size]) {
        minimum[size] = candidate;
        ways[size] = ways[size - syllable.length];
      } else if (Number.isFinite(candidate) && candidate === minimum[size]) {
        ways[size] += ways[size - syllable.length];
      }
    }
  }
  const desiredPrefix = length - 1 - Math.max(1, Math.round((length - 1) / 3));
  let prefixLength = 0;
  let firstChoices = [];
  for (let size = 1; size <= maximumPrefix; size += 1) {
    const choices = firstSyllables.filter((syllable) => syllable.length <= size && Number.isFinite(minimum[size - syllable.length]));
    if (choices.length && (!prefixLength || Math.abs(size - desiredPrefix) < Math.abs(prefixLength - desiredPrefix))) {
      prefixLength = size;
      firstChoices = choices;
    }
  }
  if (!prefixLength) throw new Error('当前长度和排除字符无法组成完整拼音，请增加长度或放宽排除字符。');
  const syllableCount = Math.min(...firstChoices.map((syllable) => minimum[prefixLength - syllable.length] + 1));
  firstChoices = firstChoices.filter((syllable) => minimum[prefixLength - syllable.length] + 1 === syllableCount);
  const digitCount = length - prefixLength - 1;
  const prefixCapacity = firstChoices.reduce((sum, syllable) => sum + ways[prefixLength - syllable.length], 0);
  const capacity = prefixCapacity * (digits.length ** digitCount) * symbols.length;
  return uniqueValues(() => {
    let prefix = pick(firstChoices);
    let remaining = prefixLength - prefix.length;
    while (remaining > 0) {
      const choices = syllables.filter((syllable) => syllable.length <= remaining && minimum[remaining - syllable.length] + 1 === minimum[remaining]);
      const next = pick(choices);
      prefix += next;
      remaining -= next.length;
    }
    let digitBlock = '';
    for (let index = 0; index < digitCount; index += 1) digitBlock += pick(digits);
    return prefix + digitBlock + pick(symbols);
  }, count, label, capacity);
}

function uniqueValues(create, count, label, capacity = Infinity) {
  if (count > capacity) {
    throw new Error(`当前选项最多只能生成 ${capacity} 个不同的${label}，请减少数量或放宽选项。`);
  }
  const values = new Set();
  const maximumAttempts = Math.max(1000, count * 300);
  for (let attempt = 0; attempt < maximumAttempts && values.size < count; attempt += 1) {
    values.add(create());
  }
  if (values.size !== count) {
    throw new Error(`当前选项未能生成足够多的不同${label}，请减少数量或放宽选项后重试。`);
  }
  return Array.from(values);
}

export function generatePasswords(options = {}) {
  checkOptions(options);
  const { format, capitalizeFirst } = formatOptions(options);
  const length = integer(option(options.length, 16), 4, 64, '密码长度');
  const count = integer(option(options.count, 5), 1, 100, '生成数量');
  const excludeSimilar = option(options.excludeSimilar, true);
  if (typeof excludeSimilar !== 'boolean') throw new Error('排除相似字符选项必须为布尔值。');
  const exclude = option(options.exclude, '');
  if (typeof exclude !== 'string') throw new Error('自定义排除字符必须为文本。');
  const excluded = new Set(Array.from(exclude + (excludeSimilar ? SIMILAR_CHARACTERS : '')));
  for (const [key, label] of PASSWORD_GROUPS) {
    if (typeof option(options[key], true) !== 'boolean') throw new Error(`${label}选项必须为布尔值。`);
  }
  if (format === 'pinyin') {
    return generatePinyin({ length, count, excluded, capitalizeFirst, symbolCharacters: option(options.symbolCharacters, PASSWORD_GROUPS[3][2]), label: '密码' });
  }
  if (capitalizeFirst && options.upper === false) throw new Error('首字母大写需要勾选大写字母。');
  const groups = [];
  let uppercase = [];
  for (const [key, label, characters] of PASSWORD_GROUPS) {
    const enabled = option(options[key], true);
    if (typeof enabled !== 'boolean') throw new Error(`${label}选项必须为布尔值。`);
    if (!enabled) continue;
    const allowed = Array.from(characters).filter((character) => !excluded.has(character));
    if (!allowed.length) throw new Error(`${label}已被全部排除，请修改排除字符或取消该字符组。`);
    groups.push(allowed);
    if (key === 'upper') uppercase = allowed;
  }
  if (!groups.length) throw new Error('请至少选择一种密码字符类型。');
  if (length < groups.length) throw new Error('密码长度不足以包含所有选定字符类型。');
  const pool = groups.flat();
  const create = () => {
    const first = capitalizeFirst ? pick(uppercase) : '';
    const characters = groups.filter((group) => !first || !group.includes(first)).map((group) => pick(group));
    while (characters.length + first.length < length) characters.push(pick(pool));
    for (let index = characters.length - 1; index > 0; index -= 1) {
      const swapIndex = secureRandomInteger(index + 1);
      [characters[index], characters[swapIndex]] = [characters[swapIndex], characters[index]];
    }
    return first + characters.join('');
  };
  const capacity = capitalizeFirst ? uppercase.length * (pool.length ** (length - 1)) : pool.length ** length;
  return uniqueValues(create, count, '密码', capacity);
}

export function generateAccounts(options = {}) {
  checkOptions(options);
  const { format, capitalizeFirst } = formatOptions(options);
  const length = integer(option(options.length, 12), 4, 64, '账号名长度');
  const count = integer(option(options.count, 5), 1, 100, '生成数量');
  const excludeSimilar = option(options.excludeSimilar, true);
  const startWithLetter = option(options.startWithLetter, true);
  if (typeof excludeSimilar !== 'boolean') throw new Error('排除相似字符选项必须为布尔值。');
  if (typeof startWithLetter !== 'boolean') throw new Error('字母开头选项必须为布尔值。');
  for (const [key, label] of PASSWORD_GROUPS) {
    if (typeof option(options[key], key === 'lower' || key === 'digits') !== 'boolean') throw new Error(`${label}选项必须为布尔值。`);
  }
  if (format === 'pinyin') {
    const excluded = new Set(excludeSimilar ? Array.from(SIMILAR_CHARACTERS) : []);
    return generatePinyin({ length, count, excluded, capitalizeFirst, symbolCharacters: option(options.symbolCharacters, '_.-'), label: '账号名' });
  }
  if (capitalizeFirst && !option(options.upper, false)) throw new Error('首字母大写需要勾选大写字母。');

  const groups = [];
  const letters = [];
  let uppercase = [];
  for (const [key, label, characters] of PASSWORD_GROUPS) {
    const enabled = option(options[key], key === 'lower' || key === 'digits');
    if (typeof enabled !== 'boolean') throw new Error(`${label}选项必须为布尔值。`);
    if (!enabled) continue;
    let source = characters;
    if (key === 'symbols') {
      source = option(options.symbolCharacters, '_.-');
      symbolPool(source, '账号名');
    }
    const allowed = Array.from(new Set(source)).filter((character) => !excludeSimilar || !SIMILAR_CHARACTERS.includes(character));
    if (!allowed.length) throw new Error(`${label}已被全部排除，请修改符号或关闭排除相似字符。`);
    groups.push(allowed);
    if (key === 'upper' || key === 'lower') letters.push(...allowed);
    if (key === 'upper') uppercase = allowed;
  }
  if (!groups.length) throw new Error('请至少选择一种账号名字符类型。');
  if (startWithLetter && !letters.length) throw new Error('字母开头需要勾选大写字母或小写字母；生成纯数字或纯符号账号名时请关闭字母开头。');

  const pool = groups.flat();
  const create = () => {
    const first = capitalizeFirst ? pick(uppercase) : startWithLetter ? pick(letters) : '';
    // A leading letter already fulfills its own group; reserve one of every other group.
    const characters = groups.filter((group) => !first || !group.includes(first)).map((group) => pick(group));
    while (characters.length + first.length < length) characters.push(pick(pool));
    for (let index = characters.length - 1; index > 0; index -= 1) {
      const swapIndex = secureRandomInteger(index + 1);
      [characters[index], characters[swapIndex]] = [characters[swapIndex], characters[index]];
    }
    return first + characters.join('');
  };
  const prefixLetters = capitalizeFirst ? uppercase : startWithLetter ? letters : [];
  const capacity = prefixLetters.length ? prefixLetters.length * (pool.length ** (length - 1)) : pool.length ** length;
  return uniqueValues(create, count, '账号名', capacity);
}

function firstNameCandidates(style, gender, source) {
  const groups = source[style];
  const candidates = gender === 'any' ? [...groups.male, ...groups.female] : groups[gender];
  return Array.from(new Set(candidates));
}

export function generateNames(options = {}) {
  checkOptions(options);
  const kind = oneOf(option(options.kind, 'zh'), ['zh', 'en', 'username'], '名字类型');
  const count = integer(option(options.count, 5), 1, 100, '生成数量');
  const style = oneOf(option(options.style, 'modern'), ['modern', 'classic', 'cute'], '名字风格');
  const gender = oneOf(option(options.gender, 'any'), ['any', 'male', 'female'], '名字倾向');

  if (kind === 'zh') {
    const nameLength = oneOf(option(options.nameLength, 3), [2, 3], '姓名字数');
    const surname = option(options.surname, '');
    if (typeof surname !== 'string' || (surname.trim() && !/^\p{Script=Han}{1,4}$/u.test(surname.trim()))) {
      throw new Error('自定义姓氏请填写 1–4 个中文汉字，或留空使用随机姓氏。');
    }
    const surnames = surname.trim() ? [surname.trim()] : DEFAULT_SURNAMES;
    const characters = firstNameCandidates(style, gender, CHINESE_CHARACTERS);
    // The control denotes one or two given-name characters even for compound surnames.
    const givenLength = nameLength - 1;
    const capacity = surnames.length * characters.length * (givenLength === 2 ? characters.length - 1 : 1);
    return uniqueValues(() => {
      const first = pick(characters);
      const second = givenLength === 2 ? pick(characters.filter((character) => character !== first)) : '';
      return `${pick(surnames)}${first}${second}`;
    }, count, '姓名', capacity);
  }

  if (kind === 'en') {
    const firstNames = firstNameCandidates(style, gender, ENGLISH_FIRST_NAMES);
    return uniqueValues(() => `${pick(firstNames)} ${pick(ENGLISH_SURNAMES)}`, count, '英文名字', firstNames.length * ENGLISH_SURNAMES.length);
  }

  const separator = oneOf(option(options.separator, ''), SEPARATORS, '分隔符');
  const digitCount = oneOf(option(options.digitCount, 0), [0, 2, 4], '数字后缀位数');
  const { adjectives, nouns } = USERNAME_WORDS[style];
  const capacity = adjectives.length * nouns.length * (10 ** digitCount);
  return uniqueValues(() => {
    const digits = digitCount ? String(secureRandomInteger(10 ** digitCount)).padStart(digitCount, '0') : '';
    return `${pick(adjectives)}${separator}${pick(nouns)}${digits}`;
  }, count, '用户名', capacity);
}
