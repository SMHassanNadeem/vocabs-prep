import React, { useState, useEffect, useCallback } from 'react';

const VOCAB_DATA = [
  { word: "flich", answer: "steal", sentence: "" },
  { word: "urbane", answer: "suave,refined,elegant", sentence: "" },
  { word: "Decant", answer: "pour off gently", sentence: "" },
  { word: "Antithesis", answer: "contrast,direct opposite of or to", sentence: "" },
  { word: "coalesce", answer: "combine,fuse", sentence: "" },
  { word: "charlatan", answer: "quack, pretender to knowledge", sentence: "" },
  { word: "gauche", answer: "clumsy,coarse,graceless", sentence: "" },
  { word: "redundant", answer: "superfluous,excess", sentence: "" },
  { word: "atrophy", answer: "wasting away", sentence: "" },
  { word: "resilient", answer: "elasticity,recovering readily from adversity", sentence: "" },
  { word: "analogy", answer: "similarity,parallelism", sentence: "" },
  { word: "facetious", answer: "witty", sentence: "" },
  { word: "diatribe", answer: "tirade,thunderous verbal attack", sentence: "" },
  { word: "malediction", answer: "curse", sentence: "" },
  { word: "aggregate", answer: "gather,accumulate", sentence: "" },
  { word: "aplomb", answer: "self confidence,poise", sentence: "" },
  { word: "therapeutic", answer: "curative", sentence: "" },
  { word: "transmute", answer: "change", sentence: "" },
  { word: "attrition", answer: "wearing down", sentence: "" },
  { word: "truncate", answer: "cut off", sentence: "" },
  { word: "oscillate", answer: "vibrate", sentence: "" },
  { word: "inoculate", answer: "introduce an idea or an attitude into the mind of", sentence: "" },
  { word: "peruse", answer: "read with care,examine", sentence: "" },
  { word: "querulous", answer: "fretful,habitually complaining", sentence: "" },
  { word: "autonomous", answer: "self governing", sentence: "" },
  { word: "machinations", answer: "plot,evil scheme", sentence: "" },
  { word: "Schism", answer: "division,split", sentence: "" },
  { word: "pusillanimous", answer: "cowardly,fainthearted", sentence: "" },
  { word: "terminology", answer: "nomenclature", sentence: "" },
  { word: "stipend", answer: "salary", sentence: "" },
  { word: "litigation", answer: "lawsuit", sentence: "" },
  { word: "fiasco", answer: "total failure", sentence: "" },
  { word: "vagary", answer: "unpredictable action,an odd notion", sentence: "" },

  { word: "graphic", answer: "giving an efective and good picture", sentence: "" },
  { word: "connotation", answer: "implication,intention", sentence: "" },
  { word: "tortuous", answer: "crooked,twisting", sentence: "" },
  { word: "culminate", answer: "climax", sentence: "" },
  { word: "circumvent", answer: "outwit,baffle,confuse", sentence: "" },
  { word: "prolific", answer: "abundantly,fruitful,fertile", sentence: "" },
  { word: "assuage", answer: "ease,lessen pain, satisfy hunger", sentence: "" },
  { word: "decorum", answer: "propriety,orderliness", sentence: "" },
  { word: "phlegmatic", answer: "calm,not easily disturbed", sentence: "" },
  { word: "intrepid", answer: "fearless", sentence: "" },
  { word: "actuate", answer: "motivate", sentence: "" },
  { word: "mountebank", answer: "boastful pretender,trickster", sentence: "" },
  { word: "laconic", answer: "breif and to the point", sentence: "" },
  { word: "boorish", answer: "rude,indensitive", sentence: "" },
  { word: "erudite", answer: "learned,scholarly", sentence: "" },
  { word: "acrimonious", answer: "bitter in words or manner", sentence: "" },
  { word: "embryonic", answer: "undeveloped", sentence: "" },
  { word: "inexorable", answer: "unforgiving,unyielding", sentence: "" },
  { word: "protract", answer: "prolong", sentence: "" },
  { word: "obsequious", answer: "bootlicking", sentence: "" },
  { word: "loquacious", answer: "talkative", sentence: "" },
  { word: "pugnacity", answer: "combativeness", sentence: "" },
  { word: "astringent", answer: "contraction,binding", sentence: "" },
  { word: "amenities", answer: "pleasanties", sentence: "" },
  { word: "deplore", answer: "regret", sentence: "" },
  { word: "banal", answer: "common place", sentence: "" },
  { word: "abacus", answer: "adding device", sentence: "" },
  { word: "seismic", answer: "pertaining to earthquake", sentence: "" },
  { word: "ameliorate", answer: "improve", sentence: "" },
  { word: "chary", answer: "cautious,careful", sentence: "" },
  { word: "corpulent", answer: "very fat", sentence: "" },
  { word: "enigma", answer: "riddle,mystery", sentence: "" },
  { word: "inept", answer: "awkward", sentence: "" },

  { word: "inveterate", answer: "habitual,deep rooted", sentence: "" },
  { word: "obeisance", answer: "bow,courteous", sentence: "" },
  { word: "pedantic", answer: "showing off learning, bookish", sentence: "" },
  { word: "petulant", answer: "touchy, easily irritated", sentence: "" },
  { word: "proclivity", answer: "inclination,natural tendency", sentence: "" },
  { word: "trenchant", answer: "cutting,keen", sentence: "" },
  { word: "vapid", answer: "insipid,dull", sentence: "" },
  { word: "prognosticate", answer: "predict,forecast", sentence: "" },
  { word: "propriety", answer: "fitness,correct conduct", sentence: "" },
  { word: "nullify", answer: "to make invalid", sentence: "" },
  { word: "scrupulous", answer: "extremely thorough", sentence: "" },
  { word: "invariable", answer: "uniform,constant", sentence: "" },
  { word: "voracious", answer: "ravenous,greedy", sentence: "" },
  { word: "concentrate", answer: "to think deeply", sentence: "" },
  { word: "plagiarize", answer: "to pass someone's ideas as own", sentence: "" },
  { word: "antipathy", answer: "dislike,aversion", sentence: "" },
  { word: "demur", answer: "hesitate,objects", sentence: "" },
  { word: "paragon", answer: "model of perfection", sentence: "" },
  { word: "anarchy", answer: "state of disorder", sentence: "" },
  { word: "invective", answer: "abuse", sentence: "" },
  { word: "adroit", answer: "skillful", sentence: "" },
  { word: "dilettante", answer: "inexpert,aimless follower of art", sentence: "" },
  { word: "provisional", answer: "tentative", sentence: "" },
  { word: "condiments", answer: "seasonings,spices", sentence: "" },
  { word: "reacalcitrant", answer: "stubborn,obstinate", sentence: "" },
  { word: "accouter", answer: "equip", sentence: "" },
  { word: "alacrity", answer: "cheerful promptness", sentence: "" },
  { word: "jettison", answer: "to throw goods overboard", sentence: "" },
  { word: "vacillate", answer: "waver,fluctuate", sentence: "" },

  { word: "astuate", answer: "wise,sherewd,keen", sentence: "" },
  { word: "proviso", answer: "conditions,stipulation", sentence: "" },
  { word: "macabre", answer: "gruesome,grisly,deathly", sentence: "" },
  { word: "augment", answer: "increase", sentence: "" },
  { word: "integral", answer: "complete", sentence: "" },
  { word: "impunity", answer: "freedom from punishement", sentence: "" },
  { word: "latent", answer: "dormant,hidden", sentence: "" },
  { word: "obdurate", answer: "stubborn,persistant", sentence: "" },
  { word: "bellicose", answer: "warlike", sentence: "" },
  { word: "arroyo", answer: "a deep ditch caused by running water", sentence: "" },
  { word: "augury", answer: "omen,prophecy", sentence: "" },
  { word: "contrite", answer: "sorrowful,penitent", sentence: "" },
  { word: "morose", answer: "ill humored,sullen", sentence: "" },
  { word: "paean", answer: "song of praise or joy", sentence: "" },
  { word: "exotic", answer: "not native,strange", sentence: "" },
  { word: "archipelago", answer: "group of closely located islands", sentence: "" },
  { word: "prevaricate", answer: "lie", sentence: "" },
  { word: "incredulous", answer: "skeptical,withholding belief", sentence: "" },
  { word: "placate", answer: "pacify,consilate", sentence: "" },
  { word: "cognizance", answer: "knowledge,aware", sentence: "" },
  { word: "dissonance", answer: "discord,opposite of harmony", sentence: "" },
  { word: "imminent", answer: "near at hand", sentence: "" },
  { word: "accrue", answer: "come about by addition", sentence: "" },
  { word: "effrontery", answer: "shameless boldness", sentence: "" },
  { word: "acquiesce", answer: "to agree,to consent", sentence: "" },
  { word: "reticent", answer: "reserved,less talkative", sentence: "" },
  { word: "stipulate", answer: "to arrange definitely", sentence: "" },
  { word: "pseudonym", answer: "pen name of author", sentence: "" },
  { word: "flotsam", answer: "drifting wreckage", sentence: "" },
  { word: "awry", answer: "distorted,crooked", sentence: "" },
  { word: "nefarious", answer: "cery wicked", sentence: "" },

  { word: "glib", answer: "fluent,facile,slick", sentence: "" },
  { word: "paucity", answer: "scarcity", sentence: "" },
  { word: "lucrative", answer: "profitable", sentence: "" },
  { word: "indubitable", answer: "unable to be doubted", sentence: "" },
  { word: "connivance", answer: "to conspire,act of secretly allowing", sentence: "" },
  { word: "savant", answer: "scholar", sentence: "" },
  { word: "incipient", answer: "begining", sentence: "" },
  { word: "virile", answer: "manly,characterized by energy and vigor", sentence: "" },
  { word: "ebb", answer: "recede,lessen", sentence: "" },
  { word: "cataclysm", answer: "an event resulting in great loss", sentence: "" },
  { word: "auspicious", answer: "favoring success", sentence: "" },
  { word: "satire", answer: "irony", sentence: "" },
  { word: "vernacular", answer: "living language,natural style", sentence: "" },
  { word: "emolument", answer: "salary,compensation", sentence: "" },
  { word: "turgid", answer: "swollen,distended", sentence: "" },
  { word: "expunge", answer: "cancel,remove", sentence: "" },
  { word: "ethnology", answer: "study of humankind", sentence: "" },
  { word: "deducible", answer: "derived by reasoning", sentence: "" },
  { word: "panaromic", answer: "comprehensive view", sentence: "" },
  { word: "ignominy", answer: "deep disgrace,shame or dishonor", sentence: "" },
  { word: "gamut", answer: "entire range", sentence: "" },
  { word: "apposite", answer: "appropriate,fitting", sentence: "" },
  { word: "ambulatory", answer: "able to walk", sentence: "" },
  { word: "disparage", answer: "express a negative opinion", sentence: "" },
  { word: "limpid", answer: "clear", sentence: "" },
  { word: "derision", answer: "ridicule,insulting laughter", sentence: "" },
  { word: "debilitate", answer: "weaken,enfeeble", sentence: "" },
  { word: "opulent", answer: "extremely wealth", sentence: "" },
  { word: "blandishment", answer: "flattery,bootlicking", sentence: "" },
  { word: "cryptic", answer: "mysterious,hidden", sentence: "" },
  { word: "raucous", answer: "harsh and shrill", sentence: "" },
  { word: "avid", answer: "greedy", sentence: "" },
  { word: "epitome", answer: "summary", sentence: "" },

  { word: "hiatus", answer: "gap,pause,break", sentence: "" },
  { word: "plenary", answer: "complete,full", sentence: "" },
  { word: "capricious", answer: "unpredictable,fickle", sentence: "" },
  { word: "specious", answer: "misleading,deceptive", sentence: "" },
  { word: "exrtirpate", answer: "root up,eradicate", sentence: "" },
  { word: "equivocal", answer: "ambiguous,intentionally misleading", sentence: "" },
  { word: "beatific", answer: "giving bliss,blissful", sentence: "" },
  { word: "sanguine", answer: "cheerful,hopful", sentence: "" },
  { word: "sentient", answer: "capable of sensation,aware", sentence: "" },
  { word: "obviate", answer: "make unnecessary,get rid of", sentence: "" },
  { word: "lax", answer: "careless", sentence: "" },
  { word: "rancor", answer: "bitterness,hatred", sentence: "" },
  { word: "dilatory", answer: "delaying", sentence: "" },
  { word: "relegate", answer: "reduce in rank,refer to another person for decision or judgement", sentence: "" },
  { word: "recondite", answer: "abstruse,profound", sentence: "" },
  { word: "redolent", answer: "fragrant,odorous", sentence: "" },
  { word: "dissimulate", answer: "pretend,conceal by feigning", sentence: "" },
  { word: "sublime", answer: "exalted,noble and uplifting", sentence: "" },
  { word: "sedulous", answer: "diligent,hardworking", sentence: "" },
  { word: "vitiate", answer: "spoil the effect of,make inoperative", sentence: "" },
  { word: "adventitious", answer: "accidental,casual", sentence: "" },
  { word: "animus", answer: "hostile feeling or intent", sentence: "" },
  { word: "descry", answer: "catch sight of", sentence: "" },
  { word: "adulation", answer: "flattery,admiration", sentence: "" },
  { word: "subsequent", answer: "following,later", sentence: "" },
  { word: "expurgate", answer: "clean,remove offensive parts of a book", sentence: "" },
  { word: "liason", answer: "link", sentence: "" },
  { word: "sedentary", answer: "requiring sitting,inactive", sentence: "" },
  { word: "lassitude", answer: "languor,weariness,to loose animation", sentence: "" },
  { word: "altruistic", answer: "unselfishely generous", sentence: "" },
  { word: "perfidious", answer: "treacherous,disloyal", sentence: "" },
  { word: "consummate", answer: "to complete,perfect", sentence: "" },
  { word: "munificent", answer: "very generous", sentence: "" },

  { word: "lugubrious", answer: "mournful", sentence: "" },
  { word: "disconsolate", answer: "sad", sentence: "" },
  { word: "coterie", answer: "an exclusive circle of people with a common people", sentence: "" },
  { word: "conduit", answer: "aqueduct,passageway for fluids", sentence: "" },
  { word: "evanescent", answer: "fleeting,vanishing,temporary", sentence: "" },
  { word: "parsimony", answer: "stinginess,excessive frugality,extreme care in spending money", sentence: "" },
  { word: "machiavellian", answer: "crafty,double dealing", sentence: "" },
  { word: "compendium", answer: "brief,comprehensive summary", sentence: "" },
  { word: "megalomania", answer: "mania for doing grandiose things", sentence: "" },
  { word: "torpor", answer: "lethargy,dormancy,state of suspended growth", sentence: "" },
  { word: "esoteric", answer: "hard to understand,known only to the chosen few", sentence: "" },
  { word: "supercilious", answer: "arrogant,condescending", sentence: "" },
  { word: "abstemious", answer: "sparing in eating and drinking", sentence: "" },
  { word: "ken", answer: "range of knowledge", sentence: "" },
  { word: "germane", answer: "applicable", sentence: "" },
  { word: "vituperative", answer: "abusive,scolding", sentence: "" },
  { word: "chimerical", answer: "highly unrealistic", sentence: "" },
  { word: "sartorial", answer: "pertaining to tailors", sentence: "" },
  { word: "vertigo", answer: "severe dizziness", sentence: "" },
  { word: "debacle", answer: "sudden downfall", sentence: "" },
  { word: "condign", answer: "adequate,deservedly severe", sentence: "" },
  { word: "ephermal", answer: "short lived,fleeting", sentence: "" },
  { word: "histrionic", answer: "theatrical", sentence: "" },
  { word: "dour", answer: "sullen,stubborn", sentence: "" },
  { word: "truculence", answer: "aggressiveness", sentence: "" },
  { word: "inveigh", answer: "denounce", sentence: "" },
  { word: "desultory", answer: "aimless", sentence: "" },
  { word: "ingenous", answer: "naive and trusting", sentence: "" },
  { word: "cumulative", answer: "growing by addition", sentence: "" },
  { word: "epigram", answer: "witty thought", sentence: "" },
  { word: "gesticulation", answer: "motion,gesture", sentence: "" },
  { word: "beguile", answer: "mislead or delude", sentence: "" },
  { word: "avid", answer: "greedy,eager for", sentence: "" },

  { word: "labyrinth", answer: "maze", sentence: "" },
  { word: "regurgitate", answer: "surge back,pour or surge back", sentence: "" },
  { word: "podium", answer: "pedestal,raised platform", sentence: "" },
  { word: "bereft", answer: "deprived of,lack", sentence: "" },
  { word: "elucidate", answer: "explain,enlighten", sentence: "" },
  { word: "emollient", answer: "soothing or softening remedy", sentence: "" },
  { word: "expiate", answer: "make amends for a sin, feeling sorrow for bad deeds,to atone", sentence: "" },
  { word: "paradox", answer: "contradiction", sentence: "" },
  { word: "archetype", answer: "prototype,primitive pattern", sentence: "" },
  { word: "mundane", answer: "wordly,routine matters", sentence: "" },
  { word: "palliate", answer: "to ease,to lessen", sentence: "" },
  { word: "foment", answer: "stir up,instigate,agitate", sentence: "" },
  { word: "predacious", answer: "hunting and killing other animals for food", sentence: "" },
  { word: "reiterate", answer: "repeat", sentence: "" },
  { word: "blatant", answer: "extremely obvious,loudly offensive", sentence: "" },
  { word: "adversity", answer: "poverty,misfortune", sentence: "" },
  { word: "cadaverous", answer: "like a corpse,pale", sentence: "" },
  { word: "wrath", answer: "anger,fury", sentence: "" },
  { word: "perspicacious", answer: "having insight,penetrating,astute", sentence: "" },
  { word: "extraneous", answer: "not essential,superflous", sentence: "" },
  { word: "paraoxysm", answer: "fit or attack of pain,laughter or rage", sentence: "" },
  { word: "sapient", answer: "discerning,mentally quick,wise", sentence: "" },
  { word: "flaccid", answer: "flabby,lacking in strength", sentence: "" },
  { word: "impecunious", answer: "without money", sentence: "" },
  { word: "abduct", answer: "kidnap", sentence: "" },
  { word: "demerit", answer: "fault", sentence: "" },
  { word: "mutinous", answer: "unruly,rebellious", sentence: "" },
  { word: "negligence", answer: "neglect", sentence: "" },
  { word: "contest", answer: "dispute", sentence: "" },
  { word: "query", answer: "inquiry,question", sentence: "" },
  { word: "insidious", answer: "treacherous,intended to entrap,sly", sentence: "" },
  { word: "palpitate", answer: "beat,rapidly,throb,flutter", sentence: "" },

  { word: "animosity", answer: "active enmity", sentence: "" },
  { word: "egostistical", answer: "self important", sentence: "" },
  { word: "calligraphy", answer: "beautiful writting", sentence: "" },
  { word: "semblance", answer: "outward appearance", sentence: "" },
  { word: "wistful", answer: "deeply sad,sadly pensive", sentence: "" },
  { word: "curtail", answer: "shorten,reduce", sentence: "" },
  { word: "noxious", answer: "harmful", sentence: "" },
  { word: "nepotism", answer: "favoritism to a relative", sentence: "" },
  { word: "jeopartize", answer: "endanger,imperil,put at risk", sentence: "" },
  { word: "rotten", answer: "very bad", sentence: "" },
  { word: "treacherous", answer: "disloyal", sentence: "" },
  { word: "unsavory", answer: "distasteful,morally offensive", sentence: "" },
  { word: "hearsay", answer: "rumor", sentence: "" },
  { word: "hamper", answer: "obstruct", sentence: "" },
  { word: "bedlam", answer: "confussion", sentence: "" },
  { word: "infallible", answer: "unerring,incapable of failure or error", sentence: "" },
  { word: "contend", answer: "struggle,compete,assert earnestly", sentence: "" },
  { word: "yen", answer: "longing,an intense desire,urge", sentence: "" },
  { word: "alleviate", answer: "relieve", sentence: "" },
  { word: "neophyte", answer: "recent convert,beginner", sentence: "" },
  { word: "solace", answer: "common in trouble", sentence: "" },
  { word: "ultimatum", answer: "last demands,warning", sentence: "" },
  { word: "gird", answer: "surround", sentence: "" },
  { word: "wangle", answer: "achieve something by means of trickery wiggle out,fake", sentence: "" },
  { word: "procurement", answer: "obtaining", sentence: "" },
  { word: "culmination", answer: "attainment of highest point", sentence: "" },
  { word: "insuperable", answer: "unbeatable", sentence: "" },
  { word: "cliche", answer: "a trite or worn-out expression", sentence: "" },
  { word: "concession", answer: "an act of yielding", sentence: "" },
  { word: "insipid", answer: "lacking in flavor,dull", sentence: "" },
  { word: "reprisal", answer: "retaliation", sentence: "" },
  { word: "dubious", answer: "questionable,filled with doubts", sentence: "" },
  { word: "atrocity", answer: "brutal deeds", sentence: "" },

  { word: "prestige", answer: "impression produced by achievemens or reputation", sentence: "" },
  { word: "vindicate", answer: "clear from blame", sentence: "" },
  { word: "exude", answer: "discharge,give forth", sentence: "" },
  { word: "faction", answer: "party,clique,dissension", sentence: "" },
  { word: "inclement", answer: "stormy,unkind", sentence: "" },
  { word: "spurious", answer: "false,counterfeit,forged,illogical", sentence: "" },
  { word: "subservient", answer: "behaving like a slave", sentence: "" },
  { word: "importune", answer: "beg persistently", sentence: "" },
  { word: "ghastly", answer: "horrible", sentence: "" },
  { word: "belligerent", answer: "quarrelsome", sentence: "" },
  { word: "compassion", answer: "sympathy", sentence: "" },
  { word: "dissent", answer: "disgrace", sentence: "" },
  { word: "intimate", answer: "hint,a very close, personal, or warm connection", sentence: "" },
  { word: "berate", answer: "scold,strongly", sentence: "" },
  { word: "dearth", answer: "scarcity,lack", sentence: "" },
  { word: "meditation", answer: "reflection,thought", sentence: "" },
  { word: "stagnant", answer: "motionless state,dull", sentence: "" },
  { word: "inferal", answer: "pertaining to hell,devilish", sentence: "" },
  { word: "exonerate", answer: "acquit,free from blame,exculpate", sentence: "" },
  { word: "arbiter", answer: "judge", sentence: "" },
  { word: "enmity", answer: "ill will,hatred", sentence: "" },
  { word: "discriminating", answer: "able to see difference", sentence: "" },
  { word: "derision", answer: "ridicule", sentence: "" },
  { word: "exult", answer: "rejoice", sentence: "" },
  { word: "ostensible", answer: "apparent,professed,conspicious", sentence: "" },
  { word: "abhor", answer: "detest,hate", sentence: "" },
  { word: "dutiful", answer: "respectful,obedient", sentence: "" },
  { word: "zealot", answer: "fanatic,person who show zeal(enthusiasm)", sentence: "" },
  { word: "magnanimity", answer: "generosity", sentence: "" },
  { word: "cite", answer: "quote,commend", sentence: "" },
  { word: "oblivion", answer: "obscurity,forgetfullness", sentence: "" },
  { word: "cardinal", answer: "chief", sentence: "" },
  { word: "deplete", answer: "reduce,exhaust", sentence: "" },
  { word: "supersede", answer: "make obsolete,replace", sentence: "" },
  { word: "sporadic", answer: "occuring irregularly", sentence: "" },
  { word: "insinuate", answer: "hint,imply,creep in", sentence: "" },
  { word: "diminution", answer: "lessening,reduction in size", sentence: "" },
  { word: "plight", answer: "condition,a bad condition", sentence: "" },
  { word: "illicit", answer: "illegal", sentence: "" },
  { word: "benign", answer: "kindly,favorable", sentence: "" },
  { word: "reverie", answer: "daydream", sentence: "" },
  { word: "apprehensive", answer: "fearful,discerning", sentence: "" },
  { word: "recoil", answer: "shrink", sentence: "" },
  { word: "guise", answer: "appearance,costume", sentence: "" },
  { word: "acquittal", answer: "deliverance from a charge", sentence: "" },
  { word: "dexterous", answer: "skillful", sentence: "" },
  { word: "assimilate", answer: "absorb", sentence: "" },
  { word: "despondent", answer: "depressed,gloomy", sentence: "" },
  { word: "buoyant", answer: "able to float,lighthearted and lively", sentence: "" },
  { word: "culinary", answer: "relating to cooking", sentence: "" },
  { word: "caprice", answer: "whim,a sudden desire", sentence: "" },
  { word: "deterrent", answer: "something that discourages,hindrance", sentence: "" },
  { word: "pugnacity", answer: "combativeness,disposition", sentence: "" },
  { word: "abscond", answer: "depart secretly and hide", sentence: "" },
  { word: "bountiful", answer: "abindant,graciously generous", sentence: "" },
  { word: "novice", answer: "beginner", sentence: "" },
  { word: "bolster", answer: "support,reinforce", sentence: "" },
  { word: "mobile", answer: "movable", sentence: "" },
  { word: "credulity", answer: "beleif on slight evidense", sentence: "" },
  { word: "doldrums", answer: "low spirits", sentence: "" },
  { word: "loath", answer: "reluctant,disclined", sentence: "" },
  { word: "lithe", answer: "flexible,supple", sentence: "" },
  { word: "cleave", answer: "split asunder,to split something apart", sentence: "" },
  { word: "obnoxious", answer: "objectionable", sentence: "" },
  { word: "verbatim", answer: "word for word", sentence: "" },
  { word: "entice", answer: "lure,attract,tempt", sentence: "" },

  { word: "acclaim", answer: "announce with great approval", sentence: "" },
  { word: "turbulance", answer: "state of violent agitation", sentence: "" },
  { word: "defer", answer: "give in respectfully", sentence: "" },
  { word: "adage", answer: "wise saying,proverb", sentence: "" },
  { word: "ensue", answer: "follow", sentence: "" },
  { word: "zenith", answer: "top most point", sentence: "" },
  { word: "impromptu", answer: "without previous preparation", sentence: "" },
  { word: "chivalrous", answer: "courteous,fathful", sentence: "" },
  { word: "havoc", answer: "ruin", sentence: "" },
  { word: "rejuvenate", answer: "make young again", sentence: "" },
  { word: "stilted", answer: "bombastic", sentence: "" },
  { word: "solilquy", answer: "talking to oneself", sentence: "" },
  { word: "affable", answer: "easily approacheable", sentence: "" },
  { word: "nebulous", answer: "vague,hazy,cloudy", sentence: "" },
  { word: "stereotype", answer: "not orginal,commonplace", sentence: "" },
  { word: "stupefy", answer: "make numb,stun,amaze", sentence: "" },
  { word: "superficial", answer: "trivial,shallow", sentence: "" },
  { word: "decipher", answer: "decode", sentence: "" },
  { word: "ludicrous", answer: "laughable,trifling", sentence: "" },
  { word: "sage", answer: "person celebrated for wisdom", sentence: "" },
  { word: "admonish", answer: "warn,reprove", sentence: "" },
  { word: "beset", answer: "harass or trouble", sentence: "" },
  { word: "figment", answer: "invention,imaginary things", sentence: "" },
  { word: "glib", answer: "fluent,facile,slick", sentence: "" },
  { word: "fortitude", answer: "bravery,courage", sentence: "" },
  { word: "abolish", answer: "cancel,put an end to", sentence: "" },
  { word: "epitome", answer: "summary", sentence: "" },
  { word: "maim", answer: "mutilate,injure,diable", sentence: "" },

  { word: "crestfallen", answer: "dejected,humbled", sentence: "" },
  { word: "cuisine", answer: "style of cooking", sentence: "" },
  { word: "censure", answer: "blame,criticize", sentence: "" },
  { word: "deviate", answer: "depart,diverge", sentence: "" },
  { word: "swarthy", answer: "dark,dusky", sentence: "" },
  { word: "mercenary", answer: "soldier who fight for only money", sentence: "" },
  { word: "acute", answer: "quickly perceptive", sentence: "" },
  { word: "clientele", answer: "body of customers", sentence: "" },
  { word: "succumb", answer: "yield,give in,die", sentence: "" },
  { word: "sloth", answer: "slow-moving,tree dwelling mammal", sentence: "" },
  { word: "infringe", answer: "violate,encroach", sentence: "" },
  { word: "uncanny", answer: "strange,mysterious", sentence: "" },
  { word: "submissive", answer: "humbly obedient", sentence: "" },
  { word: "peerless", answer: "having no equal,incomparable", sentence: "" },
  { word: "eulogy", answer: "expression of praise", sentence: "" },
  { word: "exhilarating", answer: "invigorating and refreshing,cheering", sentence: "" },
  { word: "proponent", answer: "supporter,backer", sentence: "" },
  { word: "redundant", answer: "superflous,repuititious", sentence: "" },
  { word: "begrudge", answer: "to be reluctant to give", sentence: "" },
  { word: "empathy", answer: "the ability to understand and share the feelings of another.", sentence: "" },
  { word: "prudent", answer: "cautious,careful", sentence: "" },
  { word: "append", answer: "attach", sentence: "" },
  { word: "stratagem", answer: "clever trick,deceptive scheme", sentence: "" },
  { word: "futile", answer: "useless,hopeless", sentence: "" },
  { word: "intact", answer: "uninjured", sentence: "" },
  { word: "fervor", answer: "glowing ardor,intensity of feeling", sentence: "" },
  { word: "unerringly", answer: "infallibly,accurate", sentence: "" },
  { word: "refute", answer: "disprove", sentence: "" },

  { word: "consensus", answer: "general agreement", sentence: "" },
  { word: "compliant", answer: "yielding,obedient", sentence: "" },
  { word: "prudent", answer: "cautious,careful", sentence: "" },
  { word: "appease", answer: "releive", sentence: "" },
  { word: "ruthless", answer: "pitiless,cruel", sentence: "" },
  { word: "muster", answer: "gather,assemble", sentence: "" },
  { word: "execrate", answer: "curse,express abhorense", sentence: "" },
  { word: "knoll", answer: "little,round hill", sentence: "" },
  { word: "irate", answer: "angry", sentence: "" },
  { word: "grimace", answer: "a distorted face,an expression of disapproval", sentence: "" },
  { word: "acme", answer: "peak,pinnacle,highest point", sentence: "" },
  { word: "covenant", answer: "agreement", sentence: "" },
  { word: "appall", answer: "dismay,shock", sentence: "" },
  { word: "incur", answer: "bring upon oneself", sentence: "" },
  { word: "caustic", answer: "burning,sarcastically bitting", sentence: "" },
  { word: "dilate", answer: "expand", sentence: "" },
  { word: "apathy", answer: "lack of caring", sentence: "" },
  { word: "elicit", answer: "draw out by discussion", sentence: "" },
  { word: "judicious", answer: "sound of judgement,wise", sentence: "" },
  { word: "unscathed", answer: "unharmed", sentence: "" },
  { word: "chide", answer: "scold", sentence: "" },
  { word: "leonine", answer: "like a lion", sentence: "" },
  { word: "disburse", answer: "pay out", sentence: "" },
  { word: "paramount", answer: "foremost in importance,supreme", sentence: "" },
  { word: "brochure", answer: "pamphlet", sentence: "" },
  { word: "fidelity", answer: "loyalty", sentence: "" },
  { word: "diffuse", answer: "spread out like a gas", sentence: "" },
  { word: "amass", answer: "collect", sentence: "" },
  { word: "diabolical", answer: "devilsh,extremely cruel", sentence: "" },
  { word: "forebearance", answer: "patience", sentence: "" },
  { word: "taint", answer: "cause to lose purity", sentence: "" },
  { word: "disgruntle", answer: "make discontented", sentence: "" },

  { word: "placid", answer: "peaceful,calm", sentence: "" },
  { "word": "placid", "answer": "peaceful,calm", "sentence": "" },
  { "word": "evasive", "answer": "not frank", "sentence": "" },
  { "word": "chaos", "answer": "disorder", "sentence": "" },
  { "word": "despite", "answer": "look on with scorn", "sentence": "" },
  { "word": "deride", "answer": "ridicule", "sentence": "" },
  { "word": "elude", "answer": "escape", "sentence": "" },
  { "word": "mutability", "answer": "ability to change in form", "sentence": "" },
  { "word": "endicative", "answer": "suggestive", "sentence": "" },
  { "word": "levity", "answer": "lack of seriousness", "sentence": "" },
  { "word": "precept", "answer": "a rule of conduct", "sentence": "" },
  { "word": "archives", "answer": "public records", "sentence": "" },
  { "word": "infamous", "answer": "notoriously bad", "sentence": "" },
  { "word": "impinge", "answer": "infringe,touch,collide with", "sentence": "" },
  { "word": "depose", "answer": "dethrone,remove from office", "sentence": "" },
  { "word": "ostentatious", "answer": "trying to attract attention", "sentence": "" },
  { "word": "conclave", "answer": "private meeting", "sentence": "" },
  { "word": "fray", "answer": "brawl,a noisy fight", "sentence": "" },
  { "word": "obsessive", "answer": "related to thinking aboutsomething constantly", "sentence": "" },
  { "word": "chafe", "answer": "warm by rubbing", "sentence": "" },
  { "word": "misconstrue", "answer": "interprert", "sentence": "" },
  { "word": "philanthgropist", "answer": "lover of mankind,doer of good", "sentence": "" },
  { "word": "caste", "answer": "division of society", "sentence": "" },
  { "word": "chasten", "answer": "punish", "sentence": "" },
  { "word": "conductive", "answer": "helpful,contribution", "sentence": "" },
  { "word": "subordinate", "answer": "inferior,submissive", "sentence": "" },
  { "word": "superflous", "answer": "excessive overabundant,unnecessary", "sentence": "" },
  { "word": "wield", "answer": "handle,effectively,manage", "sentence": "" },
  { "word": "garish", "answer": "showy", "sentence": "" },
  { "word": "meander", "answer": "to turn in its course", "sentence": "" },
  { "word": "malign", "answer": "slander,defame", "sentence": "" },
  { "word": "impotent", "answer": "lacking strength", "sentence": "" },
  { "word": "snivel", "answer": "to complain,to whine", "sentence": "" },
  { "word": "sojourn", "answer": "temporary stay", "sentence": "" },

  { "word": "platitude", "answer": "a dull or trite remark", "sentence": "" },
  { "word": "concord", "answer": "agreement", "sentence": "" },
  { "word": "abominable", "answer": "hateful", "sentence": "" },
  { "word": "equitable", "answer": "just", "sentence": "" },
  { "word": "affront", "answer": "insult", "sentence": "" },
  { "word": "epoch", "answer": "period of time", "sentence": "" },
  { "word": "retribution", "answer": "punishment", "sentence": "" },
  { "word": "abase", "answer": "degrade,humilate", "sentence": "" },
  { "word": "careen", "answer": "lurch,to move unsteadily", "sentence": "" },
  { "word": "convival", "answer": "sociable", "sentence": "" },
  { "word": "rampant", "answer": "widespread,prevalent,raging", "sentence": "" },
  { "word": "docile", "answer": "obedient", "sentence": "" },
  { "word": "vestige", "answer": "trace", "sentence": "" },
  { "word": "impediment", "answer": "hindrance", "sentence": "" },
  { "word": "adhere", "answer": "be compatible or in accordance with,cling,blind", "sentence": "" },
  { "word": "composure", "answer": "calmness", "sentence": "" },
  { "word": "provocation", "answer": "cause of irrigation", "sentence": "" },
  { "word": "savory", "answer": "appetizing", "sentence": "" },
  { "word": "candid", "answer": "straightforward", "sentence": "" },
  { "word": "eclipse", "answer": "obscure(hidden)", "sentence": "" },
  { "word": "correlate", "answer": "connect systematically", "sentence": "" },
  { "word": "infirmity", "answer": "weakness", "sentence": "" },
  { "word": "palpitade", "answer": "to beat rapidly,to tremble", "sentence": "" },
  { "word": "debris", "answer": "ruins", "sentence": "" },
  { "word": "consolidate", "answer": "strengthen", "sentence": "" },
  { "word": "stamina", "answer": "vigor (stength,energy)", "sentence": "" },
  { "word": "facet", "answer": "phase", "sentence": "" },
  { "word": "inanimate", "answer": "lifeless", "sentence": "" },
  { "word": "callous", "answer": "unfeeling", "sentence": "" },
  { "word": "disreputable", "answer": "shameless", "sentence": "" },
  { "word": "sedate", "answer": "sober", "sentence": "" },
  { "word": "lucrative", "answer": "profitable", "sentence": "" },
  { "word": "imprudent", "answer": "disrespectful,shameless", "sentence": "" },
  { "word": "dissension", "answer": "disagreement/discord", "sentence": "" },
  { "word": "disconcert", "answer": "upset", "sentence": "" },
  { "word": "rudimentary", "answer": "elementary", "sentence": "" },

  { "word": "autonomous", "answer": "self-goerning", "sentence": "" },
  { "word": "ascertain", "answer": "find out", "sentence": "" },
  { "word": "literal", "answer": "matter of fact", "sentence": "" },
  { "word": "concise", "answer": "brief", "sentence": "" },
  { "word": "consternation", "answer": "sudden confusion,panic", "sentence": "" },
  { "word": "colossal", "answer": "huge", "sentence": "" },
  { "word": "mischane", "answer": "ill luck", "sentence": "" },
  { "word": "felon", "answer": "criminal", "sentence": "" },
  { "word": "censure", "answer": "critisize", "sentence": "" },
  { "word": "implicit", "answer": "suggested,but not plainly expressed", "sentence": "" },
  { "word": "slovenly", "answer": "untidy,careless", "sentence": "" },
  { "word": "extraneous", "answer": "foreign,essential", "sentence": "" },
  { "word": "impasse", "answer": "deadlock", "sentence": "" },
  { "word": "absolve", "answer": "forgive", "sentence": "" },
  { "word": "cumbersome", "answer": "troublesome,", "sentence": "" },
  { "word": "captivate", "answer": "charm", "sentence": "" },
  { "word": "zealous", "answer": "enthusiastic", "sentence": "" },
  { "word": "aromatic", "answer": "fragrant", "sentence": "" },
  { "word": "retrospect", "answer": "review of the past", "sentence": "" },
  { "word": "contusion", "answer": "injury to the flush as a result of a blunt blow", "sentence": "" },
  { "word": "whet", "answer": "stimulate", "sentence": "" },
  { "word": "compatible", "answer": "harmmonious", "sentence": "" },
  { "word": "vapid", "answer": "insipid", "sentence": "" },
  { "word": "repudiate", "answer": "reject", "sentence": "" },
  { "word": "tenacious", "answer": "stubborn,persistent", "sentence": "" },
  { "word": "scintillate", "answer": "to sparkle,to twinkle", "sentence": "" },
  { "word": "propriety", "answer": "suitability", "sentence": "" },
  { "word": "unwitting", "answer": "unintentional", "sentence": "" },
  { "word": "attribute", "answer": "quality", "sentence": "" },
  { "word": "usurp", "answer": "seize by force", "sentence": "" },
  { "word": "cessation", "answer": "stopping", "sentence": "" },
  { "word": "resolute", "answer": "determined", "sentence": "" },
  { "word": "crystallize", "answer": "give difinite shape", "sentence": "" },
  { "word": "regime", "answer": "form of government", "sentence": "" },

  { "word": "requisite", "answer": "necessary", "sentence": "" },
  { "word": "lacerated", "answer": "to tear roughly,mangled", "sentence": "" },
  { "word": "amiss", "answer": "faulty", "sentence": "" },
  { "word": "proficiency", "answer": "expertness", "sentence": "" },
  { "word": "precacious", "answer": "uncertain", "sentence": "" },
  { "word": "connoisseur", "answer": "critizal judge", "sentence": "" },
  { "word": "hilarity", "answer": "joy", "sentence": "" },
  { "word": "emit", "answer": "discharge", "sentence": "" },
  { "word": "dynamic", "answer": "active", "sentence": "" },
  { "word": "Achilles heel", "answer": "a weakness", "sentence": "" },
  { "word": "adlib", "answer": "freely", "sentence": "" },
  { "word": "decry", "answer": "to speak out against,belittle", "sentence": "" },
  { "word": "rendezvous", "answer": "appointment", "sentence": "" },
  { "word": "skulk", "answer": "behave in a secret manner", "sentence": "" },
  { "word": "plethora", "answer": "abundance", "sentence": "" },
  { "word": "nuptial", "answer": "matrimonial", "sentence": "" },
  { "word": "balked", "answer": "thwarted", "sentence": "" },
  { "word": "ad infinitum", "answer": "endlessly", "sentence": "" },
  { "word": "extricate", "answer": "disentangle", "sentence": "" },
  { "word": "squalid", "answer": "dirty,morally degraded", "sentence": "" },
  { "word": "coerce", "answer": "compel", "sentence": "" },
  { "word": "inter", "answer": "bury", "sentence": "" },
  { "word": "crescendo", "answer": "increasing volume", "sentence": "" },
  { "word": "indiscreet", "answer": "unwise", "sentence": "" },
  { "word": "unwieldy", "answer": "clumsy", "sentence": "" },
  { "word": "interim", "answer": "meantime", "sentence": "" },
  { "word": "dishearten", "answer": "discourage", "sentence": "" },
  { "word": "component", "answer": "ingredient", "sentence": "" },
  { "word": "lurk", "answer": "lie in wait,lie ambush,behave in a sneaky and secretive manner", "sentence": "" },
  { "word": "grudging", "answer": "unwilling", "sentence": "" },
  { "word": "semblance", "answer": "an outward appearance that is dilebrately misleading", "sentence": "" },
  { "word": "nettle", "answer": "irritate", "sentence": "" },
  { "word": "tremmulous", "answer": "shaking", "sentence": "" },
  { "word": "terse", "answer": "concise", "sentence": "" },
  { "word": "affinity", "answer": "natural attraction", "sentence": "" },

  { "word": "volatile", "answer": "changeable", "sentence": "" },
  { "word": "homeage", "answer": "honor", "sentence": "" },
  { "word": "disperse", "answer": "spread", "sentence": "" },
  { "word": "rational", "answer": "sensible", "sentence": "" },
  { "word": "complacency", "answer": "self-satisfaction", "sentence": "" },
  { "word": "menace", "answer": "threaten", "sentence": "" },
  { "word": "dupe", "answer": "fool", "sentence": "" },
  { "word": "abate", "answer": "decrease", "sentence": "" },
  { "word": "insurgent", "answer": "rebellious", "sentence": "" },
  { "word": "deify", "answer": "worship as a god", "sentence": "" },
  { "word": "impetus", "answer": "a moving force,stimulus", "sentence": "" },
  { "word": "exalted", "answer": "honored", "sentence": "" },
  { "word": "potentate", "answer": "ruler", "sentence": "" },
  { "word": "intimidate", "answer": "frighten", "sentence": "" },
  { "word": "sardonic", "answer": "scornful,sarcastic", "sentence": "" },
  { "word": "indolence", "answer": "laziness", "sentence": "" },
  { "word": "electrify", "answer": "thrill", "sentence": "" },
  { "word": "discretion", "answer": "indivisual judgement", "sentence": "" },
  { "word": "grapple", "answer": "wrestle", "sentence": "" },
  { "word": "laudable", "answer": "praise worthy", "sentence": "" },
  { "word": "longevity", "answer": "length of life", "sentence": "" },
  { "word": "blanch", "answer": "to whiten,to turn pale as if in fear", "sentence": "" },
  { "word": "shrew", "answer": "scolding women", "sentence": "" },
  { "word": "stalwart", "answer": "sturdy", "sentence": "" },
  { "word": "diligent", "answer": "industrious,hard working", "sentence": "" },
  { "word": "concoct", "answer": "devise", "sentence": "" },
  { "word": "flamboyant", "answer": "showy", "sentence": "" },
  { "word": "eccentricity", "answer": "oddity,out of ordinary", "sentence": "" },
  { "word": "vindictive", "answer": "vengeful", "sentence": "" },
  { "word": "placard", "answer": "poster", "sentence": "" },
  { "word": "incongruous", "answer": "unsuitable", "sentence": "" },
  { "word": "prone", "answer": "disposed", "sentence": "" },
  { "word": "emissary", "answer": "secret agent", "sentence": "" },
  { "word": "invalidate", "answer": "deprive of value", "sentence": "" },
  { "word": "clemency", "answer": "mildness", "sentence": "" },
  { "word": "unscathered", "answer": "unharmed", "sentence": "" },

  { "word": "relinquish", "answer": "yield", "sentence": "" },
  { "word": "animosity", "answer": "ill will", "sentence": "" },
  { "word": "solicit", "answer": "request", "sentence": "" },
  { "word": "perturb", "answer": "agitate", "sentence": "" },
  { "word": "jaunty", "answer": "lively", "sentence": "" },
  { "word": "drivel", "answer": "foolish talk", "sentence": "" },
  { "word": "frugal", "answer": "sparing,economical", "sentence": "" },
  { "word": "iota", "answer": "very small quantity", "sentence": "" },
  { "word": "poach", "answer": "to hunt illegally", "sentence": "" },
  { "word": "defection", "answer": "desertion,withdrawing support", "sentence": "" },
  { "word": "masticate", "answer": "chew", "sentence": "" },
  { "word": "analogy", "answer": "similarity", "sentence": "" },
  { "word": "dilemma", "answer": "perplexing", "sentence": "" },
  { "word": "celestial", "answer": "refers to sky or heaven", "sentence": "" },
  { "word": "perceive", "answer": "observe", "sentence": "" },
  { "word": "idiosyncracy", "answer": "personal percularity", "sentence": "" },
  { "word": "edfice", "answer": "large building", "sentence": "" },
  { "word": "seedy", "answer": "shabby", "sentence": "" },
  { "word": "supplant", "answer": "replace", "sentence": "" },
  { "word": "bizarre", "answer": "fantastic", "sentence": "" },
  { "word": "perennial", "answer": "lasting for a long time", "sentence": "" },
  { "word": "progenitor", "answer": "forefather", "sentence": "" },
  { "word": "embellish", "answer": "make more beautiful", "sentence": "" },
  { "word": "redolent", "answer": "odorous", "sentence": "" },
  { "word": "itinerant", "answer": "traveling from place to place to work,wandering", "sentence": "" },
  { "word": "inference", "answer": "conclusion,drwan from data", "sentence": "" },
  { "word": "dissipate", "answer": "waste", "sentence": "" },
  { "word": "valor", "answer": "courage", "sentence": "" },
  { "word": "dissuade", "answer": "to advise or urge against", "sentence": "" },
  { "word": "erratic", "answer": "unpredictable", "sentence": "" },
  { "word": "covet", "answer": "to desire", "sentence": "" },
  { "word": "verbose", "answer": "wordy", "sentence": "" },
  { "word": "flippant", "answer": "frivolous,treating serious matters lightly", "sentence": "" },
  { "word": "incite", "answer": "to urge to action,arouse", "sentence": "" },
  { "word": "feasible", "answer": "possible", "sentence": "" },

  { "word": "blurt", "answer": "utter impulsively", "sentence": "" },
  { "word": "alienate", "answer": "make unfriendly,hostile", "sentence": "" },
  { "word": "stark", "answer": "completely", "sentence": "" },
  { "word": "nonchalance", "answer": "air of indifference", "sentence": "" },
  { "word": "grit", "answer": "bravery", "sentence": "" },
  { "word": "mediate", "answer": "reconcile differences", "sentence": "" },
  { "word": "mediate", "answer": "reconcile differences", "sentence": "" },
  { "word": "de facto", "answer": "in reality", "sentence": "" },
  { "word": "irrevocable", "answer": "unchangeable", "sentence": "" },
  { "word": "abysmal", "answer": "bottomless(limitless,wearing no clothes),extremely bad", "sentence": "" },
  { "word": "perogative", "answer": "exclusive right", "sentence": "" },
  { "word": "illustrious", "answer": "famous", "sentence": "" },
  { "word": "interminable", "answer": "endless", "sentence": "" },
  { "word": "frnchise", "answer": "right to sell", "sentence": "" },
  { "word": "lineage", "answer": "ancestry", "sentence": "" },
  { "word": "reciprocate", "answer": "repay", "sentence": "" },
  { "word": "rebuff", "answer": "a dilebrate diccourteous act,snub", "sentence": "" },
  { "word": "clandestine", "answer": "secret", "sentence": "" },
  { "word": "lethargy", "answer": "inactivity,unnatural drowsiness", "sentence": "" },
  { "word": "accredited", "answer": "approved", "sentence": "" },
  { "word": "wheedle", "answer": "influence or urge by gentle urging", "sentence": "" },
  { "word": "circuitous", "answer": "roundabout", "sentence": "" },
  { "word": "despot", "answer": "tyrant", "sentence": "" },
  { "word": "utilitarian", "answer": "practical", "sentence": "" },
  { "word": "incredulity", "answer": "disbelief", "sentence": "" },
  { "word": "timorous", "answer": "afraid", "sentence": "" },
  { "word": "brawn", "answer": "muscular strength", "sentence": "" },
  { "word": "stalmate", "answer": "deadlock", "sentence": "" },
  { "word": "kindle", "answer": "arouse to catch fire", "sentence": "" },
  { "word": "tinge", "answer": "color", "sentence": "" },
  { "word": "recoil", "answer": "a movement back from an impact", "sentence": "" },
  { "word": "quash", "answer": "put down by force,suppress completely", "sentence": "" },
  { "word": "paltry", "answer": "trivial", "sentence": "" },
  { "word": "impetutous", "answer": "acting without thought", "sentence": "" },
  { "word": "harangue", "answer": "address forcefully,scolding speech", "sentence": "" },
  { "word": "apropos", "answer": "to the point", "sentence": "" },

  { "word": "inimical", "answer": "hostile,not friendly", "sentence": "" },
  { "word": "sordid", "answer": "dirty,flithy", "sentence": "" },
  { "word": "cataclysm", "answer": "violent upheavel", "sentence": "" },
  { "word": "insubordinate", "answer": "disobedient", "sentence": "" },
  { "word": "temper", "answer": "moderate", "sentence": "" },
  { "word": "residue", "answer": "remainder", "sentence": "" },
  { "word": "bungle", "answer": "handle badly", "sentence": "" },
  { "word": "advocate", "answer": "recommend", "sentence": "" },
  { "word": "calamitous", "answer": "disastrous", "sentence": "" },
  { "word": "futile", "answer": "useless", "sentence": "" },
  { "word": "incessant", "answer": "continous", "sentence": "" },
  { "word": "perverse", "answer": "marked by immorality", "sentence": "" },
  { "word": "paternal", "answer": "fatherly", "sentence": "" },
  { "word": "caliber", "answer": "quality", "sentence": "" },
  { "word": "dispel", "answer": "drive away", "sentence": "" },
  { "word": "verbatim", "answer": "using the exact same words as were originally spoken or written", "sentence": "" },
  { "word": "credibility", "answer": "capacity of beleif", "sentence": "" },
  { "word": "bland", "answer": "mild,dull", "sentence": "" },
  { "word": "effigy", "answer": "representation,dummy", "sentence": "" },
  { "word": "astute", "answer": "shrewd,sharp", "sentence": "" },
  { "word": "copious", "answer": "abundant", "sentence": "" },
  { "word": "advent", "answer": "arrival", "sentence": "" },
  { "word": "imminent", "answer": "about to occur", "sentence": "" },
  { "word": "rankle", "answer": "irritate", "sentence": "" },
  { "word": "injunction", "answer": "command", "sentence": "" },
  { "word": "deft", "answer": "skillful", "sentence": "" },
  { "word": "heedless", "answer": "careless", "sentence": "" },
  { "word": "lowly", "answer": "ordinary,humble", "sentence": "" },
  { "word": "oblivious", "answer": "unaware", "sentence": "" },
  { "word": "profound", "answer": "deep", "sentence": "" },
  { "word": "wan", "answer": "become pale and sickly", "sentence": "" },
  { "word": "unmindful", "answer": "unaware", "sentence": "" },

  { "word": "loll", "answer": "be lazy or idle", "sentence": "" },
  { "word": "rebuke", "answer": "criticize", "sentence": "" },
  { "word": "cloistered", "answer": "confined,seclude from the world", "sentence": "" },
  { "word": "drone", "answer": "humming sound", "sentence": "" },
  { "word": "pedestrian", "answer": "people on foot", "sentence": "" },
  { "word": "impartial", "answer": "fair ,unprejudiced, neutral", "sentence": "" },
  { "word": "inandescent", "answer": "glowing", "sentence": "" },
  { "word": "renegade", "answer": "traitor", "sentence": "" },
  { "word": "intermittent", "answer": "periodic", "sentence": "" },
  { "word": "interloper", "answer": "intruder,unwanted,trespasser", "sentence": "" },
  { "word": "scathing", "answer": "severe", "sentence": "" },
  { "word": "acrid", "answer": "irritating", "sentence": "" },
  { "word": "talisman", "answer": "charm", "sentence": "" },
  { "word": "dispatch", "answer": "send away", "sentence": "" },
  { "word": "booty", "answer": "goods or money illegally obtained", "sentence": "" },
  { "word": "crux", "answer": "critical point", "sentence": "" },
  { "word": "sumptuous", "answer": "luxurious", "sentence": "" },
  { "word": "versatile", "answer": "all around", "sentence": "" },
  { "word": "forthright", "answer": "frank", "sentence": "" },
  { "word": "tussle", "answer": "struggle", "sentence": "" },
  { "word": "clarity", "answer": "clearness", "sentence": "" },
  { "word": "clique", "answer": "exclusive group", "sentence": "" },
  { "word": "negate", "answer": "make ineffective", "sentence": "" },
  { "word": "impel", "answer": "force", "sentence": "" },
  { "word": "constraints", "answer": "limits", "sentence": "" },
  { "word": "orthodox", "answer": "accepted", "sentence": "" },
  { "word": "counterpart", "answer": "duplicate,opposite number", "sentence": "" },
  { "word": "low-key", "answer": "restrained", "sentence": "" },
  { "word": "stipulation", "answer": "agreement", "sentence": "" },
  { "word": "antithesis", "answer": "direct opposite", "sentence": "" },
  { "word": "transitory", "answer": "short-lived", "sentence": "" },
  { "word": "entrenched", "answer": "dug up", "sentence": "" },
  { "word": "lot", "answer": "fate", "sentence": "" },

  { "word": "abound", "answer": "be plentiful", "sentence": "" },
  { "word": "amiable", "answer": "good natured", "sentence": "" },
  { "word": "improvise", "answer": "prepare offhand,", "sentence": "" },
  { "word": "botch", "answer": "blunder", "sentence": "" },
  { "word": "pang", "answer": "spasm of pain", "sentence": "" },
  { "word": "exploit", "answer": "use", "sentence": "" },
  { "word": "rut", "answer": "fixed practice", "sentence": "" },
  { "word": "constituent", "answer": "ingredient,being a part of whole", "sentence": "" },
  { "word": "reprehensible", "answer": "blameworthy", "sentence": "" },
  { "word": "hazard", "answer": "source of danger", "sentence": "" },
  { "word": "robust", "answer": "sturdy", "sentence": "" },
  { "word": "piecemeal", "answer": "bit by bit", "sentence": "" },
  { "word": "inscrutable", "answer": "mysterious", "sentence": "" },
  { "word": "needle", "answer": "to arouse into action by cursing someone", "sentence": "" },
  { "word": "tentative", "answer": "temporary", "sentence": "" },
  { "word": "humdrum", "answer": "uninteresting", "sentence": "" },
  { "word": "ratuify", "answer": "confirm", "sentence": "" },
  { "word": "relentless", "answer": "unyeilding,persistent", "sentence": "" },
  { "word": "concede", "answer": "admit", "sentence": "" },
  { "word": "burly", "answer": "strong", "sentence": "" },
  { "word": "dank", "answer": "moist", "sentence": "" },
  { "word": "expressly", "answer": "deifinitely", "sentence": "" },
  { "word": "alacrity", "answer": "eagerness", "sentence": "" },
  { "word": "clamor", "answer": "loud noise", "sentence": "" },
  { "word": "conventional", "answer": "usual", "sentence": "" },
  { "word": "indisputable", "answer": "undeniable", "sentence": "" },
  { "word": "puny", "answer": "weak", "sentence": "" },
  { "word": "noxious", "answer": "harmful", "sentence": "" },
  { "word": "enlighten", "answer": "intruct", "sentence": "" },
  { "word": "intangible", "answer": "vague", "sentence": "" },
  { "word": "compliant", "answer": "yielding,obedient,submissive", "sentence": "" },
  { "word": "eradicate", "answer": "eliminate", "sentence": "" },
  { "word": "irreverent", "answer": "disrespectful", "sentence": "" },
  { "word": "sallow", "answer": "yellowish", "sentence": "" },

  { "word": "renounce", "answer": "give up", "sentence": "" },
  { "word": "assimilate", "answer": "absorb", "sentence": "" },
  { "word": "jest", "answer": "joke", "sentence": "" },
  { "word": "molest", "answer": "disturb", "sentence": "" },
  { "word": "devoid", "answer": "of without", "sentence": "" },
  { "word": "ordinance", "answer": "law", "sentence": "" },
  { "word": "lateral", "answer": "to the side", "sentence": "" },
  { "word": "pigment", "answer": "dye", "sentence": "" },
  { "word": "repose", "answer": "calm", "sentence": "" },
  { "word": "bolster", "answer": "reinforce", "sentence": "" },
  { "word": "agile", "answer": "able to move quickly", "sentence": "" },
  { "word": "diversify", "answer": "vary", "sentence": "" },
  { "word": "rustle", "answer": "whisper", "sentence": "" },
  { "word": "hapless", "answer": "unfortunate", "sentence": "" },
  { "word": "buoy", "answer": "a floating object", "sentence": "" },
  { "word": "indigenous", "answer": "native", "sentence": "" },
  { "word": "prologue", "answer": "introduction", "sentence": "" },
  { "word": "acknowledge", "answer": "admit", "sentence": "" },
  { "word": "indictment", "answer": "accusation", "sentence": "" },
  { "word": "fell", "answer": "past form of fall/ a deadly illness", "sentence": "" },
  { "word": "flagrant", "answer": "outrageous", "sentence": "" },
  { "word": "charisma", "answer": "quality of leadership", "sentence": "" },
  { "word": "criterion", "answer": "standard", "sentence": "" },
  { "word": "credence", "answer": "beleif", "sentence": "" },
  { "word": "substantiate", "answer": "verify", "sentence": "" },
  { "word": "subside", "answer": "become quiet", "sentence": "" },
  { "word": "stance", "answer": "become quiet", "sentence": "" },
  { "word": "smolder", "answer": "show suppresed anger", "sentence": "" },
  { "word": "satiate", "answer": "to satisfy", "sentence": "" },
  { "word": "sagacious", "answer": "shrewd", "sentence": "" },
  { "word": "shackle", "answer": "to keep prisoner to restrain", "sentence": "" },
  { "word": "shrouded", "answer": "wrapped", "sentence": "" },
  { "word": "polarization", "answer": "division of view", "sentence": "" },
  { "word": "prune", "answer": "cut off", "sentence": "" },
  { "word": "plight", "answer": "bad situatuion", "sentence": "" },
  { "word": "prevail", "answer": "triumph(victory/achievement),persuade(convince)", "sentence": "" },
  { "word": "pandemonium", "answer": "wild,uproar", "sentence": "" },
  { "word": "pallet", "answer": "small poor bed", "sentence": "" },
  { "word": "prattle", "answer": "to speak about unimportant matters", "sentence": "" },
  { "word": "rectify", "answer": "to correct", "sentence": "" },
  { "word": "respire", "answer": "to breath", "sentence": "" },
  { "word": "bevy", "answer": "large group", "sentence": "" },
  { "word": "repulse", "answer": "repel", "sentence": "" },
  { "word": "rigor", "answer": "strictness", "sentence": "" },
  { "word": "debase", "answer": "reduce the value of ", "sentence": "" },
  { "word": "decadense", "answer": "period of decline", "sentence": "" },
  { "word": "dawdle", "answer": "waste time", "sentence": "" },
  { "word": "delve", "answer": "dig into", "sentence": "" },
  { "word": "diminution", "answer": "decrease", "sentence": "" },
  { "word": "divulge", "answer": "reveal", "sentence": "" },
  { "word": "discrepance", "answer": "a difference between conflicting facts or claims", "sentence": "" },
  { "word": "kiosk", "answer": "summer house", "sentence": "" },
  { "word": "aggrandize", "answer": "enlarge", "sentence": "" },
  { "word": "acclaim", "answer": "applaud", "sentence": "" },
  { "word": "acuity", "answer": "sharpness", "sentence": "" },
  { "word": "apprehension", "answer": "fear,dread", "sentence": "" },
  { "word": "amenable", "answer": "agreeable", "sentence": "" },
  { "word": "affluent", "answer": "wealthy", "sentence": "" },
  { "word": "acquittal", "answer": "apprehend", "sentence": "" },
  { "word": "apprehend", "answer": "seize", "sentence": "" },
  { "word": "adjacent", "answer": "next to", "sentence": "" },
  { "word": "facile", "answer": "very easy", "sentence": "" },
  { "word": "forestall", "answer": "prevent", "sentence": "" },
  { "word": "feasible", "answer": "possible", "sentence": "" },
  { "word": "finesse", "answer": "skill", "sentence": "" },
  { "word": "reminiscent", "answer": "suggestive of", "sentence": "" },
  { "word": "rancid", "answer": "rotten,ill smelling", "sentence": "" },
  { "word": "imperative", "answer": "compulsory", "sentence": "" },

  { "word": "incumbent", "answer": "office holder", "sentence": "" },
  { "word": "illimitable", "answer": "limitless", "sentence": "" },
  { "word": "insomnia", "answer": "sleeplessness", "sentence": "" },
  { "word": "topple", "answer": "overturn", "sentence": "" },
  { "word": "tumult", "answer": "commotion,riot noise", "sentence": "" },
  { "word": "turmoil", "answer": "confussion", "sentence": "" },
  { "word": "tantalize", "answer": "to tease or torment", "sentence": "" },
  { "word": "thwart", "answer": "block", "sentence": "" },
  { "word": "eject", "answer": "expel", "sentence": "" },
  { "word": "exhort", "answer": "urge strongly", "sentence": "" },
  { "word": "exult", "answer": "to rejoice", "sentence": "" },
  { "word": "entreat", "answer": "beg,ask earnestly", "sentence": "" },
  { "word": "hallowed", "answer": "sacred", "sentence": "" },
  { "word": "horde", "answer": "crowd", "sentence": "" },
  { "word": "wary", "answer": "cautious", "sentence": "" },
  { "word": "oust", "answer": "evict", "sentence": "" },
  { "word": "misgiving", "answer": "doubt", "sentence": "" },
  { "word": "unpretentious", "answer": "modest", "sentence": "" },
  { "word": "guise", "answer": "appearance", "sentence": "" },
  { "word": "devastate", "answer": "ruin", "sentence": "" },
  { "word": "maul", "answer": "beat,handle badly", "sentence": "" },
  { "word": "ornate", "answer": "elaborate", "sentence": "" },
  { "word": "begrudge", "answer": "give reluctant", "sentence": "" },
  { "word": "genesis", "answer": "origin", "sentence": "" },
  { "word": "animation", "answer": "liveliness", "sentence": "" },
  { "word": "nadir", "answer": "lowest point", "sentence": "" },
  { "word": "byway", "answer": "back road", "sentence": "" },
  { "word": "indigent", "answer": "very poor", "sentence": "" },
  { "word": "myopic", "answer": "near sighted", "sentence": "" },
  { "word": "obdurate", "answer": "stubborn", "sentence": "" },
  { "word": "utopia", "answer": "perfect place", "sentence": "" },
  { "word": "veracity", "answer": "truthfulness", "sentence": "" },
  { "word": "grueling", "answer": "exhausting", "sentence": "" },
  { "word": "quarry", "answer": "animal hunted or caught for food", "sentence": "" },
  { "word": "parley", "answer": "conferrence", "sentence": "" },
  { "word": "emancipate", "answer": "set free", "sentence": "" },

  { "word": "effrontery", "answer": "shameless boldness", "sentence": "" },
  { "word": "embroil", "answer": "etangle", "sentence": "" },
  { "word": "gait", "answer": "manner of walking", "sentence": "" },
  { "word": "auxiliary", "answer": "supporting", "sentence": "" },
  { "word": "boorish", "answer": "rude", "sentence": "" },
  { "word": "encompass", "answer": "include,cover", "sentence": "" },
  { "word": "muddle", "answer": "confused", "sentence": "" },
  { "word": "adulterate", "answer": "make impure", "sentence": "" },
  { "word": "tally", "answer": "record", "sentence": "" },
  { "word": "dulcimer", "answer": "musical instrument", "sentence": "" },
  { "word": "efface", "answer": "rub out", "sentence": "" },
  { "word": "falter", "answer": "hesitate", "sentence": "" },
  { "word": "lurch", "answer": "stagger,move abruptly", "sentence": "" },
  { "word": "pinnacled", "answer": "topmost point", "sentence": "" },
  { "word": "putrefy", "answer": "rot", "sentence": "" },
  { "word": "remit", "answer": "send", "sentence": "" },
  { "word": "repress", "answer": "restrain", "sentence": "" },
  { "word": "sebaceous", "answer": "fatty", "sentence": "" },
  { "word": "succulent", "answer": "juicy", "sentence": "" },
  { "word": "truncheon", "answer": "baton", "sentence": "" },
  { "word": "vixen", "answer": "feminine fox,quarrelsome women", "sentence": "" },
  { "word": "inadvertently", "answer": "carelessly", "sentence": "" },
  { "word": "evict", "answer": "force", "sentence": "" },
  { "word": "acclamation", "answer": "applause", "sentence": "" },
  { "word": "apogee", "answer": "highest point", "sentence": "" },
  { "word": "banter", "answer": "tease panfully", "sentence": "" },
  { "word": "breach", "answer": "violation", "sentence": "" },
  { "word": "conjecture", "answer": "guess", "sentence": "" },
  { "word": "dais", "answer": "platform", "sentence": "" },
  { "word": "grandiose", "answer": "impressive", "sentence": "" },
  { "word": "qualms", "answer": "sudden misgiving ", "sentence": "" },
  { "word": "anguish", "answer": "torment,agony", "sentence": "" },
  { "word": "allay", "answer": "calm", "sentence": "" },
  { "word": "connive", "answer": "cooperate secretly", "sentence": "" },
  { "word": "desist", "answer": "stop,refrain", "sentence": "" },
  { "word": "ebullition", "answer": "boiling", "sentence": "" },
  { "word": "envisage", "answer": "to imagine", "sentence": "" },

  { "word": "excruciating", "answer": "torturing", "sentence": "" },
  { "word": "fettered", "answer": "confined,restrict", "sentence": "" },
  { "word": "gird", "answer": "prepare oneself for a milliatry confrontation", "sentence": "" },
  { "word": "recompense", "answer": "reward", "sentence": "" },
  { "word": "ravage", "answer": "ruin,destroy", "sentence": "" },
  { "word": "sleek", "answer": "smooth", "sentence": "" },
  { "word": "derisive", "answer": "scornful, mocking,taunting", "sentence": "" },
  { "word": "envoy", "answer": "messenger", "sentence": "" },
  { "word": "heretical", "answer": "unorthodox,beliefs or actions that strongly oppose established religious, social, or political, opinions", "sentence": "" },
  { "word": "leeway", "answer": "room to move", "sentence": "" },
  { "word": "rasping", "answer": "irritating", "sentence": "" },
  { "word": "cortege", "answer": "group of people attending a funeral", "sentence": "" },
  { "word": "bawdy", "answer": "indecent", "sentence": "" },
  { "word": "beneficent", "answer": "kindly,doing good", "sentence": "" },
  { "word": "culpable", "answer": "deserving blame", "sentence": "" },
  { "word": "dapper", "answer": "neat and trim", "sentence": "" },
  { "word": "encomiastic", "answer": "praising,eulogistic", "sentence": "" },
  { "word": "fissure", "answer": "a long narrow opening", "sentence": "" },
  { "word": "fraught", "answer": "filled with", "sentence": "" },
  { "word": "formidable", "answer": "menacing,threatning", "sentence": "" },
  { "word": "geneality", "answer": "cheerfullness,sympathy", "sentence": "" },
  { "word": "gouge", "answer": "tear out", "sentence": "" },
  { "word": "gratuity", "answer": "tip", "sentence": "" },
  { "word": "idolatry", "answer": "worship of idols", "sentence": "" },
  { "word": "imbecility", "answer": "weakness of mind", "sentence": "" },
  { "word": "lofty", "answer": "very high", "sentence": "" },
  { "word": "manifestation", "answer": "outward demonstration", "sentence": "" },
  { "word": "manumit", "answer": "emancipate,set free", "sentence": "" },
]

const VocabMaster = () => {
  const [currentScreen, setCurrentScreen] = useState('home-screen');
  const [progress, setProgress] = useState({});
  const [sessionQueue, setSessionQueue] = useState([]);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionWrong, setSessionWrong] = useState(0);
  const [sessionWrongList, setSessionWrongList] = useState([]);
  const [fcRevealed, setFcRevealed] = useState(false);
  const [quizStreak, setQuizStreak] = useState(0);
  const [srQueue, setSrQueue] = useState([]);
  const [srIdx, setSrIdx] = useState(0);
  const [scWord, setScWord] = useState('');
  const [scAnswer, setScAnswer] = useState('');
  const [scTiles, setScTiles] = useState([]);
  const [scPlaced, setScPlaced] = useState([]);
  const [listFilter, setListFilter] = useState('all');

  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('vmProgress');
      if (saved) setProgress(JSON.parse(saved));
    } catch (e) { }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('vmProgress', JSON.stringify(progress));
    } catch (e) { }
  }, [progress]);

  const getStatus = useCallback((word) => {
    return (progress[word] && progress[word].status) || 'new';
  }, [progress]);

  const getSR = useCallback((word) => {
    return (progress[word] && progress[word].sr) || { ef: 2.5, interval: 1, rep: 0, nextDue: 0 };
  }, [progress]);

  const shuffle = (arr) => {
    const b = [...arr];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };

  const updateProgress = (word, result) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      if (!newProgress[word]) newProgress[word] = { status: 'new', correct: 0, wrong: 0 };
      if (result === 'correct' || result === 'easy') {
        newProgress[word].correct = (newProgress[word].correct || 0) + 1;
        const c = newProgress[word].correct;
        if (c >= 5) newProgress[word].status = 'mastered';
        else if (c >= 3) newProgress[word].status = 'known';
        else newProgress[word].status = 'learning';
      } else if (result === 'wrong') {
        newProgress[word].wrong = (newProgress[word].wrong || 0) + 1;
        newProgress[word].status = 'learning';
        newProgress[word].correct = Math.max(0, (newProgress[word].correct || 0) - 1);
      } else if (result === 'ok') {
        newProgress[word].correct = (newProgress[word].correct || 0) + 1;
        if (newProgress[word].status === 'new') newProgress[word].status = 'learning';
      }
      return newProgress;
    });
  };

  const getQueue = (filter) => {
    if (filter === 'weak') return shuffle(VOCAB_DATA.filter(v => ['new', 'learning'].includes(getStatus(v.word))));
    if (filter === 'new') return shuffle(VOCAB_DATA.filter(v => getStatus(v.word) === 'new'));
    return shuffle(VOCAB_DATA);
  };

  const startMode = (mode, filter = null) => {
    const queue = getQueue(filter);
    setSessionQueue(queue);
    setSessionIdx(0);
    setSessionCorrect(0);
    setSessionWrong(0);
    setSessionWrongList([]);
    setQuizStreak(0);
    if (mode === 'flashcard') {
      setFcRevealed(false);
      setCurrentScreen('flashcard-screen');
    } else if (mode === 'quiz') {
      setCurrentScreen('quiz-screen');
    } else if (mode === 'type') {
      setCurrentScreen('type-screen');
    } else if (mode === 'spaced') {
      const now = Date.now();
      const due = shuffle(VOCAB_DATA.filter(v => getSR(v.word).nextDue <= now));
      setSrQueue(due);
      setSrIdx(0);
      setCurrentScreen('spaced-screen');
    } else if (mode === 'scramble') {
      setCurrentScreen('scramble-screen');
    }
  };

  const showResults = () => {
    setCurrentScreen('result-screen');
  };

  const goHome = () => {
    setCurrentScreen('home-screen');
  };

  const resetProgress = () => {
    if (window.confirm('Reset all progress?')) {
      setProgress({});
    }
  };

  const retryWrong = () => {
    const newQueue = shuffle(sessionWrongList);
    setSessionQueue(newQueue);
    setSessionIdx(0);
    setSessionCorrect(0);
    setSessionWrong(0);
    setSessionWrongList([]);
    setQuizStreak(0);
    setCurrentScreen('quiz-screen');
  };

  const renderHome = () => {
    const counts = { new: 0, learning: 0, known: 0, mastered: 0 };
    VOCAB_DATA.forEach(v => counts[getStatus(v.word)]++);
    const pct = Math.round(((counts.known + counts.mastered) / VOCAB_DATA.length) * 100);

    return (
      <div id="home-screen" className="screen active">
        <div className="header">
          <h2>VocabMaster</h2>
          <span className="badge">{VOCAB_DATA.length} words</span>
        </div>
        {/* <div className="stats-row">
          <div className="stat-box"><div className="num">{counts.new}</div><div className="lbl">New</div></div>
          <div className="stat-box"><div className="num">{counts.learning}</div><div className="lbl">Learning</div></div>
          <div className="stat-box"><div className="num">{counts.known}</div><div className="lbl">Known</div></div>
          <div className="stat-box"><div className="num">{counts.mastered}</div><div className="lbl">Mastered</div></div>
        </div> */}
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }}></div></div>
        <div className="mode-grid">
          <div className="mode-card" onClick={() => startMode('flashcard')}>
            <div className="icon">🃏</div>
            <div className="title">Flashcards</div>
            <div className="desc">Flip cards at your own pace</div>
          </div>
          <div className="mode-card" onClick={() => startMode('quiz')}>
            <div className="icon">⚡</div>
            <div className="title">Quiz</div>
            <div className="desc">4-choice multiple choice</div>
          </div>
          {/* <div className="mode-card" onClick={() => startMode('type')}>
            <div className="icon">✏️</div>
            <div className="title">Type it</div>
            <div className="desc">Type the definition</div>
          </div> */}
          {/* <div className="mode-card" onClick={() => startMode('spaced')}>
            <div className="icon">🧠</div>
            <div className="title">Spaced Rep</div>
            <div className="desc">SM-2 algorithm based</div>
          </div> */}
          {/* <div className="mode-card" onClick={() => startMode('scramble')}>
            <div className="icon">🔀</div>
            <div className="title">Scramble</div>
            <div className="desc">Unscramble the answer</div>
          </div> */}
          <div className="mode-card" onClick={() => setCurrentScreen('list-screen')}>
            <div className="icon">📋</div>
            <div className="title">Word List</div>
            <div className="desc">Browse all vocab</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn sm" onClick={() => startMode('quiz', 'weak')}>Practice weak words</button>
          <button className="btn sm" onClick={() => startMode('flashcard', 'new')}>New words only</button>
          <button className="btn sm" onClick={resetProgress}>Reset progress</button>
        </div>
      </div>
    );
  };

  const renderFlashcard = () => {
    if (sessionIdx >= sessionQueue.length) {
      showResults();
      return null;
    }
    const v = sessionQueue[sessionIdx];
    return (
      <div id="flashcard-screen" className="screen active">
        <button className="back-btn" onClick={goHome}>← back</button>
        <div className="header">
          <h2>Flashcards</h2>
          <span className="badge">{sessionIdx + 1} / {sessionQueue.length}</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.round((sessionIdx / sessionQueue.length) * 100)}%` }}></div></div>
        <div className={`flashcard ${fcRevealed ? 'revealed' : ''}`} onClick={() => setFcRevealed(true)}>
          <div className="word">{v.word}</div>
          <div className="hint">tap to reveal</div>
          <div className="answer">{v.answer}</div>
        </div>
        {!fcRevealed ? (
          <div className="btn-row">
            <button className="btn" style={{ flex: 1 }} onClick={() => setFcRevealed(true)}>Reveal</button>
          </div>
        ) : (
          <div className="btn-row">
            <button className="btn danger" style={{ flex: 1 }} onClick={() => {
              updateProgress(v.word, 'hard');
              setSessionIdx(sessionIdx + 1);
              setFcRevealed(false);
            }}>Hard</button>
            <button className="btn warn" style={{ flex: 1 }} onClick={() => {
              updateProgress(v.word, 'ok');
              setSessionIdx(sessionIdx + 1);
              setFcRevealed(false);
            }}>Got it</button>
            <button className="btn success" style={{ flex: 1 }} onClick={() => {
              updateProgress(v.word, 'easy');
              setSessionIdx(sessionIdx + 1);
              setFcRevealed(false);
            }}>Easy!</button>
          </div>
        )}
      </div>
    );
  };


  const [quizFeedback, setQuizFeedback] = useState({
    show: false,
    selectedMeaning: '',
    isCorrect: false,
    correctMeaning: ''
  });
  const [isAnswered, setIsAnswered] = useState(false);

  const renderQuiz = () => {
    if (sessionIdx >= sessionQueue.length) {
      showResults();
      return null;
    }
    const v = sessionQueue[sessionIdx];
    const wrong3 = shuffle(VOCAB_DATA.filter(x => x.word !== v.word)).slice(0, 3);
    const opts = shuffle([v, ...wrong3]);

    const handleAnswer = (opt) => {
      if (isAnswered) return;

      setIsAnswered(true);
      const isCorrectChoice = opt.word === v.word;

      if (isCorrectChoice) {
        setQuizStreak(quizStreak + 1);
        updateProgress(v.word, 'correct');
        setQuizFeedback({
          show: true,
          selectedMeaning: opt.answer,
          isCorrect: true,
          correctMeaning: v.answer
        });
        setTimeout(() => {
          setSessionIdx(sessionIdx + 1);
          setQuizFeedback({ show: false, selectedMeaning: '', isCorrect: false, correctMeaning: '' });
          setIsAnswered(false);
        }, 12000);
      } else {
        setQuizStreak(0);
        updateProgress(v.word, 'wrong');
        setSessionWrongList([...sessionWrongList, v]);
        setQuizFeedback({
          show: true,
          selectedMeaning: opt.answer,
          isCorrect: false,
          correctMeaning: v.answer
        });
        setTimeout(() => {
          setSessionIdx(sessionIdx + 1);
          setQuizFeedback({ show: false, selectedMeaning: '', isCorrect: false, correctMeaning: '' });
          setIsAnswered(false);
        }, 12000);
      }
    };

    return (
      <div id="quiz-screen" className="screen active">
        <button className="back-btn" onClick={goHome}>← back</button>
        <div className="header">
          <h2>Quiz</h2>
          <span className="badge">{sessionIdx + 1} / {sessionQueue.length}</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.round((sessionIdx / sessionQueue.length) * 100)}%` }}></div></div>
        <div className="streak-display">{quizStreak > 2 ? `🔥 Streak: ${quizStreak}` : ''}</div>
        <div className="quiz-question">{v.word}</div>
        <div className="options" id="quiz-options">
          {opts.map((opt, i) => (
            <button
              key={i}
              className={`option ${isAnswered && opt.word === v.word ? 'correct-highlight' : ''} ${isAnswered && quizFeedback.selectedMeaning === opt.answer && !quizFeedback.isCorrect ? 'wrong-highlight' : ''}`}
              onClick={() => handleAnswer(opt)}
              disabled={isAnswered}
            >
              {opt.answer}
            </button>
          ))}
        </div>

        {/* Feedback Section */}
        {quizFeedback.show && (
          <div className={`quiz-feedback ${quizFeedback.isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
            <div className="feedback-header">
              {quizFeedback.isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </div>
            <div className="feedback-details">
              <div className="selected-meaning">
                <strong>You selected:</strong> {quizFeedback.selectedMeaning}
              </div>
              {!quizFeedback.isCorrect && (
                <div className="correct-meaning">
                  <strong>Correct meaning:</strong> {quizFeedback.correctMeaning}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderType = () => {
    if (sessionIdx >= sessionQueue.length) {
      showResults();
      return null;
    }
    const v = sessionQueue[sessionIdx];
    const [userInput, setUserInput] = useState('');
    const [feedback, setFeedback] = useState('');

    const checkType = (skip) => {
      if (skip) {
        setFeedback(`Answer: ${v.answer}`);
        updateProgress(v.word, 'wrong');
        setSessionWrongList([...sessionWrongList, v]);
        setTimeout(() => {
          setSessionIdx(sessionIdx + 1);
          setUserInput('');
          setFeedback('');
        }, 1200);
      } else {
        const answers = v.answer.toLowerCase().split(',').map(a => a.trim());
        const close = answers.some(a => userInput.toLowerCase().trim() === a ||
          (userInput.length > 3 && (a.includes(userInput.toLowerCase()) || userInput.toLowerCase().includes(a.split(',')[0].trim()))));
        if (close) {
          setFeedback(`✓ Correct! (${v.answer})`);
          updateProgress(v.word, 'correct');
          setTimeout(() => {
            setSessionIdx(sessionIdx + 1);
            setUserInput('');
            setFeedback('');
          }, 900);
        } else {
          setFeedback(`✗ Answer: ${v.answer}`);
          updateProgress(v.word, 'wrong');
          setSessionWrongList([...sessionWrongList, v]);
          setTimeout(() => {
            setSessionIdx(sessionIdx + 1);
            setUserInput('');
            setFeedback('');
          }, 1200);
        }
      }
    };

    return (
      <div id="type-screen" className="screen active">
        <button className="back-btn" onClick={goHome}>← back</button>
        <div className="header">
          <h2>Type it</h2>
          <span className="badge">{sessionIdx + 1} / {sessionQueue.length}</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.round((sessionIdx / sessionQueue.length) * 100)}%` }}></div></div>
        <div className="flashcard" style={{ cursor: 'default', minHeight: '140px' }}>
          <div className="word">{v.word}</div>
        </div>
        <input className="type-input" placeholder="Type the definition..." value={userInput} onChange={(e) => setUserInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && checkType(false)} />
        <div className="type-feedback">{feedback}</div>
        <div className="btn-row">
          <button className="btn" onClick={() => checkType(true)} style={{ flex: 1 }}>Skip / Show</button>
        </div>
      </div>
    );
  };

  const renderSpaced = () => {
    const now = Date.now();
    const due = VOCAB_DATA.filter(v => getSR(v.word).nextDue <= now);

    if (due.length === 0) {
      return (
        <div id="spaced-screen" className="screen active">
          <button className="back-btn" onClick={goHome}>← back</button>
          <div className="session-result">
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>👍</div>
            <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>Nothing due!</div>
            <div style={{ fontSize: '13px', marginBottom: '1.5rem' }}>All words are reviewed.</div>
            <button className="btn primary" onClick={goHome}>Back to home</button>
          </div>
        </div>
      );
    }

    if (srIdx >= due.length) {
      return (
        <div id="spaced-screen" className="screen active">
          <button className="back-btn" onClick={goHome}>← back</button>
          <div className="session-result">
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎉</div>
            <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>Session complete!</div>
            <div style={{ fontSize: '13px', marginBottom: '1.5rem' }}>All due cards reviewed.</div>
            <button className="btn primary" onClick={goHome}>Back to home</button>
          </div>
        </div>
      );
    }

    const v = due[srIdx];
    const [showAnswer, setShowAnswer] = useState(false);

    const rateSR = (q) => {
      let sr = getSR(v.word);
      if (q >= 3) {
        if (sr.rep === 0) sr.interval = 1;
        else if (sr.rep === 1) sr.interval = 6;
        else sr.interval = Math.round(sr.interval * sr.ef);
        sr.rep++;
        sr.ef = Math.max(1.3, sr.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
        updateProgress(v.word, q >= 4 ? 'correct' : 'ok');
      } else {
        sr.rep = 0;
        sr.interval = 1;
        updateProgress(v.word, 'wrong');
      }
      sr.nextDue = Date.now() + sr.interval * 86400000;
      setProgress(prev => {
        const newProgress = { ...prev };
        if (!newProgress[v.word]) newProgress[v.word] = { status: 'new', correct: 0, wrong: 0 };
        newProgress[v.word].sr = sr;
        return newProgress;
      });
      setSrIdx(srIdx + 1);
      setShowAnswer(false);
    };

    return (
      <div id="spaced-screen" className="screen active">
        <button className="back-btn" onClick={goHome}>← back</button>
        <div className="header">
          <h2>Spaced repetition</h2>
          <span className="badge">{srIdx + 1} / {due.length} due</span>
        </div>
        <div className="spaced-card">
          <div className="spaced-label">What does this mean?</div>
          <div className="spaced-word">{v.word}</div>
        </div>
        {!showAnswer ? (
          <button className="btn" style={{ width: '100%', marginBottom: '1rem' }} onClick={() => setShowAnswer(true)}>Show answer</button>
        ) : (
          <>
            <div style={{ fontSize: '15px', textAlign: 'center', marginBottom: '0.75rem' }}>{v.answer}</div>
            <div className="sr-label">How well did you recall it?</div>
            <div className="rating-btns">
              {[0, 1, 2, 3, 4, 5].map(score => (
                <button key={score} className="rating-btn" onClick={() => rateSR(score)}>
                  {score === 0 ? 'Blackout' : score === 1 ? 'Wrong' : score === 2 ? 'Hard' : score === 3 ? 'Ok' : score === 4 ? 'Good' : 'Perfect'}
                  <br /><span style={{ fontSize: '10px' }}>{score}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  const renderScramble = () => {
    if (sessionIdx >= sessionQueue.length) {
      showResults();
      return null;
    }
    const v = sessionQueue[sessionIdx];
    const answer = v.answer.split(',')[0].trim().toLowerCase();
    const [tiles, setTiles] = useState(shuffle(answer.replace(/[^a-z ]/g, '').split('')));
    const [placed, setPlaced] = useState([]);
    const [feedback, setFeedback] = useState('');

    const placeTile = (i) => {
      if (tiles[i] === null) return;
      setPlaced([...placed, tiles[i]]);
      const newTiles = [...tiles];
      newTiles[i] = null;
      setTiles(newTiles);
    };

    const removeTile = (i) => {
      const letter = placed[i];
      const emptyIdx = tiles.findIndex(t => t === null);
      if (emptyIdx >= 0) {
        const newTiles = [...tiles];
        newTiles[emptyIdx] = letter;
        setTiles(newTiles);
      } else {
        setTiles([...tiles, letter]);
      }
      setPlaced(placed.filter((_, idx) => idx !== i));
    };

    const checkScramble = () => {
      const attempt = placed.join('');
      if (attempt === answer) {
        setFeedback('✓ Correct!');
        updateProgress(v.word, 'correct');
        setTimeout(() => {
          setSessionIdx(sessionIdx + 1);
          setTiles(shuffle(answer.replace(/[^a-z ]/g, '').split('')));
          setPlaced([]);
          setFeedback('');
        }, 900);
      } else {
        setFeedback('✗ Keep trying...');
        updateProgress(v.word, 'wrong');
        setTimeout(() => setFeedback(''), 1200);
      }
    };

    const skipScramble = () => {
      setFeedback(`Answer: ${answer}`);
      updateProgress(v.word, 'wrong');
      setSessionWrongList([...sessionWrongList, v]);
      setTimeout(() => {
        setSessionIdx(sessionIdx + 1);
        setTiles(shuffle(answer.replace(/[^a-z ]/g, '').split('')));
        setPlaced([]);
        setFeedback('');
      }, 1200);
    };

    const clearScramble = () => {
      const allTiles = [...tiles];
      placed.forEach(l => {
        const nullIdx = allTiles.findIndex(t => t === null);
        if (nullIdx >= 0) allTiles[nullIdx] = l;
        else allTiles.push(l);
      });
      setTiles(allTiles);
      setPlaced([]);
    };

    return (
      <div id="scramble-screen" className="screen active">
        <button className="back-btn" onClick={goHome}>← back</button>
        <div className="header">
          <h2>Scramble</h2>
          <span className="badge">{sessionIdx + 1} / {sessionQueue.length}</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.round((sessionIdx / sessionQueue.length) * 100)}%` }}></div></div>
        <div style={{ fontSize: '13px', marginBottom: '0.5rem' }}>Word:</div>
        <div className="quiz-question">{v.word}</div>
        <div style={{ fontSize: '12px', textAlign: 'center', marginBottom: '1rem' }}>Tap letters to build the answer. Tap placed letters to remove.</div>
        <div className="answer-tiles">
          {placed.map((l, i) => (
            <div key={i} className="answer-tile" onClick={() => removeTile(i)}>{l}</div>
          ))}
        </div>
        <div className="word-scramble">
          {tiles.map((l, i) => (
            l !== null && (
              <div key={i} className="letter-tile" onClick={() => placeTile(i)}>{l}</div>
            )
          ))}
        </div>
        <div style={{ textAlign: 'center', minHeight: '24px', fontSize: '14px', marginBottom: '1rem', color: feedback.includes('✓') ? '#27500A' : '#A32D2D' }}>{feedback}</div>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <button className="btn sm" onClick={clearScramble}>Clear</button>
          <button className="btn sm primary" onClick={checkScramble}>Check</button>
          <button className="btn sm" onClick={skipScramble}>Skip</button>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const total = sessionCorrect + sessionWrong;
    const pct = total > 0 ? Math.round((sessionCorrect / total) * 100) : 0;
    return (
      <div id="result-screen" className="screen active">
        <div className="session-result">
          <div className="result-score">{pct}%</div>
          <div className="result-label">{pct >= 80 ? 'Great session! 🎉' : pct >= 50 ? 'Good progress' : 'Keep practicing!'}</div>
          <div className="result-breakdown">
            <div className="stat-box"><div className="num">{sessionCorrect}</div><div className="lbl">Correct</div></div>
            <div className="stat-box"><div className="num">{sessionWrong}</div><div className="lbl">Wrong</div></div>
            <div className="stat-box"><div className="num">{total}</div><div className="lbl">Total</div></div>
          </div>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button className="btn" onClick={goHome}>Home</button>
            {sessionWrongList.length > 0 && <button className="btn primary" onClick={retryWrong}>Retry wrong ones</button>}
          </div>
        </div>
      </div>
    );
  };

  const renderList = () => {
    const items = listFilter === 'all' ? VOCAB_DATA : VOCAB_DATA.filter(v => getStatus(v.word) === listFilter);
    return (
      <div id="list-screen" className="screen active">
        <button className="back-btn" onClick={goHome}>← back</button>
        <div className="header">
          <h2>All words</h2>
          <span className="badge">{items.length} words</span>
        </div>
        <div className="filter-row">
          <span style={{ fontSize: '12px' }}>Filter:</span>
          {['all', 'new', 'learning', 'known', 'mastered'].map(filter => (
            <button key={filter} className={`filter-btn ${listFilter === filter ? 'active' : ''}`} onClick={() => setListFilter(filter)}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
        <div className="word-list">
          {items.map(v => {
            const s = getStatus(v.word);
            return (
              <div key={v.word} className="word-row">
                <span className="w">{v.word}</span>
                <span className="a">{v.answer}</span>
                <span className={`status-dot dot-${s}`} title={s}></span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home-screen': return renderHome();
      case 'flashcard-screen': return renderFlashcard();
      case 'quiz-screen': return renderQuiz();
      case 'type-screen': return renderType();
      case 'spaced-screen': return renderSpaced();
      case 'scramble-screen': return renderScramble();
      case 'result-screen': return renderResults();
      case 'list-screen': return renderList();
      default: return renderHome();
    }
  };

  return (
    <div id="app">
      <h2 className="sr-only">VocabMaster — flashcards, quizzes, and spaced repetition for vocabulary memorization</h2>
      {renderScreen()}
    </div>
  );
};

export default VocabMaster;