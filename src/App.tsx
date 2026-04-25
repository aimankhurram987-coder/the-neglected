import React, { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════
   DISEASE DATA
═══════════════════════════════════════════════════════════ */

const DISEASES = [
  {
    id: "DEN",
    name: "DENGUE",
    transmission: "AEDES MOSQUITO",
    verdict: "CRITICAL · EXPANDING",
    color: "#FF5500",
    globalAnnualDeaths: "~10,000 (2024)",
    globalInfected: "390 million infections per year",
    history: `Dengue has been documented since 1779 when it was described simultaneously in Asia, Africa and North America. For most of the 19th and early 20th centuries it was considered a mild self-limiting fever. That changed with urbanisation.\n\nThe virus exists in four serotypes: DENV-1 through DENV-4. Infection with one provides no lasting immunity against the others. A second infection with a different serotype triggers an abnormal immune cascade that can cause haemorrhagic fever and organ failure. This biological quirk transformed a manageable illness into a lethal one as the virus began circulating in cities where all four serotypes coexist.\n\nIn 2024 WHO declared dengue a Grade 3 emergency after 14 million cases were recorded in 107 countries. Its geographic range continues expanding as rising temperatures push mosquito vectors into previously unaffected regions.`,
    global: `Dengue is now the most rapidly spreading vector-borne disease in the world. An estimated 390 million infections occur annually. Only a quarter are clinically apparent. The remaining 300 million are silent infections that still generate immunity, still create conditions for severe disease on reinfection and still go completely uncounted.\n\nSevere dengue kills through plasma leakage, haemorrhage and organ failure. Case fatality rates range from under 1% with good clinical management to 20% or higher without it. Fatality is determined almost entirely by whether the patient reaches a hospital with an IV drip and supportive care.\n\nNo specific antiviral treatment exists. The only licensed vaccine requires prior infection to be safe. Giving it to someone who has never been infected increases their risk of severe disease on subsequent infection. The global response remains largely reactive: spray when cases spike, stop when they fall.`,
    pakistan: `The first major dengue outbreak in Pakistan was recorded in Karachi in the 1990s. Since then dengue incidence has increased by more than 1,000 percent.\n\nThe 2011 Lahore epidemic was the worst in the country's recorded history: over 21,000 confirmed cases and more than 300 deaths. In 2019, 47,120 confirmed cases and 75 deaths were reported nationally. The true figure is certainly higher given Pakistan's surveillance gaps.\n\nDengue in Pakistan follows a predictable and ignored cycle. Cases surge every monsoon season. They receive media coverage. Government machinery deploys fogging trucks. Cases fall with the cold. Coverage stops. Infrastructure is dismantled. The cycle repeats the following year from the same baseline of zero institutional memory.`,
    pakistanDeaths:
      "300+ in 2011 Lahore epidemic; 75 confirmed in 2019 nationally",
  },
  {
    id: "LEI",
    name: "LEISHMANIASIS",
    transmission: "SANDFLY BITE",
    verdict: "CRITICAL",
    color: "#FF2200",
    globalAnnualDeaths: "20,000–30,000/yr",
    globalInfected: "12 million active cases",
    history: `Leishmaniasis is one of the oldest recorded diseases in human history. Skin lesions matching the condition appear in ancient texts from the Middle East and Central Asia. The causative parasite was formally identified in 1903 simultaneously by William Leishman and Charles Donovan working independently in British India.\n\nThe disease is caused by over 20 species of Leishmania protozoa transmitted by infected female phlebotomine sandflies. Three clinical forms exist: cutaneous (skin ulcers), mucocutaneous (destruction of the mucous membranes of the nose, mouth and throat) and visceral, called kala-azar or "black fever" for the characteristic darkening of skin it causes.\n\nVisceral leishmaniasis invades the spleen, liver and bone marrow. Without treatment it is fatal in nearly all cases within two years. An effective oral treatment called miltefosine has existed since 2002. The global funding required to deploy it where it is needed has not followed.`,
    global: `Leishmaniasis affects 98 countries across five continents. The visceral form accounts for 50,000 to 90,000 new cases annually and 20,000 to 30,000 deaths. The vast majority occur in Bangladesh, Brazil, Ethiopia, India, South Sudan and Kenya.\n\nCutaneous leishmaniasis is far more common with approximately one million new cases per year. While rarely fatal it causes disfiguring skin ulcers that persist for months or years and leave permanent scars. In conflict zones and refugee populations outbreaks have reached epidemic scale.\n\nThe disease is profoundly linked to displacement, poverty and environmental disruption. Deforestation brings humans into sandfly habitats. War creates the conditions where the disease thrives: crowded camps, collapsed health systems and absent vector control. It is not a disease of geography. It is a disease of abandonment.`,
    pakistan: `Pakistan carries one of the highest global burdens of cutaneous leishmaniasis. The disease is endemic in Balochistan, Khyber Pakhtunkhwa and the tribal districts bordering Afghanistan, regions already among the most underserved in the country.\n\nCase numbers have climbed significantly following the 2005 Kashmir earthquake, the displacement of millions during military operations in FATA and KPK between 2008 and 2014 and ongoing population movement across the Afghan border. Refugee camps and displacement settlements create near-ideal transmission conditions: crowded shelters, absent sanitation and no vector control.\n\nSocial stigma attached to visible disfigurement drives delayed treatment-seeking which allows lesions to enlarge and multiply. Miltefosine remains inconsistently available through public health channels in Pakistan.`,
    pakistanDeaths:
      "Visceral form near-universally fatal untreated; Pakistan figures underreported",
  },
  {
    id: "STH",
    name: "SOIL-TRANSMITTED HELMINTHS",
    transmission: "CONTAMINATED SOIL",
    verdict: "MOST PREVALENT",
    color: "#CC8800",
    globalAnnualDeaths: "3,000–5,000/yr directly",
    globalInfected: "1.5 billion people",
    history: `Soil-transmitted helminths are among the oldest human parasites. Ascaris eggs have been recovered from fossilised human faeces dating back thousands of years. These infections accompanied human civilisation wherever sanitation was absent.\n\nThe major species are roundworm (Ascaris lumbricoides), whipworm (Trichuris trichiura) and two species of hookworm (Necator americanus and Ancylostoma duodenale). Each has a distinct lifecycle but all share one critical feature: transmission through soil contaminated with human faeces.\n\nHumans acquire them either by ingesting parasite eggs on unwashed hands or food, or in the case of hookworm through skin penetration by larvae in contaminated soil. The worms live in the intestines for years feeding on host tissue and blood. A single dose of albendazole costs less than two cents and kills most species. Reinfection is nearly certain within months if the contaminated environment remains unchanged.`,
    global: `1.5 billion people, roughly one in five humans alive, are infected with at least one species of soil-transmitted helminth. Children bear the heaviest burden. In high-transmission areas school-age children may carry dozens of worms simultaneously.\n\nThe disease kills rarely and directly. Its damage is cumulative and chronic: stunted physical growth, iron-deficiency anaemia, protein malnutrition and impaired cognitive development. Children infected during critical developmental years show measurably lower educational attainment and reduced working capacity as adults.\n\nWHO's strategy relies on mass drug administration, delivering albendazole to all children in endemic schools regardless of confirmed infection. The limitation is structural. Deworming without improved water and sanitation is a temporary fix. Reinfection rates restore baseline burden within months of treatment.`,
    pakistan: `Soil-transmitted helminths are the single most prevalent NTD in Pakistan. WHO estimated that over 22 million Pakistani children required deworming for intestinal helminths, a figure that does not account for infected adults.\n\nTransmission is driven by Pakistan's sanitation crisis. Only 36% of the population has access to safely managed sanitation. In Karachi's katchi abadis, informal settlements housing an estimated 60% of the city's population, open sewage channels run alongside food stalls and children's play areas.\n\nThe cognitive effects on children are the most underacknowledged dimension of the burden. Studies across South Asia consistently show that helminth-infected children have lower performance on tests of memory, attention and processing speed. In Pakistan where primary school completion rates are already low this represents an enormous compounding loss almost never attributed to parasites in policy discussions.`,
    pakistanDeaths:
      "Rarely directly fatal; causes chronic malnutrition and cognitive impairment across millions",
  },
  {
    id: "TRA",
    name: "TRACHOMA",
    transmission: "DIRECT CONTACT · FLIES",
    verdict: "PREVENTABLE · ONGOING",
    color: "#FF0044",
    globalAnnualDeaths: "Indirect; 1.9 million blinded",
    globalInfected: "125 million at risk",
    history: `Trachoma is the oldest infectious disease in recorded human history. Descriptions matching the condition appear in Chinese medical texts from 27 BC and in ancient Egyptian papyri. The Ebers Papyrus dating to around 1550 BC describes a treatment for what is almost certainly trachomatous blindness.\n\nThe causative bacterium, Chlamydia trachomatis, infects the conjunctiva. Repeated infections cause progressive scarring. Eventually the eyelid turns inward, a condition called trichiasis. Every blink drags the eyelashes across the cornea. The abrasion is constant. Over years the cornea clouds. Blindness follows.\n\nThe disease was hyperendemic across Europe and North America into the 19th century. It was eliminated there not through medicine but through improved water supply, sanitation and reduced crowding. The same conditions that eliminated it in wealthy countries sustain it in poor ones today.`,
    global: `Trachoma is the leading infectious cause of blindness globally. It is endemic in 44 countries. 125 million people live in hyperendemic areas. 1.9 million are already irreversibly blind from it.\n\nWHO's SAFE strategy, which stands for Surgery, Antibiotics, Facial cleanliness and Environmental improvement, has driven significant reductions. Mass azithromycin distribution has been the most effective component. But the environmental and facial cleanliness components, the ones requiring real investment in water and sanitation infrastructure, receive the least attention and funding.\n\nThe result is that trachoma persists in the same communities generation after generation because the conditions that sustain it are never addressed. Children are treated. They return home to contaminated water sources and fly-infested latrines. They are reinfected.`,
    pakistan: `Trachoma remains endemic in Pakistan particularly in rural Sindh, Balochistan and parts of KPK. The International Trachoma Initiative partnered with Pakistan's Ministry of Health to begin mass azithromycin distribution in endemic districts, one of the few NTD interventions in Pakistan to have shown district-level measurable impact.\n\nDistrict hospitals in trachoma-endemic regions frequently lack the surgical capacity to perform trichiasis correction, the procedure that prevents already-progressing blindness. Patients who do not receive surgery in time go blind from a disease that has been preventable since ancient Egypt.\n\nThe water and sanitation infrastructure that would interrupt transmission at source remains absent in most endemic areas.`,
    pakistanDeaths:
      "Blindness rather than mortality; economic exclusion from disability follows",
  },
  {
    id: "RAB",
    name: "RABIES",
    transmission: "ANIMAL BITE",
    verdict: "FATAL · PREVENTABLE",
    color: "#CC0000",
    globalAnnualDeaths: "~59,000/yr",
    globalInfected: "Tens of thousands die; billions at risk",
    history: `Rabies is one of humanity's oldest documented diseases. It appears in the Mesopotamian Eshnunna code of 2300 BC which legislated compensation for deaths caused by rabid dogs. Ancient Greek and Roman writers described it in detail: the hydrophobia, the aggression and the inevitable death.\n\nThe causative lyssavirus is transmitted through the saliva of an infected animal, typically through a bite or scratch. It travels up peripheral nerves to the brain. Once it reaches the central nervous system and symptoms appear survival is near-impossible. Fewer than 20 documented survivors exist in medical literature.\n\nLouis Pasteur developed the first effective post-exposure prophylaxis in 1885. The vaccine works but only if administered promptly after exposure before the virus reaches the brain. Rabies is entirely preventable. It has been entirely preventable for 140 years.`,
    global: `Rabies kills approximately 59,000 people every year. 95% of these deaths occur in Africa and Asia. 40% are children under 15. The fatality is not pharmacological, an effective vaccine has existed since 1885. It is economic.\n\nPost-exposure prophylaxis costs between $40 and $300 in low-income countries. For a family living on $2 a day this is simply inaccessible. Children who cannot afford treatment die from a disease that a wealthier child in the same city would survive.\n\nDog vaccination is the most cost-effective intervention at scale. Mass vaccination of domestic dog populations eliminates the primary transmission reservoir and has successfully eliminated canine-mediated rabies in several countries. The cost per death averted is among the lowest of any public health intervention.`,
    pakistan: `Pakistan's rabies burden is severe and almost certainly undercounted. 150 dog bites occur per day in Karachi alone. Cases at Indus Hospital rose from 1,789 in 2012 to 5,500 in 2017, a threefold increase in five years from a single hospital in a single city.\n\n91 rabies deaths were confirmed between 2009 and 2016. The true figure is significantly higher. Many families particularly in rural areas do not seek medical care after dog bites. Lack of awareness means symptoms are attributed to other causes. Home remedies are applied. The patient deteriorates and dies without a rabies diagnosis ever being recorded.\n\nMass dog vaccination programmes have been announced multiple times in Karachi but never sustained beyond initial rollout. Stray dog populations remain uncontrolled. The cycle of bites, under-treatment and preventable deaths continues with little institutional accountability.`,
    pakistanDeaths:
      "91 confirmed deaths 2009–2016; true numbers significantly higher due to underreporting",
  },
  {
    id: "LEP",
    name: "LEPROSY",
    transmission: "PROLONGED CLOSE CONTACT",
    verdict: "CONTROLLABLE · STIGMATISED",
    color: "#AA5500",
    globalAnnualDeaths: "Rare direct deaths; severe disability",
    globalInfected: "~200,000 new cases/yr",
    history: `Leprosy is among the most stigmatised diseases in human history. Its first description appears in the Atharva Veda around 600 BC. Ancient societies across Asia, Africa and the Middle East treated those affected with exclusion: forced separation and legal prohibition from public life.\n\nThe causative bacterium, Mycobacterium leprae, was identified in 1873 by Gerhard Hansen making it the first bacterium to be identified as causing disease in humans. Contrary to popular belief the disease does not cause body parts to fall off. Nerve damage causes loss of sensation. Injuries go unfelt, become infected and are left untreated. Disability accumulates through neglect.\n\n95% of humans have natural immunity to M. leprae. The disease is not particularly contagious: prolonged close contact over months or years is required for transmission. WHO has provided multi-drug therapy free of charge since 1995.`,
    global: `Leprosy reports approximately 200,000 new cases annually. The true figure is higher given that stigma drives concealment and delayed diagnosis. The highest burdens are in India, Brazil, Indonesia, Ethiopia and Pakistan.\n\nMulti-drug therapy cures the disease. The challenge is getting patients to seek treatment before nerve damage becomes permanent. The average delay between symptom onset and diagnosis in high-burden countries is two to three years. In that time nerve damage accumulates. By the time patients present many already have disabilities that treatment cannot reverse.\n\nStigma is a public health failure as much as a cultural one. It is the direct product of centuries in which governments and institutions treated leprosy as a condition warranting isolation rather than treatment.`,
    pakistan: `Pakistan carries the highest leprosy burden in the WHO Eastern Mediterranean region. Cases dropped from 551 to 377 between 2005 and 2012, a reduction largely attributed to the work of Dr. Ruth Pfau, a German physician who devoted her life to treating leprosy patients in Pakistan.\n\nDr. Pfau died in 2017. Her death exposed how much of Pakistan's leprosy response had been built on individual commitment rather than sustained government infrastructure. The treatment networks she helped establish, Aid to Leprosy Patients in Rawalpindi and Maria Adelaide Leprosy Centre in Karachi, continue to operate but face funding constraints and limited reach into rural endemic areas.\n\nStigma remains the central barrier to control. Patients conceal symptoms for years. Families hide affected members. By the time cases present to health facilities disability is often already established.`,
    pakistanDeaths:
      "Low direct mortality; stigma-driven delayed treatment leads to permanent disability",
  },
  {
    id: "CHI",
    name: "CHIKUNGUNYA",
    transmission: "AEDES MOSQUITO",
    verdict: "EMERGING",
    color: "#FF6600",
    globalAnnualDeaths: "Rare direct deaths",
    globalInfected: "Millions annually; expanding",
    history: `Chikungunya was first identified during an epidemic in Tanzania in 1952. The name means "to walk bent over" in Kimakonde, a description of the stooped posture caused by the severe joint pain that characterises infection.\n\nThe causative alphavirus is transmitted by Aedes aegypti and Aedes albopictus mosquitoes, the same vectors that transmit dengue. In 2004 a mutation in the viral genome allowed it to replicate efficiently in Aedes albopictus, a hardier mosquito with a far wider distribution. By 2007 chikungunya had reached Europe. By 2013 it had reached the Americas.\n\nNo approved antiviral treatment exists. Management is symptomatic: rest, fluids and analgesics for joint pain that can persist for months or years after the acute illness resolves.`,
    global: `Since its emergence in the Western Hemisphere in 2013 chikungunya has spread to over 110 countries. In 30 to 40% of cases chronic arthralgia persists for months or years after the fever resolves. In elderly patients this post-chikungunya arthropathy can become permanent.\n\nClimate warming is expanding the range of both vector species. Regions previously too cold to sustain Aedes mosquitoes year-round are experiencing longer transmission seasons. Southern Europe, the United States and temperate parts of Asia are seeing locally transmitted cases for the first time.`,
    pakistan: `Over 30,000 cases of chikungunya were reported in Karachi in 2017, the first documented large-scale outbreak in Pakistan. The true burden was almost certainly higher. Pakistan has no systematic chikungunya surveillance and cases presenting to private healthcare facilities are rarely reported to the national system.\n\nBoth Aedes aegypti and Aedes albopictus are established in Pakistan. Since chikungunya and dengue share vectors the same environmental conditions that drive dengue outbreaks drive chikungunya outbreaks: monsoon rains, stagnant water and uncontrolled vector populations.\n\nPakistan does not currently have a national chikungunya control programme. The 30,000 Karachi figure almost certainly represents a fraction of the true national case count.`,
    pakistanDeaths:
      "Deaths rare; chronic arthralgia causes significant long-term disability",
  },
  {
    id: "FIL",
    name: "LYMPHATIC FILARIASIS",
    transmission: "MOSQUITO",
    verdict: "PREVENTABLE · DISABLING",
    color: "#FF3300",
    globalAnnualDeaths: "Rare direct deaths; 40M disabled",
    globalInfected: "120 million infected",
    history: `Lymphatic filariasis has been known to medicine since antiquity. Descriptions of elephantiasis appear in ancient Indian, Chinese and Egyptian medical texts. Stone carvings from ancient Egypt depict figures with swollen limbs consistent with the disease.\n\nThe causative parasitic worms, primarily Wuchereria bancrofti, are transmitted through mosquito bites. Larvae migrate to the lymphatic system and mature into adult worms over six to twelve months. Adult worms live in the lymphatic vessels for years causing progressive obstruction of lymph flow.\n\nA single combination of albendazole and either ivermectin or DEC taken once a year prevents the infection from progressing. The treatment has been available for decades.`,
    global: `Lymphatic filariasis is endemic in 72 countries. 120 million people are currently infected. 40 million are already living with lymphoedema or hydrocele, conditions causing permanent disfigurement and disability.\n\nWHO's Global Programme to Eliminate Lymphatic Filariasis launched in 2000 has delivered preventive chemotherapy to over 9 billion people across 25 years. This is one of the genuine success stories of NTD control.\n\nThe disease's social consequences extend beyond the physical. Visible disfigurement causes severe stigma. Individuals with elephantiasis are frequently unable to work, find marriage partners or participate in community life.`,
    pakistan: `Lymphatic filariasis is endemic in parts of Pakistan particularly in Sindh and Punjab, provinces with the highest mosquito density and the largest concentrations of low-income populations living in conditions that sustain transmission.\n\nMass Drug Administration with albendazole and ivermectin has been the primary control strategy. Coverage in Pakistan has been inconsistent. Mapping of endemic districts is incomplete and programme implementation varies significantly between provinces.\n\nThe same mosquito populations driving dengue and chikungunya outbreaks are also sustaining lymphatic filariasis transmission. A coordinated vector control strategy would address all three simultaneously. No such coordination currently exists at national scale.`,
    pakistanDeaths:
      "Disability over mortality; social exclusion from disfigurement causes profound long-term harm",
  },
  {
    id: "SCB",
    name: "SCABIES",
    transmission: "SKIN-TO-SKIN CONTACT",
    verdict: "ENDEMIC · UNDERREPORTED",
    color: "#AA7700",
    globalAnnualDeaths: "Rare direct deaths",
    globalInfected: "200 million+ active cases",
    history: `Scabies is caused by the mite Sarcoptes scabiei which burrows into the outer layers of skin to lay eggs. The intense itching is an allergic reaction to the mite's presence. Galen described it in 130 AD and it is almost certainly far older.\n\nTransmission requires prolonged direct skin contact. Crowded living conditions, including shared bedding, close sleeping arrangements, prisons, refugee camps and schools, are the defining risk factor.\n\nTreatment with topical permethrin or oral ivermectin is effective but requires simultaneous treatment of all household members and close contacts. Without this rapid reinfection from untreated contacts makes individual treatment futile.`,
    global: `Scabies affects an estimated 200 million people globally at any given time. WHO added it to the official NTD list in 2017. Secondary bacterial infections with Streptococcus pyogenes and Staphylococcus aureus can lead to post-streptococcal glomerulonephritis and rheumatic heart disease.\n\nIn highly endemic communities scabies-driven streptococcal infections are a leading cause of kidney disease and heart disease in children. The mite is not merely a nuisance. It is a gateway condition.`,
    pakistan: `Scabies is widespread across Pakistan, concentrated particularly in overcrowded urban settlements, displacement camps and rural communities with limited access to clean water. It is pervasive in Afghan refugee camps in KPK and Balochistan where over three million refugees live in conditions of extreme crowding.\n\nAmong children in flood-affected areas of Sindh, repeatedly inundated in 2010, 2011 and catastrophically in 2022, scabies outbreaks have been documented as a consistent consequence of displacement into temporary shelters.\n\nPermethrin cream is often unavailable in basic health units. Patients in primary care are frequently given symptomatic antihistamines rather than parasiticide treatment.`,
    pakistanDeaths:
      "Rare directly; secondary bacterial infections contribute to kidney and heart disease in children",
  },
  {
    id: "ECH",
    name: "CYSTIC ECHINOCOCCOSIS",
    transmission: "INGESTION OF PARASITE EGGS",
    verdict: "ENDEMIC · SURGICAL",
    color: "#885500",
    globalAnnualDeaths: "~1,200/yr confirmed",
    globalInfected: "~1 million active cases",
    history: `Cystic echinococcosis, also called hydatid disease, is caused by the larval stage of Echinococcus granulosus, a small tapeworm living in the intestines of dogs. Humans are accidental dead-end hosts infected by ingesting microscopic eggs shed in dog faeces onto food, water or hands.\n\nOnce ingested larvae form fluid-filled cysts predominantly in the liver and lungs. Cysts grow slowly over years and may reach the size of a grapefruit before causing symptoms. Many are discovered incidentally on imaging performed for other reasons.\n\nEffective treatment requires surgery or specialist interventional procedures. No oral drug reliably kills established cysts.`,
    global: `Cystic echinococcosis is endemic in all pastoral regions of the world, including Central Asia, the Middle East, the Mediterranean basin, sub-Saharan Africa, South America and China. It causes an estimated one million cases of active disease at any time.\n\nThe economic burden falls on livestock industries as well as human health. The parasite infects sheep, goats, cattle and camels causing cysts that reduce productivity and require condemnation of infected organs at slaughter.\n\nControl requires veterinary and human health intervention simultaneously: vaccination of livestock, regular deworming of dogs and human health education. This One Health approach requires intersectoral coordination that most affected health systems are structurally unprepared to deliver.`,
    pakistan: `Pakistan is a high-burden country for cystic echinococcosis. Approximately 1,611 cases were reported between 1990 and 2018, a figure representing only surgically confirmed or hospitalised cases.\n\nThe disease is concentrated in pastoral communities in Balochistan, KPK, Gilgit-Baltistan and rural Punjab, where dogs are kept for herding, livestock are slaughtered at home and hygiene between animal and human living spaces is minimal.\n\nDog deworming programmes, the most cost-effective intervention, are not conducted systematically in Pakistan. The human and animal health dimensions of the disease are managed by entirely separate government departments with no coordinated programme.`,
    pakistanDeaths:
      "~1,611 reported cases 1990–2018; deaths underreported; cyst rupture can be fatal",
  },
  {
    id: "SNK",
    name: "SNAKEBITE ENVENOMATION",
    transmission: "VENOMOUS SNAKE BITE",
    verdict: "ACUTE · FATAL",
    color: "#CC2200",
    globalAnnualDeaths: "81,000–138,000/yr",
    globalInfected: "2.7 million envenomations/yr",
    history: `Snakebite is one of the oldest recorded medical emergencies. The Ebers Papyrus includes treatments for snakebite. WHO added snakebite envenomation to the official NTD list in 2017 after years of advocacy documenting its massive global burden and near-total absence from health funding priorities.\n\nEnvenomation causes a spectrum of damage depending on species: cytotoxic venoms destroy tissue locally; haemotoxic venoms disrupt clotting and cause internal haemorrhage; neurotoxic venoms paralyse respiratory muscles. The only specific treatment is antivenom, a biological product derived from hyperimmunised horses that must match the regional snake species.`,
    global: `Snakebite kills between 81,000 and 138,000 people annually and causes permanent disability in up to 400,000 survivors. Three million envenomations occur each year. The vast majority of deaths occur in South Asia and sub-Saharan Africa.\n\nMost antivenom is manufactured in Europe for European markets. Species-appropriate antivenom for South Asian snakes is produced in limited quantities, inadequately distributed and frequently unavailable in the rural health facilities closest to where bites occur.\n\nThe WHO 2030 Road Map for NTDs includes a target to halve snakebite deaths by 2030.`,
    pakistan: `Pakistan has a high diversity of medically significant venomous snakes including Russell's viper, saw-scaled viper, common krait and Indian cobra. Snakebite is an occupational hazard for farmers, agricultural labourers, brick kiln workers and those living in mud-floored houses in rural Sindh, Punjab and Balochistan.\n\nSystematic national data on snakebite incidence and mortality does not exist in Pakistan. Hospital-based studies indicate significant burden. One study from a single district hospital in Sindh recorded over 300 admissions in a single year.\n\nAntivenom availability in Pakistan is inconsistent. District hospitals and rural health centres, the first point of contact for most snakebite patients, frequently do not stock it. Traditional healers are the first contact for a significant proportion of patients in rural Pakistan, delaying presentation to medical facilities and worsening outcomes.`,
    pakistanDeaths:
      "Thousands annually; systematic national data absent; significant underreporting",
  },
];

const INTERVENTIONS = [
  {
    actor: "WHO GLOBAL",
    action: "NTD Road Map 2021–2030",
    detail:
      "Targets 90% reduction in people requiring NTD treatment by 2030. In 2023, 867 million people received treatment. As of 2025, 56 countries have eliminated at least one NTD.",
    verdict: "INSUFFICIENT",
    opinion: `I want to be fair here: the Road Map represents real progress and the numbers are not nothing. But the 2030 targets were always going to require sustained growing funding and that funding has moved in the opposite direction. ODA for NTDs fell 41% between 2018 and 2023. The US withdrew funding in 2025 and threatened 47 active treatment campaigns overnight.\n\nThe Road Map also disproportionately measures success through preventive chemotherapy, which is the cheapest and easiest intervention to count. The harder structural work, improving water and sanitation, strengthening surveillance and building health system capacity, is not moving at the same pace. A framework that gets full marks for handing out tablets but no marks for fixing the conditions that make the tablets necessary every year is not measuring the right things.\n\nI think the Road Map is the best available framework and should be funded properly. I also think it is currently set up to fail because the political will to fund it is not there.`,
    color: "#CC8800",
  },
  {
    actor: "WHO + PAKISTAN MOH",
    action: "Dengue Surveillance and Vector Control",
    detail:
      "Following the 2019 outbreak WHO supported improved surveillance, vector control and public awareness. In 2024 WHO conducted disease surveillance capacity-building across the Eastern Mediterranean region including Pakistan.",
    verdict: "REACTIVE",
    opinion: `I live in Karachi. I have watched this cycle my entire life. Cases spike in August and September, the news covers it, fogging trucks appear and by November it is forgotten. The following year the exact same thing happens.\n\nWhat frustrates me is that dengue is not an unpredictable emergency. It happens every monsoon season like clockwork. A reactive response to a predictable annual event is not a response. It is a performance.\n\nThe surveillance improvements are real and I do not want to dismiss them. Better data is better than no data. But surveillance that tells you what you already know without triggering structural change is not solving anything. Vector control in Pakistan needs to be a year-round programme, not a seasonal panic. Until it is the 2011 Lahore death toll will be repeated.`,
    color: "#CC8800",
  },
  {
    actor: "ITI + PAKISTAN MOH",
    action: "Mass Azithromycin Distribution for Trachoma",
    detail:
      "International Trachoma Initiative partnered with Pakistan's Ministry of Health for mass azithromycin distribution in trachoma-endemic districts.",
    verdict: "PROMISING",
    opinion: `This is genuinely one of the better news stories in Pakistan's NTD history and I want to acknowledge that. District-level data shows measurable reductions in trachoma prevalence where azithromycin distribution has been properly implemented.\n\nMy concern is about sustainability. The programme depends on donated drugs from pharmaceutical partners. That is a fragile foundation because it can be withdrawn, renegotiated or deprioritised at any time based on decisions made by organisations with no accountability to Pakistani patients.\n\nThe deeper issue is that the environmental component of the SAFE strategy is almost entirely missing from Pakistan's trachoma response. You can distribute azithromycin every year indefinitely and still have trachoma in those communities if the water and sanitation conditions that drive reinfection remain unchanged. I would call this promising with serious reservations about whether it will achieve elimination rather than just suppression.`,
    color: "#448844",
  },
  {
    actor: "ALP + MALC KARACHI",
    action: "Leprosy Multi-Drug Therapy Networks",
    detail:
      "Aid to Leprosy Patients (Rawalpindi) and Maria Adelaide Leprosy Centre (Karachi) provided multi-drug therapy. Cases fell from 551 to 377 between 2005 and 2012.",
    verdict: "FRAGILE",
    opinion: `The decline in leprosy cases between 2005 and 2012 is one of Pakistan's clearest NTD success stories and Dr. Ruth Pfau deserves an enormous amount of credit for it. But the fact that so much of that progress was driven by one person's commitment rather than institutional infrastructure is a serious vulnerability that has become visible since her death in 2017.\n\nI label this fragile not as criticism of ALP or MALC, both of which continue to do important work under difficult conditions, but as an observation about how Pakistan's public health system functions. When individual dedication rather than funded institutions carries the burden of disease control, progress is always one person's departure away from reversal.\n\nFor this to become sustainable the Government of Pakistan needs to absorb leprosy control properly into its primary healthcare infrastructure rather than leaving it to NGOs and charitable organisations. That has not happened.`,
    color: "#886644",
  },
  {
    actor: "PAKISTAN MOH + WHO",
    action: "Mass Deworming for 22 Million Children",
    detail:
      "WHO-supported mass deworming reached over 22 million Pakistani children for intestinal helminths through schools and health centres.",
    verdict: "INSUFFICIENT",
    opinion: `22 million children is not a small number and I respect the scale of what the deworming programme has achieved logistically. But the statistics on prevalence tell a story the programme does not want to tell about itself: Pakistan's soil-transmitted helminth burden has not significantly changed in 25 years despite repeated deworming rounds.\n\nThe reason is not complicated. You deworm a child. That child goes home to a house with no proper toilet, walks barefoot in soil contaminated with faecal matter and eats food prepared with water that has not been safely treated. Within months the child is reinfected. This is not a theoretical concern. It is what the data shows, repeatedly, across Pakistan and across every other country that has run deworming programmes without parallel investment in sanitation.\n\nDeworming is not wrong. It is just being asked to do something it cannot do alone. Without a WASH programme running alongside it this is a treadmill.`,
    color: "#CC4400",
  },
];

/* ═══════════════════════════════════════════════════════════
   GAME DATA
═══════════════════════════════════════════════════════════ */

const GAME_WORDS = [
  {
    word: "DENGUE",
    clue: "Transmitted by the Aedes mosquito. Exists in four serotypes. Second infection with a different type can be fatal.",
    fact: "Dengue causes 390 million infections per year. WHO declared it a Grade 3 emergency in 2024. Pakistan saw a 1,000% increase in cases since the 1990s.",
    region: "TROPICAL & SUBTROPICAL WORLDWIDE",
  },
  {
    word: "LEISHMANIASIS",
    clue: "Caused by a protozoan parasite. Transmitted by sandfly bites. Visceral form destroys the spleen and liver.",
    fact: "Pakistan is a top-10 burden country. The visceral form is fatal without treatment. An oral cure called miltefosine has existed since 2002. Global funding to deploy it has not.",
    region: "SOUTH ASIA · EAST AFRICA · LATIN AMERICA",
  },
  {
    word: "TRACHOMA",
    clue: "The oldest infectious disease in recorded history. Causes the eyelid to scar and fold inward. Every blink drags the lash across the cornea.",
    fact: "1.9 million people are already irreversibly blind from this disease. A single dose of azithromycin prevents it. It has been preventable since ancient Egypt.",
    region: "AFRICA · ASIA · MIDDLE EAST",
  },
  {
    word: "RABIES",
    clue: "Transmitted through animal saliva. Once neurological symptoms appear survival is near-impossible. A vaccine has existed since 1885.",
    fact: "150 dog bites occur per day in Karachi alone. 59,000 people die from this disease every year. 40% are children. All preventable.",
    region: "ASIA · AFRICA",
  },
  {
    word: "SCHISTOSOMIASIS",
    clue: "Contracted through contact with freshwater. Parasitic worms live in blood vessels for years. Second most devastating parasitic disease after malaria.",
    fact: "240 million people are infected globally. Treatment costs less than $0.20 per child per year. Funding to scale it up does not exist.",
    region: "SUB-SAHARAN AFRICA · MIDDLE EAST",
  },
  {
    word: "LEPROSY",
    clue: "Caused by Mycobacterium leprae. Does not cause body parts to fall off. Nerve damage causes loss of sensation and disability accumulates through neglect.",
    fact: "Pakistan carries the highest leprosy burden in the WHO Eastern Mediterranean region. Dr. Ruth Pfau spent her life treating patients here. Cases rose after her death in 2017.",
    region: "SOUTH ASIA · AFRICA · BRAZIL",
  },
  {
    word: "CHIKUNGUNYA",
    clue: "Name means 'to walk bent over' in Kimakonde. Same mosquito vectors as dengue. Joint pain can persist for years after infection.",
    fact: "Over 30,000 cases were reported in Karachi in 2017 alone. Pakistan has no national control programme. No antiviral treatment exists.",
    region: "AFRICA · ASIA · AMERICAS",
  },
  {
    word: "FILARIASIS",
    clue: "Causes elephantiasis. Worms live in lymphatic vessels for years. One tablet per year prevents this entirely.",
    fact: "40 million people are living with permanent disfigurement from this disease right now. A preventive treatment has been available for decades. Coverage remains inconsistent.",
    region: "ASIA · AFRICA · PACIFIC",
  },
  {
    word: "ECHINOCOCCOSIS",
    clue: "Caused by tapeworm larvae. Forms fluid-filled cysts in the liver and lungs. Spreads from dogs to humans through ingestion of microscopic eggs.",
    fact: "1,611 cases reported in Pakistan between 1990 and 2018. True figure almost certainly higher. No oral cure. Treatment requires surgery.",
    region: "CENTRAL ASIA · PAKISTAN · MEDITERRANEAN",
  },
  {
    word: "SCABIES",
    clue: "Caused by a mite that burrows into skin to lay eggs. Transmits through prolonged skin contact. Gateway to serious bacterial infections.",
    fact: "200 million active cases globally right now. In Pakistan's flood displacement camps scabies outbreaks are documented after every major flood. Permethrin cream is often not stocked in basic health units.",
    region: "GLOBAL · CONCENTRATED IN POVERTY",
  },
  {
    word: "SNAKEBITE",
    clue: "Added to the WHO NTD list in 2017. Neurotoxic forms kill within hours. The only specific treatment must match the regional species.",
    fact: "Between 81,000 and 138,000 people die from snakebite every year. Pakistan has no systematic national data. One Sindh district hospital recorded 300+ admissions in a single year.",
    region: "SOUTH ASIA · SUB-SAHARAN AFRICA",
  },
];

/* ═══════════════════════════════════════════════════════════
   GLOBE ANIMATION
═══════════════════════════════════════════════════════════ */

const REGIONS = [
  {
    name: "northAmerica",
    ntd: 0.1,
    poly: [
      [-168, 72],
      [-52, 47],
      [-60, 47],
      [-70, 44],
      [-82, 42],
      [-80, 25],
      [-87, 15],
      [-83, 10],
      [-77, 8],
      [-90, 15],
      [-105, 20],
      [-110, 24],
      [-125, 49],
      [-140, 60],
    ],
  },
  {
    name: "centralAmerica",
    ntd: 0.75,
    poly: [
      [-87, 15],
      [-83, 10],
      [-77, 8],
      [-75, 8],
      [-80, 5],
      [-90, 8],
      [-87, 15],
    ],
  },
  {
    name: "southAmerica",
    ntd: 0.65,
    poly: [
      [-80, 12],
      [-60, 12],
      [-50, 5],
      [-35, -5],
      [-35, -20],
      [-50, -30],
      [-65, -55],
      [-75, -50],
      [-80, -40],
      [-75, -15],
      [-65, 0],
      [-75, 5],
    ],
  },
  {
    name: "europe",
    ntd: 0.05,
    poly: [
      [-10, 36],
      [-10, 60],
      [0, 72],
      [30, 72],
      [40, 68],
      [30, 60],
      [40, 45],
      [30, 36],
    ],
  },
  {
    name: "africa",
    ntd: 1.0,
    poly: [
      [-18, 37],
      [40, 37],
      [52, 12],
      [44, -11],
      [40, -25],
      [32, -35],
      [18, -35],
      [10, -25],
      [0, -5],
      [-18, 5],
    ],
  },
  {
    name: "middleEast",
    ntd: 0.6,
    poly: [
      [25, 37],
      [60, 37],
      [60, 22],
      [45, 12],
      [25, 22],
    ],
  },
  {
    name: "northAsia",
    ntd: 0.1,
    poly: [
      [30, 60],
      [180, 72],
      [180, 50],
      [135, 45],
      [100, 35],
      [60, 35],
      [40, 45],
    ],
  },
  {
    name: "southAsia",
    ntd: 1.0,
    poly: [
      [60, 35],
      [100, 35],
      [90, 22],
      [80, 8],
      [72, 8],
      [60, 22],
    ],
  },
  {
    name: "eastAsia",
    ntd: 0.25,
    poly: [
      [100, 50],
      [135, 45],
      [135, 22],
      [120, 18],
      [100, 22],
    ],
  },
  {
    name: "seAsia",
    ntd: 0.85,
    poly: [
      [95, 28],
      [135, 22],
      [130, 0],
      [110, -8],
      [100, 0],
      [95, 15],
    ],
  },
  {
    name: "australia",
    ntd: 0.1,
    poly: [
      [114, -22],
      [154, -22],
      [154, -40],
      [130, -45],
      [114, -35],
    ],
  },
];

function GlobePhase({ onDone }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const t0Ref = useRef(null);

  const draw = useCallback((ctx, W, H, elapsed) => {
    const cx = W / 2,
      cy = H / 2 + 10,
      R = Math.min(W, H) / 2 - 28;
    const proj = (lon, lat) => [
      cx + (lon / 180) * R,
      cy - (lat / 90) * R * 0.78,
    ];
    ctx.clearRect(0, 0, W, H);
    const globeIn = Math.min(elapsed / 600, 1);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const bg = ctx.createRadialGradient(
      cx - R * 0.25,
      cy - R * 0.25,
      0,
      cx,
      cy,
      R
    );
    bg.addColorStop(0, `rgba(18,4,4,${globeIn})`);
    bg.addColorStop(1, `rgba(4,0,0,${globeIn})`);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    if (elapsed > 150) {
      const ga = Math.min((elapsed - 150) / 500, 1) * 0.1 * globeIn;
      ctx.strokeStyle = `rgba(160,20,10,${ga})`;
      ctx.lineWidth = 0.4;
      for (let lon = -180; lon <= 180; lon += 30) {
        const [x1, y1] = proj(lon, 80);
        const [x2, y2] = proj(lon, -80);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        const [x1, y] = proj(-180, lat);
        const [x2] = proj(180, lat);
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
      }
    }
    const contIn = elapsed > 600 ? Math.min((elapsed - 600) / 500, 1) : 0;
    const scanProg = elapsed > 1100 ? Math.min((elapsed - 1100) / 1100, 1) : 0;
    const scanX = cx - R + scanProg * R * 2;
    const infected = elapsed / 3600;
    REGIONS.forEach((region) => {
      if (!contIn) return;
      const [px] = proj(
        region.poly.reduce((s, c) => s + c[0], 0) / region.poly.length,
        region.poly.reduce((s, c) => s + c[1], 0) / region.poly.length
      );
      const isScanned = px <= scanX;
      const highNTD = region.ntd >= 0.55;
      let fillColor;
      if (isScanned && highNTD) {
        const pulse =
          elapsed > 2300
            ? 0.7 + 0.3 * Math.sin((elapsed - 2300) * 0.004 + region.poly[0][0])
            : 1;
        const r2 = Math.round(160 + region.ntd * 80 * pulse);
        fillColor = `rgba(${r2},4,4,${contIn * region.ntd * pulse})`;
      } else if (isScanned) {
        fillColor = `rgba(28,12,12,${contIn * 0.85})`;
      } else {
        fillColor = `rgba(14,4,4,${contIn * 0.5})`;
      }
      ctx.beginPath();
      const [sx, sy] = proj(...region.poly[0]);
      ctx.moveTo(sx, sy);
      region.poly.slice(1).forEach((c) => {
        const [x, y] = proj(...c);
        ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fillColor;
      ctx.fill();
      if (isScanned && highNTD && elapsed > 2000) {
        const ga2 =
          Math.min((elapsed - 2000) / 600, 1) *
          region.ntd *
          0.35 *
          (0.7 + 0.3 * Math.sin((elapsed - 2000) * 0.003));
        const [gcx, gcy] = proj(
          region.poly.reduce((s, c) => s + c[0], 0) / region.poly.length,
          region.poly.reduce((s, c) => s + c[1], 0) / region.poly.length
        );
        const glowR = R * 0.35;
        const glow = ctx.createRadialGradient(gcx, gcy, 0, gcx, gcy, glowR);
        glow.addColorStop(0, `rgba(220,0,0,${ga2})`);
        glow.addColorStop(1, "rgba(200,0,0,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(gcx - glowR, gcy - glowR, glowR * 2, glowR * 2);
      }
    });
    if (scanProg > 0 && scanProg < 1) {
      const sg = ctx.createLinearGradient(scanX - 30, 0, scanX + 4, 0);
      sg.addColorStop(0, "rgba(220,0,0,0)");
      sg.addColorStop(0.7, "rgba(220,0,0,0.25)");
      sg.addColorStop(1, "rgba(255,60,0,0.9)");
      ctx.fillStyle = sg;
      ctx.fillRect(scanX - 30, cy - R, 34, R * 2);
    }
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(140,10,10,${globeIn * 0.7})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    if (elapsed > 2300) {
      const ringA =
        Math.min((elapsed - 2300) / 800, 1) *
        (0.5 + 0.5 * Math.sin((elapsed - 2300) * 0.006)) *
        0.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 6, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(200,0,0,${ringA})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    if (globeIn > 0.5) {
      const hl = ctx.createRadialGradient(
        cx - R * 0.35,
        cy - R * 0.3,
        0,
        cx - R * 0.35,
        cy - R * 0.3,
        R * 0.5
      );
      hl.addColorStop(0, `rgba(255,255,255,${(globeIn - 0.5) * 0.04})`);
      hl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = hl;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    if (elapsed > 2600) {
      const ta = Math.min((elapsed - 2600) / 400, 1);
      ctx.font = `bold ${Math.round(W * 0.028)}px 'Share Tech Mono',monospace`;
      ctx.fillStyle = `rgba(200,60,10,${ta})`;
      ctx.textAlign = "center";
      ctx.fillText("149 COUNTRIES", cx, cy + R + 24);
      ctx.font = `${Math.round(W * 0.018)}px 'Share Tech Mono',monospace`;
      ctx.fillStyle = `rgba(140,30,10,${ta * 0.8})`;
      ctx.fillText("NTD ENDEMIC", cx, cy + R + 42);
    }
    if (globeIn > 0.3) {
      ctx.font = `${Math.round(W * 0.015)}px 'Share Tech Mono',monospace`;
      ctx.fillStyle = `rgba(80,15,10,${globeIn})`;
      ctx.textAlign = "left";
      ctx.fillText("THE NEGLECTED", 16, 22);
      ctx.textAlign = "right";
      ctx.fillText("NTD AWARENESS", W - 16, 22);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width,
      H = canvas.height;
    const TOTAL = 3600;
    const frame = (ts) => {
      if (!t0Ref.current) t0Ref.current = ts;
      const elapsed = ts - t0Ref.current;
      draw(ctx, W, H, elapsed);
      if (elapsed < TOTAL) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        onDone();
      }
    };
    rafRef.current = requestAnimationFrame(frame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [draw, onDone]);

  return (
    <canvas
      ref={canvasRef}
      width={520}
      height={520}
      style={{
        display: "block",
        maxWidth: "88vw",
        maxHeight: "75vh",
        width: "auto",
        height: "auto",
      }}
    />
  );
}

function CounterPhase({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 80);
    const t2 = setTimeout(() => setPhase(2), 500);
    const t3 = setTimeout(() => setPhase(3), 1300);
    const t4 = setTimeout(() => setPhase(4), 1900);
    const t5 = setTimeout(() => onDone(), 2700);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, [onDone]);
  useEffect(() => {
    if (phase !== 2) return;
    const target = 1700000000,
      steps = 36,
      dur = 650;
    let n = 0;
    const inc = target / steps;
    const t = setInterval(() => {
      n += inc;
      if (n >= target) {
        setCount(target);
        clearInterval(t);
      } else setCount(Math.floor(n));
    }, dur / steps);
    return () => clearInterval(t);
  }, [phase]);
  const fmt = (n) =>
    n >= 1e9
      ? (n / 1e9).toFixed(1) + "B"
      : n >= 1e6
      ? (n / 1e6).toFixed(0) + "M"
      : n.toLocaleString();
  return (
    <div style={{ textAlign: "center", padding: "0 24px" }}>
      <style>{`@keyframes lineGrow{from{width:0}to{width:80%}}@keyframes smashIn{from{opacity:0;transform:scale(1.35) translateY(-16px)}to{opacity:1;transform:scale(1) translateY(0)}}@keyframes fadeInCount{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {phase >= 1 && (
        <div
          style={{
            height: "1px",
            background: "#CC1100",
            animation: "lineGrow 0.5s ease-out forwards",
            width: 0,
            margin: "0 auto 48px",
          }}
        />
      )}
      {phase >= 2 && (
        <div style={{ animation: "fadeInCount 0.4s ease-out both" }}>
          <div
            style={{
              fontFamily: "'Anton',sans-serif",
              fontSize: "clamp(52px,16vw,150px)",
              letterSpacing: "-0.04em",
              color: "#CC1100",
              lineHeight: 1,
            }}
          >
            {fmt(count)}
          </div>
          <div
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "clamp(9px,1.8vw,13px)",
              letterSpacing: "0.2em",
              color: "#660000",
              marginTop: "10px",
            }}
          >
            PEOPLE CARRYING A NEGLECTED TROPICAL DISEASE
          </div>
        </div>
      )}
      {phase >= 3 && (
        <div
          style={{
            marginTop: "40px",
            fontFamily: "'Anton',sans-serif",
            fontSize: "clamp(38px,10vw,108px)",
            letterSpacing: "-0.02em",
            color: "#F0EBE3",
            animation: "smashIn 0.35s cubic-bezier(.23,1,.32,1) both",
            textTransform: "uppercase",
          }}
        >
          NEGLECTED.
        </div>
      )}
    </div>
  );
}

function OpeningAnimation({ onDone }) {
  const [stage, setStage] = useState("globe");
  const [fading, setFading] = useState(false);
  const advance = useCallback((next) => {
    setFading(true);
    setTimeout(() => {
      setFading(false);
      setStage(next);
    }, 350);
  }, []);
  const handleGlobeDone = useCallback(() => advance("counter"), [advance]);
  const handleCounterDone = useCallback(() => {
    setFading(true);
    setTimeout(onDone, 350);
  }, [onDone]);
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.35s ease-in-out",
      }}
    >
      {stage === "globe" && <GlobePhase onDone={handleGlobeDone} />}
      {stage === "counter" && <CounterPhase onDone={handleCounterDone} />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAKISTAN MAP DATA
   Sources:
   - Hotez PJ et al. (2018). PLOS NTDs. doi:10.1371/journal.pntd.0006751
   - PMC8039485: NTDs in Pakistan: A Story of Neglect
   - PMC10389540: NTDs in Pakistan: Challenges, Efforts & Recommendations 2023
   - PLOS NTDs (2020): NTDs urbanization — Karachi case study doi:10.1371/journal.pntd.0008791
═══════════════════════════════════════════════════════════ */

const MAP_NTDS = [
  {
    id: "dengue",
    name: "DENGUE",
    sym: "circle",
    col: "#FF3300",
    areas: "Karachi · Lahore · Peshawar · Rawalpindi · Swat",
    note: "1,000%+ increase since 1990s. Lahore 2011: 300+ deaths. Nationwide 2019: 47,120 cases.",
    src: "Hotez et al. PLOS NTDs 2018; PMC8039485",
    pts: [
      [191, 503],
      [400, 228],
      [295, 148],
      [354, 152],
      [308, 120],
    ],
  },
  {
    id: "leish",
    name: "LEISHMANIASIS",
    sym: "star",
    col: "#FF0055",
    areas: "Balochistan · KPK · Tribal Districts (Afghan border)",
    note: "50,000+ cutaneous cases 2015–2016. Endemic along Afghan border. Intensified by displacement.",
    src: "PMC8039485; PMC10389540",
    pts: [
      [172, 280],
      [200, 225],
      [235, 185],
      [165, 205],
    ],
  },
  {
    id: "sth",
    name: "SOIL-TRANSMITTED HELMINTHS",
    sym: "diamond",
    col: "#FFAA00",
    areas: "Nationwide — Swat 27% · Karachi 20% · Rural Punjab · Rural Sindh",
    note: "22M+ children require deworming. Swat district: 27% prevalence (70% of stool samples positive in one survey). Prevalence unchanged since 1990.",
    src: "Hotez et al. PLOS NTDs 2018 (GBD 2016 data)",
    pts: [
      [155, 355],
      [262, 440],
      [370, 330],
      [308, 120],
      [398, 288],
      [165, 195],
      [245, 165],
    ],
  },
  {
    id: "trachoma",
    name: "TRACHOMA",
    sym: "triangle",
    col: "#FFE000",
    areas: "Rural Sindh · Balochistan · KPK",
    note: "ITI/MOH azithromycin programme began 2016. 1M+ doses shipped 2016–2017. Surgical capacity limited in endemic districts.",
    src: "PMC10389540; Hotez et al. PLOS NTDs 2018",
    pts: [
      [262, 448],
      [135, 340],
      [230, 172],
    ],
  },
  {
    id: "rabies",
    name: "RABIES",
    sym: "xcross",
    col: "#FF0000",
    areas: "Karachi · Lahore · Peshawar · Islamabad",
    note: "150 dog bites per day in Karachi alone. 91 confirmed deaths 2009–2016. Cases at Indus Hospital tripled 2012–2017.",
    src: "PMC8039485",
    pts: [
      [191, 503],
      [400, 228],
      [295, 148],
      [354, 152],
    ],
  },
  {
    id: "leprosy",
    name: "LEPROSY",
    sym: "hexagon",
    col: "#FF7700",
    areas: "Nationwide — Karachi (MALC) · Rawalpindi (ALP) treatment centres",
    note: "Highest leprosy burden in WHO Eastern Mediterranean region. Cases fell 551 to 377 under Dr. Ruth Pfau (2005–2012).",
    src: "Hotez et al. PLOS NTDs 2018",
    pts: [
      [191, 503],
      [354, 152],
      [288, 295],
    ],
  },
  {
    id: "chik",
    name: "CHIKUNGUNYA",
    sym: "plus",
    col: "#DD3388",
    areas: "Karachi · Emerging urban centres",
    note: "30,000+ cases Karachi 2017. First documented large-scale Pakistan outbreak. No national surveillance programme exists.",
    src: "PMC8039485",
    pts: [
      [191, 503],
      [400, 228],
    ],
  },
  {
    id: "fil",
    name: "LYMPHATIC FILARIASIS",
    sym: "oval",
    col: "#FF4422",
    areas: "Sindh · Punjab low-lying areas",
    note: "Endemic in Sindh and Punjab. MDA with albendazole/ivermectin — coverage inconsistent. District mapping incomplete.",
    src: "Hotez et al. PLOS NTDs 2018",
    pts: [
      [260, 448],
      [352, 338],
    ],
  },
  {
    id: "scab",
    name: "SCABIES",
    sym: "square",
    col: "#FFCC44",
    areas: "KPK Refugee Camps · Sindh Flood Zones · Nationwide",
    note: "3M+ Afghan refugees in KPK and Balochistan in extreme crowding. Scabies documented after every major Sindh flood.",
    src: "PMC10389540",
    pts: [
      [212, 185],
      [265, 430],
      [148, 295],
      [398, 48],
    ],
  },
  {
    id: "echi",
    name: "CYSTIC ECHINOCOCCOSIS",
    sym: "pentagon",
    col: "#AA5522",
    areas: "Balochistan · KPK · Gilgit-Baltistan · Rural Punjab",
    note: "1,611 reported cases 1990–2018. Pastoral communities with dogs and livestock. No coordinated dog-deworming programme.",
    src: "PMC8039485",
    pts: [
      [172, 280],
      [252, 148],
      [398, 48],
      [340, 285],
    ],
  },
  {
    id: "snake",
    name: "SNAKEBITE ENVENOMATION",
    sym: "bolt",
    col: "#FF3366",
    areas: "Rural Sindh · Rural Punjab · Balochistan",
    note: "Agricultural labourers most at risk. No national data system. One Sindh district hospital: 300+ admissions in a single year.",
    src: "Hotez et al. PLOS NTDs 2018",
    pts: [
      [278, 445],
      [368, 318],
      [155, 375],
    ],
  },
];

// Province SVG paths — viewBox 0 0 480 560
// Coordinate transform: x=(lon-60.5)*28.24, y=(37.5-lat)*40
// Sources: standard geographic bounds, simplified for clarity
const MAP_PROVINCES = [
  {
    id: "balochistan",
    name: "BALOCHISTAN",
    lx: 110,
    ly: 345,
    d: "M 0,320 L 28,275 L 70,178 L 128,168 L 170,160 L 226,160 L 282,180 L 282,360 L 226,380 L 184,503 L 118,540 L 38,518 L 0,495 Z",
  },
  {
    id: "sindh",
    name: "SINDH",
    lx: 248,
    ly: 472,
    d: "M 226,380 L 282,360 L 297,360 L 310,520 L 278,558 L 198,558 L 184,503 Z",
  },
  {
    id: "punjab",
    name: "PUNJAB",
    lx: 362,
    ly: 272,
    d: "M 282,180 L 282,360 L 297,360 L 353,403 L 424,258 L 424,158 L 396,138 L 352,140 Z",
  },
  {
    id: "kpk",
    name: "KPK",
    lx: 262,
    ly: 128,
    d: "M 170,160 L 226,160 L 282,180 L 352,140 L 380,38 L 322,38 L 266,60 L 226,118 Z",
  },
  {
    id: "gb",
    name: "GB",
    lx: 402,
    ly: 28,
    d: "M 322,38 L 380,38 L 453,58 L 480,18 L 480,0 L 322,0 Z",
  },
  {
    id: "ajk",
    name: "AJK",
    lx: 410,
    ly: 105,
    d: "M 352,140 L 396,138 L 424,158 L 453,58 L 380,38 Z",
  },
];

const MAP_CITIES = [
  { name: "KARACHI", x: 191, y: 503, a: "end" },
  { name: "LAHORE", x: 400, y: 228, a: "start" },
  { name: "ISLAMABAD", x: 354, y: 152, a: "start" },
  { name: "PESHAWAR", x: 295, y: 148, a: "end" },
  { name: "QUETTA", x: 172, y: 280, a: "end" },
  { name: "MULTAN", x: 338, y: 295, a: "start" },
  { name: "HYDERABAD", x: 243, y: 462, a: "end" },
  { name: "SUKKUR", x: 262, y: 392, a: "end" },
  { name: "GWADAR", x: 55, y: 498, a: "start" },
  { name: "SWAT", x: 308, y: 120, a: "start" },
];

/* ═══════════════════════════════════════════════════════════
   GAME COMPONENTS
═══════════════════════════════════════════════════════════ */

const MAX_WRONG = 6;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function Virus({ wrongCount, dead }) {
  const infected = wrongCount / MAX_WRONG;
  const cx = 100,
    cy = 105,
    r = 36;
  const spikes = 8;
  const spikePositions = Array.from({ length: spikes }, (_, i) => {
    const angle = (i / spikes) * Math.PI * 2 - Math.PI / 2;
    const sr = r + 16 + (i % 3) * 4;
    return {
      angle,
      x1: cx + Math.cos(angle) * r,
      y1: cy + Math.sin(angle) * r,
      x2: cx + Math.cos(angle) * sr,
      y2: cy + Math.sin(angle) * sr,
      visible: i < Math.ceil((wrongCount / MAX_WRONG) * spikes),
    };
  });
  const spikeColor = dead
    ? "#330808"
    : `rgba(${180 + infected * 60},${20 - infected * 10},10,1)`;
  const tentacles = [
    { x: cx - 14, d: 0 },
    { x: cx + 2, d: 0.3 },
    { x: cx + 16, d: 0.6 },
  ];
  return (
    <svg
      width="200"
      height="185"
      viewBox="0 0 200 185"
      style={{ overflow: "visible" }}
    >
      <defs>
        <filter id="vglow">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="vbg" cx="40%" cy="35%">
          <stop
            offset="0%"
            stopColor={dead ? "#2a0808" : `hsl(${infected * 15},70%,22%)`}
          />
          <stop
            offset="100%"
            stopColor={dead ? "#0a0202" : `hsl(${infected * 10},80%,8%)`}
          />
        </radialGradient>
      </defs>
      <style>{`@keyframes vPulse{0%,100%{opacity:.4}50%{opacity:.9}}@keyframes vDrip{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:.9;transform:translateY(5px)}}`}</style>
      {wrongCount > 0 && !dead && (
        <circle
          cx={cx}
          cy={cy}
          r={r + 25 + wrongCount * 7}
          fill="none"
          stroke={`rgba(180,0,0,${0.04 + infected * 0.05})`}
          strokeWidth="10"
          style={{ animation: "vPulse 2s infinite" }}
        />
      )}
      {spikePositions.map(
        (s, i) =>
          s.visible && (
            <g key={i}>
              <line
                x1={s.x1}
                y1={s.y1}
                x2={s.x2}
                y2={s.y2}
                stroke={spikeColor}
                strokeWidth={dead ? "1.5" : "2.5"}
                strokeLinecap="round"
                filter={dead ? "none" : "url(#vglow)"}
              />
              <circle
                cx={s.x2}
                cy={s.y2}
                r={dead ? 2.5 : 4}
                fill={spikeColor}
              />
            </g>
          )
      )}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="url(#vbg)"
        stroke={dead ? "#330808" : spikeColor}
        strokeWidth={dead ? "1" : "1.5"}
        filter={dead ? "none" : "url(#vglow)"}
      />
      {wrongCount === 0 && (
        <>
          <circle cx={cx - 9} cy={cy - 5} r={3.5} fill="#CC3300" />
          <circle cx={cx + 9} cy={cy - 5} r={3.5} fill="#CC3300" />
          <line
            x1={cx - 7}
            y1={cy + 9}
            x2={cx + 7}
            y2={cy + 9}
            stroke="#CC3300"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      {wrongCount > 0 && wrongCount < MAX_WRONG && !dead && (
        <>
          <ellipse
            cx={cx - 10}
            cy={cy - 5}
            rx={4 + infected * 3}
            ry={3.5 + infected * 2}
            fill={`rgba(${200 + infected * 55},20,10,1)`}
            filter="url(#vglow)"
          />
          <ellipse
            cx={cx + 10}
            cy={cy - 5}
            rx={4 + infected * 3}
            ry={3.5 + infected * 2}
            fill={`rgba(${200 + infected * 55},20,10,1)`}
            filter="url(#vglow)"
          />
          <line
            x1={cx - 14}
            y1={cy - 12}
            x2={cx - 5}
            y2={cy - 9}
            stroke="#FF2200"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={cx + 5}
            y1={cy - 9}
            x2={cx + 14}
            y2={cy - 12}
            stroke="#FF2200"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - 11} ${cy + 8} Q ${cx} ${cy + 17 + infected * 5} ${
              cx + 11
            } ${cy + 8}`}
            fill="none"
            stroke="#FF2200"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
      {dead && (
        <>
          <line
            x1={cx - 13}
            y1={cy - 9}
            x2={cx - 5}
            y2={cy - 1}
            stroke="#440000"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={cx - 5}
            y1={cy - 9}
            x2={cx - 13}
            y2={cy - 1}
            stroke="#440000"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={cx + 5}
            y1={cy - 9}
            x2={cx + 13}
            y2={cy - 1}
            stroke="#440000"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={cx + 13}
            y1={cy - 9}
            x2={cx + 5}
            y2={cy - 1}
            stroke="#440000"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d={`M ${cx - 10} ${cy + 13} Q ${cx} ${cy + 7} ${cx + 10} ${
              cy + 13
            }`}
            fill="none"
            stroke="#440000"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      {wrongCount >= 3 &&
        !dead &&
        tentacles.map((t, i) => (
          <g key={i}>
            <path
              d={`M ${t.x} ${cy + r} Q ${t.x + 4} ${cy + r + 18} ${t.x - 2} ${
                cy + r + 26 + wrongCount * 4
              }`}
              fill="none"
              stroke="rgba(180,10,5,0.6)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ animation: `vDrip 1.8s ${t.d}s ease-in-out infinite` }}
            />
            <circle
              cx={t.x - 2}
              cy={cy + r + 26 + wrongCount * 4}
              r={3}
              fill="#CC1100"
              style={{ animation: `vDrip 1.8s ${t.d}s ease-in-out infinite` }}
            />
          </g>
        ))}
      <text
        x={cx}
        y={180}
        textAnchor="middle"
        fontFamily="'Share Tech Mono',monospace"
        fontSize="8.5"
        letterSpacing="1.2"
        fill={
          dead
            ? "#330808"
            : wrongCount === MAX_WRONG - 1
            ? "#FF2200"
            : "#661111"
        }
      >
        {dead
          ? "CONTAINED"
          : wrongCount === 0
          ? "DORMANT"
          : wrongCount < 3
          ? "ACTIVATING"
          : wrongCount < 5
          ? "SPREADING"
          : "CRITICAL"}
      </text>
    </svg>
  );
}

function NTDGame() {
  const [wordIdx, setWordIdx] = useState(0);
  const [guessed, setGuessed] = useState(new Set());
  const [gameState, setGameState] = useState("playing");
  const [showFact, setShowFact] = useState(false);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [shuffled] = useState(() =>
    [...GAME_WORDS].sort(() => Math.random() - 0.5)
  );

  const current = shuffled[wordIdx % shuffled.length];
  const word = current.word;
  const wrongGuesses = [...guessed].filter((l) => !word.includes(l));
  const wrongCount = wrongGuesses.length;
  const isWon = word.split("").every((l) => guessed.has(l));
  const isLost = wrongCount >= MAX_WRONG;

  useEffect(() => {
    if (isWon && gameState === "playing") {
      setGameState("won");
      setScore((s) => s + Math.max(10, 30 - wrongCount * 5));
      setTimeout(() => setShowFact(true), 400);
    }
    if (isLost && gameState === "playing") {
      setGameState("lost");
      setTimeout(() => setShowFact(true), 400);
    }
  }, [isWon, isLost, gameState, wrongCount]);

  const guess = useCallback(
    (letter) => {
      if (gameState !== "playing") return;
      setGuessed((prev) => new Set([...prev, letter]));
    },
    [gameState]
  );

  useEffect(() => {
    const handler = (e) => {
      const key = e.key.toUpperCase();
      if (ALPHABET.includes(key) && !guessed.has(key)) guess(key);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [guess, guessed]);

  const nextRound = () => {
    setWordIdx((i) => i + 1);
    setGuessed(new Set());
    setGameState("playing");
    setShowFact(false);
    setRound((r) => r + 1);
  };
  const restart = () => {
    setWordIdx(0);
    setGuessed(new Set());
    setGameState("playing");
    setShowFact(false);
    setScore(0);
    setRound(1);
  };

  const S = {
    label: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "9px",
      letterSpacing: "0.2em",
      color: "#CC4400",
      textTransform: "uppercase",
    },
    mono: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "11px",
      color: "#F0EBE3",
      letterSpacing: "0.08em",
    },
    dim: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "10px",
      color: "#885544",
      letterSpacing: "0.1em",
    },
    body: {
      fontFamily: "'Crimson Pro',serif",
      fontSize: "15px",
      color: "#D8C8B8",
      lineHeight: 1.8,
    },
  };

  const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

  return (
    <div>
      {/* Game header strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
          padding: "14px 20px",
          background: "#0a0202",
          border: "1px solid #1a0808",
        }}
      >
        <div style={{ ...S.label }}>CONTAIN THE VIRUS</div>
        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ ...S.dim, fontSize: "8px" }}>ROUND</div>
            <div style={{ ...S.mono, color: "#CC4400" }}>
              {round}/{shuffled.length}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ ...S.dim, fontSize: "8px" }}>SCORE</div>
            <div style={{ ...S.mono, color: "#FF5500" }}>{score}</div>
          </div>
        </div>
      </div>

      {/* Clue */}
      <div
        style={{
          marginBottom: "28px",
          padding: "18px 20px",
          background: "#0a0303",
          border: "1px solid #1a0808",
          borderLeft: "3px solid #661111",
        }}
      >
        <div style={{ ...S.label, marginBottom: "8px" }}>DISEASE CLUE</div>
        <p style={{ ...S.body }}>{current.clue}</p>
        <div style={{ ...S.dim, marginTop: "10px", fontSize: "9px" }}>
          ENDEMIC REGION: {current.region}
        </div>
      </div>

      {/* Layout: virus + word/keyboard */}
      <div
        className="game-layout"
        style={{
          display: "grid",
          gridTemplateColumns: "200px 1fr",
          gap: "32px",
          alignItems: "start",
        }}
      >
        {/* Virus column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div style={{ ...S.label, marginBottom: "2px" }}>
            INFECTION STATUS
          </div>
          <div
            style={{
              background: "#0a0202",
              border: "1px solid #1a0808",
              padding: "10px",
            }}
          >
            <Virus wrongCount={wrongCount} dead={gameState === "won"} />
          </div>
          <div
            style={{
              display: "flex",
              gap: "5px",
              flexWrap: "wrap",
              justifyContent: "center",
              marginTop: "4px",
            }}
          >
            {Array.from({ length: MAX_WRONG }, (_, i) => (
              <div
                key={i}
                style={{
                  width: "26px",
                  height: "5px",
                  background: i < wrongCount ? "#CC1100" : "#1a0808",
                  transition: "background 0.3s",
                }}
              />
            ))}
          </div>
          <div style={{ ...S.dim, fontSize: "9px" }}>
            {wrongCount}/{MAX_WRONG} WRONG
          </div>
        </div>

        {/* Word + keyboard column */}
        <div>
          {/* Word tiles */}
          <div style={{ marginBottom: "28px" }}>
            <div style={{ ...S.label, marginBottom: "14px" }}>
              IDENTIFY THE DISEASE
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginBottom: "14px",
              }}
            >
              {word.split("").map((letter, i) => {
                const revealed = guessed.has(letter) || gameState !== "playing";
                return (
                  <div
                    key={i}
                    style={{
                      width: letter === " " ? "20px" : "clamp(28px,7vw,40px)",
                      height: "clamp(36px,8vw,50px)",
                      borderBottom:
                        letter === " "
                          ? "none"
                          : `2px solid ${revealed ? "#CC1100" : "#2a0808"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Anton',sans-serif",
                      fontSize: "clamp(16px,4vw,24px)",
                      color: guessed.has(letter)
                        ? "#F0EBE3"
                        : gameState === "lost"
                        ? "#440808"
                        : "transparent",
                      transition: "all 0.2s",
                    }}
                  >
                    {letter === " " ? "" : revealed ? letter : ""}
                  </div>
                );
              })}
            </div>
            {wrongGuesses.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <span style={{ ...S.dim, fontSize: "9px" }}>WRONG:</span>
                {wrongGuesses.map((l) => (
                  <span
                    key={l}
                    style={{
                      ...S.mono,
                      color: "#661111",
                      fontSize: "12px",
                      textDecoration: "line-through",
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Keyboard */}
          {gameState === "playing" && (
            <div>
              <div style={{ ...S.label, marginBottom: "10px" }}>
                PRESS A KEY OR TAP
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "5px" }}
              >
                {ROWS.map((row, ri) => (
                  <div
                    key={ri}
                    style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}
                  >
                    {row.split("").map((l) => {
                      const used = guessed.has(l);
                      const correct = used && word.includes(l);
                      const wrong = used && !word.includes(l);
                      return (
                        <button
                          key={l}
                          onClick={() => !used && guess(l)}
                          disabled={used}
                          style={{
                            width: "clamp(26px,7.5vw,36px)",
                            height: "clamp(30px,8vw,36px)",
                            background: correct
                              ? "#1a3a0a"
                              : wrong
                              ? "#2a0505"
                              : used
                              ? "#0f0404"
                              : "transparent",
                            border: `1px solid ${
                              correct
                                ? "#44aa22"
                                : wrong
                                ? "#661111"
                                : used
                                ? "#220808"
                                : "#2a0808"
                            }`,
                            color: correct
                              ? "#88dd44"
                              : wrong
                              ? "#440808"
                              : used
                              ? "#330808"
                              : "#885544",
                            fontFamily: "'Share Tech Mono',monospace",
                            fontSize: "clamp(8px,2.5vw,11px)",
                            cursor: used ? "default" : "pointer",
                            transition: "all 0.2s",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {l}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Result */}
      {showFact && (
        <div
          style={{ marginTop: "28px", animation: "fadeUp 0.5s ease-out both" }}
        >
          <div
            style={{
              padding: "20px",
              background: gameState === "won" ? "#0a1a04" : "#1a0404",
              border: `1px solid ${
                gameState === "won" ? "#226611" : "#661111"
              }`,
              borderLeft: `3px solid ${
                gameState === "won" ? "#44aa22" : "#CC1100"
              }`,
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                ...S.label,
                color: gameState === "won" ? "#44aa22" : "#CC4400",
                marginBottom: "8px",
              }}
            >
              {gameState === "won"
                ? "/// CONTAINED — VIRUS NEUTRALISED"
                : `/// FAILED — THE DISEASE WAS ${word}`}
            </div>
            <p style={{ ...S.body, fontSize: "14px" }}>{current.fact}</p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {wordIdx < shuffled.length - 1 ? (
              <button
                onClick={nextRound}
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "11px",
                  letterSpacing: ".18em",
                  background: "#CC1100",
                  color: "#F0EBE3",
                  border: "none",
                  padding: "12px 24px",
                  cursor: "pointer",
                }}
              >
                NEXT DISEASE →
              </button>
            ) : (
              <button
                onClick={restart}
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "11px",
                  letterSpacing: ".18em",
                  background: "#CC1100",
                  color: "#F0EBE3",
                  border: "none",
                  padding: "12px 24px",
                  cursor: "pointer",
                }}
              >
                RESTART ↺
              </button>
            )}
            <button
              onClick={restart}
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "11px",
                letterSpacing: ".18em",
                background: "transparent",
                color: "#885544",
                border: "1px solid #330808",
                padding: "12px 24px",
                cursor: "pointer",
              }}
            >
              RESTART FROM ZERO
            </button>
          </div>
        </div>
      )}

      {gameState === "playing" && wrongCount === 0 && (
        <div
          style={{
            ...S.dim,
            fontSize: "9px",
            marginTop: "32px",
            borderTop: "1px solid #1a0808",
            paddingTop: "14px",
          }}
        >
          TYPE A LETTER OR TAP THE KEYBOARD · GUESS THE NTD NAME · 6 WRONG
          GUESSES BEFORE THE VIRUS SPREADS COMPLETELY
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAP COMPONENTS
═══════════════════════════════════════════════════════════ */

function MapSymbol({ sym, x, y, col, size = 7, opacity = 1, glow = false }) {
  const s = size,
    f = glow ? "url(#mapglow)" : "none",
    op = opacity;
  switch (sym) {
    case "circle":
      return <circle cx={x} cy={y} r={s} fill={col} opacity={op} filter={f} />;
    case "star": {
      const p = Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2,
          r2 = i % 2 === 0 ? s : s * 0.45;
        return `${x + Math.cos(a) * r2},${y + Math.sin(a) * r2}`;
      }).join(" ");
      return <polygon points={p} fill={col} opacity={op} filter={f} />;
    }
    case "diamond":
      return (
        <polygon
          points={`${x},${y - s} ${x + s * 0.8},${y} ${x},${y + s} ${
            x - s * 0.8
          },${y}`}
          fill={col}
          opacity={op}
          filter={f}
        />
      );
    case "triangle":
      return (
        <polygon
          points={`${x},${y - s} ${x + s * 0.9},${y + s * 0.75} ${
            x - s * 0.9
          },${y + s * 0.75}`}
          fill={col}
          opacity={op}
          filter={f}
        />
      );
    case "xcross": {
      const c = s * 0.35;
      return (
        <g opacity={op} filter={f}>
          <rect
            x={x - c}
            y={y - s}
            width={c * 2}
            height={s * 2}
            fill={col}
            transform={`rotate(45,${x},${y})`}
          />
          <rect
            x={x - c}
            y={y - s}
            width={c * 2}
            height={s * 2}
            fill={col}
            transform={`rotate(-45,${x},${y})`}
          />
        </g>
      );
    }
    case "hexagon": {
      const p2 = Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
        return `${x + Math.cos(a) * s},${y + Math.sin(a) * s}`;
      }).join(" ");
      return <polygon points={p2} fill={col} opacity={op} filter={f} />;
    }
    case "plus": {
      const pw = s * 0.32;
      return (
        <g opacity={op} filter={f}>
          <rect x={x - s} y={y - pw} width={s * 2} height={pw * 2} fill={col} />
          <rect x={x - pw} y={y - s} width={pw * 2} height={s * 2} fill={col} />
        </g>
      );
    }
    case "oval":
      return (
        <ellipse
          cx={x}
          cy={y}
          rx={s * 1.4}
          ry={s * 0.65}
          fill={col}
          opacity={op}
          filter={f}
        />
      );
    case "square":
      return (
        <rect
          x={x - s * 0.75}
          y={y - s * 0.75}
          width={s * 1.5}
          height={s * 1.5}
          fill={col}
          opacity={op}
          filter={f}
        />
      );
    case "pentagon": {
      const p3 = Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return `${x + Math.cos(a) * s},${y + Math.sin(a) * s}`;
      }).join(" ");
      return <polygon points={p3} fill={col} opacity={op} filter={f} />;
    }
    case "bolt":
      return (
        <polygon
          points={`${x - s * 0.25},${y - s} ${x + s * 0.55},${y - s * 0.05} ${
            x + s * 0.05
          },${y + s * 0.1} ${x + s * 0.3},${y + s}`}
          fill={col}
          opacity={op}
          filter={f}
        />
      );
    default:
      return <circle cx={x} cy={y} r={s} fill={col} opacity={op} filter={f} />;
  }
}

function PakistanNTDMap() {
  const [activeNTD, setActiveNTD] = useState(null);
  const [hoverProv, setHoverProv] = useState(null);
  const S = {
    label: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "9px",
      letterSpacing: "0.2em",
      color: "#CC4400",
      textTransform: "uppercase",
    },
    body: {
      fontFamily: "'Crimson Pro',serif",
      fontSize: "14px",
      color: "#D8C8B8",
      lineHeight: 1.75,
    },
    mono: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "11px",
      color: "#F0EBE3",
      letterSpacing: "0.08em",
    },
    dim: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "10px",
      color: "#885544",
      letterSpacing: "0.1em",
    },
    anton: (sz) => ({
      fontFamily: "'Anton',sans-serif",
      fontSize: sz,
      letterSpacing: "-0.02em",
      lineHeight: 0.92,
      color: "#F0EBE3",
    }),
  };
  return (
    <section
      className="r-section"
      style={{ padding: "100px 56px", borderBottom: "1px solid #1A0808" }}
    >
      <div style={{ ...S.label, marginBottom: "16px" }}>
        /// NTD DISTRIBUTION MAP
      </div>
      <h2 style={{ ...S.anton("clamp(40px,6vw,80px)"), marginBottom: "12px" }}>
        PAKISTAN.
      </h2>
      <p
        style={{
          ...S.body,
          fontStyle: "italic",
          color: "#885544",
          marginBottom: "40px",
          maxWidth: "680px",
        }}
      >
        Each symbol marks a region with documented NTD prevalence. Click any
        disease in the legend to highlight its distribution. All positions
        sourced from peer-reviewed literature listed below the map.
      </p>
      <div
        className="map-outer"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 300px",
          gap: "32px",
          alignItems: "start",
        }}
      >
        {/* SVG MAP */}
        <div
          style={{
            background: "#080101",
            border: "1px solid #1a0808",
            padding: "12px",
          }}
        >
          <svg
            viewBox="0 0 480 570"
            style={{ width: "100%", height: "auto", display: "block" }}
            aria-label="Pakistan NTD distribution map"
          >
            <defs>
              <filter id="mapglow">
                <feGaussianBlur stdDeviation="2.5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="480" height="570" fill="#060101" />
            {MAP_PROVINCES.map((p) => (
              <path
                key={p.id}
                d={p.d}
                fill={hoverProv === p.id ? "#1a0505" : "#0d0202"}
                stroke="#2a0808"
                strokeWidth="1"
                strokeLinejoin="round"
                onMouseEnter={() => setHoverProv(p.id)}
                onMouseLeave={() => setHoverProv(null)}
                style={{ cursor: "default", transition: "fill .2s" }}
              />
            ))}
            {MAP_PROVINCES.map((p) => (
              <text
                key={`l-${p.id}`}
                x={p.lx}
                y={p.ly}
                textAnchor="middle"
                fontFamily="'Share Tech Mono',monospace"
                fontSize={p.id === "gb" || p.id === "ajk" ? "5.5" : "7"}
                fill="#2a0808"
                letterSpacing="0.4"
                style={{ userSelect: "none", pointerEvents: "none" }}
              >
                {p.name}
              </text>
            ))}
            {MAP_NTDS.map((ntd) => {
              const isA = !activeNTD || activeNTD === ntd.id;
              const op = isA ? (activeNTD ? 1 : 0.65) : 0.1;
              const sz = activeNTD === ntd.id ? 9 : 7;
              return ntd.pts.map(([px, py], i) => (
                <MapSymbol
                  key={`${ntd.id}-${i}`}
                  sym={ntd.sym}
                  x={px}
                  y={py}
                  col={ntd.col}
                  size={sz}
                  opacity={op}
                  glow={activeNTD === ntd.id}
                />
              ));
            })}
            {MAP_CITIES.map((c) => (
              <g key={c.name}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={2.5}
                  fill="#3a1010"
                  stroke="#551818"
                  strokeWidth="0.5"
                />
                <text
                  x={c.a === "end" ? c.x - 5 : c.x + 5}
                  y={c.y + 1}
                  textAnchor={c.a}
                  fontFamily="'Share Tech Mono',monospace"
                  fontSize="5.5"
                  fill="#3a1010"
                  style={{ userSelect: "none", pointerEvents: "none" }}
                >
                  {c.name}
                </text>
              </g>
            ))}
            <text
              x="460"
              y="562"
              textAnchor="end"
              fontFamily="'Share Tech Mono',monospace"
              fontSize="5.5"
              fill="#1a0404"
            >
              SIMPLIFIED PROVINCE BOUNDARIES · MARKERS = DOCUMENTED
              ENDEMIC/OUTBREAK ZONES
            </text>
          </svg>
        </div>

        {/* LEGEND */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              ...S.label,
              marginBottom: "12px",
              paddingBottom: "8px",
              borderBottom: "1px solid #1a0808",
            }}
          >
            LEGEND — CLICK TO FILTER
          </div>
          {MAP_NTDS.map((ntd) => (
            <div
              key={ntd.id}
              onClick={() => setActiveNTD(activeNTD === ntd.id ? null : ntd.id)}
              style={{
                padding: "9px 10px",
                borderBottom: "1px solid #1a0808",
                cursor: "pointer",
                background: activeNTD === ntd.id ? "#120404" : "transparent",
                borderLeft:
                  activeNTD === ntd.id
                    ? `2px solid ${ntd.col}`
                    : "2px solid transparent",
                transition: "all .2s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  marginBottom: activeNTD === ntd.id ? "7px" : "0",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  style={{ flexShrink: 0, overflow: "visible" }}
                >
                  <MapSymbol
                    sym={ntd.sym}
                    x={8}
                    y={8}
                    col={ntd.col}
                    size={5.5}
                    opacity={activeNTD && activeNTD !== ntd.id ? 0.15 : 1}
                  />
                </svg>
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "8px",
                    letterSpacing: "0.1em",
                    color:
                      activeNTD && activeNTD !== ntd.id ? "#330808" : ntd.col,
                    transition: "color .2s",
                  }}
                >
                  {ntd.name}
                </span>
              </div>
              {activeNTD === ntd.id && (
                <div style={{ paddingLeft: "25px" }}>
                  <div
                    style={{ ...S.dim, fontSize: "8px", marginBottom: "4px" }}
                  >
                    {ntd.areas}
                  </div>
                  <p
                    style={{ ...S.body, fontSize: "11px", marginBottom: "5px" }}
                  >
                    {ntd.note}
                  </p>
                  <div
                    style={{
                      fontFamily: "'Share Tech Mono',monospace",
                      fontSize: "7px",
                      color: "#440000",
                      letterSpacing: "0.05em",
                    }}
                  >
                    SOURCE: {ntd.src}
                  </div>
                </div>
              )}
            </div>
          ))}
          {activeNTD && (
            <button
              onClick={() => setActiveNTD(null)}
              style={{
                marginTop: "10px",
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "9px",
                letterSpacing: ".15em",
                background: "transparent",
                color: "#885544",
                border: "1px solid #330808",
                padding: "8px",
                cursor: "pointer",
              }}
            >
              CLEAR FILTER
            </button>
          )}
        </div>
      </div>

      {/* Sources */}
      <div
        style={{
          marginTop: "36px",
          padding: "18px 0",
          borderTop: "1px solid #1a0808",
        }}
      >
        <div style={{ ...S.label, marginBottom: "8px" }}>MAP SOURCES</div>
        <div style={{ ...S.dim, fontSize: "8.5px", lineHeight: 2.2 }}>
          <div>
            Hotez PJ et al. (2018). Pakistan: A nation held back by NTDs.{" "}
            <em>PLOS Neglected Tropical Diseases.</em>{" "}
            doi:10.1371/journal.pntd.0006751 — STH by district, dengue,
            leishmaniasis, filariasis, snakebite, leprosy, echinococcosis
            distribution.
          </div>
          <div>
            PMC8039485: NTDs in Pakistan: A Story of Neglect — Chikungunya
            Karachi 2017, rabies, dengue, echinococcosis.
          </div>
          <div>
            PMC10389540: NTDs in Pakistan: Challenges, Efforts and
            Recommendations (2023) — Trachoma districts, leprosy centres,
            refugee camp burden.
          </div>
          <div>
            PLOS NTDs (2020): NTDs in the age of urbanization — Karachi case
            study. doi:10.1371/journal.pntd.0008791 — Urban NTD distribution,
            Karachi-specific burden.
          </div>
          <div>
            Markers represent documented endemic or outbreak regions.
            Province-level data is placed at the known high-burden districts
            within that province. Map boundaries are simplified approximations.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SHARED HELPERS
═══════════════════════════════════════════════════════════ */

function GlitchText({ text, size, color = "#F0EBE3" }) {
  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        color,
        fontFamily: "'Anton',sans-serif",
        fontSize: size,
        letterSpacing: "-0.02em",
        lineHeight: 0.9,
      }}
    >
      <style>{`@keyframes g1{0%,92%,100%{clip-path:inset(100% 0 0 0);transform:translate(0)}93%{clip-path:inset(20% 0 50% 0);transform:translate(-5px,2px)}95%{clip-path:inset(60% 0 10% 0);transform:translate(5px,-2px)}97%{clip-path:inset(0 0 80% 0);transform:translate(-2px,0)}}@keyframes g2{0%,89%,100%{clip-path:inset(100% 0 0 0);transform:translate(0)}90%{clip-path:inset(10% 0 70% 0);transform:translate(7px,1px);color:#00ddff}92%{clip-path:inset(65% 0 5% 0);transform:translate(-7px,-1px);color:#ff0044}94%{clip-path:inset(35% 0 40% 0);transform:translate(3px,2px)}}`}</style>
      {text}
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          color: "#FF2200",
          animation: "g1 9s infinite",
          pointerEvents: "none",
        }}
      >
        {text}
      </span>
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          animation: "g2 9s .5s infinite",
          pointerEvents: "none",
        }}
      >
        {text}
      </span>
    </span>
  );
}

function Ticker() {
  const items =
    "1.7 BILLION PEOPLE · LESS THAN 1% OF GLOBAL R&D · 20+ DISEASES · 149 COUNTRIES · ZERO FRONT PAGES · DENGUE GRADE 3 EMERGENCY 2024 · ODA FOR NTDS FELL 41% IN 5 YEARS · 150 DOG BITES PER DAY IN KARACHI · 22 MILLION CHILDREN NEED DEWORMING IN PAKISTAN · THIS SIGNAL HAS BEEN RUNNING FOR YEARS · ";
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 300,
        background: "#AA0000",
        borderTop: "1px solid #FF2200",
        overflow: "hidden",
        height: "30px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <style>{`@keyframes tick{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
      <div
        style={{
          whiteSpace: "nowrap",
          animation: "tick 55s linear infinite",
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "10px",
          letterSpacing: "0.12em",
          color: "#FFD0C0",
        }}
      >
        {items.repeat(8)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN SITE
═══════════════════════════════════════════════════════════ */

export default function NTDSite() {
  const [showAnim, setShowAnim] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [activeTab, setActiveTab] = useState({});
  const [expandedInt, setExpandedInt] = useState(null);
  const [visRows, setVisRows] = useState([]);
  const tableRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting)
          DISEASES.forEach((_, i) =>
            setTimeout(
              () => setVisRows((r) => [...new Set([...r, i])]),
              i * 100
            )
          );
      },
      { threshold: 0.05 }
    );
    if (tableRef.current) obs.observe(tableRef.current);
    return () => obs.disconnect();
  }, []);

  const getTab = (i) => activeTab[i] || "history";
  const setTab = (i, tab) => setActiveTab((p) => ({ ...p, [i]: tab }));

  const S = {
    label: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "9px",
      letterSpacing: "0.2em",
      color: "#CC4400",
      textTransform: "uppercase",
    },
    body: {
      fontFamily: "'Crimson Pro',serif",
      fontSize: "16px",
      color: "#D8C8B8",
      lineHeight: 1.85,
    },
    mono: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "11px",
      color: "#F0EBE3",
      letterSpacing: "0.08em",
    },
    dim: {
      fontFamily: "'Share Tech Mono',monospace",
      fontSize: "10px",
      color: "#885544",
      letterSpacing: "0.1em",
    },
    anton: (size) => ({
      fontFamily: "'Anton',sans-serif",
      fontSize: size,
      letterSpacing: "-0.02em",
      lineHeight: 0.92,
      color: "#F0EBE3",
    }),
    section: { padding: "100px 56px", borderBottom: "1px solid #1A0808" },
  };

  const tabBody = (d, i) =>
    ({ history: d.history, global: d.global, pakistan: d.pakistan }[
      getTab(i)
    ] || "");

  return (
    <div
      style={{
        background: "#060202",
        color: "#F0EBE3",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Share+Tech+Mono&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        ::selection{background:#CC1100;color:#F0EBE3}
        ::-webkit-scrollbar{width:2px}::-webkit-scrollbar-track{background:#060202}::-webkit-scrollbar-thumb{background:#CC1100}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scanDown{0%{top:-5%}100%{top:105%}}
        .drow{border-bottom:1px solid #1A0808;transition:background .25s,border-color .25s;cursor:pointer}
        .drow:hover{background:#0F0303;border-color:#660000}
        .drow.open{background:#0F0303;border-color:#CC1100}
        .au{animation:fadeUp .7s cubic-bezier(.23,1,.32,1) both}
        .dtab{background:transparent;border:none;cursor:pointer;padding:8px 14px;font-family:'Share Tech Mono',monospace;font-size:9px;letter-spacing:.15em;transition:all .2s}
        .dtab.active{background:#CC1100;color:#F0EBE3}
        .dtab:not(.active){color:#885544;border-bottom:1px solid #1A0808}
        .dtab:not(.active):hover{color:#F0EBE3}

        /* ── GLOBAL MOBILE ── */
        @media(max-width:768px){
          .r-nav{padding:10px 18px !important}
          .r-hero{padding:90px 18px 60px !important}
          .r-section{padding:64px 18px 56px !important}
          .r-stat-grid{grid-template-columns:1fr 1fr !important}
          .r-pk-row{grid-template-columns:1fr !important;gap:32px !important}
          .r-disease-hdr,.r-drow-grid{grid-template-columns:44px 1fr !important}
          .r-hide{display:none !important}
          .r-exp-inner{grid-template-columns:1fr !important;padding:20px 16px !important}
          .r-tabs{padding-left:16px !important}
          .r-int-row{grid-template-columns:1fr !important;gap:6px !important;padding:16px 18px !important}
          .r-int-exp{grid-template-columns:1fr !important;padding:20px 18px !important}
          .r-about{grid-template-columns:1fr !important;gap:40px !important}
          .r-respond{padding:64px 18px 120px !important}
          .r-cta{flex-direction:column !important;align-items:stretch !important}
          .r-footer{flex-direction:column !important;gap:6px !important;padding:16px 18px 52px !important}

          /* Game mobile */
          .game-layout{grid-template-columns:1fr !important;gap:24px !important}
          .game-virus-col{flex-direction:row !important;align-items:center !important;gap:16px !important;justify-content:flex-start !important}
          /* Map mobile */
          .map-outer{grid-template-columns:1fr !important}
        }
        @media(max-width:480px){
          .r-stat-grid{grid-template-columns:1fr !important}
        }
      `}</style>

      {showAnim && <OpeningAnimation onDone={() => setShowAnim(false)} />}

      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 400,
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.06) 3px,rgba(0,0,0,0.06) 4px)",
        }}
      />
      <Ticker />
      <div
        aria-hidden
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg,transparent,rgba(204,17,0,.5),transparent)",
          animation: "scanDown 5s linear infinite",
          zIndex: 200,
          pointerEvents: "none",
        }}
      />

      {/* ── NAV ── */}
      <nav
        className="r-nav"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 56px",
          background: "rgba(6,2,2,.96)",
          borderBottom: "1px solid #1A0808",
          backdropFilter: "blur(6px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#CC1100",
              display: "inline-block",
            }}
          />
          <span style={{ ...S.mono, fontSize: "11px" }}>LIVE</span>
        </div>
        <span style={{ ...S.anton("14px"), letterSpacing: ".1em" }}>
          THE NEGLECTED
        </span>
        <span style={{ ...S.dim, fontSize: "9px" }}>
          NTD AWARENESS · KARACHI
        </span>
      </nav>

      {/* ── HERO ── */}
      <section
        className="r-hero"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "100px 56px 80px",
          borderBottom: "1px solid #1A0808",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "45%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            ...S.anton("26vw"),
            color: "#0E0303",
            whiteSpace: "nowrap",
            userSelect: "none",
            zIndex: 0,
          }}
        >
          NTDS
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ ...S.label, marginBottom: "28px" }} className="au">
            /// GLOBAL HEALTH CRISIS · AWARENESS INITIATIVE
          </div>
          <h1
            style={{ ...S.anton("clamp(72px,13vw,196px)"), color: "#F0EBE3" }}
            className="au"
          >
            DISEASES
          </h1>
          <h1
            style={{ ...S.anton("clamp(72px,13vw,196px)"), color: "#CC1100" }}
            className="au"
          >
            <GlitchText
              text="EATING"
              size="clamp(72px,13vw,196px)"
              color="#CC1100"
            />
          </h1>
          <h1
            style={{
              ...S.anton("clamp(72px,13vw,196px)"),
              marginBottom: "56px",
              color: "#F0EBE3",
            }}
            className="au"
          >
            BILLIONS.
          </h1>
          <div
            className="r-stat-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "0",
              borderTop: "1px solid #1A0808",
              borderLeft: "1px solid #1A0808",
              marginBottom: "48px",
            }}
          >
            {[
              ["1.7B+", "People carry at least one NTD"],
              ["120,000", "NTD deaths annually"],
              ["<1%", "Of global health R&D targets NTDs"],
              ["−41%", "ODA for NTDs from 2018 to 2023"],
            ].map(([n, l]) => (
              <div
                key={l}
                style={{
                  padding: "28px 24px",
                  borderRight: "1px solid #1A0808",
                  borderBottom: "1px solid #1A0808",
                }}
              >
                <div
                  style={{
                    ...S.anton("clamp(28px,3.5vw,52px)"),
                    color: "#CC1100",
                    marginBottom: "10px",
                  }}
                >
                  {n}
                </div>
                <div style={{ ...S.dim, fontSize: "9px", lineHeight: 1.5 }}>
                  {l.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
          <p
            style={{
              ...S.body,
              maxWidth: "680px",
              fontSize: "18px",
              fontStyle: "italic",
            }}
          >
            Neglected Tropical Diseases affect more people than HIV and malaria
            combined. They receive a fraction of the research funding. They are
            entirely treatable. They persist because the people who carry them
            cannot advocate for themselves in the rooms where healthcare budgets
            are decided.
          </p>
        </div>
      </section>

      {/* ── PAKISTAN ── */}
      <section
        className="r-section"
        style={{ ...S.section, position: "relative", overflow: "hidden" }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            right: "-40px",
            top: "50%",
            transform: "translateY(-50%)",
            ...S.anton("22vw"),
            color: "#0C0303",
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          PAK
        </div>
        <div style={{ ...S.label, marginBottom: "32px" }}>/// PAKISTAN</div>
        <h2
          style={{
            ...S.anton("clamp(52px,9vw,130px)"),
            marginBottom: "48px",
            maxWidth: "800px",
          }}
        >
          PAKISTAN RANKS TOP 10
          <br />
          FOR 8 OUT OF 18 NTDS.
          <br />
          <span style={{ color: "#CC1100" }}>WE BARELY MENTION IT.</span>
        </h2>
        <div
          className="r-pk-row"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            maxWidth: "1100px",
          }}
        >
          <div>
            <p style={{ ...S.body, marginBottom: "28px" }}>
              Pakistan contributes significantly to the global burden of
              leishmaniasis, leprosy, trachoma and soil-transmitted helminths.
              60% of Pakistan's population lives in rural areas where NTDs are
              most prevalent. 46% of Pakistanis live below the poverty line, the
              same condition that drives NTD transmission.
            </p>
            <p style={{ ...S.body }}>
              Despite decades of interventions the prevalence of Pakistan's most
              common NTDs has not significantly changed in 25 years. The
              diseases filling emergency rooms in the 1990s still fill them now.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: "1px solid #1A0808",
            }}
          >
            {[
              ["DENGUE", "1,000%+ increase in incidence since the 1990s"],
              ["RABIES", "150 dog bites per day in Karachi alone"],
              ["CHIKUNGUNYA", "30,000+ cases in Karachi in 2017"],
              ["SOIL HELMINTHS", "22M+ children require deworming"],
              ["LEISHMANIASIS", "Top 10 global burden country"],
              ["LEPROSY", "Highest burden in WHO Eastern Mediterranean region"],
              [
                "ECHINOCOCCOSIS",
                "1,611 reported cases 1990–2018; true figure higher",
              ],
              [
                "SNAKEBITE",
                "Thousands of deaths annually; no national data system",
              ],
            ].map(([d, f]) => (
              <div
                key={d}
                style={{ display: "flex", borderBottom: "1px solid #1A0808" }}
              >
                <span
                  style={{
                    ...S.mono,
                    color: "#CC4400",
                    padding: "12px 16px",
                    minWidth: "160px",
                    borderRight: "1px solid #1A0808",
                    fontSize: "10px",
                  }}
                >
                  {d}
                </span>
                <span
                  style={{
                    ...S.dim,
                    padding: "12px 16px",
                    fontSize: "10px",
                    lineHeight: 1.5,
                  }}
                >
                  {f}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISEASE LOG ── */}
      <section className="r-section" style={{ ...S.section }} ref={tableRef}>
        <div style={{ ...S.label, marginBottom: "16px" }}>
          /// DISEASE FILES
        </div>
        <h2 style={{ ...S.anton("clamp(40px,6vw,80px)"), marginBottom: "8px" }}>
          ACTIVE CASES
        </h2>
        <p
          style={{
            ...S.body,
            fontSize: "14px",
            fontStyle: "italic",
            color: "#885544",
            marginBottom: "48px",
          }}
        >
          Click any entry. Three sections per file: medical history, global
          context and Pakistan.
        </p>
        <div
          className="r-disease-hdr"
          style={{
            display: "grid",
            gridTemplateColumns: "56px 1fr 180px 120px",
            padding: "10px 20px",
            borderTop: "1px solid #660000",
            borderBottom: "1px solid #660000",
            ...S.dim,
            fontSize: "9px",
          }}
        >
          <span>ID</span>
          <span>DISEASE</span>
          <span className="r-hide">GLOBAL DEATHS/YR</span>
          <span className="r-hide">STATUS</span>
        </div>
        {DISEASES.map((d, i) => (
          <div key={d.id}>
            <div
              className={`drow r-drow-grid ${expanded === i ? "open" : ""}`}
              style={{
                display: visRows.includes(i) ? "grid" : "none",
                gridTemplateColumns: "56px 1fr 180px 120px",
                padding: "22px 20px",
                animation: visRows.includes(i)
                  ? `fadeUp .6s ${i * 0.08}s both`
                  : "none",
              }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <span style={{ ...S.dim, alignSelf: "center" }}>{d.id}</span>
              <span
                style={{
                  ...S.anton("clamp(18px,2.2vw,30px)"),
                  color: "#F0EBE3",
                  alignSelf: "center",
                }}
              >
                {d.name}
              </span>
              <span
                className="r-hide"
                style={{
                  ...S.mono,
                  color: d.color,
                  alignSelf: "center",
                  fontSize: "12px",
                }}
              >
                {d.globalAnnualDeaths}
              </span>
              <span className="r-hide" style={{ alignSelf: "center" }}>
                <span
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "8px",
                    letterSpacing: ".1em",
                    background: "#1A0808",
                    border: `1px solid ${d.color}55`,
                    color: d.color,
                    padding: "3px 8px",
                  }}
                >
                  {d.verdict}
                </span>
              </span>
            </div>
            {expanded === i && (
              <div
                style={{
                  background: "#0A0303",
                  borderBottom: "1px solid #1A0808",
                }}
              >
                <div
                  className="r-tabs"
                  style={{
                    display: "flex",
                    borderBottom: "1px solid #1A0808",
                    paddingLeft: "76px",
                  }}
                >
                  {[
                    ["history", "MEDICAL HISTORY"],
                    ["global", "GLOBAL"],
                    ["pakistan", "PAKISTAN"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      className={`dtab ${getTab(i) === key ? "active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTab(i, key);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div
                  className="r-exp-inner"
                  style={{
                    padding: "28px 28px 28px 76px",
                    display: "grid",
                    gridTemplateColumns: "1fr 280px",
                    gap: "40px",
                  }}
                >
                  <div>
                    {tabBody(d, i)
                      .split("\n\n")
                      .map((p, pi) => (
                        <p
                          key={pi}
                          style={{
                            ...S.body,
                            fontSize: "14px",
                            marginBottom: "16px",
                          }}
                        >
                          {p}
                        </p>
                      ))}
                  </div>
                  <div
                    style={{
                      borderLeft: "1px solid #1A0808",
                      paddingLeft: "24px",
                    }}
                  >
                    <div style={{ ...S.label, marginBottom: "6px" }}>
                      Global Deaths/yr
                    </div>
                    <div
                      style={{
                        ...S.mono,
                        color: d.color,
                        fontSize: "15px",
                        marginBottom: "18px",
                      }}
                    >
                      {d.globalAnnualDeaths}
                    </div>
                    <div style={{ ...S.label, marginBottom: "6px" }}>
                      Infected / At Risk
                    </div>
                    <div
                      style={{
                        ...S.mono,
                        fontSize: "11px",
                        marginBottom: "18px",
                      }}
                    >
                      {d.globalInfected}
                    </div>
                    <div style={{ ...S.label, marginBottom: "6px" }}>
                      Transmission
                    </div>
                    <div
                      style={{
                        ...S.mono,
                        fontSize: "11px",
                        marginBottom: "18px",
                      }}
                    >
                      {d.transmission}
                    </div>
                    <div style={{ ...S.label, marginBottom: "6px" }}>
                      Pakistan Deaths
                    </div>
                    <div
                      style={{ ...S.dim, fontSize: "10px", lineHeight: 1.6 }}
                    >
                      {d.pakistanDeaths}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <div
          style={{
            ...S.dim,
            padding: "12px 20px",
            borderTop: "1px solid #1A0808",
            fontSize: "9px",
          }}
        >
          SHOWING 11 NTDs PREVALENT IN PAKISTAN · CLICK ANY ROW · SELECT HISTORY
          / GLOBAL / PAKISTAN TAB
        </div>
      </section>

      {/* ── INTERVENTIONS ── */}
      <section className="r-section" style={{ ...S.section }}>
        <div style={{ ...S.label, marginBottom: "16px" }}>/// RESPONSE LOG</div>
        <h2
          style={{ ...S.anton("clamp(40px,6vw,80px)"), marginBottom: "12px" }}
        >
          WHAT IS BEING DONE.
        </h2>
        <p
          style={{
            ...S.body,
            fontSize: "14px",
            fontStyle: "italic",
            color: "#885544",
            marginBottom: "48px",
          }}
        >
          Pakistan government actions and WHO interventions. Click any entry for
          the factual summary and my assessment of why I have labelled it the
          way I have.
        </p>
        {INTERVENTIONS.map((int, i) => (
          <div key={i}>
            <div
              className="drow r-int-row"
              style={{
                padding: "24px 20px",
                display: "grid",
                gridTemplateColumns: "200px 1fr 140px",
                gap: "24px",
                cursor: "pointer",
              }}
              onClick={() => setExpandedInt(expandedInt === i ? null : i)}
            >
              <span
                style={{
                  ...S.mono,
                  color: "#CC4400",
                  fontSize: "10px",
                  alignSelf: "center",
                }}
              >
                {int.actor}
              </span>
              <span
                style={{ ...S.mono, fontSize: "12px", alignSelf: "center" }}
              >
                {int.action}
              </span>
              <span
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "9px",
                  letterSpacing: ".1em",
                  color:
                    int.verdict === "PROMISING"
                      ? "#88AA44"
                      : int.verdict === "FRAGILE"
                      ? "#886644"
                      : "#CC4400",
                  border: "1px solid currentColor",
                  padding: "4px 8px",
                  alignSelf: "center",
                  display: "inline-block",
                }}
              >
                {int.verdict}
              </span>
            </div>
            {expandedInt === i && (
              <div
                className="r-int-exp"
                style={{
                  background: "#0A0303",
                  borderBottom: "1px solid #1A0808",
                  padding: "24px 20px 24px 224px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "40px",
                }}
              >
                <div>
                  <div style={{ ...S.label, marginBottom: "8px" }}>
                    What Is Being Done
                  </div>
                  <p style={{ ...S.body, fontSize: "14px" }}>{int.detail}</p>
                </div>
                <div>
                  <div style={{ ...S.label, marginBottom: "8px" }}>
                    My Assessment
                  </div>
                  {int.opinion.split("\n\n").map((p, pi) => (
                    <p
                      key={pi}
                      style={{
                        ...S.body,
                        fontSize: "14px",
                        marginBottom: "14px",
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        <div
          style={{
            marginTop: "48px",
            padding: "32px",
            borderLeft: "3px solid #CC1100",
            background: "#0D0303",
          }}
        >
          <p
            style={{
              fontFamily: "'Crimson Pro',serif",
              fontSize: "20px",
              fontStyle: "italic",
              color: "#D8C8B8",
              lineHeight: 1.7,
            }}
          >
            Despite 25 years of effort the prevalence of Pakistan's most common
            NTDs has not significantly changed. The interventions exist. The
            infrastructure to sustain them does not.
          </p>
        </div>
      </section>

      {/* ── MAP ── */}
      <PakistanNTDMap />

      {/* ── GAME SECTION ── */}
      <section className="r-section" style={{ ...S.section }}>
        <div style={{ ...S.label, marginBottom: "16px" }}>/// INTERACTIVE</div>
        <h2
          style={{ ...S.anton("clamp(40px,6vw,80px)"), marginBottom: "12px" }}
        >
          CONTAIN THE VIRUS.
        </h2>
        <p
          style={{
            ...S.body,
            fontSize: "14px",
            fontStyle: "italic",
            color: "#885544",
            marginBottom: "40px",
          }}
        >
          Guess the NTD name letter by letter. Every wrong guess lets the virus
          spread further. Contain it before 6 wrong guesses. Each round teaches
          you something real.
        </p>
        <NTDGame />
        <div
          style={{
            marginTop: "48px",
            padding: "20px 0",
            borderTop: "1px solid #1a0808",
          }}
        >
          <div style={{ ...S.label, marginBottom: "10px" }}>
            GAME DATA SOURCES
          </div>
          <div style={{ ...S.dim, fontSize: "9px", lineHeight: 2 }}>
            WHO Global Report on NTDs 2024 and 2025 · PLOS NTDs: Pakistan: A
            Nation Held Back by NTDs (Hotez et al., 2018) · PMC: NTDs in
            Pakistan: Challenges, Efforts and Recommendations (2023) · PMC: NTDs
            in Pakistan: A Story of Neglect · WHO Control of NTDs overview · All
            disease prevalence, death and incidence figures sourced from
            peer-reviewed literature and WHO programme data.
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        className="r-section r-about"
        style={{
          ...S.section,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
        }}
      >
        <div>
          <div style={{ ...S.label, marginBottom: "24px" }}>
            /// SIGNAL ORIGIN
          </div>
          <h2
            style={{
              ...S.anton("clamp(40px,5vw,64px)"),
              marginBottom: "40px",
              lineHeight: 1,
            }}
          >
            WHY THIS
            <br />
            WEBSITE
            <br />
            <span style={{ color: "#CC1100" }}>EXISTS.</span>
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: "1px solid #1A0808",
            }}
          >
            {[
              ["MADE BY", "UMM-E-AIMAN KHURRAM"],
              ["LOCATION", "KARACHI, PAKISTAN"],
              ["CONTACT", "khurramsultan289806@gmail.com"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{ display: "flex", borderBottom: "1px solid #1A0808" }}
              >
                <span
                  style={{
                    ...S.dim,
                    fontSize: "9px",
                    padding: "14px 16px",
                    minWidth: "100px",
                    borderRight: "1px solid #1A0808",
                  }}
                >
                  {k}
                </span>
                <span
                  style={{
                    ...S.mono,
                    fontSize: "11px",
                    padding: "14px 16px",
                    wordBreak: "break-all",
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "28px",
          }}
        >
          <p style={{ ...S.body, fontSize: "18px", fontStyle: "italic" }}>
            I am an 18 year old Pakistani citizen who grew up in Karachi
            watching dengue outbreaks flood the news every monsoon and vanish
            from it by December, as if the disease takes the same holiday the
            government does.
          </p>
          <p style={{ ...S.body }}>
            I made this website because neglected tropical diseases are among
            the largest causes of preventable suffering in Pakistan and across
            the global south, and they receive almost no sustained public
            attention. Not in newspapers, not in policy discussions and not in
            the conversations happening in cities like this one where the
            diseases are actively circulating.
          </p>
          <p style={{ ...S.body }}>
            The goal here is to make the information available in one place in a
            form that is honest about what these diseases are, what they do to
            people and what is and is not being done about them.
          </p>
        </div>
      </section>

      {/* ── RESPOND ── */}
      <section
        className="r-respond"
        style={{
          padding: "120px 56px 160px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid #1A0808",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            ...S.anton("28vw"),
            color: "#0C0303",
            userSelect: "none",
          }}
        >
          SOS
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ ...S.label, marginBottom: "36px" }}>
            /// END OF LOG · AWAITING RESPONSE
          </div>
          <h2
            style={{
              ...S.anton("clamp(56px,10vw,144px)"),
              marginBottom: "48px",
            }}
          >
            <GlitchText text="RESPOND." size="clamp(56px,10vw,144px)" />
          </h2>
          <p
            style={{
              ...S.body,
              fontSize: "19px",
              fontStyle: "italic",
              maxWidth: "560px",
              margin: "0 auto 56px",
            }}
          >
            This is not a problem that needs more awareness articles. It needs
            funding, political will and the basic decision that poor people's
            diseases are worth solving. Start somewhere.
          </p>
          <div
            className="r-cta"
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="https://dndi.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                window.open("https://dndi.org/donate/", "_blank");
              }}
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "11px",
                letterSpacing: ".18em",
                background: "#CC1100",
                color: "#F0EBE3",
                border: "1px solid #CC1100",
                padding: "14px 28px",
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              DONATE — DNDi
            </a>
            <a
              href="https://www.msf.org/donate"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                window.open("https://www.msf.org/donate", "_blank");
              }}
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "11px",
                letterSpacing: ".18em",
                background: "#CC1100",
                color: "#F0EBE3",
                border: "1px solid #CC1100",
                padding: "14px 28px",
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              DONATE — MSF
            </a>
            <button
              onClick={() => {
                const url = window.location.href;
                const text =
                  "1.7 billion people carry a neglected tropical disease. This website covers NTDs in Pakistan in detail.";
                if (navigator.share) {
                  navigator
                    .share({
                      title: "The Neglected — NTD Awareness",
                      text,
                      url,
                    })
                    .catch(() => {});
                } else {
                  try {
                    navigator.clipboard
                      .writeText(url)
                      .then(() =>
                        alert("Link copied! Paste it anywhere to share.")
                      )
                      .catch(() => alert("Share this page: " + url));
                  } catch (e) {
                    alert("Share this page: " + url);
                  }
                }
              }}
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "11px",
                letterSpacing: ".18em",
                background: "transparent",
                color: "#885544",
                border: "1px solid #330808",
                padding: "14px 28px",
                cursor: "pointer",
              }}
            >
              SHARE THIS PAGE
            </button>
          </div>
          <div
            style={{
              marginTop: "20px",
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "8px",
              letterSpacing: "0.12em",
              color: "#330808",
            }}
          >
            DNDI.ORG/DONATE · MSF.ORG/DONATE — LINKS OPEN IN NEW TAB WHEN
            DEPLOYED
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <div
        className="r-footer"
        style={{
          padding: "20px 56px 52px",
          display: "flex",
          justifyContent: "space-between",
          ...S.dim,
          fontSize: "9px",
        }}
      >
        <span>
          THE NEGLECTED · UMM-E-AIMAN KHURRAM · KARACHI ·
          khurramsultan289806@gmail.com
        </span>
        <span>NTD AWARENESS INITIATIVE · BROADCAST ACTIVE</span>
      </div>
    </div>
  );
}
