// This file defines the data for the 30 moons of the Hawaiian lunar calendar.

const MOON_NAMES = [
  "Hilo", "Ho‘aka", "Kū Kahi", "Kū Lua", "Kū Kolu", "Kū Pau",
  "ʻOle Kū Kahi", "ʻOle Kū Lua", "ʻOle Kū Kolu", "ʻOle Pau", "Huna",
  "Mōhala", "Hua", "Akua", "Hoku", "Māhealani", "Kulu",
  "Lāʻau Kū Kahi", "Lāʻau Kū Lua", "Lāʻau Pau", "ʻOle Kū Kahi", "ʻOle Kū Lua",
  "ʻOle Pau", "Kāloa Kū Kahi", "Kāloa Kū Lua", "Kāloa Pau", "Kāne",
  "Lono", "Mauli", "Muku"
];

export interface Moon {
  id: number;
  name: string;
  image: string;
  anahulu: string;
  traditional: string;
  modernContext: string;
}

export const MOON_DATA: Moon[] = MOON_NAMES.map((name, i) => {
  const id = i + 1;

  const moonInfo = {
    1: { 
      traditional: "Hilo means twisted thread of light. First night of every month. The Kapu Kū starts.", 
      modernContext: "1768, Mar 17: Kaʻahumanu was born at Pu‘u Kauiki, Hāna, Mau'i —the birth of a woman who would marry Kamehameha I, assume power as Regent after his death, and, alongside his son Liholiho, encourage the breaking of the ʻAi Noa in November 1819, thereby initiating the end of the kapu system in Hawaiian society." 
    },
    2: { traditional: "Ho‘aka means a bright arch. It was a day of prayer. The second night of The Kapu Ku", modernContext: "1976, May 8: Hōkūle‘a maiden voyage to Tahiti begins, arriving on June 4, returning to Hawai‘i on July 12, 1976. The Hōkūle‘a, or the Star of Arcturus (or Gladness), the zenith star of Hawai‘i, used traditional, non instrument, navigation techniques in double-hulled voyaging canoes (or Wa‘a). In 2025, Hōkūle‘a sailed to Aotearoa for a cultural exhange. Happy 50 years Hōkūle‘a! https://hokulea.com/" },
    3: { 
      traditional: "Kū Kahi: Third night of The Kapu Kū. Day for punishing wrongdoers. First day the moon rises while the sun is ascending.", 
      modernContext: "1819, Dec 20: The Battle of Kuamoʻo — briefly mentioned in history—was a defining conflict between traditionalists, led by Kekuaokalani and Chiefess Manono, and forces loyal to Liholiho (Kamehameha II), commanded by his advisor Kalanimōkū, over the abandonment of the kapu system and traditional Hawaiian religion.  Following the death of Kamehameha I, a mourning period allowed for ʻai noa—free eating and the suspension of kapu restrictions—with the expectation that Liholiho would later restore the system. That restoration never came. Instead, tensions escalated into armed conflict, with both sides using a mix of Western and traditional Hawaiian weapons. The royalist forces, better equipped and greater in number, ultimately prevailed.  The traditionalists were left where they died and covered with lava rock cairns. The aftermath marked the collapse of the kapu system and a profound transformation of Hawaiian society, including the abandonment of their gods, kiʻi (religious images), heiaus temples, and long-held spiritual practices. This upheaval created a cultural and spiritual void—one that coincided with the arrival of American missionaries just three months later in March 1820. #MālamaKōAloha" 
    },
     4: { traditional: "Kū Lua: End of the Kapu Kū at daybreak.", modernContext: "1894 (Jul 3): Illegal Republic's Constitution adopted." },
    5: { traditional: "Kū Kolu: First night of the rising moon (at sunset).", modernContext: "1810 (Apr 1): Kaumuali‘i makes forced cession of Kaua‘i." },
    6: { 
      traditional: "Kū Pau: Last day the moon rises while the sun is ascending.", 
      modernContext: "1912 Jul 8: Duke Kahanamoku won gold in the 100-meter freestyle at the 1912 Summer Olympics in Stockholm, Sweden. A five-time Olympic medalist (3 Gold, 2 Silver), he helped popularize surfing worldwide through exhibitions, served as a longtime Waikīkī lifeguard and Honolulu sheriff. Despite global fame, he consistently carried himself with humility and aloha, representing Hawaiian culture on the world stage at a time when it was often misunderstood or overlooked. Who hasn’t taken a photo in front of his statue at Waikīkī Beach?" 
    },
    7: { 
      traditional: "ʻOle Kū Kahi: The first day the sun is descending while the moon is seen rising.", 
      modernContext: "1976, Jan 4: Nine Hawaiian activists occupied Kahoʻolawe to protest U.S. Navy bombing of the island, which had been ongoing since 1941. The bombardment damaged the freshwater aquifer and left unexploded ordnance, rendering the island unable to sustain human life. Although bombing ceased in 1990, much of the ordnance remains uncleared. Known in pre-contact times as Kohemālamalama o Kanaloa (“the shining source of Kanaloa”), the island was used for traditional navigation and sailing practices tied to the ocean. #AlohaĀina" 
    },
     8: { traditional: "ʻOle Kū Lua: Second day the sun is descending while moon is seen rising.", modernContext: "1997 (Aug 10): Waha‘ula Heiau claimed by Pele." },

    9: { 
      traditional: "ʻOle Kū Kolu: The third day the sun is descending while the moon is seen rising.", 
      modernContext: "1779 (Jan 26): As a demonstration of goodwill, Kalani‘ōpu‘u gifted the ‘ahu ʻula (feathered cloak) and mahiole (feathered helmet) he was wearing to Captain Cook. Over time, these items passed through various museums and private collectors, eventually arriving at Te Papa Museum in Wellington, Aotearoa. In March 2016, the ‘ahu ʻula and mahiole were placed on long-term loan at the Bernice Pauahi Bishop Museum. On 9 July 2020, they were repatriated indefinitely. Mahalo, Te Papa!" 
    },
    10: { 
      traditional: "ʻOle Pau: The last day the sun is descending while the moon is seen rising.", 
      modernContext: "1848 (Jan 27): 'Great Mahele' begins, allowing non-Hawaiians land access through legal miscegenation." 
    },
    11: { traditional: "Huna: Means hidden.", modernContext: "1819 (Oct/Nov): Ai Noa broken by Liholiho, his mother, and Kaahumanu." },

    12: { 
      traditional: "Mōhala: Means 'shining forth.' First day of The Kapu Kāne. People went to heiau for prayer.", 
      modernContext: "1840 (Oct 8): Kekaulu‘ohi and Kamehameha III make first Constitution. " 
    },
    13: { 
      traditional: "Hua: Means 'fruit' or 'egg.' Second day of The Kapu Kāne. Day of prayer.", 
      modernContext: "1838 (Sep 2): Lili‘uokalani is born; she would become the last reigning monarch of the Kingdom." 
    },
    14: { 
      traditional: "Akua: Means 'god.' A sacred, well-rounded moon. Third night of The Kapu Kāne.", 
      modernContext: "1819 (May 8): Kamehameha I dies at Ahu'ena. Kapu is made 'Noa' for cathartic mourning, with the expectation that the new ali'i would restore order afterward." 
    },
    15: { 
      traditional: "Hoku: Night of the full moon. Complete illumination.", 
      modernContext: "1887 (Jul 6): King Kalākaua forced to sign 'Bayonet' Constitution by the Hawaiian League, stripping him of sovereign power." 
    },
    16: { 
      traditional: "Māhealani: Hazy moonlight of the waning full moon.", 
      modernContext: "1917 (Nov 11): Queen Lili‘uokalani dies at Washington Place. 1842 (Jul 11): Punahou School is chartered for missionary children." 
    },
    17: { traditional: "Kulu: The moon begins to 'drop' or wane.", modernContext: "1820 (Mar 31): First Calvinist missionaries arrive at Kamakahonu. Change of western time keeping." },
    18: { traditional: "Lāʻau Kū Kahi: First night of Lāʻau. Good for harvesting medicinal plants.", modernContext: "1823 (Apr 27): 2nd group of missionaries arrive." },
    19: { traditional: "Lāʻau Kū Lua: Second night of Lāʻau.", modernContext: "1843 (Feb 10): Lord Paulet arrives; demands cession to Great Britain." },
    20: { traditional: "Lāʻau Pau: Last night of Lāʻau.", modernContext: "1839 (Apr 4): Kuhina Nui Ka‘ahumanu dies." },

    21: { 
      traditional: "ʻOle Kū Kahi: First waning ʻOle. Moon is becoming a distinct crescent.", 
      modernContext: "1921 (Jul 10): Hawaii Homes Commission Act passed." 
    },
    22: { 
      traditional: "ʻOle Kū Lua: Second day the sun is descending while the moon is seen rising.", 
      modernContext: "1824 (Dec 13): Kapi‘olani defies Pele at Kilauea crater to prove the power of her new faith." 
    },
    23: { 
      traditional: "ʻOle Pau: Last night of the ʻOle nights. Kapu began for Akua Kanaloa.", 
      modernContext: "1795 (May 12): Battle of Nu‘uanu Pali; Kamehameha wins his most decisive victory. Ka'iana dies in battle." 
    },
     24: { traditional: "Kāloa Kū Kahi: First night of Kāloa/Kanaloa. Deep ocean energy.", modernContext: "1850 (Jun 4): Bernice Pauahi & Charles Bishop are married." },

    25: { 
      traditional: "Kāloa Kū Lua: Second night of Kāloa. Pre-colonial: ending of the kapu of Akua Kanaloa.", 
      modernContext: "1895 (Jan 24): Queen Lili‘uokalani is pressed to abdicate while imprisoned in ‘Iolani Palace." 
    },
    26: { traditional: "Kāloa Pau: Last night of Kāloa.", modernContext: "1866 (Jan 6): First leprosy patients arrive in Kalawao, Moloka‘i." },

    27: { 
      traditional: "Kāne: Dedicated to the major akua Kāne. Day of prayer.", 
      modernContext: "1848 (Jan 27): The Great Mahele begins the process of alienating Hawaiians from their ancestral lands." 
    },
    28: { 
      traditional: "Lono: Night devoted to Lono; still under the Kapu of Kāne.", 
      modernContext: "1779 (Feb 14): Cook killed at Kealakekua while attempting to kidnap Kalaniʻōpuʻu. He was later buried in the bay with chief-level funerary rituals." 
    },
    29: { 
      traditional: "Mauli: A ghostly crescent leading the sun. Kapu Kāne goes 'Noa'.", 
      modernContext: "1779 (Jan 17): Cook anchors at Kealakekua." 
    },
    30: { 
      traditional: "Muku: Means 'cut off.' The moon has disappeared.", 
      modernContext: "1893 (Jan 17): Monarchy illegally overthrown. The Kingdom was a global power with 90+ legations and 20+ international treaties." 
    }
};

  const info = moonInfo[id] || { traditional: "No traditional available.", modernContext: "Context pending research." };

  return {
    id: id,
    name: name,
    image: `/moons/${id}.png`,
    anahulu: id <= 10 ? "Hoʻonui/Growing" : id <= 20 ? "Poepoe/Rounding" : "Hoʻēmi/Diminishing",
    traditional: info.traditional,
    modernContext: info.modernContext
  };
});