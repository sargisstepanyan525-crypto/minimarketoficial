// Nutrition / composition data per product (per 100 g or 100 ml), keyed by the exact
// Georgian name in products.json.
// IMPORTANT: TYPICAL, APPROXIMATE values for the product type - NOT manufacturer label data.
// Edit any entry to match the real package. Fields: k = food|drink|nonfood, u = g|ml,
// n = [kcal, fat, carbs, sugars, protein, salt] (null = unknown), i = typical ingredient
// tokens, a = possible allergens, alc = contains alcohol, s = "keep away from children".
const NUTRI_DATA = {
 "ლატინო ყავა სომხური პრიზიანი": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "coffee"
  ]
 },
 "ტუალეტის ქაღალდი ელფი": {
  "k": "nonfood"
 },
 "ტუალტის ქაღალდი 65": {
  "k": "nonfood"
 },
 "სარეცხის ფხვნილი orei": {
  "k": "nonfood",
  "s": true
 },
 "სარეცხის საშვალება FAiRY": {
  "k": "nonfood",
  "s": true
 },
 "წვენი ჯუსა": {
  "k": "drink",
  "u": "ml",
  "n": [
   45,
   0.1,
   11,
   10.5,
   0.3,
   0.01
  ],
  "i": [
   "water",
   "fruit_juice",
   "sugar",
   "citric_acid"
  ]
 },
 "კოკ-კოლა კლასიკი": {
  "k": "drink",
  "u": "ml",
  "n": [
   42,
   0,
   10.6,
   10.6,
   0,
   0.01
  ],
  "i": [
   "water",
   "carbon_dioxide",
   "sugar",
   "colour_caramel",
   "phosphoric_acid",
   "flavourings",
   "caffeine"
  ]
 },
 "ფანტა": {
  "k": "drink",
  "u": "ml",
  "n": [
   38,
   0,
   9,
   9,
   0,
   0.01
  ],
  "i": [
   "water",
   "carbon_dioxide",
   "sugar",
   "orange_juice",
   "citric_acid",
   "flavourings"
  ]
 },
 "ზეთის ხილი სომხური ALLEO ": {
  "k": "food",
  "u": "g",
  "n": [
   130,
   12,
   3,
   0.5,
   1,
   3.0
  ],
  "i": [
   "olives",
   "water",
   "salt"
  ]
 },
 "ქათმის ბარკალი უკრაინული": {
  "k": "food",
  "u": "g",
  "n": [
   160,
   9,
   0,
   0,
   18,
   0.2
  ],
  "i": [
   "chicken_meat"
  ]
 },
 "მაკარონი ერიშტა": {
  "k": "food",
  "u": "g",
  "n": [
   350,
   1.5,
   72,
   3,
   12,
   0.02
  ],
  "i": [
   "wheat_flour"
  ],
  "a": [
   "gluten"
  ]
 },
 "მაკარონი ანკარ თურქული": {
  "k": "food",
  "u": "g",
  "n": [
   350,
   1.5,
   72,
   3,
   12,
   0.02
  ],
  "i": [
   "wheat_flour"
  ],
  "a": [
   "gluten"
  ]
 },
 "იმპერიის გემო მცენარული ერბო სომხური 400 გრ": {
  "k": "food",
  "u": "g",
  "n": [
   740,
   82,
   0.5,
   0.5,
   0.3,
   0.1
  ],
  "i": [
   "vegetable_oil",
   "water",
   "salt",
   "emulsifiers"
  ]
 },
 "არაყი ხლებნაია რუსული": {
  "k": "drink",
  "u": "ml",
  "n": [
   231,
   0,
   0,
   0,
   0,
   0
  ],
  "i": [
   "ethanol",
   "water"
  ],
  "alc": true
 },
 "მეზსუმზირა ოტ მარტინა ": {
  "k": "food",
  "u": "g",
  "n": [
   580,
   50,
   20,
   3,
   20,
   0.05
  ],
  "i": [
   "sunflower_seeds"
  ]
 },
 "მზესუმზირა ოტ მარტინა მარილიანი": {
  "k": "food",
  "u": "g",
  "n": [
   580,
   50,
   20,
   3,
   20,
   1.5
  ],
  "i": [
   "sunflower_seeds",
   "salt"
  ]
 },
 "მზესუმზირა მოლოდოჟნი": {
  "k": "food",
  "u": "g",
  "n": [
   580,
   50,
   20,
   3,
   20,
   0.05
  ],
  "i": [
   "sunflower_seeds"
  ]
 },
 "მზესუმზირა მოლოდოჟნი მარილიანი": {
  "k": "food",
  "u": "g",
  "n": [
   580,
   50,
   20,
   3,
   20,
   1.5
  ],
  "i": [
   "sunflower_seeds",
   "salt"
  ]
 },
 "შოკოლადი ტიმი რუსული 0.5კგ": {
  "k": "food",
  "u": "g",
  "n": [
   535,
   30,
   58,
   54,
   7,
   0.2
  ],
  "i": [
   "sugar",
   "cocoa_butter",
   "cocoa",
   "milk_powder",
   "soy_lecithin"
  ],
  "a": [
   "milk",
   "soy"
  ]
 },
 "ტომატის პასტა ელდორადო": {
  "k": "food",
  "u": "g",
  "n": [
   80,
   0.4,
   16,
   12,
   4,
   0.5
  ],
  "i": [
   "tomatoes",
   "salt"
  ]
 },
 "ხიზილალა არტფუდი სომხური": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": []
 },
 "ხიზილალა არტფუდი სომხური მწარე": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": []
 },
 "ჩიფსი ოტ მარტინა": {
  "k": "food",
  "u": "g",
  "n": [
   530,
   32,
   52,
   1,
   6,
   1.5
  ],
  "i": [
   "potatoes",
   "vegetable_oil",
   "salt",
   "flavourings"
  ]
 },
 "ოტ მარტინა ჩიფსი ბალიში": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": []
 },
 "ოტ მარტინა მზესუმზირა ზოლიანი": {
  "k": "food",
  "u": "g",
  "n": [
   580,
   50,
   20,
   3,
   20,
   0.05
  ],
  "i": [
   "sunflower_seeds"
  ]
 },
 "ოტ მარტინა მზესუმზირა ზოლიანი მარილიანი": {
  "k": "food",
  "u": "g",
  "n": [
   580,
   50,
   20,
   3,
   20,
   1.5
  ],
  "i": [
   "sunflower_seeds",
   "salt"
  ]
 },
 "ქათმის ფრთა": {
  "k": "food",
  "u": "g",
  "n": [
   200,
   14,
   0,
   0,
   17.5,
   0.2
  ],
  "i": [
   "chicken_meat"
  ]
 },
 "ქათმის ფილე": {
  "k": "food",
  "u": "g",
  "n": [
   115,
   2,
   0,
   0,
   23,
   0.2
  ],
  "i": [
   "chicken_meat"
  ]
 },
 "გაყინული ღორის ხორცი": {
  "k": "food",
  "u": "g",
  "n": [
   240,
   20,
   0,
   0,
   17,
   0.15
  ],
  "i": [
   "pork"
  ]
 },
 "შავი საპონი 72%": {
  "k": "nonfood"
 },
 "სუფრის მარილი": {
  "k": "food",
  "u": "g",
  "n": [
   0,
   0,
   0,
   0,
   0,
   99.5
  ],
  "i": [
   "salt"
  ]
 },
 "კიტრი ქართული 1კგ": {
  "k": "food",
  "u": "g",
  "n": [
   15,
   0.1,
   3.6,
   1.7,
   0.7,
   0
  ],
  "i": [
   "cucumbers"
  ]
 },
 "პომიდორი ქართული 1კგ": {
  "k": "food",
  "u": "g",
  "n": [
   18,
   0.2,
   3.9,
   2.6,
   0.9,
   0.01
  ],
  "i": [
   "tomatoes"
  ]
 },
 "კოკა-კოლა ქილა 150 მლ.": {
  "k": "drink",
  "u": "ml",
  "n": [
   42,
   0,
   10.6,
   10.6,
   0,
   0.01
  ],
  "i": [
   "water",
   "carbon_dioxide",
   "sugar",
   "colour_caramel",
   "phosphoric_acid",
   "flavourings",
   "caffeine"
  ]
 },
 "ფანტა ქილა 150 მლ.": {
  "k": "drink",
  "u": "ml",
  "n": [
   38,
   0,
   9,
   9,
   0,
   0.01
  ],
  "i": [
   "water",
   "carbon_dioxide",
   "sugar",
   "orange_juice",
   "citric_acid",
   "flavourings"
  ]
 },
 "ასანთი ლეოპარდი 1 შეკვრა": {
  "k": "nonfood",
  "s": true
 },
 "მინირალური წყალი ლიკანი 1ლ.": {
  "k": "drink",
  "u": "ml",
  "n": [
   0,
   0,
   0,
   0,
   0,
   null
  ],
  "i": [
   "water",
   "minerals"
  ]
 },
 "მინირალური წყალი ნაბეღლავი 1ლ.": {
  "k": "drink",
  "u": "ml",
  "n": [
   0,
   0,
   0,
   0,
   0,
   null
  ],
  "i": [
   "water",
   "minerals"
  ]
 },
 "მინირალური წყალი ბორჯომი 1ლ.": {
  "k": "drink",
  "u": "ml",
  "n": [
   0,
   0,
   0,
   0,
   0,
   null
  ],
  "i": [
   "water",
   "minerals"
  ]
 },
 "ენერგეტიკული სასმელი- ,,ბერნი,, 0.25 მლ": {
  "k": "drink",
  "u": "ml",
  "n": [
   45,
   0,
   11,
   11,
   0,
   0.1
  ],
  "i": [
   "water",
   "carbon_dioxide",
   "sugar",
   "caffeine",
   "taurine",
   "flavourings"
  ]
 },
 "შესქელებული რძის შემცვლელი პროდუქტი ელდორადო": {
  "k": "food",
  "u": "g",
  "n": [
   320,
   8,
   55,
   55,
   7,
   0.2
  ],
  "i": [
   "milk_powder",
   "sugar",
   "vegetable_oil",
   "water"
  ],
  "a": [
   "milk"
  ]
 },
 "წიწიბურა ოლინპი 0.8კგ": {
  "k": "food",
  "u": "g",
  "n": [
   345,
   3.4,
   68,
   1.5,
   12.5,
   0.01
  ],
  "i": [
   "buckwheat"
  ]
 },
 "ბრინჯი ოლიმპი 0.8კგ": {
  "k": "food",
  "u": "g",
  "n": [
   350,
   0.6,
   78,
   0.1,
   7,
   0.01
  ],
  "i": [
   "rice"
  ]
 },
 "კეჩუპი პრემო კლასიკური": {
  "k": "food",
  "u": "g",
  "n": [
   100,
   0.1,
   24,
   21,
   1.2,
   1.8
  ],
  "i": [
   "tomatoes",
   "sugar",
   "vinegar",
   "salt",
   "spices"
  ]
 },
 "სპრედი რძის სამყარო ალპენ მილკ": {
  "k": "food",
  "u": "g",
  "n": [
   640,
   70,
   0.6,
   0.5,
   0.7,
   0.8
  ],
  "i": [
   "milk_fat",
   "vegetable_oil",
   "water",
   "salt"
  ],
  "a": [
   "milk"
  ]
 },
 "ყავა მეამა": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "coffee"
  ]
 },
 "სწრაფი მომზადების ვერმიშელი საქონლის": {
  "k": "food",
  "u": "g",
  "n": [
   440,
   17,
   62,
   2,
   9,
   4.0
  ],
  "i": [
   "wheat_flour",
   "vegetable_oil",
   "salt",
   "flavourings",
   "spices"
  ],
  "a": [
   "gluten"
  ]
 },
 "საკვები სოდა 0.5კგ": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "sodium_bicarbonate"
  ]
 },
 "წყალი მთის 0.5ლ.": {
  "k": "drink",
  "u": "ml",
  "n": [
   0,
   0,
   0,
   0,
   0,
   null
  ],
  "i": [
   "water"
  ]
 },
 "მაიონეზი ალივიე პროვანსალი 200გრ": {
  "k": "food",
  "u": "g",
  "n": [
   620,
   67,
   3,
   2,
   0.8,
   1.2
  ],
  "i": [
   "vegetable_oil",
   "water",
   "egg_yolk",
   "vinegar",
   "mustard",
   "salt",
   "sugar"
  ],
  "a": [
   "eggs",
   "mustard"
  ]
 },
 "სალფეთქი სელპაკი": {
  "k": "nonfood"
 },
 "სამზარეულოს სალფეთქი": {
  "k": "nonfood"
 },
 "სალფეტქი SUN": {
  "k": "nonfood"
 },
 "იაშკინო ვაფლი შოკოლადის 200 გრ.": {
  "k": "food",
  "u": "g",
  "n": [
   520,
   26,
   66,
   38,
   5,
   0.3
  ],
  "i": [
   "wheat_flour",
   "sugar",
   "vegetable_fat",
   "cocoa",
   "milk_powder",
   "soy_lecithin"
  ],
  "a": [
   "gluten",
   "milk",
   "soy"
  ]
 },
 "ვაფლი იაშკინო სხვა და სხვა": {
  "k": "food",
  "u": "g",
  "n": [
   520,
   26,
   66,
   38,
   5,
   0.3
  ],
  "i": [
   "wheat_flour",
   "sugar",
   "vegetable_fat",
   "cocoa",
   "milk_powder",
   "soy_lecithin"
  ],
  "a": [
   "gluten",
   "milk",
   "soy"
  ]
 },
 "შოკოლადი კნაჟესკი 1 კგ.": {
  "k": "food",
  "u": "g",
  "n": [
   535,
   30,
   58,
   54,
   7,
   0.2
  ],
  "i": [
   "sugar",
   "cocoa_butter",
   "cocoa",
   "milk_powder",
   "soy_lecithin"
  ],
  "a": [
   "milk",
   "soy"
  ]
 },
 "გრანდ ქენდი შოკოლადი ჩირის ასორტი": {
  "k": "food",
  "u": "g",
  "n": [
   420,
   18,
   60,
   48,
   5,
   0.1
  ],
  "i": [
   "sugar",
   "cocoa",
   "dried_fruit",
   "vegetable_fat",
   "soy_lecithin"
  ],
  "a": [
   "milk",
   "soy"
  ]
 },
 "სუჯუხი ბეკონ პროდუქტი სომხეთი": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "meat",
   "salt",
   "spices"
  ]
 },
 "ბასტურმა ბეკონ პროდუქტი სომხეთი": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "meat",
   "salt",
   "spices"
  ]
 },
 "ლუდი კილიკია 0.33 სომხური": {
  "k": "drink",
  "u": "ml",
  "n": [
   43,
   0,
   3.6,
   0.3,
   0.4,
   0.01
  ],
  "i": [
   "water",
   "barley_malt",
   "yeast"
  ],
  "a": [
   "gluten"
  ],
  "alc": true
 },
 "ლუდი დილიჯანი 0.33 სომხური": {
  "k": "drink",
  "u": "ml",
  "n": [
   43,
   0,
   3.6,
   0.3,
   0.4,
   0.01
  ],
  "i": [
   "water",
   "barley_malt",
   "yeast"
  ],
  "a": [
   "gluten"
  ],
  "alc": true
 },
 "საწმენდი გუპკა": {
  "k": "nonfood"
 },
 "ხელთათმანი ერთჯერადი": {
  "k": "nonfood"
 },
 "სველი ხელსახოცი": {
  "k": "nonfood"
 },
 "ქათმის ბულიონი გალინა ბლანკა": {
  "k": "food",
  "u": "g",
  "n": [
   240,
   11,
   28,
   5,
   9,
   48
  ],
  "i": [
   "salt",
   "vegetable_fat",
   "flavour_enhancer",
   "spices",
   "chicken_flavour"
  ]
 },
 "საქონლის ბულიონი გალინა ბლანკა": {
  "k": "food",
  "u": "g",
  "n": [
   240,
   11,
   28,
   5,
   9,
   48
  ],
  "i": [
   "salt",
   "vegetable_fat",
   "flavour_enhancer",
   "spices",
   "beef_flavour"
  ]
 },
 "საფუარი მშრალი პაკმაია 100 გრ.": {
  "k": "food",
  "u": "g",
  "n": [
   325,
   7.5,
   41,
   null,
   40,
   0.1
  ],
  "i": [
   "yeast"
  ]
 },
 "საფუარი მშრალი 100 გრ. ": {
  "k": "food",
  "u": "g",
  "n": [
   325,
   7.5,
   41,
   null,
   40,
   0.1
  ],
  "i": [
   "yeast"
  ]
 },
 "ტილოები გერმანული": {
  "k": "nonfood"
 },
 "ნაჭერი მრავალჯერადი ჩინური": {
  "k": "nonfood"
 },
 "ვანილი სომხური წარმოების ": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "vanillin"
  ]
 },
 "ვანილი თურქული": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "vanillin"
  ]
 },
 "ნიორი სუნელი სომხური": {
  "k": "food",
  "u": "g",
  "n": [
   330,
   0.7,
   73,
   2.4,
   16.6,
   0.1
  ],
  "i": [
   "garlic"
  ]
 },
 "კურკუმა სუნელი სომხური": {
  "k": "food",
  "u": "g",
  "n": [
   310,
   3.3,
   67,
   3.2,
   9.7,
   0.1
  ],
  "i": [
   "turmeric"
  ]
 },
 "ქარი ინდური სუნელი სომხური ბრენდი კს რესურსი": {
  "k": "food",
  "u": "g",
  "n": [
   325,
   14,
   55,
   2.8,
   14,
   0.1
  ],
  "i": [
   "spice_blend"
  ]
 },
 "როზმარინი სომხური კს რესურსი": {
  "k": "food",
  "u": "g",
  "n": [
   330,
   15,
   64,
   null,
   5,
   0.1
  ],
  "i": [
   "rosemary"
  ]
 },
 "რეჰანი სუნელი სომხური კს რესურსი": {
  "k": "food",
  "u": "g",
  "n": [
   235,
   4,
   48,
   null,
   23,
   0.1
  ],
  "i": [
   "basil"
  ]
 },
 "ბარბარისი მშრალი სომხური კს რესურსი": {
  "k": "food",
  "u": "g",
  "n": null,
  "i": [
   "barberry"
  ]
 },
 "შვრიის ფანტელი სოლნიშკო 0.5 კგ ": {
  "k": "food",
  "u": "g",
  "n": [
   370,
   7,
   62,
   1,
   13,
   0.02
  ],
  "i": [
   "oats"
  ],
  "a": [
   "gluten"
  ]
 },
 "საპონი ხელის dalan ": {
  "k": "nonfood"
 }
};

const NUTRI_TOKENS = {
 "water": {
  "ka": "წყალი",
  "en": "Water",
  "ru": "Вода",
  "hy": "Ջուր",
  "tr": "Su",
  "zh": "水"
 },
 "sugar": {
  "ka": "შაქარი",
  "en": "Sugar",
  "ru": "Сахар",
  "hy": "Շաքար",
  "tr": "Şeker",
  "zh": "糖"
 },
 "carbon_dioxide": {
  "ka": "ნახშირორჟანგი",
  "en": "Carbon dioxide",
  "ru": "Углекислый газ",
  "hy": "Ածխաթթու գազ",
  "tr": "Karbondioksit",
  "zh": "二氧化碳"
 },
 "colour_caramel": {
  "ka": "კარამელის საღებავი",
  "en": "Caramel colour",
  "ru": "Краситель карамельный",
  "hy": "Կարամելային ներկանյութ",
  "tr": "Karamel rengi",
  "zh": "焦糖色素"
 },
 "phosphoric_acid": {
  "ka": "ფოსფორმჟავა",
  "en": "Phosphoric acid",
  "ru": "Фосфорная кислота",
  "hy": "Ֆոսֆորական թթու",
  "tr": "Fosforik asit",
  "zh": "磷酸"
 },
 "flavourings": {
  "ka": "არომატიზატორები",
  "en": "Flavourings",
  "ru": "Ароматизаторы",
  "hy": "Համեղանյութեր",
  "tr": "Aromalar",
  "zh": "香精"
 },
 "caffeine": {
  "ka": "კოფეინი",
  "en": "Caffeine",
  "ru": "Кофеин",
  "hy": "Կոֆեին",
  "tr": "Kafein",
  "zh": "咖啡因"
 },
 "orange_juice": {
  "ka": "ფორთოხლის წვენი",
  "en": "Orange juice",
  "ru": "Апельсиновый сок",
  "hy": "Նարնջի հյութ",
  "tr": "Portakal suyu",
  "zh": "橙汁"
 },
 "citric_acid": {
  "ka": "ლიმონმჟავა",
  "en": "Citric acid",
  "ru": "Лимонная кислота",
  "hy": "Կիտրոնաթթու",
  "tr": "Sitrik asit",
  "zh": "柠檬酸"
 },
 "fruit_juice": {
  "ka": "ხილის წვენი (კონცენტრატი)",
  "en": "Fruit juice (concentrate)",
  "ru": "Фруктовый сок (концентрат)",
  "hy": "Մրգային հյութ (խտանյութ)",
  "tr": "Meyve suyu (konsantre)",
  "zh": "水果汁（浓缩）"
 },
 "minerals": {
  "ka": "მინერალური მარილები",
  "en": "Mineral salts",
  "ru": "Минеральные соли",
  "hy": "Հանքային աղեր",
  "tr": "Mineral tuzlar",
  "zh": "矿物盐"
 },
 "taurine": {
  "ka": "ტაურინი",
  "en": "Taurine",
  "ru": "Таурин",
  "hy": "Տաուրին",
  "tr": "Taurin",
  "zh": "牛磺酸"
 },
 "barley_malt": {
  "ka": "ქერის ალაო",
  "en": "Barley malt",
  "ru": "Ячменный солод",
  "hy": "Գարու ածիկ",
  "tr": "Arpa maltı",
  "zh": "大麦芽"
 },
 "yeast": {
  "ka": "საფუარი",
  "en": "Yeast",
  "ru": "Дрожжи",
  "hy": "Խմորիչ",
  "tr": "Maya",
  "zh": "酵母"
 },
 "ethanol": {
  "ka": "ეთილის სპირტი",
  "en": "Ethanol (alcohol)",
  "ru": "Этиловый спирт",
  "hy": "Էթիլային սպիրտ",
  "tr": "Etil alkol",
  "zh": "乙醇"
 },
 "sunflower_seeds": {
  "ka": "მზესუმზირის თესლი",
  "en": "Sunflower seeds",
  "ru": "Семена подсолнечника",
  "hy": "Արևածաղկի սերմեր",
  "tr": "Ayçekirdeği",
  "zh": "葵花籽"
 },
 "salt": {
  "ka": "მარილი",
  "en": "Salt",
  "ru": "Соль",
  "hy": "Աղ",
  "tr": "Tuz",
  "zh": "盐"
 },
 "potatoes": {
  "ka": "კარტოფილი",
  "en": "Potatoes",
  "ru": "Картофель",
  "hy": "Կարտոֆիլ",
  "tr": "Patates",
  "zh": "土豆"
 },
 "vegetable_oil": {
  "ka": "მცენარეული ზეთი",
  "en": "Vegetable oil",
  "ru": "Растительное масло",
  "hy": "Բուսական ձեթ",
  "tr": "Bitkisel yağ",
  "zh": "植物油"
 },
 "chicken_meat": {
  "ka": "ქათმის ხორცი",
  "en": "Chicken meat",
  "ru": "Куриное мясо",
  "hy": "Հավի միս",
  "tr": "Tavuk eti",
  "zh": "鸡肉"
 },
 "pork": {
  "ka": "ღორის ხორცი",
  "en": "Pork",
  "ru": "Свинина",
  "hy": "Խոզի միս",
  "tr": "Domuz eti",
  "zh": "猪肉"
 },
 "cucumbers": {
  "ka": "კიტრი",
  "en": "Cucumbers",
  "ru": "Огурцы",
  "hy": "Վարունգ",
  "tr": "Salatalık",
  "zh": "黄瓜"
 },
 "tomatoes": {
  "ka": "პომიდორი",
  "en": "Tomatoes",
  "ru": "Помидоры",
  "hy": "Լոլիկ",
  "tr": "Domates",
  "zh": "番茄"
 },
 "wheat_flour": {
  "ka": "ხორბლის ფქვილი",
  "en": "Wheat flour",
  "ru": "Пшеничная мука",
  "hy": "Ցորենի ալյուր",
  "tr": "Buğday unu",
  "zh": "小麦粉"
 },
 "spices": {
  "ka": "სანელებლები",
  "en": "Spices",
  "ru": "Специи",
  "hy": "Համեմունքներ",
  "tr": "Baharatlar",
  "zh": "香料"
 },
 "flavour_enhancer": {
  "ka": "გემოს გამაძლიერებელი",
  "en": "Flavour enhancer",
  "ru": "Усилитель вкуса",
  "hy": "Համի ուժեղացուցիչ",
  "tr": "Lezzet artırıcı",
  "zh": "增味剂"
 },
 "rice": {
  "ka": "ბრინჯი",
  "en": "Rice",
  "ru": "Рис",
  "hy": "Բրինձ",
  "tr": "Pirinç",
  "zh": "大米"
 },
 "buckwheat": {
  "ka": "წიწიბურა",
  "en": "Buckwheat",
  "ru": "Гречневая крупа",
  "hy": "Հնդկացորեն",
  "tr": "Karabuğday",
  "zh": "荞麦"
 },
 "oats": {
  "ka": "შვრია",
  "en": "Oats",
  "ru": "Овёс",
  "hy": "Վարսակ",
  "tr": "Yulaf",
  "zh": "燕麦"
 },
 "emulsifiers": {
  "ka": "ემულგატორები",
  "en": "Emulsifiers",
  "ru": "Эмульгаторы",
  "hy": "Էմուլգատորներ",
  "tr": "Emülgatörler",
  "zh": "乳化剂"
 },
 "milk_fat": {
  "ka": "რძის ცხიმი",
  "en": "Milk fat",
  "ru": "Молочный жир",
  "hy": "Կաթնային յուղ",
  "tr": "Süt yağı",
  "zh": "乳脂"
 },
 "vinegar": {
  "ka": "ძმარი",
  "en": "Vinegar",
  "ru": "Уксус",
  "hy": "Քացախ",
  "tr": "Sirke",
  "zh": "醋"
 },
 "egg_yolk": {
  "ka": "კვერცხის გული",
  "en": "Egg yolk",
  "ru": "Яичный желток",
  "hy": "Ձվի դեղնուց",
  "tr": "Yumurta sarısı",
  "zh": "蛋黄"
 },
 "mustard": {
  "ka": "მდოგვი",
  "en": "Mustard",
  "ru": "Горчица",
  "hy": "Մանանեխ",
  "tr": "Hardal",
  "zh": "芥末"
 },
 "milk_powder": {
  "ka": "რძის ფხვნილი",
  "en": "Milk powder",
  "ru": "Сухое молоко",
  "hy": "Կաթի փոշի",
  "tr": "Süt tozu",
  "zh": "奶粉"
 },
 "cocoa_butter": {
  "ka": "კაკაოს კარაქი",
  "en": "Cocoa butter",
  "ru": "Какао-масло",
  "hy": "Կակաոյի կարագ",
  "tr": "Kakao yağı",
  "zh": "可可脂"
 },
 "cocoa": {
  "ka": "კაკაო",
  "en": "Cocoa",
  "ru": "Какао",
  "hy": "Կակաո",
  "tr": "Kakao",
  "zh": "可可"
 },
 "soy_lecithin": {
  "ka": "სოიოს ლეციტინი",
  "en": "Soy lecithin",
  "ru": "Соевый лецитин",
  "hy": "Սոյայի լեցիտին",
  "tr": "Soya lesitini",
  "zh": "大豆卵磷脂"
 },
 "dried_fruit": {
  "ka": "ჩირი (გამხმარი ხილი)",
  "en": "Dried fruit",
  "ru": "Сухофрукты",
  "hy": "Չիր (չորացրած մրգեր)",
  "tr": "Kuru meyve",
  "zh": "果干"
 },
 "vegetable_fat": {
  "ka": "მცენარეული ცხიმი",
  "en": "Vegetable fat",
  "ru": "Растительный жир",
  "hy": "Բուսական ճարպ",
  "tr": "Bitkisel katı yağ",
  "zh": "植物脂肪"
 },
 "olives": {
  "ka": "ზეთისხილი",
  "en": "Olives",
  "ru": "Оливки",
  "hy": "Ձիթապտուղ",
  "tr": "Zeytin",
  "zh": "橄榄"
 },
 "garlic": {
  "ka": "ნიორი",
  "en": "Garlic",
  "ru": "Чеснок",
  "hy": "Սխտոր",
  "tr": "Sarımsak",
  "zh": "大蒜"
 },
 "turmeric": {
  "ka": "კურკუმა",
  "en": "Turmeric",
  "ru": "Куркума",
  "hy": "Քրքում",
  "tr": "Zerdeçal",
  "zh": "姜黄"
 },
 "spice_blend": {
  "ka": "სანელებლების ნარევი",
  "en": "Spice blend",
  "ru": "Смесь специй",
  "hy": "Համեմունքների խառնուրդ",
  "tr": "Baharat karışımı",
  "zh": "混合香料"
 },
 "rosemary": {
  "ka": "როზმარინი",
  "en": "Rosemary",
  "ru": "Розмарин",
  "hy": "Խնկունի",
  "tr": "Biberiye",
  "zh": "迷迭香"
 },
 "basil": {
  "ka": "რეჰანი",
  "en": "Basil",
  "ru": "Базилик",
  "hy": "Ռեհան",
  "tr": "Fesleğen",
  "zh": "罗勒"
 },
 "barberry": {
  "ka": "ბარბარისი",
  "en": "Barberry",
  "ru": "Барбарис",
  "hy": "Բարբարիս",
  "tr": "Diken üzümü",
  "zh": "小檗果"
 },
 "vanillin": {
  "ka": "ვანილინი",
  "en": "Vanillin",
  "ru": "Ванилин",
  "hy": "Վանիլին",
  "tr": "Vanilin",
  "zh": "香草醛"
 },
 "coffee": {
  "ka": "ყავა",
  "en": "Coffee",
  "ru": "Кофе",
  "hy": "Սուրճ",
  "tr": "Kahve",
  "zh": "咖啡"
 },
 "sodium_bicarbonate": {
  "ka": "ნატრიუმის ბიკარბონატი",
  "en": "Sodium bicarbonate",
  "ru": "Бикарбонат натрия",
  "hy": "Նատրիումի բիկարբոնատ",
  "tr": "Sodyum bikarbonat",
  "zh": "碳酸氢钠"
 },
 "chicken_flavour": {
  "ka": "ქათმის არომატი",
  "en": "Chicken flavour",
  "ru": "Ароматизатор курицы",
  "hy": "Հավի համ",
  "tr": "Tavuk aroması",
  "zh": "鸡肉香精"
 },
 "beef_flavour": {
  "ka": "საქონლის არომატი",
  "en": "Beef flavour",
  "ru": "Ароматизатор говядины",
  "hy": "Տավարի համ",
  "tr": "Dana aroması",
  "zh": "牛肉香精"
 },
 "meat": {
  "ka": "ხორცი",
  "en": "Meat",
  "ru": "Мясо",
  "hy": "Միս",
  "tr": "Et",
  "zh": "肉"
 }
};

const NUTRI_ALLERGENS = {
 "gluten": {
  "ka": "გლუტენი (მარცვლოვნები)",
  "en": "Gluten (cereals)",
  "ru": "Глютен (злаки)",
  "hy": "Սնձան (հացահատիկ)",
  "tr": "Gluten (tahıllar)",
  "zh": "麸质（谷物）"
 },
 "milk": {
  "ka": "რძე",
  "en": "Milk",
  "ru": "Молоко",
  "hy": "Կաթ",
  "tr": "Süt",
  "zh": "牛奶"
 },
 "soy": {
  "ka": "სოია",
  "en": "Soy",
  "ru": "Соя",
  "hy": "Սոյա",
  "tr": "Soya",
  "zh": "大豆"
 },
 "eggs": {
  "ka": "კვერცხი",
  "en": "Eggs",
  "ru": "Яйца",
  "hy": "Ձու",
  "tr": "Yumurta",
  "zh": "鸡蛋"
 },
 "mustard": {
  "ka": "მდოგვი",
  "en": "Mustard",
  "ru": "Горчица",
  "hy": "Մանանեխ",
  "tr": "Hardal",
  "zh": "芥末"
 }
};

const NUTRI_UI = {
 "title": {
  "ka": "კვებითი ღირებულება",
  "en": "Nutrition facts",
  "ru": "Пищевая ценность",
  "hy": "Սննդային արժեք",
  "tr": "Besin değerleri",
  "zh": "营养成分"
 },
 "per100g": {
  "ka": "100 გ-ზე",
  "en": "per 100 g",
  "ru": "на 100 г",
  "hy": "100 գ-ում",
  "tr": "100 g başına",
  "zh": "每100克"
 },
 "per100ml": {
  "ka": "100 მლ-ზე",
  "en": "per 100 ml",
  "ru": "на 100 мл",
  "hy": "100 մլ-ում",
  "tr": "100 ml başına",
  "zh": "每100毫升"
 },
 "per100g_short": {
  "ka": "100 გ",
  "en": "100 g",
  "ru": "100 г",
  "hy": "100 գ",
  "tr": "100 g",
  "zh": "100克"
 },
 "per100ml_short": {
  "ka": "100 მლ",
  "en": "100 ml",
  "ru": "100 мл",
  "hy": "100 մլ",
  "tr": "100 ml",
  "zh": "100毫升"
 },
 "kcal": {
  "ka": "კკალ",
  "en": "kcal",
  "ru": "ккал",
  "hy": "կկալ",
  "tr": "kcal",
  "zh": "千卡"
 },
 "energy": {
  "ka": "ენერგია",
  "en": "Energy",
  "ru": "Энергия",
  "hy": "Էներգիա",
  "tr": "Enerji",
  "zh": "能量"
 },
 "fat": {
  "ka": "ცხიმი",
  "en": "Fat",
  "ru": "Жиры",
  "hy": "Ճարպեր",
  "tr": "Yağ",
  "zh": "脂肪"
 },
 "carbs": {
  "ka": "ნახშირწყლები",
  "en": "Carbohydrates",
  "ru": "Углеводы",
  "hy": "Ածխաջրեր",
  "tr": "Karbonhidrat",
  "zh": "碳水化合物"
 },
 "sugars": {
  "ka": "აქედან შაქრები",
  "en": "of which sugars",
  "ru": "из них сахара",
  "hy": "որից շաքարներ",
  "tr": "bunun şekerleri",
  "zh": "其中糖"
 },
 "protein": {
  "ka": "ცილა",
  "en": "Protein",
  "ru": "Белки",
  "hy": "Սպիտակուցներ",
  "tr": "Protein",
  "zh": "蛋白质"
 },
 "salt": {
  "ka": "მარილი",
  "en": "Salt",
  "ru": "Соль",
  "hy": "Աղ",
  "tr": "Tuz",
  "zh": "盐"
 },
 "ingredients": {
  "ka": "ტიპური შემადგენლობა",
  "en": "Typical ingredients",
  "ru": "Типичный состав",
  "hy": "Բնորոշ բաղադրություն",
  "tr": "Tipik içerik",
  "zh": "典型成分"
 },
 "allergens": {
  "ka": "შესაძლო ალერგენები",
  "en": "Possible allergens",
  "ru": "Возможные аллергены",
  "hy": "Հնարավոր ալերգեններ",
  "tr": "Olası alerjenler",
  "zh": "可能的过敏原"
 },
 "disclaimer": {
  "ka": "მნიშვნელობები მიახლოებითია და ამ ტიპის პროდუქტისთვის დამახასიათებელი — მწარმოებლის მიხედვით შეიძლება განსხვავდებოდეს. ზუსტი მონაცემებისა და ალერგენებისთვის აუცილებლად იხილეთ შეფუთვაზე არსებული ეტიკეტი.",
  "en": "Values are approximate and typical for this type of product — they may differ by manufacturer. For exact data and allergens always check the label on the package.",
  "ru": "Значения приблизительные и типичны для данного вида продукта — у разных производителей они могут отличаться. Точные данные и аллергены всегда проверяйте на упаковке.",
  "hy": "Արժեքները մոտավոր են և բնորոշ այս տեսակի ապրանքի համար. արտադրողից կախված կարող են տարբերվել: Ճշգրիտ տվյալների և ալերգենների համար միշտ ստուգեք փաթեթի պիտակը:",
  "tr": "Değerler yaklaşıktır ve bu ürün türü için tipiktir — üreticiye göre farklılık gösterebilir. Kesin bilgi ve alerjenler için daima ambalajdaki etikete bakın.",
  "zh": "数值为近似值，代表此类产品的典型水平，不同厂家可能有所差异。准确数据及过敏原信息请务必查看包装标签。"
 },
 "nonfood": {
  "ka": "არასასურსათო პროდუქტი — კვებითი ღირებულება არ ვრცელდება.",
  "en": "Non-food product — nutrition information does not apply.",
  "ru": "Непищевой товар — пищевая ценность не применима.",
  "hy": "Ոչ սննդամթերք — սննդային արժեքը չի կիրառվում:",
  "tr": "Gıda dışı ürün — besin değerleri geçerli değildir.",
  "zh": "非食品 — 不适用营养信息。"
 },
 "unknown": {
  "ka": "ამ პროდუქტის კვებითი მონაცემები მითითებული არ არის — იხილეთ შეფუთვაზე.",
  "en": "Nutrition values for this product are not specified — see the package.",
  "ru": "Пищевая ценность этого товара не указана — смотрите на упаковке.",
  "hy": "Այս ապրանքի սննդային տվյալները նշված չեն՝ տե՛ս փաթեթի վրա:",
  "tr": "Bu ürünün besin değerleri belirtilmemiştir — ambalaja bakın.",
  "zh": "本产品未提供营养数据 — 请查看包装。"
 },
 "safety": {
  "ka": "ინახება ბავშვებისგან მოშორებით.",
  "en": "Keep out of reach of children.",
  "ru": "Хранить в недоступном для детей месте.",
  "hy": "Պահել երեխաներից հեռու:",
  "tr": "Çocukların erişemeyeceği yerde saklayın.",
  "zh": "请放在儿童接触不到的地方。"
 },
 "alcohol": {
  "ka": "შეიცავს ალკოჰოლს — მხოლოდ 18 წლიდან.",
  "en": "Contains alcohol — 18+ only.",
  "ru": "Содержит алкоголь — только с 18 лет.",
  "hy": "Պարունակում է ալկոհոլ՝ միայն 18+:",
  "tr": "Alkol içerir — yalnızca 18 yaş üstü.",
  "zh": "含酒精 — 仅限18岁以上。"
 },
 "info_aria": {
  "ka": "კვებითი ინფორმაცია",
  "en": "Nutrition information",
  "ru": "Пищевая информация",
  "hy": "Սննդային տեղեկություն",
  "tr": "Besin bilgisi",
  "zh": "营养信息"
 }
};
