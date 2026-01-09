import { motion } from "framer-motion";
import { useState } from "react";
import { GraduationCap, BookOpen, Award, Mail, Linkedin, Globe, ChevronRight, FileText, BarChart3, Database, Code, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import profileImage from "@assets/AUK-Faculty-KFAS-Grant-Policymaking-Landscape_2_Nero_AI_Image__1767984468744.png";

const publications = {
  "2025": [
    {
      authors: "Zulfiqar, S., Alqatan, A., Alsaber, A., Al-Sabah, M., Alshammari, T., & El-Halaby, S.",
      title: "Islamic and conventional banks' governance in the GCC region: A comparative analysis of risk-based financial performance",
      journal: "Journal of Governance and Regulation",
      volume: "14(2)",
      pages: "254–264",
      doi: "10.22495/jgrv14i2siart4"
    },
    {
      authors: "Al-Shamali, S., Al-Shamali, A., AlSaber, A., Haffar, M., Alkandari, A., Alkashti, F., & Aljuwaisri, A.",
      title: "Understanding mobile payment platform adoption: The mediating role of perceived security and trust in Kuwaiti market",
      journal: "International Journal of Customer Relationship Marketing and Management",
      volume: "16(1)",
      doi: "10.4018/IJCRMM.381088"
    },
    {
      authors: "Alsabah, M., Alsaber, A., Alreshaid, F., Moharrak, M., Boresli, N., & Al-Kandari, A.",
      title: "Exploring the convergence of technology acceptance and financial literacy: A study on sustainable credit card use in an emerging economy",
      journal: "International Review of Management and Marketing",
      volume: "15(4)",
      pages: "45–57",
      doi: "10.32479/irmm.18690"
    },
    {
      authors: "Moharrak, M., AlReshaid, F., Park, K. M., & Alsaber, A. R.",
      title: "International hidden entrepreneurs: Concealed partnerships in new venture formation in an emerging markets context",
      journal: "Journal of Innovation and Knowledge",
      volume: "10(2)",
      doi: "10.1016/j.jik.2025.100669"
    },
    {
      authors: "Alsaber, A., Setiya, P., Satpathi, A., Aljamaan, A., & Pan, J.",
      title: "Advancing pearl millet yield forecasting: Comparative analysis of individual and ensemble machine learning approaches over Rajasthan, India",
      journal: "PLoS ONE",
      volume: "20(3 March)",
      doi: "10.1371/journal.pone.0317602"
    },
    {
      authors: "Albuloshi, T., Kamel, A. M., Alsaber, A. R., Alawadhi, B., Pan, J., Abd-El-Gawad, W. M., … Spencer, J. P. E.",
      title: "Factors associated with cognitive function outcomes among older adults in Kuwait: A cross-sectional study",
      journal: "BMC Geriatrics",
      volume: "25(1)",
      doi: "10.1186/s12877-025-05882-0"
    },
    {
      authors: "Alsaeed, S., Shaalan, S., & Alsaber, A.",
      title: "Non-word repetition and vocabulary in Kuwaiti Arabic-speaking children with Down syndrome and typically developing children",
      journal: "Logopedics Phoniatrics Vocology",
      volume: "50(2)",
      pages: "84–94",
      doi: "10.1080/14015439.2024.2371287"
    },
    {
      authors: "Ali, R. H., Almanabri, M., Ali, N. Y., Alsaber, A. R., Khalifa, N. M., Hussein, R., … Almurshed, M.",
      title: "Clinicopathological analysis of BRAF and non-BRAF MAPK pathway-altered gliomas in paediatric and adult patients: a single-institution study of 40 patients",
      journal: "Journal of Clinical Pathology",
      volume: "78(3)",
      pages: "177–186",
      doi: "10.1136/jcp-2023-209318"
    },
    {
      authors: "Al-Kandari, A. A., Frederick, E., Alsaber, A., Murad, H., Alshallal, A., & Dashti, A. A.",
      title: "A cognitive-decision mediation model as a predictor of opinion expression",
      journal: "Communication and the Public",
      doi: "10.1177/20570473251323750"
    },
    {
      authors: "Al-Kandari, A. A., Frederick, E., Alsaber, A., Murad, H., Alshallal, A., & Dashti, A. A.",
      title: "The cognitive-mediation model and the spiral of silence theory: Testing opinion expression about the issues of women's freedoms and dual-nationality in Kuwait",
      journal: "Asian Journal for Public Opinion Research",
      volume: "13(1)",
      pages: "30–62",
      doi: "10.15206/ajpor.2025.13.1.30"
    },
    {
      authors: "Al Jarallah, M., Rajan, R., Dashti, R., Bulbanat, B., Ridha, M., Sulaiman, K., … Razzaghi, K.",
      title: "Impact of statin therapy on mortality and rehospitalization in acute heart failure patients stratified by ejection fraction: Insights from the Gulf CARE Registry",
      journal: "Current Vascular Pharmacology",
      doi: "10.2174/0115701611311671250416054455"
    },
    {
      authors: "Alkandari, A., Frederick, E., Alsaber, A. R., & Alhashem, F.",
      title: "Examining the spiral of silence in offline and online expression of public opinion on recruitment of women into the Kuwaiti military",
      journal: "Frontiers in Sociology",
      volume: "10",
      doi: "10.3389/fsoc.2025.1558439"
    },
    {
      authors: "Elian, M. I., Bani-Mustafa, A., Sawalha, N., Alsaber, A. R., & Pan, J.",
      title: "Impact of economic growth and exchange rate volatility on FDI inflows: Cointegration and causality tests for the BRICS countries",
      journal: "International Journal of Economics and Financial Issues",
      volume: "15(1)",
      pages: "42–54",
      doi: "10.32479/ijefi.17311"
    },
    {
      authors: "Alqallaf, N., Almahmeed, Z., Alsaber, A., Alboloushi, B., Alkandari, A., & Alhashem, F.",
      title: "Advancing education through e-learning innovation: the case of the Crocodile Chemistry program in higher education",
      journal: "Frontiers in Education",
      volume: "10",
      doi: "10.3389/feduc.2025.1485600"
    },
    {
      authors: "Nafea, R., Al Sane'a, S., Al Saber, A., & Darwish, S.",
      title: "Exploring factors that impact employee turnover in branches: Case study of a Kuwaiti private bank",
      journal: "Studies in Big Data",
      volume: "170",
      pages: "703–715",
      doi: "10.1007/978-3-031-83915-3_58"
    },
    {
      authors: "Alduosari, M., Albuloshi, T., Alsaber, A., Al Saeed, F., Alkandari, A., Anbar, A., … Helmy, Y.",
      title: "Influence of social media on cosmetic facial surgeries among individuals in Kuwait: Employing the theory of planned behavior",
      journal: "Frontiers in Digital Health",
      volume: "7",
      doi: "10.3389/fdgth.2025.1546128"
    },
    {
      authors: "Alshammari, M., Salifu, Y., Alwadaany, B., Ladan, M. A., Abdul, H. M., Alsaber, A., & Abu El-Kass, S. M.",
      title: "E-learning adoption in nursing education: Feasibility analysis using the technology acceptance model with a focus on digital and information literacy",
      journal: "Frontiers in Education",
      volume: "10",
      doi: "10.3389/feduc.2025.1632298"
    }
  ],
  "2024": [
    {
      authors: "Al-Sharhan, A., Alsaber, A., Al Khasham, Y., Al Kandari, A., Nafea, R., & Setiya, P.",
      title: "The influence of governmental support on cyber-security adoption and performance: The mediation of cyber security and technological readiness",
      journal: "International Journal of Business Data Communications and Networking",
      volume: "19(1)",
      doi: "10.4018/IJBDCN.341264"
    },
    {
      authors: "Al-Sultan, A. T., & Alsaber, A.",
      title: "Improving passenger satisfaction at Kuwait International Airport by using multi-objective optimisation",
      journal: "International Journal of Operational Research",
      volume: "51(2)",
      pages: "166–188",
      doi: "10.1504/IJOR.2024.142254"
    },
    {
      authors: "Alkhoder, F., Alsaber, A., & Nafea, R.",
      title: "Development of a structural model for sustainable environment training and knowledge transfer for Kuwaiti private organizations",
      journal: "Book Chapter",
      pages: "114–128",
      doi: "10.4324/9781003450238-12"
    },
    {
      authors: "AlAwadhi, S., Alansari, H., & Alsaber, A. R.",
      title: "Explicating trust-building factors impacting the use of e-government services",
      journal: "Social Science Computer Review",
      volume: "42(5)",
      pages: "1244–1265",
      doi: "10.1177/08944393231220757"
    },
    {
      authors: "Almas, A., Alsaber, A., & Nafea, R.",
      title: "Understanding the factors that influence the intention of Kuwaiti entrepreneurs to use technology using the UTAUT model",
      journal: "Book Chapter",
      pages: "1–13",
      doi: "10.4324/9781003450238-1"
    },
    {
      authors: "Doush, I. A., Sultan, K., Alsaber, A., Alkandari, D., & Abdullah, A.",
      title: "Enhanced Jaya optimization for improving multilayer perceptron neural network in urban air quality prediction",
      journal: "Journal of Intelligent Systems",
      volume: "33(1)",
      doi: "10.1515/jisys-2023-0310"
    },
    {
      authors: "Alkharafi, N., Alsaber, A., & Alnajem, M.",
      title: "Exploring entrepreneurial orientation in an emerging economy",
      journal: "Journal of Innovation and Knowledge",
      volume: "9(4)",
      doi: "10.1016/j.jik.2024.100553"
    },
    {
      authors: "Alghannam, B., Alabdulrazzaq, H., Alshammari, L., Al-Hunaiyyan, A., & Alsaber, A.",
      title: "Bridging the skills gap: Identifying the business computing graduate competencies needed to enhance organisational performance through an IT managers' lens",
      journal: "Journal of Logistics, Informatics and Service Science",
      volume: "11(5)",
      pages: "189–208",
      doi: "10.33168/JLISS.2024.0512"
    },
    {
      authors: "Doush, I. A., Sultan, K., Alsaber, A., Alkandari, D., & Abdullah, A.",
      title: "Improving neural network using Jaya algorithm with opposite learning for air quality prediction",
      journal: "Lecture Notes in Networks and Systems",
      volume: "822",
      pages: "597–606",
      doi: "10.1007/978-3-031-47721-8_40"
    },
    {
      authors: "Al-Shamali, S., Al-Shamali, A., Alsaber, A., Al-Kandari, A., AlMutairi, S., & Alaya, A.",
      title: "Impact of organizational culture on academics' readiness and behavioral intention to implement eLearning changes in Kuwaiti universities during COVID-19",
      journal: "Sustainability",
      volume: "14(23)",
      doi: "10.3390/su142315824"
    },
    {
      authors: "Al-Mazedi, M. S., Rajan, R., Al-Herz, A., Alsaber, A., Al-Jarallah, M., Dashti, R., … Al Obaid, L.",
      title: "Disease activity in rheumatoid arthritis patients stratified by hemoglobin levels: A multi-center study",
      journal: "Oman Medical Journal",
      volume: "39(5)",
      doi: "10.5001/omj.2024.101"
    },
    {
      authors: "Gibreel, O., Alsaber, A. R., Mahenthiran, S., & Tahat, L.",
      title: "Factors and barriers to cloud computing adoption for small and medium-sized enterprises in Kuwait",
      journal: "World Journal of Science, Technology and Sustainable Development",
      volume: "19(3–4)",
      pages: "233–246",
      doi: "10.47556/J.WJSTSD.19.3-4.2024.9"
    },
    {
      authors: "Alsowaidan, S., Al-Hurban, A., Alsaber, A., & Anbar, A.",
      title: "Assessment of seasonal variations in the air quality index (2019–2022) in Al-Jahra city, Kuwait",
      journal: "Kuwait Journal of Science",
      volume: "51(4)",
      doi: "10.1016/j.kjs.2024.100280"
    },
    {
      authors: "Al-Kenane, K., Boy, F., Alsaber, A., Nafea, R., & AlMutairi, S.",
      title: "Digital epidemiology of high-frequency search listening trends for the surveillance of subjective well-being during COVID-19 pandemic",
      journal: "Frontiers in Psychology",
      volume: "15",
      doi: "10.3389/fpsyg.2024.1442303"
    },
    {
      authors: "Alsaleh, H., AlObaidi, S., & Alsaber, A.",
      title: "Severity of fall-related injuries and older persons' hospital admission in Kuwait: A cross-sectional study",
      journal: "Journal of Frailty and Aging",
      volume: "13(4)",
      pages: "565–571",
      doi: "10.14283/jfa.2024.76"
    },
    {
      authors: "Alrabea, K. J., Alsaffar, M., Alsafran, M. A., Alsaber, A., Almutairi, S., Al-Saeed, F., & Alkandari, A. M.",
      title: "Artificial intelligence and cybersecurity within a social media context: Implications and insights for Kuwait",
      journal: "Journal of Science and Technology Policy Management",
      doi: "10.1108/JSTPM-12-2023-0224"
    },
    {
      authors: "Abdullah, A. A., Al-Sultan, A. T., & Alsaber, A.",
      title: "Optimising the management of arriving baggage at a Kuwait Airways passenger terminal using mathematical programming and simulation",
      journal: "Operations Research and Decisions",
      volume: "34(1)",
      pages: "1–16",
      doi: "10.37190/ord240101"
    },
    {
      authors: "Alsaber, A. R., Al-Herz, A., Alawadhi, B., Doush, I. A., Setiya, P., AL-Sultan, A. T., … Alhajeri, H.",
      title: "Machine learning-based remission prediction in rheumatoid arthritis patients treated with biologic DMARDs: Findings from the Kuwait rheumatic disease registry",
      journal: "Frontiers in Big Data",
      volume: "7",
      doi: "10.3389/fdata.2024.1406365"
    },
    {
      authors: "AlBuloushi, N., Al-Enzi, A., AlReshaid, F., Park, K. M., & Alsaber, A. R.",
      title: "The powerful influence of connections: Exploring the effects of wasta informal networks on human resource development in Kuwait",
      journal: "Human Resource Development International",
      doi: "10.1080/13678868.2024.2378567"
    },
    {
      authors: "Albudaiwi, D. Y., Allen, M., Alhabshi, A., & Alsaber, A.",
      title: "Dynamics of plagiarism among the social sciences students at Kuwait University",
      journal: "Digital Library Perspectives",
      volume: "40(4)",
      pages: "537–570",
      doi: "10.1108/DLP-11-2023-0096"
    },
    {
      authors: "Ali, R. H., Alsaber, A. R., Mohanty, A. K., Alnajjar, A., Mohammed, E. M. A., Alateeqi, M., … Alkandari, M.",
      title: "Molecular profiling of KIT/PDGFRA-mutant and wild-type gastrointestinal stromal tumors (GISTs) with clinicopathological correlation: An 18-year experience at a tertiary center in Kuwait",
      journal: "Cancers",
      volume: "16(16)",
      doi: "10.3390/cancers16162907"
    },
    {
      authors: "Alkandari, F., Alsaber, A., Al-Kandari, A., Alboloushi, B., & AlMutairi, S.",
      title: "Enhancing the effectiveness of digital transformation on teaching in higher education in Kuwait",
      journal: "Frontiers in Education",
      volume: "9",
      doi: "10.3389/feduc.2024.1417062"
    }
  ],
  "2023": [
    {
      authors: "Quiroz-Reyes, M. A., Quiroz-Gonzalez, E. A., Quiroz-Gonzalez, M. A., Alsaber, A. R., Marasini, S., & Lima-Gomez, V.",
      title: "Postoperative analysis of macular perfusional status in giant retinal tear-related retinal detachments",
      journal: "Book Chapter",
      pages: "177–205",
      doi: "10.2174/9789815124095123010012"
    },
    {
      authors: "Alkandari, I., Alsaeed, F., Al-Kandari, A., Alsaber, A., Ullah, K., Hamza, K., & Alqatan, A.",
      title: "Determinants of employees' turnover intention",
      journal: "Journal of Governance and Regulation",
      volume: "12(4)",
      pages: "29–37",
      doi: "10.22495/jgrv12i4art3"
    },
    {
      authors: "Dashti, A. A., Al-Kandari, A., Alsaber, A. R., & Al-Shallal, A.",
      title: "The influence of the tools of liberalism and the clash of civilizations on Arabs' perceptions of the United States of America",
      journal: "Asian Journal for Public Opinion Research",
      volume: "11(4)",
      pages: "327–357",
      doi: "10.15206/ajpor.2023.11.4.327"
    },
    {
      authors: "Gibreel, O., Alsaber, A. R., Mahenthiran, S., & Tahat, L.",
      title: "An exploratory study on the factors and barriers to cloud computing adoption by small and medium-sized enterprises in Kuwait",
      journal: "Outlook",
      volume: "19",
      pages: "133–144",
      doi: "10.47556/B.OUTLOOK2023.19.9"
    },
    {
      authors: "Alkhudir, D., Al-Herz, A., Saleh, K., Alawadhi, A., Al-Kandari, W., Hasan, E., … Alsaber, A.",
      title: "Is serum uric acid level associated with disease activity in rheumatoid arthritis patients?",
      journal: "Open Access Rheumatology: Research and Reviews",
      volume: "15",
      pages: "223–230",
      doi: "10.2147/OARRR.S418814"
    },
    {
      authors: "AlObaid, L., Rajan, R., Al Jarallah, M., Dashti, R., Bulbanat, B., Ridha, M., … Al-Saber, A.",
      title: "Morbidity and mortality of acute heart failure patients stratified by mitral regurgitation in the Arabian Gulf: Observations from the Gulf acute heart failure registry (Gulf CARE)",
      journal: "Heliyon",
      volume: "9(12)",
      doi: "10.1016/j.heliyon.2023.e22175"
    },
    {
      authors: "Alawadhi, B., Alsaber, A., Shatawan, I., Al-Herz, A., Setiya, P., Saleh, K., … Aldei, A.",
      title: "Adherence to the Mediterranean diet is associated with a reduced DAS28 index among patients with rheumatoid arthritis: Case study from KRRD",
      journal: "International Journal of Rheumatic Diseases",
      volume: "26(12)",
      pages: "2430–2440",
      doi: "10.1111/1756-185X.14928"
    },
    {
      authors: "Alsaber, A., Alsahli, R., Al-Sultan, A., Abu Doush, I., Sultan, K., Alkandary, D., … Setiya, P.",
      title: "Evaluation of various machine learning prediction methods for particulate matter PM10 in Kuwait",
      journal: "International Journal of Information Technology (Singapore)",
      volume: "15(8)",
      pages: "4505–4519",
      doi: "10.1007/s41870-023-01521-2"
    }
  ],
  "2022": [
    {
      authors: "Alroomi, M., Alsaber, A., Al-Bader, B., Almutairi, F., Malhas, H., Pan, J., … Aboelhassan, W.",
      title: "In-hospital mortality rates in SARS-CoV-2 patients treated with enoxaparin and heparin",
      journal: "Clinical and Applied Thrombosis/Hemostasis",
      volume: "28",
      doi: "10.1177/10760296221131802"
    },
    {
      authors: "Alsaber, A. R., Setiya, P., Al-Sultan, A. T., & Pan, J.",
      title: "Correction to: Exploring the impact of air pollution on COVID-19 admitted cases…",
      journal: "Japanese Journal of Statistics and Data Science",
      volume: "5(2)",
      pages: "719–720",
      doi: "10.1007/s42081-022-00174-y"
    },
    {
      authors: "Rajan, R., Soman, S. O., Al Jarallah, M., Kobalava, Z., Dashti, R., Al Zakwani, I., … Vijayaraghavan, G.",
      title: "Validation of R-hf risk score for risk stratification in ischemic heart failure patients: A prospective cohort study",
      journal: "Annals of Medicine and Surgery",
      volume: "80",
      doi: "10.1016/j.amsu.2022.104333"
    },
    {
      authors: "Al-Mazedi, M. S., Rajan, R., Al-Jarallah, M., Dashti, R., Al Saber, A., Pan, J., … Tse, G.",
      title: "Neutrophil to lymphocyte ratio and in-hospital mortality among patients with SARS-CoV-2: A retrospective study",
      journal: "Annals of Medicine and Surgery",
      volume: "82",
      doi: "10.1016/j.amsu.2022.104748"
    },
    {
      authors: "Al-Jarallah, M., Rajan, R., Dashti, R., Al Saber, A., Brady, P. A., Abdelnaby, H., … Zhanna, K. D.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by sex differences: A retrospective cross-sectional cohort study",
      journal: "Annals of Medicine and Surgery",
      volume: "79",
      doi: "10.1016/j.amsu.2022.104026"
    },
    {
      authors: "Jamal, M. H., Ali, S. A. B., Alsaber, A., Alhashemi, A., & Al-Sabah, S.",
      title: "The association of gastroesophageal reflux disease and dumping postsleeve gastrectomy",
      journal: "Bariatric Surgical Practice and Patient Care",
      volume: "17(2)",
      pages: "97–102",
      doi: "10.1089/bari.2021.0051"
    },
    {
      authors: "Al-Sultan, A. T., & Alsaber, A.",
      title: "Exploring the impact of air pollution on COVID-19 admitted cases: Evidence from vector error correction model (VECM)",
      journal: "Japanese Journal of Statistics and Data Science",
      volume: "5(1)",
      pages: "379–406",
      doi: "10.1007/s42081-022-00165-z"
    },
    {
      authors: "Alostath, M. H., Alsaber, A. R., & Setiya, P.",
      title: "Different statistical methods for predicting NASDAQ 100 using univariate time series approaches",
      journal: "International Journal of Agricultural and Statistical Sciences",
      volume: "18(2)",
      pages: "507–513"
    },
    {
      authors: "Alotaibi, N., Alroomi, M., Aboelhassan, W., Hussein, S., Rajan, R., AlNasrallah, N., … Abdullah, M.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by the use of corticosteroids",
      journal: "Annals of Medicine and Surgery",
      volume: "80",
      doi: "10.1016/j.amsu.2022.104105"
    },
    {
      authors: "Al Saleh, M., Alotaibi, N., Schrapp, K., Alsaber, A., Pan, J., Almutairi, F., … Alroomi, M.",
      title: "Risk factors for mortality in patients with COVID-19: The Kuwait experience",
      journal: "Medical Principles and Practice",
      volume: "31(2)",
      pages: "180–186",
      doi: "10.1159/000522166"
    },
    {
      authors: "Al-Shamali, S., Al-Shamali, A., Alsaber, A., Al-Kandari, A., AlMutairi, S., & Alaya, A.",
      title: "Impact of organizational culture on academics' readiness and behavioral intention to implement eLearning changes in Kuwaiti universities during COVID-19",
      journal: "Sustainability",
      volume: "14(23)",
      doi: "10.3390/su142315824"
    },
    {
      authors: "Al Balool, J., Al Jarallah, M., Rajan, R., Dashti, R., Alasousi, N., Koteivski, V., … Brady, P. A.",
      title: "Clinical outcomes of transcatheter aortic valve replacement stratified by left ventricular ejection fraction: A single-centre pilot study",
      journal: "Annals of Medicine and Surgery",
      volume: "77",
      doi: "10.1016/j.amsu.2022.103712"
    }
  ],
  "2021": [
    {
      authors: "Abdelnaby, H., Aboelhassan, W., Al-Jarallah, M., Rajan, R., Dashti, R., Zhanna, K. D., … Mahmoud Fouad, A.",
      title: "Outcomes of tocilizumab therapy in severe or critical COVID-19 patients: A retrospective cohort, single-centre study",
      journal: "Tropical Medicine and International Health",
      volume: "26(12)",
      pages: "1689–1699",
      doi: "10.1111/tmi.13685"
    },
    {
      authors: "Al-Hurban, A., Khader, S., Alsaber, A., & Pan, J.",
      title: "Air quality assessment in the state of Kuwait during 2012 to 2017",
      journal: "Atmosphere",
      volume: "12(6)",
      doi: "10.3390/atmos12060678"
    },
    {
      authors: "Al-Herz, A., Saleh, K., Al-Awadhi, A., Nahar, I., Ghanem, A., Alhajeri, H., … Alsaber, A.",
      title: "A comparison of rheumatoid arthritis patients in Kuwait with other populations: Results from the KRRD registry",
      journal: "British Journal of Medicine and Medical Research",
      volume: "31(10)",
      pages: "1–14"
    },
    {
      authors: "Alsaber, A., Pan, J., Al-Herz, A., Alkandary, D. S., Al-Hurban, A., & KRRD Group",
      title: "Handling missing data in a rheumatoid arthritis registry using random forest approach",
      journal: "International Journal of Rheumatic Diseases",
      volume: "24(9)",
      pages: "1156–1167",
      doi: "10.1111/1756-185X.14176"
    },
    {
      authors: "Al-Jarallah, M., Rajan, R., Al Saber, A., Pan, J., Al-Sultan, A. T., Abdelnaby, H., … Tse, G.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by hemoglobin levels: A retrospective study",
      journal: "eJHaem",
      volume: "2(3)",
      pages: "335–339",
      doi: "10.1002/jha2.226"
    },
    {
      authors: "Alroomi, M., Rajan, R., Al Saber, A., Pan, J., Dash, L., Abdelnaby, H., … Tse, G.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by serum 25-hydroxyvitamin D levels: A retrospective study",
      journal: "Journal of Clinical Medicine",
      volume: "10(17)",
      doi: "10.3390/jcm10173809"
    },
    {
      authors: "Al-Jarallah, M., Rajan, R., Al Saber, A., Pan, J., Al-Sultan, A. T., Abdelnaby, H., … Brady, P. A.",
      title: "Validation of HAS-BLED score in patients with atrial fibrillation on direct oral anticoagulants",
      journal: "Annals of Medicine and Surgery",
      volume: "66",
      doi: "10.1016/j.amsu.2021.102376"
    },
    {
      authors: "Al-Herz, A., Saleh, K., Al-Awadhi, A., Nahar, I., Ghanem, A., Alhajeri, H., … Alsaber, A.",
      title: "Baseline characteristics of patients with rheumatoid arthritis in Kuwait: Data from the KRRD registry",
      journal: "Mediterranean Journal of Rheumatology",
      volume: "32(2)",
      pages: "126–133",
      doi: "10.31138/mjr.32.2.126"
    }
  ]
};

export default function Home() {
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({
    "2025": true,
    "2024": false,
    "2023": false,
    "2022": false,
    "2021": false
  });

  const toggleYear = (year: string) => {
    setExpandedYears(prev => ({ ...prev, [year]: !prev[year] }));
  };

  const totalPublications = Object.values(publications).flat().length;

  return (
    <div className="min-h-screen bg-background paper-texture">
      <header className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            <div className="font-display text-xl font-semibold tracking-wide text-primary">
              Dr. Ahmad R. Alsaber
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <a href="#about" className="hover:text-foreground transition-colors" data-testid="nav-about">About</a>
              <a href="#education" className="hover:text-foreground transition-colors" data-testid="nav-education">Education</a>
              <a href="#publications" className="hover:text-foreground transition-colors" data-testid="nav-publications">Publications</a>
              <a href="#expertise" className="hover:text-foreground transition-colors" data-testid="nav-expertise">Expertise</a>
              <a href="#contact" className="hover:text-foreground transition-colors" data-testid="nav-contact">Contact</a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <div className="journal-border bg-card p-8 md:p-12 rounded-sm">
              <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-sm border border-border shadow-lg">
                    <img 
                      src={profileImage} 
                      alt="Dr. Ahmad R. Alsaber"
                      className="w-full h-full object-cover object-top"
                      data-testid="img-profile"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-primary/20 rounded-sm -z-10" />
                </motion.div>

                <div className="space-y-6">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <p className="text-sm font-medium tracking-[0.2em] uppercase text-accent mb-2">
                      Academic Portfolio
                    </p>
                    <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-3">
                      Ahmad R. Alsaber, Ph.D.
                    </h1>
                    <p className="font-serif text-xl text-muted-foreground italic">
                      Statistician & Data Scientist
                    </p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap gap-3"
                  >
                    {["Statistics", "Data Science", "Applied Research", "Healthcare Analytics"].map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 text-xs font-medium tracking-wide uppercase bg-primary/10 text-primary border border-primary/20 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="pt-4 border-t border-border"
                  >
                    <p className="font-serif text-base leading-relaxed text-foreground/90">
                      Accomplished Statistician and Data Scientist with over <strong>15 years of progressive experience</strong> in quantitative analysis, statistical modeling, and applied research across academia, healthcare, and industry.
                    </p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center gap-6 pt-2"
                  >
                    <a 
                      href="https://orcid.org/0000-0001-9478-0404" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                      data-testid="link-orcid"
                    >
                      <span className="font-semibold">ORCID</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a 
                      href="https://www.scopus.com/authid/detail.uri?authorId=57204865320" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                      data-testid="link-scopus"
                    >
                      <span className="font-semibold">Scopus</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a 
                      href="https://www.linkedin.com/in/ahmad-alsaber-phd-a11b7925/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                      data-testid="link-linkedin"
                    >
                      <span className="font-semibold">LinkedIn</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Abstract</h2>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <div className="font-serif text-lg leading-relaxed text-foreground/85 space-y-6 text-justify">
                <p>
                  Recognized for expertise in assessing data reliability, delivering actionable insights, and documenting complex technical processes with clarity. Skilled in advanced statistical tools and programming languages including <em>SPSS, R, STATA, and Python</em>, with a strong foundation in multivariate analysis, machine learning, and predictive modeling.
                </p>
                <p>
                  Proven track record of leading research offices and securing competitive grants, building cross-sector partnerships, and aligning research agendas with institutional strategy, national priorities, and the <strong>UN Sustainable Development Goals (SDGs)</strong>. Adept at managing multidisciplinary teams, mentoring faculty and students, and fostering innovation through capacity-building programs and data-driven decision-making.
                </p>
                <p>
                  Known for exceeding expectations, handling multiple priorities with resilience, and consistently driving impactful outcomes in high-stakes research environments.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="education" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Education</h2>
            </div>

            <div className="space-y-8">
              {[
                {
                  degree: "Doctor of Philosophy (Ph.D.)",
                  field: "Statistics and Data Science",
                  institution: "University of Strathclyde",
                  location: "16 Richmond St, Glasgow G1 1XQ, UK",
                  faculty: "Faculty of Science",
                  year: "2022"
                },
                {
                  degree: "Master of Science (M.Sc.)",
                  field: "Statistics",
                  institution: "Kuwait University",
                  location: "Kuwait",
                  faculty: "Faculty of Science",
                  year: "2007"
                },
                {
                  degree: "Bachelor of Science (B.Sc.)",
                  field: "Mathematics",
                  institution: "Kuwait University",
                  location: "Kuwait",
                  faculty: "Faculty of Science",
                  year: "2002"
                }
              ].map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="section-marker"
                  data-testid={`education-${index}`}
                >
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <span className="text-accent font-serif italic">
                      {edu.field}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 text-muted-foreground">
                    <GraduationCap className="w-4 h-4" />
                    <span className="font-medium">{edu.institution}</span>
                    <span className="hidden md:inline">•</span>
                    <span>{edu.faculty}</span>
                    <span className="hidden md:inline">•</span>
                    <span>{edu.location}</span>
                    <span className="hidden md:inline">•</span>
                    <span className="font-semibold text-primary">{edu.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="publications" className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-8">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Publications</h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-card border border-border rounded-sm">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-display text-lg font-semibold text-foreground">
                  {totalPublications} Peer-Reviewed Publications
                </span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground max-w-2xl mx-auto font-serif italic">
                Complete bibliography in APA 7th edition format. Click each year to expand.
              </p>
            </motion.div>

            <div className="space-y-4">
              {Object.entries(publications).map(([year, pubs]) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="bg-card border border-border rounded-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleYear(year)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                    data-testid={`publications-toggle-${year}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-2xl font-bold text-primary">{year}</span>
                      <span className="text-sm text-muted-foreground">
                        ({pubs.length} publications)
                      </span>
                    </div>
                    {expandedYears[year] ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>

                  {expandedYears[year] && (
                    <div className="px-6 pb-6 space-y-6 border-t border-border pt-4">
                      {pubs.map((pub, index) => (
                        <div 
                          key={index} 
                          className="publication-entry"
                          data-testid={`publication-${year}-${index}`}
                        >
                          <p className="font-serif text-sm leading-relaxed text-foreground/90 text-justify hanging-indent">
                            {pub.authors} ({year}). {pub.title}. <em>{pub.journal}</em>
                            {pub.volume && `, ${pub.volume}`}
                            {pub.pages && `, ${pub.pages}`}.
                            {pub.doi && (
                              <a 
                                href={`https://doi.org/${pub.doi}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline ml-1"
                              >
                                https://doi.org/{pub.doi}
                              </a>
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Research Agenda</h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card journal-border p-8 rounded-sm mb-10"
            >
              <p className="font-serif text-lg leading-relaxed text-foreground/85 text-justify">
                My research agenda addresses pressing social challenges in Kuwait and beyond, focusing on <strong>data analytics, sustainability, digital transformation, and the social and health sciences</strong>. These projects bridge theory with practice, contributing to both academic scholarship and evidence-based solutions for national priorities such as <em>Kuwait Vision 2035</em>.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: BarChart3,
                  title: "Data Analytics & Visualization",
                  description: "Advanced statistical modeling and data visualization for complex datasets across multiple domains."
                },
                {
                  icon: Globe,
                  title: "Sustainability Research",
                  description: "Aligning research outcomes with UN SDGs and national development priorities."
                },
                {
                  icon: FileText,
                  title: "Published Scholarship",
                  description: "Publications in reputable peer-reviewed journals with high citation impact."
                },
                {
                  icon: Award,
                  title: "Grant Acquisition",
                  description: "Successful track record in securing competitive research funding from major institutions."
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group bg-card border border-border p-6 rounded-sm hover:shadow-md transition-all duration-300"
                  data-testid={`research-area-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="expertise" className="py-16 bg-primary/5">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Technical Expertise</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Code className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Programming</h3>
                </div>
                <div className="space-y-2">
                  {["R", "Python", "SPSS", "STATA", "SQL", "SAS", "Matlab", "C++"].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-accent" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Statistical Methods</h3>
                </div>
                <div className="space-y-2">
                  {["Multivariate Analysis", "Machine Learning", "Predictive Modeling", "Bayesian Statistics", "Time Series Analysis", "SEM Modeling"].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-accent" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Domains</h3>
                </div>
                <div className="space-y-2">
                  {["Healthcare Analytics", "Public Health", "Social Sciences", "Policy Research", "Academic Leadership", "ESG & Sustainability"].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-accent" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="font-display text-3xl font-semibold mb-4">
                Collaboration & Correspondence
              </h2>
              <p className="font-serif text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Open to research collaborations, consultations, and academic partnerships in statistics, data science, and applied research.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="mailto:alsaber@acs-kw.com"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-background text-foreground rounded-sm font-medium hover:shadow-lg transition-all duration-300"
                  data-testid="button-email"
                >
                  <Mail className="w-4 h-4" />
                  alsaber@acs-kw.com
                </a>
                <a 
                  href="https://www.linkedin.com/in/ahmad-alsaber-phd-a11b7925/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-primary-foreground/30 text-primary-foreground rounded-sm font-medium hover:bg-primary-foreground/10 transition-all duration-300"
                  data-testid="button-linkedin"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn Profile
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 bg-card">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="font-serif italic">
              © 2026 Dr. Ahmad R. Alsaber. All rights reserved.
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Academic Portfolio</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
