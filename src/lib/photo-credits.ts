import type { PhotoName } from "./photos";

export interface PhotoCredit {
  title: string;
  author: string;
  license: string;
  licenseUrl: string | null;
  source: string;
}

export const PHOTO_CREDITS: Record<PhotoName, PhotoCredit> = {
  "avocado-toast": {
    title: "Avocado toast - four pieces",
    author: "Jami430",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Avocado_toast_-_four_pieces.jpg",
  },
  "bacon-burger": {
    title:
      "2022-04-18 19 33 17 A bacon cheeseburger with french fries at Miller's Ale House in Sterling, Loudoun County, Virginia",
    author: "Famartin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:2022-04-18_19_33_17_A_bacon_cheeseburger_with_french_fries_at_Miller%27s_Ale_House_in_Sterling,_Loudoun_County,_Virginia.jpg",
  },
  badrijani: {
    title: "Nigvziani badrijani in Vilnius",
    author: "Sdkb",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Nigvziani_badrijani_in_Vilnius.jpg",
  },
  baklava: {
    title: "2019 Marin Greek Festival - Sarah Stierch 05",
    author: "Missvain",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:2019_Marin_Greek_Festival_-_Sarah_Stierch_05.jpg",
  },
  "banh-mi": {
    title: "Banh mi at Eden Center (4380293171)",
    author: "The Hippie Triathlete from Encinitas, United States",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Banh_mi_at_Eden_Center_(4380293171).jpg",
  },
  "bbq-ribs": {
    title:
      "Full rack of ribs at Joe's Kansas City Bar-B-Que in Kansas City, Kansas in August 2026",
    author: "Gatorfan252525",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Full_rack_of_ribs_at_Joe%27s_Kansas_City_Bar-B-Que_in_Kansas_City,_Kansas_in_August_2026.jpg",
  },
  "beef-bowl": {
    title: "Awajishima Gyūdon in View Matsuho no Sato",
    author: "聖石大戦ぶぅぶぅ",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Awajishima_Gy%C5%ABdon_in_View_Matsuho_no_Sato.jpg",
  },
  "beet-salad": {
    title: "Beet and blue cheese salad - 2021-11-20 - Sarah Stierch",
    author: "Missvain",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Beet_and_blue_cheese_salad_-_2021-11-20_-_Sarah_Stierch.jpg",
  },
  "berry-drink": {
    title: "Crangeberry Tea",
    author: "Andy Melton from Lancing, TN, USA",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Crangeberry_Tea.jpg",
  },
  borscht: {
    title: '"Borshch"',
    author: "Кулинар1952",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:%22Borshch%22.JPG",
  },
  brownie: {
    title: "Brownie Dessert",
    author: "Miansari66",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Brownie_Dessert.jpg",
  },
  burger: {
    title: "Hamburguesa argentina con carne Friar y pan con sésamo",
    author: "Horacio Cambeiro",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Hamburguesa_argentina_con_carne_Friar_y_pan_con_s%C3%A9samo.jpg",
  },
  "burger-fries": {
    title: "20260916 Minsk Vasilki Burger (22407)",
    author: "Sergey A.",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:20260916_Minsk_Vasilki_Burger_(22407).jpg",
  },
  "caesar-salad": {
    title: "Caesar Salad from Tony Roma Restaurant- March 2024 02",
    author: "Banej",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Caesar_Salad_from_Tony_Roma_Restaurant-_March_2024_02.jpg",
  },
  caprese: {
    title: "A Plate of Caprese",
    author: "Peachyeung316",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:A_Plate_of_Caprese.jpg",
  },
  carbonara: {
    title: "Pasta alla carbonara (9642168387)",
    author: "Luca Nebuloni from Milan, Italy",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Pasta_alla_carbonara_(9642168387).jpg",
  },
  "cheese-plate": {
    title: "Aged Bessarabian bryndza",
    author: "VileGecko",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Aged_Bessarabian_bryndza.jpg",
  },
  cheeseburger: {
    title: "190524-classic-american-cheeseburger-ew-207p",
    author: "Dallaire8888",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:190524-classic-american-cheeseburger-ew-207p.jpg",
  },
  cheesecake: {
    title: "1963 mandarin cheesecake with blackberry jam",
    author: "Peachyeung316",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:1963_mandarin_cheesecake_with_blackberry_jam.jpg",
  },
  "chicken-bowl": {
    title: "Chashu don with pork and scallions on white rice - Massachusetts",
    author: "Daderot",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Chashu_don_with_pork_and_scallions_on_white_rice_-_Massachusetts.jpg",
  },
  "chicken-skewers": {
    title: "California Kabob Kitchen (Los Angeles) Chicken kabob",
    author: "Benoît Prieur",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:California_Kabob_Kitchen_(Los_Angeles)_Chicken_kabob.jpg",
  },
  "chicken-soup": {
    title: "Rosół - 08.12.2024",
    author: "Aw58",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Ros%C3%B3%C5%82_-_08.12.2024.jpg",
  },
  "chocolate-cake": {
    title: "00 Chocolate Cake",
    author: "Ralph Daily",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:00_Chocolate_Cake.jpg",
  },
  churros: {
    title: "CHURROS AZUCARADOS (3261268423)",
    author: "Eduardo Francisco Vazquez Murillo from Acapulco, Mexico",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:CHURROS_AZUCARADOS_(3261268423).jpg",
  },
  coffee: {
    title: "Flat white coffee at Highgate Cricket Club, Haringey, angle view 1",
    author: "Acabashi",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Flat_white_coffee_at_Highgate_Cricket_Club,_Haringey,_angle_view_1.jpg",
  },
  cookies: {
    title:
      "2019-10-24 06 36 54 Chocolate chip cookies in the Dulles section of Sterling, Loudoun County, Virginia",
    author: "Famartin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:2019-10-24_06_36_54_Chocolate_chip_cookies_in_the_Dulles_section_of_Sterling,_Loudoun_County,_Virginia.jpg",
  },
  "crepes-berries": {
    title: "New York City day trip, Dec 6, 2008 (3089399591) (cropped)",
    author: "Jazz Guy from New Jersey, United States",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:New_York_City_day_trip,_Dec_6,_2008_(3089399591)_(cropped).jpg",
  },
  croissant: {
    title: "00 Croissant. Yum",
    author: "Mark Mitchell",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:00_Croissant._Yum.jpg",
  },
  "croissant-chocolate": {
    title: "Beckmann's Old World Bakery Farmers' Market Chocolate Croissant",
    author: "Beckmann's Bakery",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Beckmann%27s_Old_World_Bakery_Farmers%27_Market_Chocolate_Croissant.jpg",
  },
  "croissant-sandwich": {
    title:
      "CHEESE & TOMATO CROISSANT - Trading Post Coffee Roasters 2025-11-25",
    author: "Andy Li",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:CHEESE_%26_TOMATO_CROISSANT_-_Trading_Post_Coffee_Roasters_2025-11-25.jpg",
  },
  "cucumber-salad": {
    title: "Кинеска салата со краставица и лук",
    author: "Daniela Eftimova",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B8%D0%BD%D0%B5%D1%81%D0%BA%D0%B0_%D1%81%D0%B0%D0%BB%D0%B0%D1%82%D0%B0_%D1%81%D0%BE_%D0%BA%D1%80%D0%B0%D1%81%D1%82%D0%B0%D0%B2%D0%B8%D1%86%D0%B0_%D0%B8_%D0%BB%D1%83%D0%BA.jpg",
  },
  cutlets: {
    title: "Kotlet (3119520131)",
    author: "dynamosquito from France",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Kotlet_(3119520131).jpg",
  },
  "dark-chocolate": {
    title: "Chocolate (blue background)",
    author: "nagualdesign",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Chocolate_(blue_background).jpg",
  },
  doner: {
    title: "Flickr - cyclonebill - Arabisk brød med hummus, tomat og salat",
    author: "cyclonebill",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Arabisk_br%C3%B8d_med_hummus,_tomat_og_salat.jpg",
  },
  "dragon-roll": {
    title: "Sushi Plate in Organic Sushi Prague 4 D",
    author: "Mojmir Churavy",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Sushi_Plate_in_Organic_Sushi_Prague_4_D.jpg",
  },
  eclair: {
    title: "Eclair 002 (3428574808)",
    author: "The Marmot",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Eclair_002_(3428574808).jpg",
  },
  "eel-nigiri": {
    title: "Foie Gras Sushi (39960415781)",
    author: "NuCastiel from Bangkok, Thailand",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Foie_Gras_Sushi_(39960415781).jpg",
  },
  falafel: {
    title: "Falafel (49728839526)",
    author: "やましこ",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Falafel_(49728839526).jpg",
  },
  "fried-rice": {
    title: "Eggs and Green peppers fried rice (9123923411)",
    author: "Kakei.R",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Eggs_and_Green_peppers_fried_rice_(9123923411).jpg",
  },
  fries: {
    title: "941f50-splendid-table-french-fries",
    author: "Sq2id",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:941f50-splendid-table-french-fries.jpg",
  },
  granola: {
    title: "1 Granola",
    author: "LironOmri12",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:1_Granola.jpg",
  },
  "greek-salad": {
    title: '"Greek" salad (27365445884)',
    author: "John Perry from Hattiesburg, MS, USA",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:%22Greek%22_salad_(27365445884).jpg",
  },
  "grilled-chicken": {
    title: "Ayam Grill Berempah",
    author: "Mdsheth1986",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ayam_Grill_Berempah.jpg",
  },
  "grilled-fish": {
    title: "Bar commun grillé",
    author: "Ellicrum",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Bar_commun_grill%C3%A9.jpg",
  },
  gyoza: {
    title: "Gyouza (3316390842)",
    author: "David Pursehouse from Kawasaki, Japan",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Gyouza_(3316390842).jpg",
  },
  "hot-chocolate": {
    title: "Heisse Schokolade mit Stern",
    author: "Usien",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Heisse_Schokolade_mit_Stern.JPG",
  },
  hummus: {
    title: "Bluto's, Portland, Oregon (2026) - 2",
    author: "Another Believer",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Bluto%27s,_Portland,_Oregon_(2026)_-_2.jpg",
  },
  "ice-cream": {
    title: "Chocolate ice cream (2009-01-07)",
    author: "stu_spivack",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Chocolate_ice_cream_(2009-01-07).jpg",
  },
  katsu: {
    title: "3 types of pork battered (48878039216)",
    author: "bob walker from London, UK",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:3_types_of_pork_battered_(48878039216).jpg",
  },
  "kebab-sandwich": {
    title: "Döner Kebab",
    author: "Tim Reckmann",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:D%C3%B6ner_Kebab.jpg",
  },
  khachapuri: {
    title: "Megruli Chatschapuri",
    author: "Schalwa at German Wikipedia",
    license: "Public domain",
    licenseUrl: null,
    source: "https://commons.wikimedia.org/wiki/File:Megruli_Chatschapuri.jpg",
  },
  "khachapuri-adjaruli": {
    title: "Adjarian Khachapuri. Saint Petersburg, 2024-07-24",
    author: "Bestalex",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Adjarian_Khachapuri._Saint_Petersburg,_2024-07-24.jpg",
  },
  kharcho: {
    title: "Kharcho meat soup",
    author: "A.Savin",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Kharcho_meat_soup.jpg",
  },
  khinkali: {
    title: "Khinkali 551",
    author: "MIKHEIL",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Khinkali_551.jpg",
  },
  kimchi: {
    title: "Kimchi (25691001490)",
    author: "T.Tseng",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Kimchi_(25691001490).jpg",
  },
  lagman: {
    title: "Lagman - Tadschikische Küche",
    author: "Schokifaktor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Lagman_-_Tadschikische_K%C3%BCche.jpg",
  },
  lemonade: {
    title: "Brasilianische Limonade 5",
    author: "Mocktail-Liebe",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Brasilianische_Limonade_5.jpg",
  },
  lobio: {
    title: "Lobio Moscow 2023",
    author: "Svetlov Artem",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Lobio_Moscow_2023.jpg",
  },
  "lula-kebab": {
    title: "Food Gechresh Azerbaijan 03",
    author: "Emin Bashirov",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Food_Gechresh_Azerbaijan_03.jpg",
  },
  macarons: {
    title: "Boîte de macarons Bouillet en août 2023",
    author: "Benoît Prieur",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Bo%C3%AEte_de_macarons_Bouillet_en_ao%C3%BBt_2023.jpg",
  },
  manti: {
    title: "Lyon 7e - Rue Renan - Restaurant Boukhara - Manti",
    author: "Romainbehar",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Rue_Renan_-_Restaurant_Boukhara_-_Manti.jpg",
  },
  "miso-soup": {
    title: "Aka-Dashi 001",
    author: "Ocdp",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Aka-Dashi_001.jpg",
  },
  mochi: {
    title: "Assortment of mochis from the Niji store (in Barcelona)(3)",
    author: "El Mono Español",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Assortment_of_mochis_from_the_Niji_store_(in_Barcelona)(3).jpg",
  },
  "mozzarella-sticks": {
    title:
      "2022-05-19 22 16 20 A serving of mozzarella sticks at the Amphora Diner in Herndon, Fairfax County, Virginia",
    author: "Famartin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:2022-05-19_22_16_20_A_serving_of_mozzarella_sticks_at_the_Amphora_Diner_in_Herndon,_Fairfax_County,_Virginia.jpg",
  },
  napoleon: {
    title: "Bon mille-feuille",
    author: "Thomon",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Bon_mille-feuille.jpg",
  },
  nuggets: {
    title: "Chicken nuggets",
    author: "Horacio Cambeiro",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Chicken_nuggets.jpg",
  },
  "panna-cotta": {
    title: "Lola - Sour Cream and Apple Panna Cotta",
    author: "edseloh",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Lola_-_Sour_Cream_and_Apple_Panna_Cotta.jpg",
  },
  "pecan-pie": {
    title: "My first pecan pie!",
    author: "Librarygroover",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:My_first_pecan_pie!.jpg",
  },
  "philadelphia-roll": {
    title:
      "Coimbran version of sushi decorated with strawberries, fruit jam, currants... (49066459632)",
    author: "Sharon Hahn Darlin",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Coimbran_version_of_sushi_decorated_with_strawberries,_fruit_jam,_currants..._(49066459632).jpg",
  },
  pho: {
    title: "Beef Pho (M) - Milk No Sugar",
    author: "Andy Li",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Beef_Pho_(M)_-_Milk_No_Sugar.jpg",
  },
  pide: {
    title: "Exotic vegetable pide, Bengaluru (2026)",
    author: "Gpkp",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Exotic_vegetable_pide,_Bengaluru_(2026).jpg",
  },
  "pistachio-chocolate": {
    title: "Dubai chocolate on a plate 02",
    author: "Ionenlaser",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Dubai_chocolate_on_a_plate_02.jpg",
  },
  "pizza-ham": {
    title: "Pizza capricciosa 03",
    author: "Arnaud 25",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Pizza_capricciosa_03.jpg",
  },
  "pizza-margherita": {
    title: "Eataly Las Vegas - Feb 2019 - Sarah Stierch 12",
    author: "Missvain",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Eataly_Las_Vegas_-_Feb_2019_-_Sarah_Stierch_12.jpg",
  },
  "pizza-pepperoni": {
    title: "Cheesypizza",
    author: "Doggo19292",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Cheesypizza.jpg",
  },
  "pizza-white": {
    title:
      "Pizza cuatro quesos al estilo argentino con aceitunas verdes y negras recién horneada",
    author: "Horacio Cambeiro",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Pizza_cuatro_quesos_al_estilo_argentino_con_aceitunas_verdes_y_negras_reci%C3%A9n_horneada.jpg",
  },
  plov: {
    title: "Samarkand Zigir-pilaf",
    author: "Shuhrataxmedov",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Samarkand_Zigir-pilaf.jpg",
  },
  "poke-bowl": {
    title: "Fried Tofu Poke Bowl (S) with kimchi sauce - Kitokito",
    author: "Andy Li",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Fried_Tofu_Poke_Bowl_(S)_with_kimchi_sauce_-_Kitokito.jpg",
  },
  "pumpkin-soup": {
    title: "Crema de calabaza",
    author: "Laia Gil",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Crema_de_calabaza.JPG",
  },
  ramen: {
    title: "An-yōji Ramen",
    author: "Miyuki Meinaka",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:An-y%C5%8Dji_Ramen.jpg",
  },
  "ramen-egg": {
    title: "King Baos - Lamian de Vedella i Curry",
    author: "Francesc Fort",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:King_Baos_-_Lamian_de_Vedella_i_Curry.jpg",
  },
  "raspberry-cake": {
    title:
      "2025-01-26 16 53 04 A slice of chocolate raspberry 3-layer cake in the Mountainview section of Ewing Township, Mercer County, New Jersey",
    author: "Famartin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:2025-01-26_16_53_04_A_slice_of_chocolate_raspberry_3-layer_cake_in_the_Mountainview_section_of_Ewing_Township,_Mercer_County,_New_Jersey.jpg",
  },
  "salmon-nigiri": {
    title: "HSY- Sushi, Sake",
    author: "HanSangYoon",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:HSY-_Sushi,_Sake.jpg",
  },
  "salmon-salad": {
    title: "Salmon salad (raw) - Napier, New Zealand",
    author: "Daderot",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Salmon_salad_(raw)_-_Napier,_New_Zealand.jpg",
  },
  "scrambled-eggs": {
    title: "At Singapore 2023 185",
    author: "Photograph by Mike Peel ( www.mikepeel.net ).",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:At_Singapore_2023_185.jpg",
  },
  "seafood-pasta": {
    title:
      "Pasta with Calamari, Mussels & Prawns in a spicy tomato sauce. (43496515800)",
    author: "CharmaineZoe's Marvelous Melange from England",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Pasta_with_Calamari,_Mussels_%26_Prawns_in_a_spicy_tomato_sauce._(43496515800).jpg",
  },
  shashlik: {
    title: "Fresh shashlik 2014",
    author: "Spacekid",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Fresh_shashlik_2014.jpg",
  },
  shkmeruli: {
    title: "松屋 シュクメルリ鍋",
    author: "KKPCW",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:%E6%9D%BE%E5%B1%8B_%E3%82%B7%E3%83%A5%E3%82%AF%E3%83%A1%E3%83%AB%E3%83%AA%E9%8D%8B.jpg",
  },
  smoothie: {
    title: "Strawberry smoothie",
    author: "Ashrafi19",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Strawberry_smoothie.jpg",
  },
  steak: {
    title: "Cattlemens Petaluma - June 2022 - Sarah Stierch 12",
    author: "Missvain",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Cattlemens_Petaluma_-_June_2022_-_Sarah_Stierch_12.jpg",
  },
  "stir-fried-noodles": {
    title: "Buff Chow Mein",
    author: "Gaurav Dhwaj Khadka",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Buff_Chow_Mein.jpg",
  },
  "stuffed-pepper": {
    title: "Flickr - cyclonebill - Peberfrugt farseret med tigerrejer",
    author: "cyclonebill",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Peberfrugt_farseret_med_tigerrejer.jpg",
  },
  "sushi-rolls": {
    title: "Annie's first sushi",
    author: "Alensha",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Annie%27s_first_sushi.jpg",
  },
  "sweet-sour-chicken": {
    title: "Ayam Asam Manis",
    author: "Tim WikiBatang - WikiBanua",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ayam_Asam_Manis.jpg",
  },
  syrnyky: {
    title: "Ukrainian syrnyky",
    author: "Evil linnka",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ukrainian_syrnyky.jpg",
  },
  "thai-tea": {
    title: "Cha Yen & Kaffer Yen - Thai Street Food, Worthing 2026-06-21",
    author: "Andy Li",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source:
      "https://commons.wikimedia.org/wiki/File:Cha_Yen_%26_Kaffer_Yen_-_Thai_Street_Food,_Worthing_2026-06-21.jpg",
  },
  "tom-yum": {
    title: "20251201 Outlet Fashion house (29652)",
    author: "Sergey A.",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:20251201_Outlet_Fashion_house_(29652).jpg",
  },
  "tomato-salad": {
    title: "Chopska",
    author: "Popo le Chien",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Chopska.jpg",
  },
  "tomato-soup": {
    title: "Basil and Organic Tomato Soup",
    author: "SirNico",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Basil_and_Organic_Tomato_Soup.jpg",
  },
};
