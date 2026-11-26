import { LanguageCode } from "@/utils/speech";

export interface TranslationSchema {
  siteTitle: string;
  siteSubtitle: string;
  homeBtn: string;
  welcomeHeading: string;
  welcomeMessage: string;
  totalStarsLabel: string;
  chooseGameHeading: string;
  startGameBtn: string;
  durationBadge: string;
  timeRemaining: string;
  exitGameBtn: string;
  listenBtn: string;
  nextBtn: string;
  clearBtn: string;
  doneBtn: string;
  checkBtn: string;
  playAgainBtn: string;
  backToGamesBtn: string;
  scoreLabel: string;
  starsEarnedLabel: string;
  statusCompleted: string;
  statusTimeUp: string;
  congratsTitle: string;
  congratsMessage: string;
  tryAgainFeedback: string;
  greatJobFeedback: string;
  levelLabel: string;
  resetStarsBtn: string;

  games: {
    jungle: { title: string; desc: string };
    puzzle: { title: string; desc: string };
    memory: { title: string; desc: string };
    sorting: { title: string; desc: string };
    drawing: { title: string; desc: string };
    maze: { title: string; desc: string };
    sound: { title: string; desc: string };
    routine: { title: string; desc: string };
  };

  jungle: {
    act1Title: string;
    act1Q: string;
    rockyPath: string;
    smoothPath: string;
    act2Title: string;
    act2Q: string;
    banana: string;
    grass: string;
    act3Title: string;
    act3Q: string;
    act4Title: string;
    act4Q1: string;
    water: string;
    bananasOpt: string;
    act4Q2: string;
    patchHole: string;
    ignoreHole: string;
    act5Title: string;
    act5Q: string;
    apple: string;
    leaf: string;
  };

  puzzle: {
    instruction: string;
    pickPiece: string;
    completeLabel: string;
  };

  memory: {
    instruction: string;
    pairsFound: string;
    movesLabel: string;
  };

  sorting: {
    instruction: string;
    catFruits: string;
    catAnimals: string;
    catShapes: string;
    catVehicles: string;
    tapItemHint: string;
  };

  drawing: {
    instruction: string;
    shapeCircle: string;
    shapeTriangle: string;
    shapeSquare: string;
    shapeStar: string;
    pickColor: string;
    finishShapeBtn: string;
  };

  maze: {
    instruction: string;
    helpBunny: string;
    dangerTrap: string;
    yummyCarrot: string;
    moveHint: string;
  };

  sound: {
    instruction: string;
    playSoundBtn: string;
    listenCarefully: string;
    optDog: string;
    optBell: string;
    optTrain: string;
    optBird: string;
    optCarHorn: string;
    optDuck: string;
  };

  routine: {
    instruction: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5: string;
    tapInOrderHint: string;
  };
}

export const translations: Record<LanguageCode, TranslationSchema> = {
  en: {
    siteTitle: "Little Explorers",
    siteSubtitle: "Preschool Interactive Game Booth",
    homeBtn: "Home",
    welcomeHeading: "Welcome to Little Explorers!",
    welcomeMessage: "Pick a fun game below, listen to the clues, play, and collect shiny gold stars!",
    totalStarsLabel: "Total Stars",
    chooseGameHeading: "Choose Your Adventure",
    startGameBtn: "Start Game",
    durationBadge: "Up to 10 mins",
    timeRemaining: "Time Left",
    exitGameBtn: "Exit",
    listenBtn: "Listen",
    nextBtn: "Next",
    clearBtn: "Clear",
    doneBtn: "Finish",
    checkBtn: "Check",
    playAgainBtn: "Play Again",
    backToGamesBtn: "Back to Games",
    scoreLabel: "Total Score",
    starsEarnedLabel: "Stars Earned",
    statusCompleted: "Completed!",
    statusTimeUp: "Time's Up!",
    congratsTitle: "Amazing Job, Little Explorer!",
    congratsMessage: "You played wonderfully and earned shiny stars!",
    tryAgainFeedback: "Oops! Give it another try!",
    greatJobFeedback: "Awesome! You got it right!",
    levelLabel: "Activity",
    resetStarsBtn: "Reset",

    games: {
      jungle: {
        title: "Jungle Adventure",
        desc: "5 exciting jungle missions with Leo the Monkey!",
      },
      puzzle: {
        title: "Puzzle World",
        desc: "Find the missing shape piece to complete the picture.",
      },
      memory: {
        title: "Memory Challenge",
        desc: "Flip the colourful cards and match the cute pairs.",
      },
      sorting: {
        title: "Sorting Station",
        desc: "Put fruits, animals, shapes, and vehicles in the right basket!",
      },
      drawing: {
        title: "Drawing & Tracing",
        desc: "Trace dotted shapes with bright rainbow colours.",
      },
      maze: {
        title: "Maze Adventure",
        desc: "Guide the hungry bunny safely to the crunchy carrot.",
      },
      sound: {
        title: "Sound Detective",
        desc: "Listen closely to the sound and guess what made it!",
      },
      routine: {
        title: "Daily Routine",
        desc: "Put morning to bedtime activities in the right order.",
      },
    },

    jungle: {
      act1Title: "Activity 1: Choose the Safe Path",
      act1Q: "Help Leo cross the jungle! Which path is smooth and safe?",
      rockyPath: "Rocky & Rough Path",
      smoothPath: "Smooth & Safe Path",
      act2Title: "Activity 2: Monkey's Favourite Food",
      act2Q: "What does the monkey like to eat?",
      banana: "Banana",
      grass: "Grass",
      act3Title: "Activity 3: Count the Bananas",
      act3Q: "How many bananas do you see? Count carefully!",
      act4Title: "Activity 4: Bucket and Water",
      act4Q1: "What do we carry in a bucket?",
      water: "Water",
      bananasOpt: "Bananas",
      act4Q2: "Oh no! The bucket has a hole. What should we do?",
      patchHole: "Patch & Repair the Hole",
      ignoreHole: "Leave the Hole Open",
      act5Title: "Activity 5: Identify the Red Colour",
      act5Q: "Tap the object that is RED in colour!",
      apple: "Red Apple",
      leaf: "Green Leaf",
    },

    puzzle: {
      instruction: "Look at the picture and pick the missing puzzle piece!",
      pickPiece: "Choose the matching piece:",
      completeLabel: "Picture Complete!",
    },

    memory: {
      instruction: "Tap two cards to flip them and find all matching pairs!",
      pairsFound: "Pairs Found",
      movesLabel: "Flips",
    },

    sorting: {
      instruction: "Tap an item, then tap its matching basket!",
      catFruits: "Fruits",
      catAnimals: "Animals",
      catShapes: "Shapes",
      catVehicles: "Vehicles",
      tapItemHint: "Select an item first, or tap its basket!",
    },

    drawing: {
      instruction: "Trace along the dotted lines with your finger or mouse!",
      shapeCircle: "Circle",
      shapeTriangle: "Triangle",
      shapeSquare: "Square",
      shapeStar: "Star",
      pickColor: "Pick Colour:",
      finishShapeBtn: "Complete Shape",
    },

    maze: {
      instruction: "Guide the bunny through the safe green path to the carrot!",
      helpBunny: "Help Bunny reach the Carrot!",
      dangerTrap: "Watch out! That path is blocked!",
      yummyCarrot: "Yummy Carrot!",
      moveHint: "Tap adjacent path tiles or use arrow keys to move!",
    },

    sound: {
      instruction: "Tap the big speaker button to hear a sound, then pick what made it!",
      playSoundBtn: "Play Sound Clue",
      listenCarefully: "Listen carefully...",
      optDog: "Puppy Dog",
      optBell: "School Bell",
      optTrain: "Choo-Choo Train",
      optBird: "Little Bird",
      optCarHorn: "Car Horn",
      optDuck: "Yellow Duck",
    },

    routine: {
      instruction: "Tap the daily activities in the right order from morning to night!",
      step1: "1. Wake Up",
      step2: "2. Brush Teeth",
      step3: "3. Eat Breakfast",
      step4: "4. Go to School",
      step5: "5. Go to Sleep",
      tapInOrderHint: "Tap the next activity that comes in your day!",
    },
  },

  ta: {
    siteTitle: "சிறு ஆய்வாளர்கள்",
    siteSubtitle: "பாலர் பள்ளி ஊடாடும் விளையாட்டு அரங்கம்",
    homeBtn: "முகப்பு",
    welcomeHeading: "சிறு ஆய்வாளர்களுக்கு நல்வரவு!",
    welcomeMessage: "கீழே உள்ள விளையாட்டைத் தேர்ந்தெடுத்து, விளையாடி, தங்க நட்சத்திரங்களை வெல்லுங்கள்!",
    totalStarsLabel: "மொத்த நட்சத்திரங்கள்",
    chooseGameHeading: "உங்கள் விளையாட்டைத் தேர்ந்தெடுக்கவும்",
    startGameBtn: "விளையாடு",
    durationBadge: "10 நிமிடங்கள்",
    timeRemaining: "மீதமுள்ள நேரம்",
    exitGameBtn: "வெளியேறு",
    listenBtn: "கேளுங்கள்",
    nextBtn: "அடுத்து",
    clearBtn: "அழி",
    doneBtn: "முடி",
    checkBtn: "சரிபார்",
    playAgainBtn: "மீண்டும் விளையாடு",
    backToGamesBtn: "விளையாட்டுகளுக்குத் திரும்பு",
    scoreLabel: "மொத்த மதிப்பெண்",
    starsEarnedLabel: "பெற்ற நட்சத்திரங்கள்",
    statusCompleted: "வெற்றிகரமாக முடிந்தது!",
    statusTimeUp: "நேரம் முடிந்தது!",
    congratsTitle: "மிக அருமை, சிறு ஆய்வாளரே!",
    congratsMessage: "நீங்கள் மிகவும் சிறப்பாக விளையாடி நட்சத்திரங்களைப் பெற்றுள்ளீர்கள்!",
    tryAgainFeedback: "பரவாயில்லை! மீண்டும் முயற்சி செய்யுங்கள்!",
    greatJobFeedback: "சபாஷ்! சரியான பதில்!",
    levelLabel: "செயல்பாடு",
    resetStarsBtn: "மீட்டமை",

    games: {
      jungle: {
        title: "காட்டு சாகசம்",
        desc: "குரங்கு நண்பனுடன் 5 சுவாரசியமான காட்டுப் பயணங்கள்!",
      },
      puzzle: {
        title: "புதிர் உலகம்",
        desc: "படத்தை முழுமையாக்க சரியான புதிர் துண்டைக் கண்டறியவும்.",
      },
      memory: {
        title: "நினைவாற்றல் சவால்",
        desc: "அட்டைகளைத் திருப்பி ஒரே மாதிரியான ஜோடிகளைக் கண்டறியவும்.",
      },
      sorting: {
        title: "வகைப்படுத்தும் நிலையம்",
        desc: "பழங்கள், விலங்குகள், வடிவங்களை சரியான கூடையில் போடுங்கள்!",
      },
      drawing: {
        title: "வரைதல் & தடமறிதல்",
        desc: "புள்ளிக் கோடுகளின் மேல் வண்ணங்களால் அழகாக வரையவும்.",
      },
      maze: {
        title: "புதிர் பாதை சாகசம்",
        desc: "முயல்குட்டியை பாதுகாப்பாக கேரட்டிடம் அழைத்துச் செல்லுங்கள்.",
      },
      sound: {
        title: "ஒலி துப்பறிவாளர்",
        desc: "ஒலியைக் கவனமாகக் கேட்டு அது எதுவென்று கண்டுபிடியுங்கள்!",
      },
      routine: {
        title: "தினசரி வழக்கங்கள்",
        desc: "காலை முதல் இரவு வரையிலான செயல்களை வரிசைப்படுத்துங்கள்.",
      },
    },

    jungle: {
      act1Title: "செயல்பாடு 1: பாதுகாப்பான பாதையைத் தேர்ந்தெடு",
      act1Q: "குரங்கு காட்டைக் கடக்க உதவுங்கள்! எது மென்மையான மற்றும் பாதுகாப்பான பாதை?",
      rockyPath: "கரடுமுரடான கற்பாதை",
      smoothPath: "மென்மையான பாதுகாப்பான பாதை",
      act2Title: "செயல்பாடு 2: குரங்கிற்குப் பிடித்த உணவு",
      act2Q: "குரங்கு எதைச் சாப்பிட விரும்பும்?",
      banana: "வாழைப்பழம்",
      grass: "புல்",
      act3Title: "செயல்பாடு 3: வாழைப்பழங்களை எண்ணுங்கள்",
      act3Q: "இங்கே எத்தனை வாழைப்பழங்கள் உள்ளன? சரியாக எண்ணுங்கள்!",
      act4Title: "செயல்பாடு 4: வாளி மற்றும் தண்ணீர்",
      act4Q1: "வாளியில் நாம் எதை எடுத்துச் செல்வோம்?",
      water: "தண்ணீர்",
      bananasOpt: "வாழைப்பழங்கள்",
      act4Q2: "ஐயோ! வாளியில் ஓட்டை உள்ளது. நாம் என்ன செய்ய வேண்டும்?",
      patchHole: "ஓட்டையை ஒட்டி சரிசெய்யவும்",
      ignoreHole: "அப்படியே விட்டுவிடவும்",
      act5Title: "செயல்பாடு 5: சிவப்பு நிறத்தை அடையாளம் காண்க",
      act5Q: "சிவப்பு நிறத்தில் உள்ள பொருளைத் தொடவும்!",
      apple: "சிவப்பு ஆப்பிள்",
      leaf: "பச்சை இலை",
    },

    puzzle: {
      instruction: "படத்தைப் பார்த்து விடுபட்ட சரியான துண்டைத் தேர்ந்தெடுக்கவும்!",
      pickPiece: "பொருத்தமான துண்டைத் தேர்ந்தெடுக்கவும்:",
      completeLabel: "படம் முழுமையடைந்தது!",
    },

    memory: {
      instruction: "இரண்டு அட்டைகளைத் தொட்டுத் திருப்பி ஒரே மாதிரியான ஜோடிகளைக் கண்டறியவும்!",
      pairsFound: "கண்டறிந்த ஜோடிகள்",
      movesLabel: "திருப்பங்கள்",
    },

    sorting: {
      instruction: "ஒரு பொருளைத் தொட்டு, பின்னர் அதன் சரியான கூடையைத் தொடவும்!",
      catFruits: "பழங்கள்",
      catAnimals: "விலங்குகள்",
      catShapes: "வடிவங்கள்",
      catVehicles: "வாகனங்கள்",
      tapItemHint: "முதலில் ஒரு பொருளைத் தேர்ந்தெடுக்கவும்!",
    },

    drawing: {
      instruction: "புள்ளிக் கோடுகளின் மேல் உங்கள் விரலால் வரையவும்!",
      shapeCircle: "வட்டம்",
      shapeTriangle: "முக்கோணம்",
      shapeSquare: "சதுரம்",
      shapeStar: "நட்சத்திரம்",
      pickColor: "நிறம்:",
      finishShapeBtn: "வடிவத்தை முடி",
    },

    maze: {
      instruction: "பாதுகாப்பான பச்சைப் பாதை வழியாக முயலை கேரட்டிடம் அழைத்துச் செல்லுங்கள்!",
      helpBunny: "முயல் கேரட்டை அடைய உதவுங்கள்!",
      dangerTrap: "கவனம்! அந்தப் பாதை மூடப்பட்டுள்ளது!",
      yummyCarrot: "சுவையான கேரட்!",
      moveHint: "நகர அடுத்த கட்டத்தைத் தொடவும்!",
    },

    sound: {
      instruction: "ஒலியைக் கேட்க பொத்தானை அழுத்தி, சரியான படத்தைத் தேர்ந்தெடுக்கவும்!",
      playSoundBtn: "ஒலியைக் கேளுங்கள்",
      listenCarefully: "கவனமாகக் கேளுங்கள்...",
      optDog: "நாய்க்குட்டி",
      optBell: "பள்ளி மணி",
      optTrain: "ரயில் வண்டி",
      optBird: "சிறு பறவை",
      optCarHorn: "கார் ஒலி",
      optDuck: "மஞ்சள் வாத்து",
    },

    routine: {
      instruction: "காலை முதல் இரவு வரையிலான செயல்களை சரியான வரிசையில் தொடவும்!",
      step1: "1. கண் விழித்தல்",
      step2: "2. பல் துலக்குதல்",
      step3: "3. காலை உணவு உண்ணுதல்",
      step4: "4. பள்ளிக்குச் செல்லுதல்",
      step5: "5. உறங்கச் செல்லுதல்",
      tapInOrderHint: "அடுத்து வரும் செயலைத் தொடவும்!",
    },
  },

  si: {
    siteTitle: "පුංචි ගවේෂකයෝ",
    siteSubtitle: "පෙරපාසල් අන්තර්ක්‍රියාකාරී ක්‍රීඩා කුටිය",
    homeBtn: "මුල් පිටුව",
    welcomeHeading: "පුංචි ගවේෂකයෝ වෙත සාදරයෙන් පිළිගනිමු!",
    welcomeMessage: "පහත ඇති විනෝදජනක ක්‍රීඩාවක් තෝරා, සෙල්ලම් කර රන් තරු දිනාගන්න!",
    totalStarsLabel: "මුළු තරු ගණන",
    chooseGameHeading: "ඔබේ ක්‍රීඩාව තෝරන්න",
    startGameBtn: "ක්‍රීඩා කරන්න",
    durationBadge: "මිනිත්තු 10 දක්වා",
    timeRemaining: "ඉතිරි කාලය",
    exitGameBtn: "ඉවත් වන්න",
    listenBtn: "අසන්න",
    nextBtn: "ඊළඟ",
    clearBtn: "මකන්න",
    doneBtn: "අවසන්",
    checkBtn: "පරීක්ෂා කරන්න",
    playAgainBtn: "නැවත ක්‍රීඩා කරන්න",
    backToGamesBtn: "ක්‍රීඩා වෙත යන්න",
    scoreLabel: "මුළු ලකුණු",
    starsEarnedLabel: "දිනාගත් තරු",
    statusCompleted: "සාර්ථකව අවසන්!",
    statusTimeUp: "කාලය අවසන්!",
    congratsTitle: "ඉතා විශිෂ්ටයි, පුංචි ගවේෂකයා!",
    congratsMessage: "ඔබ ඉතා හොඳින් ක්‍රීඩා කර දිලිසෙන තරු දිනාගත්තා!",
    tryAgainFeedback: "කමක් නැහැ! නැවත උත්සාහ කරන්න!",
    greatJobFeedback: "නියමයි! ඔබ නිවැරදියි!",
    levelLabel: "ක්‍රියාකාරකම",
    resetStarsBtn: "මකන්න",

    games: {
      jungle: {
        title: "කැලෑ සවාරිය",
        desc: "වඳුරු යාළුවා සමඟ විනෝදජනක කැලෑ ක්‍රියාකාරකම් 5ක්!",
      },
      puzzle: {
        title: "ප්‍රහේලිකා ලෝකය",
        desc: "පින්තූරය සම්පූර්ණ කිරීමට නිවැරදි කොටස තෝරන්න.",
      },
      memory: {
        title: "මතක ශක්ති අභියෝගය",
        desc: "කාඩ්පත් පෙරළා එකම වර්ගයේ යුගල සොයාගන්න.",
      },
      sorting: {
        title: "වර්ග කිරීමේ මධ්‍යස්ථානය",
        desc: "පළතුරු, සතුන් සහ හැඩතල නිවැරදි කූඩයට දමන්න!",
      },
      drawing: {
        title: "චිත්‍ර ඇඳීම සහ රේඛා",
        desc: "තිත් ඉරි මත ලස්සන පාට වලින් හැඩතල අඳින්න.",
      },
      maze: {
        title: "වංකගිරි සවාරිය",
        desc: "හාවා පැටියාව ආරක්ෂිතව කැරට් අලය වෙත ගෙන යන්න.",
      },
      sound: {
        title: "ශබ්ද රහස් පරීක්ෂක",
        desc: "ශබ්දය හොඳින් අසා එය කුමක්දැයි හඳුනාගන්න!",
      },
      routine: {
        title: "දෛනික චර්යාව",
        desc: "උදෑසන සිට රාත්‍රිය දක්වා වැඩ කටයුතු නිවැරදි පිළිවෙළට තබන්න.",
      },
    },

    jungle: {
      act1Title: "ක්‍රියාකාරකම 1: ආරක්ෂිත පාර තෝරන්න",
      act1Q: "වඳුරාට කැලය හරහා යන්න උදව් කරන්න! සුමට හා ආරක්ෂිත පාර කුමක්ද?",
      rockyPath: "ගල් සහිත රළු පාර",
      smoothPath: "සුමට සහ ආරක්ෂිත පාර",
      act2Title: "ක්‍රියාකාරකම 2: වඳුරාගේ ප්‍රියතම කෑම",
      act2Q: "වඳුරා කන්න කැමති මොනවාද?",
      banana: "කෙසෙල් ගෙඩි",
      grass: "තණකොළ",
      act3Title: "ක්‍රියාකාරකම 3: කෙසෙල් ගෙඩි ගණන් කරන්න",
      act3Q: "මෙතන කෙසෙල් ගෙඩි කීයක් තියෙනවාද? හොඳින් ගණන් කරන්න!",
      act4Title: "ක්‍රියාකාරකම 4: බාල්දිය සහ වතුර",
      act4Q1: "අපි බාල්දියක දමාගෙන යන්නේ මොනවාද?",
      water: "වතුර",
      bananasOpt: "කෙසෙල්",
      act4Q2: "අයියෝ! බාල්දියේ සිදුරක් තියෙනවා. අපි මොකද කරන්න ඕනේ?",
      patchHole: "සිදුර වසා අලුත්වැඩියා කරන්න",
      ignoreHole: "සිදුර එහෙමම තියන්න",
      act5Title: "ක්‍රියාකාරකම 5: රතු පාට හඳුනාගන්න",
      act5Q: "රතු පාටින් තියෙන දේ මත තට්ටු කරන්න!",
      apple: "රතු ඇපල්",
      leaf: "කොළ පාට කොළය",
    },

    puzzle: {
      instruction: "පින්තූරය දෙස බලා අඩු ප්‍රහේලිකා කොටස තෝරන්න!",
      pickPiece: "ගැලපෙන කොටස තෝරන්න:",
      completeLabel: "පින්තූරය සම්පූර්ණයි!",
    },

    memory: {
      instruction: "කාඩ්පත් දෙකක් තට්ටු කර පෙරළා එකම යුගල සොයාගන්න!",
      pairsFound: "සොයාගත් යුගල",
      movesLabel: "වාර ගණන",
    },

    sorting: {
      instruction: "ද්‍රව්‍යයක් තෝරා, පසුව එයට ගැලපෙන කූඩය මත තට්ටු කරන්න!",
      catFruits: "පළතුරු",
      catAnimals: "සතුන්",
      catShapes: "හැඩතල",
      catVehicles: "වාහන",
      tapItemHint: "පළමුව ද්‍රව්‍යයක් තෝරන්න!",
    },

    drawing: {
      instruction: "තිත් ඉරි දිගේ ඔබේ ඇඟිල්ලෙන් අඳින්න!",
      shapeCircle: "රවුම",
      shapeTriangle: "ත්‍රිකෝණය",
      shapeSquare: "සමචතුරස්‍රය",
      shapeStar: "තරුව",
      pickColor: "පාට තෝරන්න:",
      finishShapeBtn: "හැඩය අවසන් කරන්න",
    },

    maze: {
      instruction: "ආරක්ෂිත කොළ පාට පාර දිගේ හාවාව කැරට් අලය වෙත ගෙන යන්න!",
      helpBunny: "හාවාට කැරට් අලය වෙත යන්න උදව් කරන්න!",
      dangerTrap: "පරිස්සමින්! ඒ පාර අවහිර වෙලා!",
      yummyCarrot: "රසවත් කැරට්!",
      moveHint: "ඊළඟ කොටුව මත තට්ටු කර හාවාව ගෙන යන්න!",
    },

    sound: {
      instruction: "ශබ්දය ඇසීමට බොත්තම ඔබා, නිවැරදි පින්තූරය තෝරන්න!",
      playSoundBtn: "ශබ්දය අසන්න",
      listenCarefully: "හොඳින් සවන් දෙන්න...",
      optDog: "බලු පැටියා",
      optBell: "පාසල් සීනුව",
      optTrain: "දුම්රිය",
      optBird: "පුංචි කුරුල්ලා",
      optCarHorn: "කාර් නළාව",
      optDuck: "කහ තාරාවා",
    },

    routine: {
      instruction: "උදෑසන සිට රාත්‍රිය දක්වා වැඩ කටයුතු නිවැරදි පිළිවෙළට තට්ටු කරන්න!",
      step1: "1. අවදි වීම",
      step2: "2. දත් මැදීම",
      step3: "3. උදෑසන ආහාරය ගැනීම",
      step4: "4. පාසල් යාම",
      step5: "5. නින්දට යාම",
      tapInOrderHint: "ඊළඟට කරන දේ තෝරන්න!",
    },
  },
};
