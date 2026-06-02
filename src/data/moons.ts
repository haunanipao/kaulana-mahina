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
  historicalContext: string;
}

export const MOON_DATA: Moon[] = MOON_NAMES.map((name, i) => {
  const id = i + 1;

  const moonInfo = {
    1: { 
      traditional: "Hilo means twisted thread of light. First night of every month. First night of The Kapu Kū. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: "1768, Mar 17: Kaʻahumanu was born at Pu‘u Kauiki, Hāna, Mau'i — the birth of a woman who would marry Kamehameha I, assume power as Regent after his death, and, alongside his son Liholiho, encourage the breaking of the ʻAi Noa in November 1819, thereby initiating the end of the kapu system in Hawaiian society.", 
      link: "https://kaulana-mahina.vercel.app",
      linkText: "View live",
    },
    2: { 
      traditional: "Ho‘aka means a bright arch. A day of prayer. Second night of The Kapu Kū. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext:  
      [
        "1976, May 8: Guided by the Stars - Hōkūleʻa.\n\n", 
        "The legendary double-hulled voyaging canoe (waʻa kaulua) Hōkūleʻa departed from Honolua Bay, Maui, on her historic maiden voyage to Tahiti. Navigating without a single modern instrument, the crew relied entirely on the ancient, traditional arts of wayfinding—reading the ocean swells, the winds, and the celestial paths of the night sky.\n\n",
        "Named after the Star of Gladness (Arcturus), the zenith star of Hawaiʻi, Hōkūleʻa successfully arrived in Tahiti on June 4, proving to the world that ancestral Polynesians intentionally explored and settled the vast Pacific. Decades later, her journey continues; following a powerful cultural exchange voyage to Aotearoa in 2025, Hōkūleʻa reclaims the oceans and breathing life back into Hawaiian identity.\n\n", 
        "Happy 50 years Hōkūle‘a! https://hokulea.com/",
      ]
    },
    3: { 
      traditional: "Kū Kahi: Day for punishing wrongdoers. First day the moon rises while the sun is ascending. Third night of The Kapu Kū. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: 
      [ 
        "1819, Dec 20: The Battle of Kuamoʻo\n\n",
        "Briefly mentioned in history was a defining conflict between traditionalists, led by Kekuaokalani and Chiefess Manono, and forces loyal to Liholiho (Kamehameha II), commanded by his advisor Kalanimōkū, over the abandonment of the kapu system and traditional Hawaiian religion.\n\n",  
        "Following the death of Kamehameha I, a mourning period allowed for ʻai noa—free eating and the suspension of kapu restrictions—with the expectation that Liholiho would later restore the system. That restoration never came. Instead, tensions escalated into armed conflict, with both sides using a mix of Western and traditional Hawaiian weapons. The royalist forces, better equipped and greater in number, ultimately prevailed.\n\n",  
        "The traditionalists were left where they died and covered with lava rock cairns. The aftermath marked the collapse of the kapu system and a profound transformation of Hawaiian society, including the abandonment of their gods, kiʻi (religious images), heiaus (temples), and long-held spiritual practices. This upheaval created a cultural and spiritual void—one that coincided with the arrival of American missionaries just three months later in March 1820.\n\n", 
        "#MālamaKōAloha", 
      ]
    },
     4: { traditional: "Kū Lua: The Kapu Kū is lifted in the morning. (David Malo, Hawaiian Antiquities, 1951, page 32) ", historicalContext: [
       "1819, Nov 6: The Deliberate Breaking of ʻAi Kapu.\n\n",
        "TBD \n\n",
        "\n\n",
      ] 
    },
    5: { traditional: "Kū Kolu: First night of the rising moon (at sunset).", historicalContext: [
        "Months after Kamehameha's death, the temporary mourning period had ended, and the kingdom was forced back into strict Kapu protocols. Kaʻahumanu, having solidified her allies—including the sacred Queen Mother Keōpūolani and High Priest Hewahewa—chose this moment to strike permanently. Because the Kapu had been reinstated, breaking it now was a deliberate, revolutionary act to dismantle the state's religion. \n\n",
        "At a grand feast in Kailua-Kona, Liholiho executed the plan by openly sitting at the women's table and consuming forbidden foods. On November 6, 1819, official royal orders reached Honolulu decreeing that 'Ai Noa (free eating) was now the permanent social law of the land. Under the sharp, clearing energy of the Lāʻau moon, orders were given to systematically chop down the heiau (temples) and burn the state idols, permanently shattering the ancient code. \n\n",
        "References:\n",
      "• Marín, F. de P. (1973). 'Don Francisco de Paula Marín: A Biography' by Ross H. Gast & Agnes C. Conrad. Hawaiian Historical Society. (Primary diary entry recording Nov 6 as the date royal orders arrived in Honolulu to break the eating taboos).\n",
      "• Kuykendall, R. S. (1938). 'The Hawaiian Kingdom, Vol. 1: 1778-1854'. University of Hawaiʻi Press. (Analysis of the political collaboration between Kaʻahumanu, Keōpūolani, and Hewahewa). \n",
      
      ] 
    },
    6: { 
      traditional: "Kū Pau: Last day the moon rises while the sun is ascending. End of the Kū nights of the month.", 
      historicalContext: [
        "1912, July 8: Aloha on the World Stage\n\n",
        "Duke Paoa Kahinu Mokoe Hulikohola Kahanamoku, born on 24 August 1890 in Honolulu, won gold in the 100-meter freestyle at the 1912 Summer Olympics in Stockholm, Sweden. He also competed in 1920 Antwerp and 1924 Paris Olympics winning 5 medals in total (3 gold and 2 silver).\n\n",  
        "With his 16 ft (4.9m), 114lb (52kg) koa wood surf board he called 'papa nui', he popularized surfing worldwide through exhibitions in Aotearoa, Australia and California to name a few. He served as a longtime Waikīkī lifeguard and as Honolulu sheriff from 1935 to 1961. Despite global fame, he consistently carried himself with aloha, representing Hawaiian culture on the world stage at a time when it was often misunderstood or overlooked.\n\n", 
        "He passed away on January 22, 1968 and was buried at sea. There are many memorials to Duke Kahanamoku across Hawai‘i and the world, including a statue in Waikīkī 1990 and a first class commemorative stamp issued on 24 August 2002.\n\n", 
        "#FatherOfSurfing",
      ]
    },
    7: { 
      traditional: "ʻOle Kū Kahi: The first day the sun is descending while the moon is seen rising.", 
      historicalContext: [
        "1976, Jan 4: Kohemālamalama: The Fight for Kahoʻolawe\n\n",
        "Nine Hawaiian activists crossed the channel and occupied Kahoʻolawe to protest the devastating U.S. Navy bombing of the island, a destructive practice that had been ongoing since 1941. Decades of heavy military bombardment severely fractured the island's freshwater aquifer and littered the landscape with dangerous unexploded ordnance, rendering the land unable to sustain human life.\n\n",
        "Known in pre-contact times as Kohemālamalama o Kanaloa (“the shining source of Kanaloa”), the island was historically a deeply sacred site used for spiritual ceremonies, traditional navigation training, and voyaging practices intimately tied to the ocean. Although the relentless bombing finally ceased in 1990 due to the dangerous and courageous efforts of the Protect Kahoʻolawe ʻOhana (PKO), much of the unexploded ordnance remains uncleared.\n\n",
        "Essentially, the U.S. government paid what they decided was enough (400 Million), did three-quarters of the job, and passed the physical management of a heavily fractured island back to the people of Hawaiʻi.\n\n", 
        "#AlohaĀina", 
      ]
    },
     8: { traditional: "ʻOle Kū Lua: Second day the sun is descending while moon is seen rising. First Quarter Moon", historicalContext: [
        "1997 (Aug 10): Waha‘ula Heiau claimed by Pele.",
        "\n\n",
      ] },

    9: { 
      traditional: "ʻOle Kū Kolu: The third day the sun is descending while the moon is seen rising.", 
      historicalContext: 
        [
        "1779, Jan 26: The Repatriation of Kalaniʻōpuʻu’s Regalia\n\n", 
        "During the height of the Makahiki peace festival, Kalaniʻōpuʻu—the great Aliʻi Nui (supreme ruler) of Hawaiʻi Island, a direct ancestor of Kamehameha I, and a renowned warrior chief who held his kingdom through immense strategic strength—made a historic gesture of diplomacy.\n\n",
        "As a profound demonstration of goodwill and royal protocol, he took the very ʻahu ʻula (feathered cloak) and mahiole (feathered helmet) off his own body and placed them onto Captain James Cook. Woven from the feathers of thousands of sacred native birds, these garments represented the highest level of spiritual mana and political sovereignty a Hawaiian leader could possess.\n\n",
        "Just three years after this encounter, in April 1782, the great chief passed away in Kaʻū. In his death, Kalaniʻōpuʻu made a monumental final decree that reshaped history: he split his inheritance, passing his political rule to his son Kīwalaʻō, but granting the supreme guardianship of the fierce war god Kūkaʻilimoku to his brilliant nephew, Kamehameha I. This crucial decision ignited the series of epic battles that ultimately allowed Kamehameha to fulfill his destiny and unify all the Hawaiian islands under one kingdom.\n\n",
        "Following Cook's death, these sacred items were taken to Europe, passing through various private collectors and British museums before eventually being acquired by Te Papa Tongarewa Museum in Wellington, Aotearoa (New Zealand). After generations away from their homeland, a historic partnership led to the regalia being placed on loan at the Bishop Museum in 2016, culminating in their indefinite, official repatriation to Hawaiʻi on July 9, 2020. This return restored a vital piece of ancestral mana to the Hawaiian people.\n\n",
        "Mahalo Te Papa! Mahalo Aotearoa! #ManaRestored", 
      ] 
    },
    10: { 
      traditional: "ʻOle Pau: The last day the sun is descending while the moon is seen rising. End of the Ole period and a return to social activity by the community.", 
      historicalContext: [
       "1848, Jan 27 : The Severance of the ʻĀina: The Great Māhele\n\n",
        "Before the Māhele, land was organized through a communal feudal system known as the ahupuaʻa, stretching from mauna (mountain) to makai (ocean). These self-sufficient land divisions were managed by the aliʻi (chiefs) of the area and stewarded collectively by the people, who used their labor to support Hawaiian life. While the chiefs extracted labor and resources, everyone held an inherent right of access to the land and sea, sustained by a deep cultural tradition of sharing and common use.\n\n", 

        "From 1820 onward, the arrival of affluent, assertive foreigners disrupted this feudal system. Driven by the sandalwood and merchant trade, chiefs burdened by foreign debts forced their people to harvest ever-increasing amounts of wood and produce to supply foreign ships, straining the traditional life within the ahupuaʻa. These incoming Westerners had little regard for native traditions; they deeply resented the monarch's authority to evict them from the ahupuaʻa and demanded the right to own property.\n\n", 

        "Faced with these escalating pressures, Kamehameha III and his chiefs executed a defensive legal strategy to protect Hawaiian sovereignty. Formally acknowledging in 1839 that the land belonged to the chiefs and people in common, the King began a sweeping land reform process to transition from a feudal system to clear private property titles. This culminated in the Great Māhele of 1848, which split the realm's undivided interests into Crown, Government, and Konohiki (chiefly) lands, followed by the Kuleana Act 1850 to provide a legal mechanism for the makaʻāinana (commoners) to secure their own land parcels.\n\n",

       "However, the new system largely failed the people it was intended to protect. Expensive legal costs, mandatory surveys, confusing paperwork, and entirely unfamiliar concepts of private ownership meant that ordinary Hawaiians successfully claimed only a tiny fraction of the islands. At the same time, new laws were passed allowing foreigners to buy and own land, rapidly accelerating the transfer of Hawaiian territory into private foreign hands. This laid the direct foundations for the exploitative plantation economy and the eventual rise of the 'Big Five' sugar corporations.\n\n",

       "The legacy of the Māhele remains visible today, as much of Hawaiʻi's land is tightly controlled by government agencies, large private trusts, the U.S. military, and ultra-wealthy outside landowners. This ongoing struggle made headlines when billionaire Mark Zuckerberg used aggressive 'quiet title actions' against descendants of Native Hawaiian families whose ancestral kuleana lands and burial sites lay within his massive 2,300 acre North Kauaʻi estate. While public backlash eventually forced him to drop the lawsuits, the modern episode serves as a stark reminder that the legal land system created in 1848, when Hawai'i was a sovereign nation, still enables the wealthy to exert disproportionate influence over Hawaiʻi's most precious resource: the ʻāina.",
      ] 
    },
    11: { traditional: "Huna: Means 'hidden' in thoughts and deeds.", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },

    12: { 
      traditional: "Mōhala: Means 'unfolded, developed, shining forth.' People went to heiau for prayer. First night of The Kapu Hua. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
    13: { 
      traditional: "Hua: Means 'fruit' or 'egg.' Day of prayer. Second night of The Kapu Hua. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
     historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
    14: { 
      traditional: "Akua: Means 'god, spirit.' A sacred, well-rounded moon. The Kapu Hua is lifted on the morning. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: 
      [
        "1736 – 1819: Kamehameha the GOAT \n\n",
        "Born at Kapaʻakai, Kohala, in 1736, Kamehameha I (Paiʻea) rose within the traditional chiefly system during a period of immense upheaval following the 1779 arrival of Captain James Cook. The sudden appearance of foreign powers operating outside the kapu system forced Hawaiian aliʻi to recognize a rapidly changing world of international trade, warfare, and diplomacy that would permanently alter the future of the islands.\n\n",

        "Driven by deep allegiance to Kūkāʻilimoku, the war deity entrusted to his care, Kamehameha spent 14 years engaged in military campaigns that ultimately unified the Hawaiian Islands on 16, April 1810 with the inclusion of Kaua'i through diplomacy. The prolonged conflict devastated agricultural systems across the islands, contributing to widespread famine and social disruption after unification was achieved.\n\n",

        "Faced with a starving population, Kamehameha shifted the kingdom toward cultivation, stability, and diplomacy. At Kūāhewa above Kailua Bay, he worked alongside the makaʻāinana planting kalo and ʻuala while promoting ecological practices designed to ensure long-term food security. At Kamakahonu bay in Kona, he transformed Ahuʻena Heiau from a war temple into a center of governance and learning dedicated to Lono, reflecting a broader transition from conquest toward peace and statecraft.\n\n",

        "In preparing for the future of the kingdom, Kamehameha divided political and sacred authority between his son Liholiho and his nephew Kekuaokalani, mirroring older chiefly traditions. However, this fragile balance failed to account for the political strength of Kaʻahumanu, who assumed the role of Kuhina Nui following his death in 1819, at 83. The tensions that followed accelerated the collapse of the centuries-old kapu system and transformed Hawaiian society forever.\n\n",

      "References:\n",
      "• Kamakau, S. M. (1961). 'Ruling Chiefs of Hawaii'. Kamehameha Schools Press, chapter 17 XVII.\n",
      "• ʻIʻi, J. P. (1959). 'Fragments of Hawaiian History'. Bishop Museum Press. \n",
      "• Images of Old Hawaiʻi. 'Kūāhewa'. https://imagesofoldhawaii.com/kuahewa/\n",
    ]
 
    },
    15: { 
      traditional: "Hoku: Night of the Full moon. Complete illumination. And as the Full Moon is celebrated all over the world, this is a high point of social and spiritual energy.", 
      historicalContext: "1887 (Jul 6): King Kalākaua forced to sign 'Bayonet' Constitution by the Hawaiian League, stripping him of sovereign power." 
    },
    16: { 
      traditional: "Māhealani: Hazy moonlight of the 'second' Full moon and a time for transition of social duties.", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
    17: { traditional: "Kulu: The rounded moon begins to wane as a gibbous waning moon.", 
        historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
    18: { 
      traditional: "Lāʻau Kū Kahi: First night of Lāʻau. \n\n A good time to focus on end of month protocols.", 
      historicalContext: [
        "2026, May 5: Tourist loses his damn mind! \n\n",
        "A tourist from Seattle, Washington, was caught on video, hurling a large “coconut-sized” rock at the head of Lani, a well-known endangered Hawaiian monk seal, who frequents Front Street beach in Lahaina, Maui. As expected, the incident sparked widespread outrage among locals and online observers, as the Hawaiian monk seal is a protected endangered species under the Marine Mammal Protection Act.\n\n", 
        "While the motive remains unknown, the incident reflects a broader problem in Hawaiʻi: some visitors arrive and seem to leave common sense at the gate, behaving as though paradise means freedom from responsibility.\n\n", 
        "People often want close interactions and photos with wildlife, whether touching Hawaiian green sea turtles or approaching resting monk seals, without realizing the harm they can cause. Humans touching turtles can damage their protective shell surfaces and disturb the animals. Yet photo after photo continues to show tourists treating wild creatures like props.\n\n",  
        "When you visit Hawaiʻi or any destination, respect the environment, respect the wildlife, respect the locals and keep your hands to yourself."
      ] 
    },
    19: { traditional: "Lāʻau Kū Lua: Second night of Lāʻau. Nothing Sacred.",  
         historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
    20: { traditional: "Lāʻau Pau: Last night of Lāʻau.", 
         historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },

    21: { 
      traditional: "ʻOle Kū Kahi: First waning ʻOle night.", 
      historicalContext: "1921 (Jul 10): Hawaii Homes Commission Act passed." 
    },
    22: { 
      traditional: "ʻOle Kū Lua: Second day the sun is descending while the moon is seen rising.", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },

    23: { 
      traditional: "ʻOle Pau: Last Quarter Moon. Last of the ʻOle nights. First night of The Kapu Kāloa/Kanaloa. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },

     24: { traditional: "Kāloa Kū Kahi: Rituals for deep ocean energy were practiced for those that manage these protocols. Second night of The Kapu Kāloa/Kanaloa. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },

    25: { 
      traditional: "Kāloa Kū Lua: The Kapu Kāloa/Kanaloa is lifted on the morning. (David Malo, Hawaiian Antiquities, 1951, page 32)", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
  
    26: { traditional: "Kāloa Pau: Last night of Kāloa/Kanaloa and transition towards the final nights of the moon cycle.",
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },

    27: { 
      traditional: "Kāne: Day of prayer. First night of The Kapu Kāne, a major god. (David Malo, Hawaiian Antiquities, 1951, page 33)", 
      historicalContext: [
        "TBD \n\n",
        "\n\n",
      ] 
    },
    28: { 
      traditional: "Lono: Night devoted to Lono with prayers, a major god; Second night of The Kapu Kāne. (David Malo, Hawaiian Antiquities, 1951, page 33)", 
      historicalContext: 
      [
        "1779, Jan 17: The Arrival of the 'Lono' Illusion.\n\n",
        "The British ships Resolution and Discovery anchored in Kealakekua Bay to a breathtaking sight: an estimated 10,000 Hawaiian people lined the shores or paddled out in a massive fleet of over 1,000 canoes. This monumental welcome occurred during the height of the Makahiki festival, an annual season of peace and abundance dedicated to the akua Lono.\n\n",
        "Because Cook’s ships sailed clockwise around the island and bore tall masts with white sails, they perfectly mirrored the sacred banners of the deity. Believing Lono had physically returned, the Hawaiian people treated the visitors with extraordinary hospitality. High priests escorted Cook to the sacred Hikiau Heiau, while Chief Kalaniʻōpuʻu gifted him priceless royal feather cloaks. For nearly three weeks, the community generously fed and resupplied the entire British crew with massive stores of pigs, taro, and sweet potatoes—gifts the entitled Westerners took entirely for granted.\n\n",
        "Aligning perfectly with the Lono moon phase, this arrival took place during the nights most sacred to the god of fertility and peace. The spiritual alignment of the moon deeply amplified the priests' belief that a deity had stepped onto their shores, inspiring a level of Hawaiian generosity and cultural reverence that the British crew would later tragically exploit.\n\n",
        "\n\n",
      ]  
    },
    29: { 
      traditional: "Mauli: A faint, ghostly crescent leading the sun. The Kapu Kāne is lifted in the morning. (David Malo, Hawaiian Antiquities, 1951, page 33)", 
      historicalContext: 
      [
        "1779, Feb 14: The Reckoning at Kealakekua Bay.\n\n", 
        "After overstaying his welcome during the Makahiki season and exhausting local resources, the British navigator James Cook—famous in the West for 'discovering' lands Pacific islanders had inhabited for centuries—made a fatal miscalculation. Having just departed, his ships were forced to return to Hawaiʻi Island to repair a broken mast.\n\n",
        "To the Hawaiian people, who were busy reclaiming their normal lives and resetting their food supplies, this uninvited return was exhausting and thoughtless. Tensions quickly snapped. When Cook arrogantly marched armed marines into the village of Kaʻawaloa to kidnap the sacred aliʻi nui Kalaniʻōpuʻu over a stolen boat, the community rushed to protect their leader. Cook’s entitlement caught up with him, and he was killed in the chaotic skirmish on the shoreline.\n\n",
        "In the days that followed, Cook's bitter crew unleashed a vengeful, disproportionate assault, firing ship cannons into the coastal villages and burning homes near the sacred heiau. Out of respect for his status as a leader, Hawaiian priests granted Cook's body traditional royal funerary rites, preserving his bones for their mana. His remains were later returned to his crew and buried at sea. Though a submerged plaque at the bay marks the site of his death, he remains a symbol of Western intrusion rather than heroism.\n\n",
        "This clash unfolded during the dark, fading energy of the Mauli moon—a deeply spiritual time of transition and strict kapu. Cook’s aggressive, self-serving actions completely violated the sanctity of these nights, pushing the patience of the Hawaiian people past its absolute limit.",
        "\n\n",
      ] 
    },
    30: { 
      traditional: "Muku: Means 'cut off.' The new moon has disappeared because of the light of the rising sun and its illuminated surface faces away from the earth.", 
      historicalContext: 
      [
        "1893, Jan 17: The Overthrow of the Hawaiian Kingdom.\n\n", 
        "From the death of Kamehameha I in 1819 to the overthrow of Queen Liliʻuokalani in 1893, just 74 years later, the sovereign Kingdom of Hawaiʻi underwent one of the fastest political and social transformations of the 19th century.\n\n", 
        "Hawaiʻi shifted from a strict religious monarchy rooted in the kapu system to a constitutional monarchy heavily influenced by christianity, Western law, and governance. During this period, the Kingdom was ruled by 7 monarchs, adopted 5 constitutions, established a public school system to educate Hawaiians to engage within their rapidly changing world, and formed diplomatic ties with major global powers through more than 20 treaties and over 90 legations and consulates worldwide.\n\n",
        "The Kingdom faced immense pressures from foreign invasions and threats, catastrophic population loss from diseases introduced by Western visitors, rapid land privatization through the Great Māhele, and the growing influence of missionaries and their descendants, many of whom became plantation capitalists.\n\n",
        "Hawaiʻi largely succeeded by Western standards of nationhood and international law, yet the Overthrow of the Hawaiian Kingdom was ultimately carried out by capitalist interests backed by U.S. military support, which intimidated the Queen into a temporary surrender to avoid bloodshed. Queen Liliʻuokalani was expecting the U.S. government to eventually recognize the illegality of the action and restore her monarchy. It never did, ending the sovereignty of an internationally recognized nation.\n\n", 
        "As of 2026, this happened just 133 years ago.", 
      ]
    }
};

  const info = moonInfo[id] || { traditional: "No traditional available.", historicalContext: "Context pending research." };

  return {
    id: id,
    name: name,
    image: `/moons/${id}.png`,
    anahulu: id <= 10 ? "Hoʻonui/Growing" : id <= 20 ? "Poepoe/Rounding" : "Hoʻēmi/Diminishing",
    traditional: info.traditional,
    historicalContext: info.historicalContext
  };
});