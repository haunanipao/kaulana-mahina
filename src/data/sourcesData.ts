
export interface Source {
  label: string;
  url: string | null;
  storyTitles: string[];
}

export interface CategorizedSources {
  [category: string]: Source[];
}

export const SOURCES_DATA: CategorizedSources = {
  "Indigenous Histories & Literature": [
    {
      "label": "Kamakau, S. M. (1961). 'Ruling Chiefs of Hawaii'. Kamehameha Schools Press, chapter 17 XVII.",
      "url": null,
      "storyTitles": [
        "Kamehameha the GOAT",
        "The Arrival of the 'Lono' Illusion",
        "The Reckoning at Kealakekua Bay"
      ]
    },
    {
      "label": "ʻIʻi, J. P. (1959). 'Fragments of Hawaiian History'. Bishop Museum Press.",
      "url": null,
      "storyTitles": [
        "Kamehameha the GOAT",
        "The Arrival of the 'Lono' Illusion",
        "The Reckoning at Kealakekua Bay"
      ]
    },
    {
      "label": "Marín, F. de P. (1973). 'Don Francisco de Paula Marín: A Biography' by Ross H. Gast & Agnes C. Conrad. Hawaiian Historical Bureau.",
      "url": null,
      "storyTitles": [
        "The Dismantling of the State Religion"
      ]
    },
    {
      "label": "Kuykendall, R. S. (1938). 'The Hawaiian Kingdom, Vol. 1: 1778-1854'. University of Hawaiʻi Press.",
      "url": null,
      "storyTitles": [
        "The Dismantling of the State Religion"
      ]
    },
    {
      "label": "Book - Betrayal of Liliʻuokalani: Last Queen of Hawaiʻi 1838-1917",
      "url": "https://www.nativebookshawaii.org/products/betrayal-of-liliuokalani-last-queen-of-hawaii-1838-1917",
      "storyTitles": [
        "The Overthrow of the Hawaiian Kingdom"
      ]
    }
  ],
  "Digital Archives & Records": [
    {
      "label": "Olympics",
      "url": "https://www.olympics.com/en/athletes/duke-paoa-kahanamoku",
      "storyTitles": [
        "Duke Kahanamoku, the Big Papa Surf!"
      ]
    },
    {
      "label": "Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Duke_Kahanamoku",
      "storyTitles": [
        "Duke Kahanamoku, the Big Papa Surf!"
      ]
    },
    {
      "label": "Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Ka%CA%BBahumanu",
      "storyTitles": [
        "Kaʻahumanu"
      ]
    },
    {
      "label": "Wikipedia Page",
      "url": "https://en.wikipedia.org/wiki/Overthrow_of_the_Hawaiian_Kingdom",
      "storyTitles": [
        "The Overthrow of the Hawaiian Kingdom"
      ]
    },
    {
      "label": "Kūāhewa, Images of Old Hawaiʻi.",
      "url": "https://imagesofoldhawaii.com/kuahewa/",
      "storyTitles": [
        "Kamehameha the GOAT"
      ]
    },
    {
      "label": "It was a dark and stormy night, Images of Old Hawaiʻi.",
      "url": "https://imagesofoldhawaii.com/it-was-a-dark-and-stormy-night-2",
      "storyTitles": [
        "Kamehameha the GOAT"
      ]
    },
    {
      "label": "The Legend of Kokoiki and the Birthday of Kamehameha I. Hawaiian Historical Society, 44th Annual Report for 1935, published May 1936",
      "url": "http://evols.library.manoa.hawaii.edu/bitstream/10524/50/2/AR44.pdf",
      "storyTitles": [
        "Kamehameha the GOAT"
      ]
    }
  ],
  "Native Hawaiian Art & Media": [
    {
      "label": "Art by Herb Kawainui Kāne",
      "url": "https://www.herbkanehawaii.com",
      "storyTitles": [
        "Guided by the Stars - Hōkūleʻa",
        "Kaʻahumanu",
        "Kamehameha the GOAT",
        "The Arrival of the 'Lono' Illusion",
        "The Reckoning at Kealakekua Bay"
      ]
    },
    {
      "label": "Art by Brook Kapūkuniahi Parker, Hawaiian at Art",
      "url": "https://hawaiianatart.org/",
      "storyTitles": [
        "Kamehameha the GOAT",
        "The Battle of Kuamoʻo"
      ]
    },
    {
      "label": "Dietrich Varez Website",
      "url": "https://dietrichvarez.com",
      "storyTitles": [
        "The Hawaiian Soul of Dietrich Varez"
      ]
    },
    {
      "label": "About Dietrich Varez",
      "url": "https://dietrichvarez.com/pages/about-dietrich-varez",
      "storyTitles": [
        "The Hawaiian Soul of Dietrich Varez"
      ]
    }
  ],
  "Contemporary Analysis & News": [
    {
      "label": "PBS News Weekend, 7 May 2023",
      "url": "https://www.pbs.org/newshour/show/the-legacy-of-native-hawaiian-swimmer-and-surfer-duke-kahanamoku",
      "storyTitles": [
        "Duke Kahanamoku, the Big Papa Surf!"
      ]
    },
    {
      "label": "The Woman Who Changed A Kingdom by Veronica S. Schweitzer",
      "url": "https://coffeetimes.com/blogs/history-culture/the-woman-who-changed-a-kingdom",
      "storyTitles": [
        "Kaʻahumanu"
      ]
    },
    {
      "label": "50 years ago, in 1976, these Hawaiian activists landed on Kahoʻolawe to end military bombing",
      "url": "https://www.hawaiipublicradio.org/local-news/2026-01-09/50-years-ago-hawaiian-activists-landed-kahoolawe-end-military-bombing",
      "storyTitles": [
        "Kohemālamalama: The Fight for Kahoʻolawe"
      ]
    },
    {
      "label": "The Illegal Overthrow of the Hawaiian Kingdom Government, By: Keanu Sai Ph.D., NeaToday",
      "url": "https://www.nea.org/nea-today/all-news-articles/illegal-overthrow-hawaiian-kingdom-government",
      "storyTitles": [
        "The Overthrow of the Hawaiian Kingdom"
      ]
    },
    {
      "label": "The U.S. Occupation of the Hawaiian Kingdom, By: Keanu Sai Ph.D. NeaToday",
      "url": "https://www.nea.org/nea-today/all-news-articles/us-occupation-hawaiian-kingdom",
      "storyTitles": [
        "The Overthrow of the Hawaiian Kingdom"
      ]
    }
  ],
  "Community & Cultural Organizations": [
    {
      "label": "More info at hokulea.com",
      "url": "https://hokulea.com/",
      "storyTitles": [
        "Guided by the Stars - Hōkūleʻa"
      ]
    },
    {
      "label": "More info at waahonua.com",
      "url": "https://waahonua.com/",
      "storyTitles": [
        "Guided by the Stars - Hōkūleʻa"
      ]
    },
    {
      "label": "The 1819 Battle of Kuamoʻo from Aloha Kuamoʻo ʻĀina",
      "url": "https://www.kuamoo.org/the-1819-battle-of-kuamoo/",
      "storyTitles": [
        "The Battle of Kuamoʻo"
      ]
    }
  ]
};
