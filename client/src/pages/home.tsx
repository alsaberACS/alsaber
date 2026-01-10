import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { GraduationCap, BookOpen, Award, Mail, Linkedin, Globe, ChevronRight, FileText, BarChart3, Database, Code, ExternalLink, ChevronDown, ChevronUp, TrendingUp, Trophy, Briefcase, Lightbulb, Users, Brain, Building2, Sparkles, Sun, Moon, Menu, X, Download } from "lucide-react";
import profileImage from "@assets/AUK-Faculty-KFAS-Grant-Policymaking-Landscape_2_Nero_AI_Image__1767984468744.png";
import { saveAs } from 'file-saver';

const publications = {
  "2025": [
    {
      authors: "Ali, R. H., Hassan, A., … Almurshed, M.",
      title: "Molecular and histopathological landscape of 131 meningiomas: a retrospective institutional study with insights from cIMPACT-NOW",
      journal: "Frontiers in Oncology",
      doi: "10.3389/FONC.2025.1648953",
      citations: 0
    },
    {
      authors: "Aljamaan, A., Alsaber, A., … Alkandari, A.",
      title: "Leveling up learning effectiveness in STEM education through gamification: an empirical study on behavioral intention and digital literacy among undergraduate students in Kuwait",
      journal: "Frontiers in Education",
      doi: "10.3389/FEDUC.2025.1586466",
      citations: 1
    },
    {
      authors: "Almutairi, S. S., Azizieh, F. Y., … Raghupathy, R.",
      title: "Immunological Profile of Patients with Rheumatoid Arthritis and Asthma",
      journal: "Medical Principles and Practice",
      doi: "10.1159/000547902",
      citations: 0
    },
    {
      authors: "Chen, K., Al-Kandari, A. A., & Alsaber, A.",
      title: "Women's use of news media and its influence on political engagement in post-Arab Spring countries",
      journal: "Frontiers in Political Science",
      doi: "10.3389/FPOS.2025.1622520",
      citations: 0
    },
    {
      authors: "Alsaber, A., Satpathi, A., … Setiya, P.",
      title: "Optimizing potato yield predictions in Uttar Pradesh, India: a comparative analysis of machine learning models",
      journal: "Scientific Reports",
      doi: "10.1038/S41598-025-12719-8",
      citations: 1
    },
    {
      authors: "Alshammari, M., Salifu, Y., … Abu El-Kass, S. M.",
      title: "E-learning adoption in nursing education: feasibility analysis using the technology acceptance model with a focus on digital and information literacy",
      journal: "Frontiers in Education",
      doi: "10.3389/FEDUC.2025.1632298",
      citations: 1
    },
    {
      authors: "Alsaber, A., Al-Herz, A., … Abu Doush, I.",
      title: "Predicting hypertension and disease activity among patients with rheumatoid arthritis: A machine learning approach",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2025-EULAR.A1460",
      citations: 0
    },
    {
      authors: "Alsaber, A., Al-Herz, A., … Pan, J.",
      title: "Predicting the impact of air quality index on rheumatoid arthritis disease activity",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2025-EULAR.A1445",
      citations: 0
    },
    {
      authors: "Alkandari, A., Frederick, E., Alsaber, A. R., & Alhashem, F.",
      title: "Examining the spiral of silence in offline and online expression of public opinion on recruitment of women into the Kuwaiti military",
      journal: "Frontiers in Sociology",
      volume: "10",
      doi: "10.3389/FSOC.2025.1558439",
      citations: 0
    },
    {
      authors: "Al Jarallah, M., Rajan, R., … Razzaghi, K.",
      title: "Impact of statin therapy on mortality and rehospitalization in acute heart failure patients stratified by ejection fraction: Insights from the Gulf CARE Registry",
      journal: "Current Vascular Pharmacology",
      doi: "10.2174/0115701611311671250416054455",
      citations: 0
    },
    {
      authors: "Alduosari, M., Albuloshi, T., Alsaber, A., … Helmy, Y.",
      title: "Influence of social media on cosmetic facial surgeries among individuals in Kuwait: employing the theory of planned behavior",
      journal: "Frontiers in Digital Health",
      volume: "7",
      doi: "10.3389/FDGTH.2025.1546128",
      citations: 9
    },
    {
      authors: "Albuloshi, T., Kamel, A. M., Alsaber, A. R., … Spencer, J. P. E.",
      title: "Factors associated with cognitive function outcomes among older adults in Kuwait: A cross-sectional study",
      journal: "BMC Geriatrics",
      volume: "25(1)",
      doi: "10.1186/S12877-025-05882-0",
      citations: 0
    },
    {
      authors: "Alsaeed, S., Shaalan, S., & Alsaber, A.",
      title: "Non-word repetition and vocabulary in Kuwaiti Arabic-speaking children with Down syndrome and typically developing children",
      journal: "Logopedics Phoniatrics Vocology",
      volume: "50(2)",
      pages: "84–94",
      doi: "10.1080/14015439.2024.2371287",
      citations: 0
    },
    {
      authors: "Alsaber, A., Setiya, P., Satpathi, A., Aljamaan, A., & Pan, J.",
      title: "Advancing pearl millet yield forecasting: Comparative analysis of individual and ensemble machine learning approaches over Rajasthan, India",
      journal: "PLoS ONE",
      volume: "20(3)",
      doi: "10.1371/JOURNAL.PONE.0317602",
      citations: 1
    },
    {
      authors: "Moharrak, M., AlReshaid, F., Park, K. M., & Alsaber, A. R.",
      title: "International hidden entrepreneurs: Concealed partnerships in new venture formation in an emerging markets context",
      journal: "Journal of Innovation and Knowledge",
      volume: "10(2)",
      doi: "10.1016/J.JIK.2025.100669",
      citations: 11
    },
    {
      authors: "Alqallaf, N., Almahmeed, Z., Alsaber, A., … Alhashem, F.",
      title: "Advancing education through e-learning innovation: the case of the Crocodile Chemistry program in higher education",
      journal: "Frontiers in Education",
      volume: "10",
      doi: "10.3389/FEDUC.2025.1485600",
      citations: 8
    },
    {
      authors: "Al-Kandari, A. A., Frederick, E., Alsaber, A., … Dashti, A. A.",
      title: "A cognitive-decision mediation model as a predictor of opinion expression",
      journal: "Communication and the Public",
      doi: "10.1177/20570473251323750",
      citations: 0
    },
    {
      authors: "Alsaber, A., Al-Herz, A., … Pan, J.",
      title: "Predicting the Impact of Air Quality Index on Rheumatoid Arthritis Disease Activity",
      journal: "Arthritis Care & Research",
      doi: "10.1002/ACR.25583",
      citations: 0
    },
    {
      authors: "Zulfiqar, S., Alqatan, A., Alsaber, A., … El-Halaby, S.",
      title: "Islamic and conventional banks' governance in the GCC region: A comparative analysis of risk-based financial performance",
      journal: "Journal of Governance and Regulation",
      volume: "14(2)",
      pages: "254–264",
      doi: "10.22495/jgrv14i2siart4",
      citations: 0
    },
    {
      authors: "Al-Shamali, S., Al-Shamali, A., AlSaber, A., … Aljuwaisri, A.",
      title: "Understanding mobile payment platform adoption: The mediating role of perceived security and trust in Kuwaiti market",
      journal: "International Journal of Customer Relationship Marketing and Management",
      volume: "16(1)",
      doi: "10.4018/IJCRMM.381088",
      citations: 0
    },
    {
      authors: "Alsabah, M., Alsaber, A., Alreshaid, F., … Al-Kandari, A.",
      title: "Exploring the convergence of technology acceptance and financial literacy: A study on sustainable credit card use in an emerging economy",
      journal: "International Review of Management and Marketing",
      volume: "15(4)",
      pages: "45–57",
      doi: "10.32479/irmm.18690",
      citations: 0
    },
    {
      authors: "Al-Kandari, A. A., Frederick, E., Alsaber, A., … Dashti, A. A.",
      title: "The cognitive-mediation model and the spiral of silence theory: Testing opinion expression about the issues of women's freedoms and dual-nationality in Kuwait",
      journal: "Asian Journal for Public Opinion Research",
      volume: "13(1)",
      pages: "30–62",
      doi: "10.15206/ajpor.2025.13.1.30",
      citations: 0
    },
    {
      authors: "Elian, M. I., Bani-Mustafa, A., Sawalha, N., Alsaber, A. R., & Pan, J.",
      title: "Impact of economic growth and exchange rate volatility on FDI inflows: Cointegration and causality tests for the BRICS countries",
      journal: "International Journal of Economics and Financial Issues",
      volume: "15(1)",
      pages: "42–54",
      doi: "10.32479/ijefi.17311",
      citations: 0
    },
    {
      authors: "Nafea, R., Al Sane'a, S., Al Saber, A., & Darwish, S.",
      title: "Exploring factors that impact employee turnover in branches: Case study of a Kuwaiti private bank",
      journal: "Studies in Big Data",
      volume: "170",
      pages: "703–715",
      doi: "10.1007/978-3-031-83915-3_58",
      citations: 0
    },
    {
      authors: "Ali, R. H., Almanabri, M., Ali, N. Y., Alsaber, A. R., … Almurshed, M.",
      title: "Clinicopathological analysis of BRAF and non-BRAF MAPK pathway-altered gliomas in paediatric and adult patients: a single-institution study of 40 patients",
      journal: "Journal of Clinical Pathology",
      volume: "78(3)",
      pages: "177–186",
      doi: "10.1136/jcp-2023-209318",
      citations: 6
    }
  ],
  "2024": [
    {
      authors: "Alrabea, K. J., Alsaffar, M., … Alkandari, A. M.",
      title: "Artificial intelligence and cybersecurity within a social media context: implications and insights for Kuwait",
      journal: "Journal of Science and Technology Policy Management",
      doi: "10.1108/JSTPM-12-2023-0224",
      citations: 8
    },
    {
      authors: "Al-Kenane, K., Boy, F., Alsaber, A., … AlMutairi, S.",
      title: "Digital epidemiology of high-frequency search listening trends for the surveillance of subjective well-being during COVID-19 pandemic",
      journal: "Frontiers in Psychology",
      volume: "15",
      doi: "10.3389/FPSYG.2024.1442303",
      citations: 2
    },
    {
      authors: "Alsaleh, H., AlObaidi, S., & Alsaber, A.",
      title: "Severity of fall-related injuries and older persons' hospital admission in Kuwait: A cross-sectional study",
      journal: "The Journal of Frailty & Aging",
      volume: "13(4)",
      pages: "565–571",
      doi: "10.14283/JFA.2024.76",
      citations: 0
    },
    {
      authors: "Albudaiwi, D. Y., Allen, M., … Alsaber, A.",
      title: "Dynamics of plagiarism among the social sciences students at Kuwait University",
      journal: "Digital Library Perspectives",
      volume: "40(4)",
      pages: "537–570",
      doi: "10.1108/DLP-11-2023-0096",
      citations: 0
    },
    {
      authors: "Alsaber, A. R., Al-Herz, A., … Alhajeri, H.",
      title: "Machine learning-based remission prediction in rheumatoid arthritis patients treated with biologic DMARDs: findings from the Kuwait rheumatic disease registry",
      journal: "Frontiers in Big Data",
      volume: "7",
      doi: "10.3389/FDATA.2024.1406365",
      citations: 4
    },
    {
      authors: "AlAwadhi, S., Alansari, H., & Alsaber, A. R.",
      title: "Explicating trust-building factors impacting the use of e-government services",
      journal: "Social Science Computer Review",
      volume: "42(5)",
      pages: "1244–1265",
      doi: "10.1177/08944393231220757",
      citations: 2
    },
    {
      authors: "Alsowaidan, S., Al-Hurban, A., Alsaber, A., & Anbar, A.",
      title: "Assessment of seasonal variations in the air quality index (2019-2022) in Al-Jahra city, Kuwait",
      journal: "Kuwait Journal of Science",
      volume: "51(4)",
      doi: "10.1016/J.KJS.2024.100280",
      citations: 4
    },
    {
      authors: "Alkharafi, N., Alsaber, A., & Alnajem, M.",
      title: "Exploring entrepreneurial orientation in an emerging economy",
      journal: "Journal of Innovation and Knowledge",
      volume: "9(4)",
      doi: "10.1016/J.JIK.2024.100553",
      citations: 9
    },
    {
      authors: "Alsaber, A., AlHerz, A., … Khudadah, M.",
      title: "Applying Machine Learning Tools for Personalized Healthcare: Predicting Responses to Biologics in Rheumatoid Patients Through Comorbidity and Blood Test Analysis",
      journal: "Arthritis & Rheumatology",
      citations: 0
    },
    {
      authors: "Alkandari, F., Alsaber, A., … AlMutairi, S.",
      title: "Enhancing the effectiveness of digital transformation on teaching in higher education in Kuwait",
      journal: "Frontiers in Education",
      volume: "9",
      doi: "10.3389/FEDUC.2024.1417062",
      citations: 14
    },
    {
      authors: "Ali, R. H., Alsaber, A. R., … Alkandari, M.",
      title: "Molecular Profiling of KIT/PDGFRA-Mutant and Wild-Type Gastrointestinal Stromal Tumors (GISTs) with Clinicopathological Correlation: An 18-Year Experience at a Tertiary Center in Kuwait",
      journal: "Cancers",
      volume: "16(16)",
      doi: "10.3390/CANCERS16162907",
      citations: 2
    },
    {
      authors: "AlBuloushi, N., Al-Enzi, A., … Alsaber, A. R.",
      title: "The powerful influence of connections: exploring the effects of wasta informal networks on human resource development in Kuwait",
      journal: "Human Resource Development International",
      doi: "10.1080/13678868.2024.2378567",
      citations: 11
    },
    {
      authors: "Doush, I. A., Sultan, K., Alsaber, A., … Abdullah, A.",
      title: "Enhanced Jaya optimization for improving multilayer perceptron neural network in urban air quality prediction",
      journal: "Journal of Intelligent Systems",
      volume: "33(1)",
      doi: "10.1515/JISYS-2023-0310",
      citations: 1
    },
    {
      authors: "Rajan, R., Al Jarallah, M., … Tabatabaei, G. A.",
      title: "Impact of statins on mortality and re-hospitalization in acute heart failure patients",
      journal: "European Journal of Heart Failure",
      citations: 0
    },
    {
      authors: "Al Sharekh, N., Rajan, R., … Al-Saber, A.",
      title: "Mortality and morbidity in acute heart failure with cerebrovascular accident (stroke/TIA) stratified by ejection fraction",
      journal: "European Journal of Heart Failure",
      citations: 0
    },
    {
      authors: "Rajan, R., Al Jarallah, M., … Al-Motarreb, A.",
      title: "Prognostic significance of mitral regurgitation in acute heart failure stratified by ejection fraction",
      journal: "European Journal of Heart Failure",
      citations: 0
    },
    {
      authors: "Al Jarallah, M., Rajan, R., … Tabatabaei, G. A.",
      title: "Outcomes of cardiogenic shock in acute heart failure patients with reduced, mildly reduced, and preserved ejection fraction",
      journal: "European Journal of Heart Failure",
      citations: 0
    },
    {
      authors: "Al Jarallah, M., Rajan, R., … Al-Saber, A.",
      title: "Characteristics, outcomes and treatment of heart failure in women stratified by ejection fraction",
      journal: "European Journal of Heart Failure",
      citations: 0
    },
    {
      authors: "Al-Sharhan, A., Alsaber, A., … Setiya, P.",
      title: "The Influence of Governmental Support on Cyber-Security Adoption and Performance: The Mediation of Cyber Security and Technological Readiness",
      journal: "International Journal of Business Data Communications and Networking",
      volume: "19(1)",
      doi: "10.4018/IJBDCN.341264",
      citations: 11
    },
    {
      authors: "Al Jarallah, M., Abdulsalam, S., … Tse, G.",
      title: "Transcatheter aortic valve replacement in patients with chronic kidney disease: a multi-centre retrospective study",
      journal: "Annals of Medicine and Surgery",
      doi: "10.1097/MS9.0000000000001590",
      citations: 1
    },
    {
      authors: "Abdullah, A. A., Al-Sultan, A. T., & Alsaber, A.",
      title: "Optimising the management of arriving baggage at a Kuwait Airways passenger terminal using mathematical programming and simulation",
      journal: "Operations Research and Decisions",
      volume: "34(1)",
      pages: "1–16",
      doi: "10.37190/ORD240101",
      citations: 0
    },
    {
      authors: "Doush, I. A., Sultan, K., Alsaber, A., … Abdullah, A.",
      title: "Improving Neural Network Using Jaya Algorithm with Opposite Learning for Air Quality Prediction",
      journal: "Lecture Notes in Networks and Systems",
      volume: "822",
      pages: "597–606",
      doi: "10.1007/978-3-031-47721-8_40",
      citations: 0
    },
    {
      authors: "Al-Sultan, A. T., & Alsaber, A.",
      title: "Improving passenger satisfaction at Kuwait International Airport by using multi-objective optimisation",
      journal: "International Journal of Operational Research",
      volume: "51(2)",
      pages: "166–188",
      doi: "10.1504/IJOR.2024.142254",
      citations: 0
    },
    {
      authors: "Alkhoder, F., Alsaber, A., & Nafea, R.",
      title: "Development of a structural model for sustainable environment training and knowledge transfer for Kuwaiti private organizations",
      journal: "Book Chapter",
      pages: "114–128",
      doi: "10.4324/9781003450238-12",
      citations: 0
    },
    {
      authors: "Almas, A., Alsaber, A., & Nafea, R.",
      title: "Understanding the factors that influence the intention of Kuwaiti entrepreneurs to use technology using the UTAUT model",
      journal: "Book Chapter",
      pages: "1–13",
      doi: "10.4324/9781003450238-1",
      citations: 0
    },
    {
      authors: "Alghannam, B., Alabdulrazzaq, H., … Alsaber, A.",
      title: "Bridging the skills gap: Identifying the business computing graduate competencies needed to enhance organisational performance through an IT managers' lens",
      journal: "Journal of Logistics, Informatics and Service Science",
      volume: "11(5)",
      pages: "189–208",
      doi: "10.33168/JLISS.2024.0512",
      citations: 0
    },
    {
      authors: "Gibreel, O., Alsaber, A. R., Mahenthiran, S., & Tahat, L.",
      title: "Factors and barriers to cloud computing adoption for small and medium-sized enterprises in Kuwait",
      journal: "World Journal of Science, Technology and Sustainable Development",
      volume: "19(3–4)",
      pages: "233–246",
      doi: "10.47556/J.WJSTSD.19.3-4.2024.9",
      citations: 0
    }
  ],
  "2023": [
    {
      authors: "Al Nokhatha, S., Alkindi, F., … Alsaber, A. R.",
      title: "Prevalence of Latent Tuberculosis Infection Among Rheumatology Patients and Management Practices in the United Arab Emirates: A Single-Center Retrospective Cohort Study",
      journal: "Cureus",
      doi: "10.7759/CUREUS.50581",
      citations: 4
    },
    {
      authors: "Alawadhi, B., Alsaber, A., … Aldei, A.",
      title: "Adherence to the Mediterranean diet is associated with a reduced DAS28 index among patients with rheumatoid arthritis: Case study from KRRD",
      journal: "International Journal of Rheumatic Diseases",
      volume: "26(12)",
      pages: "2430–2440",
      doi: "10.1111/1756-185X.14928",
      citations: 10
    },
    {
      authors: "Alsaber, A., Alsahli, R., … Setiya, P.",
      title: "Evaluation of various machine learning prediction methods for particulate matter PM10 in Kuwait",
      journal: "International Journal of Information Technology",
      volume: "15(8)",
      pages: "4505–4519",
      doi: "10.1007/S41870-023-01521-2",
      citations: 6
    },
    {
      authors: "AlObaid, L., Rajan, R., … Al-Saber, A.",
      title: "Morbidity and mortality of acute heart failure patients stratified by mitral regurgitation in the Arabian Gulf: Observations from the Gulf acute heart failure registry (Gulf CARE)",
      journal: "Heliyon",
      volume: "9(12)",
      doi: "10.1016/J.HELIYON.2023.E22175",
      citations: 0
    },
    {
      authors: "Alkandari, I., Alsaeed, F., … Alqatan, A.",
      title: "Determinants of employees' turnover intention",
      journal: "Journal of Governance and Regulation",
      volume: "12(4)",
      pages: "29–37",
      doi: "10.22495/JGRV12I4ART3",
      citations: 0
    },
    {
      authors: "Alsaber, A., AlHerz, A., … Abutiban, F.",
      title: "Identifying Important Clinical Features for Predicting Remission in Patients with Rheumatoid Arthritis Treated with Biologics Using Machine Learning Model",
      journal: "Arthritis & Rheumatology",
      citations: 0
    },
    {
      authors: "Al-Mazedi, M., Rajan, R., … Kobalava, Z.",
      title: "Disease activity in rheumatoid arthritis patients stratified by hemoglobin levels: A multi-center study",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2023-EULAR.5739",
      citations: 0
    },
    {
      authors: "Al-Shamali, S., Al-Sabah, M., & Alsaber, A.",
      title: "Application of the theory of planned behavior: The role of family and patients with rheumatoid arthritis",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2023-EULAR.1836",
      citations: 1
    },
    {
      authors: "Alawadhi, B., Alsaber, A., … Abutiban, F.",
      title: "Adherence to the Mediterranean diet is associated with a reduced DAS-28 index among patients with rheumatoid arthritis",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2023-EULAR.3967",
      citations: 0
    },
    {
      authors: "Alsaber, A., Al-Herz, A., … Behbehani, H.",
      title: "Identifying important clinical features for predicting remission in patients with rheumatoid arthritis treated with biologics using machine learning model",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2023-EULAR.3265",
      citations: 2
    },
    {
      authors: "Alkhudir, D., Al-Herz, A., … Alsaber, A.",
      title: "Is Serum Uric Acid Level Associated with Disease Activity in Rheumatoid Arthritis Patients?",
      journal: "Open Access Rheumatology: Research and Reviews",
      volume: "15",
      pages: "223–230",
      doi: "10.2147/OARRR.S418814",
      citations: 4
    },
    {
      authors: "Quiroz-Reyes, M. A., Quiroz-Gonzalez, E. A., … Lima-Gomez, V.",
      title: "Postoperative analysis of macular perfusional status in giant retinal tear-related retinal detachments",
      journal: "Book Chapter",
      pages: "177–205",
      doi: "10.2174/9789815124095123010012",
      citations: 0
    },
    {
      authors: "Dashti, A. A., Al-Kandari, A., Alsaber, A. R., & Al-Shallal, A.",
      title: "The influence of the tools of liberalism and the clash of civilizations on Arabs' perceptions of the United States of America",
      journal: "Asian Journal for Public Opinion Research",
      volume: "11(4)",
      pages: "327–357",
      doi: "10.15206/ajpor.2023.11.4.327",
      citations: 0
    },
    {
      authors: "Gibreel, O., Alsaber, A. R., Mahenthiran, S., & Tahat, L.",
      title: "An exploratory study on the factors and barriers to cloud computing adoption by small and medium-sized enterprises in Kuwait",
      journal: "Outlook",
      volume: "19",
      pages: "133–144",
      doi: "10.47556/B.OUTLOOK2023.19.9",
      citations: 0
    }
  ],
  "2022": [
    {
      authors: "Al-Shamali, S., Al-Shamali, A., Alsaber, A., … Alaya, A.",
      title: "Impact of Organizational Culture on Academics' Readiness and Behavioral Intention to Implement eLearning Changes in Kuwaiti Universities during COVID-19",
      journal: "Sustainability",
      volume: "14(23)",
      doi: "10.3390/SU142315824",
      citations: 21
    },
    {
      authors: "Alsaber, A. R., Setiya, P., … Pan, J.",
      title: "Exploring the impact of air pollution on COVID-19 admitted cases (Correction)",
      journal: "Japanese Journal of Statistics and Data Science",
      volume: "5(2)",
      pages: "719–720",
      doi: "10.1007/S42081-022-00174-Y",
      citations: 0
    },
    {
      authors: "Alostath, M. H., Alsaber, A. R., & Setiya, P.",
      title: "Different statistical methods for predicting NASDAQ 100 using univariate time series approaches",
      journal: "International Journal of Agricultural and Statistical Sciences",
      volume: "18(2)",
      pages: "507–513",
      citations: 1
    },
    {
      authors: "Alroomi, M., Alsaber, A., … Aboelhassan, W.",
      title: "In-hospital Mortality Rates in SARS-CoV-2 Patients Treated with Enoxaparin and Heparin",
      journal: "Clinical and Applied Thrombosis/Hemostasis",
      volume: "28",
      doi: "10.1177/10760296221131802",
      citations: 1
    },
    {
      authors: "Al-Dashti, F., Alkandari, A. M., … Al-Saber, A.",
      title: "COVID-19 Pandemic: Assessment of Behavior and Attitudes in Medical Waste Management Among Healthcare Workers in Kuwait",
      journal: "International Journal of Electronic Government Research",
      doi: "10.4018/IJEGR.313176",
      citations: 6
    },
    {
      authors: "Al-Mazedi, M. S., Rajan, R., … Tse, G.",
      title: "Neutrophil to lymphocyte ratio and in-hospital mortality among patients with SARS-CoV-2: A retrospective study",
      journal: "Annals of Medicine and Surgery",
      volume: "82",
      doi: "10.1016/J.AMSU.2022.104748",
      citations: 7
    },
    {
      authors: "AlHussainan, O. N., AlFayyadh, M. A., … Alkandari, A. M.",
      title: "The Factors of E-Government Service Quality in Kuwait During the Coronavirus Disease 2019 Pandemic",
      journal: "International Journal of Electronic Government Research",
      doi: "10.4018/IJEGR.311417",
      citations: 16
    },
    {
      authors: "Rajan, R., Soman, S. O., … Vijayaraghavan, G.",
      title: "Validation of R-hf risk score for risk stratification in ischemic heart failure patients: A prospective cohort study",
      journal: "Annals of Medicine and Surgery",
      volume: "80",
      doi: "10.1016/J.AMSU.2022.104333",
      citations: 1
    },
    {
      authors: "Alotaibi, N., Alroomi, M., … Abdullah, M.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by the use of corticosteroid",
      journal: "Annals of Medicine and Surgery",
      volume: "80",
      doi: "10.1016/J.AMSU.2022.104105",
      citations: 0
    },
    {
      authors: "Al-Jarallah, M., Rajan, R., … Zhanna, K. D.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by sex differences: A retrospective cross-sectional cohort study",
      journal: "Annals of Medicine and Surgery",
      volume: "79",
      doi: "10.1016/J.AMSU.2022.104026",
      citations: 4
    },
    {
      authors: "Alsaber, A. R., Setiya, P., … Pan, J.",
      title: "Exploring the impact of air pollution on COVID-19 admitted cases: Evidence from vector error correction model (VECM)",
      journal: "Japanese Journal of Statistics and Data Science",
      volume: "5(1)",
      pages: "379–406",
      doi: "10.1007/S42081-022-00165-Z",
      citations: 4
    },
    {
      authors: "Jamal, M. H., Al Ben Ali, S., … Al-Sabah, S.",
      title: "The Association of Gastroesophageal Reflux Disease and Dumping Postsleeve Gastrectomy",
      journal: "Bariatric Surgical Practice and Patient Care",
      volume: "17(2)",
      pages: "97–102",
      doi: "10.1089/BARI.2021.0051",
      citations: 0
    },
    {
      authors: "Alsaber, A., Al-Herz, A., … Al-Sultan, A.",
      title: "Long-run relationship assessment of air pollutants on rheumatoid arthritis disease activity score: Evidence from the VECM approach",
      journal: "Annals of the Rheumatic Diseases",
      doi: "10.1136/ANNRHEUMDIS-2022-EULAR.3667",
      citations: 0
    },
    {
      authors: "Alqaisi, T., Alsaber, A. R., … Al-Abdulrazzaq, D.",
      title: "Glycemic Control Two Years after Diagnosis in Children with Type 1 Diabetes In Kuwait",
      journal: "Diabetes",
      doi: "10.2337/DB22-1030-P",
      citations: 0
    },
    {
      authors: "Al Balool, J., Al Jarallah, M., … Brady, P. A.",
      title: "Clinical outcomes of transcatheter aortic valve replacement stratified by left ventricular ejection fraction: A single centre pilot study",
      journal: "Annals of Medicine and Surgery",
      volume: "77",
      doi: "10.1016/J.AMSU.2022.103712",
      citations: 4
    },
    {
      authors: "Al Saleh, M., Alotaibi, N., … Alroomi, M.",
      title: "Risk Factors for Mortality in Patients with COVID-19: The Kuwait Experience",
      journal: "Medical Principles and Practice",
      volume: "31(2)",
      pages: "180–186",
      doi: "10.1159/000522166",
      citations: 5
    },
    {
      authors: "Alroomi, M., Rajan, R., … Almutairi, F.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by gamma-glutamyl transferase levels",
      journal: "Journal of Clinical Laboratory Analysis",
      doi: "10.1002/JCLA.24291",
      citations: 1
    },
    {
      authors: "Alroomi, M., Rajan, R., … Abdelnaby, H.",
      title: "Ferritin level: A predictor of severity and mortality in hospitalized COVID-19 patients",
      journal: "Immunity, Inflammation and Disease",
      doi: "10.1002/IID3.561",
      citations: 48
    }
  ],
  "2021": [
    {
      authors: "Abdelnaby, H., Aboelhassan, W., … Mahmoud Fouad, A.",
      title: "Outcomes of tocilizumab therapy in severe or critical COVID-19 patients: A retrospective cohort, single-centre study",
      journal: "Tropical Medicine and International Health",
      volume: "26(12)",
      pages: "1689–1699",
      doi: "10.1111/tmi.13685",
      citations: 10
    },
    {
      authors: "Al-Hurban, A., Khader, S., Alsaber, A., & Pan, J.",
      title: "Air quality assessment in the state of Kuwait during 2012 to 2017",
      journal: "Atmosphere",
      volume: "12(6)",
      doi: "10.3390/atmos12060678",
      citations: 15
    },
    {
      authors: "Al-Herz, A., Saleh, K., … Alsaber, A.",
      title: "A comparison of rheumatoid arthritis patients in Kuwait with other populations: Results from the KRRD registry",
      journal: "British Journal of Medicine and Medical Research",
      volume: "31(10)",
      pages: "1–14",
      citations: 0
    },
    {
      authors: "Alsaber, A., Pan, J., … KRRD Group",
      title: "Handling missing data in a rheumatoid arthritis registry using random forest approach",
      journal: "International Journal of Rheumatic Diseases",
      volume: "24(9)",
      pages: "1156–1167",
      doi: "10.1111/1756-185X.14176",
      citations: 8
    },
    {
      authors: "Al-Jarallah, M., Rajan, R., … Tse, G.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by hemoglobin levels: A retrospective study",
      journal: "eJHaem",
      volume: "2(3)",
      pages: "335–339",
      doi: "10.1002/jha2.226",
      citations: 5
    },
    {
      authors: "Alroomi, M., Rajan, R., … Tse, G.",
      title: "In-hospital mortality in SARS-CoV-2 stratified by serum 25-hydroxyvitamin D levels: A retrospective study",
      journal: "Journal of Clinical Medicine",
      volume: "10(17)",
      doi: "10.3390/jcm10173809",
      citations: 12
    },
    {
      authors: "Al-Jarallah, M., Rajan, R., … Brady, P. A.",
      title: "Validation of HAS-BLED score in patients with atrial fibrillation on direct oral anticoagulants",
      journal: "Annals of Medicine and Surgery",
      volume: "66",
      doi: "10.1016/j.amsu.2021.102376",
      citations: 3
    },
    {
      authors: "Al-Herz, A., Saleh, K., … Alsaber, A.",
      title: "Baseline characteristics of patients with rheumatoid arthritis in Kuwait: Data from the KRRD registry",
      journal: "Mediterranean Journal of Rheumatology",
      volume: "32(2)",
      pages: "126–133",
      doi: "10.31138/mjr.32.2.126",
      citations: 5
    }
  ]
};

const publicationMetrics = {
  hIndex: 14,
  totalCitations: 581,
  totalPublications: 112,
  scopusDocuments: 86
};

export default function Home() {
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({
    "2025": true,
    "2024": false,
    "2023": false,
    "2022": false,
    "2021": false
  });
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleYear = (year: string) => {
    setExpandedYears(prev => ({ ...prev, [year]: !prev[year] }));
  };

  const displayedPublications = Object.values(publications).flat().length;

  const handleDownloadWord = () => {
    // Generate Word document content
    const allPubs = Object.entries(publications).flatMap(([year, pubs]) => 
      pubs.map(pub => `<p style="margin-left: 0.5in; text-indent: -0.5in; margin-bottom: 12pt;">${pub.authors} (${year}). ${pub.title}. <i>${pub.journal}</i>. https://doi.org/${pub.doi}</p>`)
    ).join('');

    const grants = [
      { source: "KFAS External Grant", year: "2023", title: "Assessing the relationship between air pollutants and rheumatoid arthritis disease activity score.", role: "PI", amount: "7,030" },
      { source: "Kuwait University External Grant", year: "2023", title: "Studying the impact of social digitalization capabilities on the affective well-being of academics at Kuwaiti universities.", role: "Co-I", amount: "4,000" },
      { source: "AUK Internal Grant", year: "2022", title: "Air quality prediction using neural networks enhanced with Gray Wolf Optimizer during the COVID-19 pandemic.", role: "PI", amount: "500" },
      { source: "KFAS External Grant", year: "2025", title: "Enhancing Government Digital Transformation: Investigating the Role of Personal Skills, Data Literacy, and Digital Entrepreneurship.", role: "PI", amount: "4,800" },
      { source: "KFAS External Grant", year: "2025", title: "Artificially Intelligent Hemodynamics for AAA Growth Modeling.", role: "Co-I", amount: "9,600" },
      { source: "Kuwait University Grant", year: "2025", title: "Measuring the prevalence probability of ADHD among students in Kuwait.", role: "Co-PI", amount: "7,500" },
      { source: "Kuwait University Grant", year: "2025", title: "Immunohistochemical study on PDGFRA-mutant gastrointestinal stromal tumors.", role: "Co-PI", amount: "4,000" },
      { source: "AUK Grant", year: "2025", title: "The Role of Security in Mobile Payment Platforms in Emerging Markets.", role: "Co-PI", amount: "2,500" },
      { source: "AUK Grant", year: "2025", title: "Implementing a Trained GPT for Math Tutoring in Math 102.", role: "Co-PI", amount: "500" }
    ];

    const grantsHtml = grants.map(g => 
      `<p style="margin-bottom: 8pt;"><b>${g.source} (${g.year})</b> - ${g.role}<br/>${g.title}<br/>KWD ${g.amount}</p>`
    ).join('');

    const htmlContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>Ahmad R. Alsaber - Academic Portfolio</title>
        <style>
          body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.5; margin: 1in; }
          h1 { font-size: 18pt; text-align: center; margin-bottom: 6pt; }
          h2 { font-size: 14pt; border-bottom: 1px solid #1e3a5f; padding-bottom: 4pt; margin-top: 18pt; margin-bottom: 12pt; color: #1e3a5f; }
          h3 { font-size: 12pt; margin-top: 12pt; }
          p { margin-bottom: 6pt; text-align: justify; }
          .center { text-align: center; }
          .contact { text-align: center; font-size: 10pt; margin-bottom: 18pt; }
        </style>
      </head>
      <body>
        <h1>Ahmad R. Alsaber, Ph.D.</h1>
        <p class="center"><b>Statistics and Data Science</b></p>
        <p class="contact">
          College of Business and Economics, American University of Kuwait<br/>
          15 Salem Al Mubarak St, Salmiya, Kuwait<br/>
          Email: aalsaber@auk.edu.kw | ORCID: 0000-0001-9478-0404
        </p>

        <h2>Professional Summary</h2>
        <p>Accomplished Statistician and Data Scientist with over 15 years of progressive experience in quantitative analysis, statistical modeling, and applied research across academia, healthcare, and industry. Currently serving as Assistant Professor of Statistics and Director of Institutional Effectiveness and Planning at American University of Kuwait.</p>

        <h2>Education</h2>
        <p><b>Ph.D. in Statistics</b> — University of Leeds, UK (2019)<br/>
        Thesis: Statistical Methods for Rheumatoid Arthritis Studies in Kuwait</p>
        <p><b>M.Sc. in Applied Statistics</b> — California State University, Long Beach (2014)</p>
        <p><b>B.Sc. in Statistics</b> — Kuwait University (2008)</p>

        <h2>Research Metrics (Scopus)</h2>
        <p>H-index: 14 | Total Citations: 581 | Total Publications: 112</p>

        <h2>Publications (APA 7th Edition)</h2>
        ${allPubs}

        <h2>Competitive Research Grants</h2>
        <p>Total Funding: KWD 40,430</p>
        ${grantsHtml}

        <h2>Awards & Recognition</h2>
        <p><b>Best Researcher Faculty Intellectual Recognition Award</b><br/>
        American University of Kuwait, 2024</p>

        <h2>Research Areas</h2>
        <p>Biostatistics & Epidemiology • Machine Learning & AI • Environmental Health Statistics • Bayesian Methods • Clinical Trials • Time Series Analysis</p>

        <h2>Technical Skills</h2>
        <p><b>Languages:</b> R, Python, SAS, SPSS, Stata, SQL, Julia</p>
        <p><b>Machine Learning:</b> TensorFlow, PyTorch, Scikit-learn, XGBoost</p>
        <p><b>Visualization:</b> Tableau, Power BI, ggplot2, Plotly, D3.js</p>

      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'application/msword' });
    saveAs(blob, 'Alsaber_AR_Academic_Portfolio.doc');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[hsl(220,25%,8%)]">
      <header className="border-b-2 border-primary bg-white/98 dark:bg-[hsl(220,25%,8%)]/98 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-2 md:py-3">
          <div className="flex items-center justify-between">
            <div className="running-header text-[10px] md:text-xs">
              Alsaber, A. R.
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <nav className="hidden md:flex items-center gap-6 text-xs font-serif font-medium text-muted-foreground uppercase tracking-wide">
                <a href="#about" className="hover:text-primary transition-colors" data-testid="nav-about">Abstract</a>
                <a href="#education" className="hover:text-primary transition-colors" data-testid="nav-education">Education</a>
                <a href="#publications" className="hover:text-primary transition-colors" data-testid="nav-publications">Publications</a>
                <a href="#expertise" className="hover:text-primary transition-colors" data-testid="nav-expertise">Expertise</a>
                <a href="#contact" className="hover:text-primary transition-colors" data-testid="nav-contact">Contact</a>
              </nav>
              {mounted && (
                <>
                  <button
                    onClick={handleDownloadWord}
                    className="p-1.5 rounded-sm border border-border bg-card hover:bg-muted transition-colors print:hidden"
                    data-testid="button-download-word"
                    aria-label="Download Word Document"
                    title="Download Portfolio (Word)"
                  >
                    <Download className="w-4 h-4 text-foreground" />
                  </button>
                  <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="p-1.5 rounded-sm border border-border bg-card hover:bg-muted transition-colors"
                    data-testid="button-theme-toggle"
                    aria-label="Toggle theme"
                  >
                    {theme === "dark" ? (
                      <Sun className="w-4 h-4 text-foreground" />
                    ) : (
                      <Moon className="w-4 h-4 text-foreground" />
                    )}
                  </button>
                </>
              )}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-1.5 rounded-sm border border-border bg-card hover:bg-muted transition-colors"
                data-testid="button-mobile-menu"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4 text-foreground" />
                ) : (
                  <Menu className="w-4 h-4 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-white dark:bg-[hsl(220,25%,8%)]"
          >
            <nav className="flex flex-col px-4 py-3 space-y-3 text-sm font-serif text-muted-foreground">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors uppercase tracking-wide">Abstract</a>
              <a href="#education" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors uppercase tracking-wide">Education</a>
              <a href="#publications" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors uppercase tracking-wide">Publications</a>
              <a href="#grants" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors uppercase tracking-wide">Grants</a>
              <a href="#expertise" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors uppercase tracking-wide">Expertise</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition-colors uppercase tracking-wide">Contact</a>
            </nav>
          </motion.div>
        )}
      </header>

      <div ref={contentRef} className="pdf-content">
      <main>
        <section className="py-8 md:py-16">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <div className="journal-article-header py-6 md:py-8">
              <p className="text-[10px] md:text-xs font-serif tracking-[0.15em] md:tracking-[0.2em] uppercase text-muted-foreground mb-3 md:mb-4">
                Curriculum Vitae
              </p>
              <h1 className="font-display text-2xl md:text-4xl font-bold text-foreground leading-tight mb-3 md:mb-4">
                Ahmad R. Alsaber, Ph.D.
              </h1>
              <p className="font-serif text-base md:text-lg text-muted-foreground">
                Statistics and Data Science
              </p>
              <p className="font-serif text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">
                College of Business and Economics, American University of Kuwait
              </p>
              <p className="font-serif text-xs md:text-sm text-muted-foreground mt-1">
                15 Salem Al Mubarak St, Salmiya, Kuwait
              </p>
            </div>
            
            <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-8 items-start mt-6 md:mt-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative mx-auto md:mx-0"
              >
                <div className="w-32 h-40 md:w-48 md:h-60 overflow-hidden border-2 border-primary/30">
                  <img 
                    src={profileImage} 
                    alt="Dr. Ahmad R. Alsaber"
                    className="w-full h-full object-cover object-top grayscale-[20%]"
                    data-testid="img-profile"
                  />
                </div>
              </motion.div>

              <div className="space-y-4 md:space-y-5">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <h2 className="section-heading">Professional Summary</h2>
                  <p className="font-serif text-sm md:text-base leading-relaxed text-foreground/90 text-justify">
                    Accomplished Statistician and Data Scientist with over <strong>15 years of progressive experience</strong> in quantitative analysis, statistical modeling, and applied research across academia, healthcare, and industry.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Research Areas</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Statistics", "Data Science", "Applied Research", "Healthcare Analytics"].map((tag) => (
                      <span 
                        key={tag}
                        className="px-2 py-1 text-xs font-serif tracking-wide bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="pt-4 border-t border-border"
                >
                  <h3 className="font-serif text-xs md:text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2 md:mb-3">Academic Profiles</h3>
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm font-serif">
                    <a href="https://orcid.org/0000-0001-9478-0404" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1" data-testid="link-orcid">
                      ORCID <ExternalLink className="w-3 h-3" />
                    </a>
                    <span className="text-border">|</span>
                    <a href="https://www.scopus.com/authid/detail.uri?authorId=57204865320" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1" data-testid="link-scopus">
                      Scopus <ExternalLink className="w-3 h-3" />
                    </a>
                    <span className="text-border">|</span>
                    <a href="https://www.webofscience.com/wos/author/rid/LWJ-9862-2024" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1" data-testid="link-wos">
                      Web of Science <ExternalLink className="w-3 h-3" />
                    </a>
                    <span className="text-border">|</span>
                    <a href="https://www.linkedin.com/in/ahmad-alsaber-phd-a11b7925/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1" data-testid="link-linkedin">
                      LinkedIn <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-8 md:py-12 bg-white dark:bg-[hsl(220,25%,8%)]">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h2 className="section-heading">Abstract</h2>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="font-serif text-base leading-relaxed text-foreground/85 space-y-4 text-justify">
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

        <section id="publications" className="py-16 bg-white dark:bg-[hsl(220,25%,8%)]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-8">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Publications</h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-card border border-border p-4 rounded-sm text-center">
                  <div className="font-display text-3xl font-bold text-primary">{publicationMetrics.hIndex}</div>
                  <div className="text-sm text-muted-foreground mt-1">H-Index</div>
                </div>
                <div className="bg-card border border-border p-4 rounded-sm text-center">
                  <div className="font-display text-3xl font-bold text-primary">{publicationMetrics.totalCitations}</div>
                  <div className="text-sm text-muted-foreground mt-1">Total Citations</div>
                </div>
                <div className="bg-card border border-border p-4 rounded-sm text-center">
                  <div className="font-display text-3xl font-bold text-primary">{publicationMetrics.totalPublications}</div>
                  <div className="text-sm text-muted-foreground mt-1">Total Publications</div>
                </div>
                <div className="bg-card border border-border p-4 rounded-sm text-center">
                  <div className="font-display text-3xl font-bold text-primary">{publicationMetrics.scopusDocuments}</div>
                  <div className="text-sm text-muted-foreground mt-1">Scopus Documents</div>
                </div>
              </div>
              
              <p className="text-center text-sm text-muted-foreground font-serif italic">
                Metrics from Scopus. Showing {displayedPublications} selected publications below. Click each year to expand.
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
                            {pub.citations > 0 && (
                              <span className="ml-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                                <TrendingUp className="w-3 h-3" />
                                {pub.citations} citations
                              </span>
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

        <section id="awards" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Awards & Recognition</h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border-2 border-primary/20 p-8 rounded-sm"
              data-testid="award-main"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 bg-primary/20 rounded-full">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Best Researcher Faculty Intellectual Recognition Award
                  </h3>
                  <p className="text-accent font-medium mb-3">American University of Kuwait • 2024</p>
                  <p className="font-serif text-muted-foreground leading-relaxed">
                    Honored with the inaugural Faculty Intellectual Recognition award for outstanding research contributions, 
                    marking the first year this prestigious recognition was established at AUK.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="grants" className="py-16 bg-white dark:bg-[hsl(220,25%,8%)]">
          <div className="max-w-5xl mx-auto px-4 md:px-6">
            <div className="academic-divider mb-8 md:mb-12">
              <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground px-4">Competitive Research Grants</h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-serif text-sm md:text-base text-muted-foreground mb-8 leading-relaxed"
            >
              Principal Investigator (PI) or Co-Investigator (Co-I) on competitive research grants and institutional projects:
            </motion.p>

            <div className="space-y-4">
              {[
                {
                  source: "KFAS External Grant",
                  year: "2023",
                  title: "Assessing the relationship between air pollutants and rheumatoid arthritis disease activity score.",
                  role: "PI",
                  amount: "7,030"
                },
                {
                  source: "Kuwait University External Grant",
                  year: "2023",
                  title: "Studying the impact of social digitalization capabilities on the affective well-being of academics at Kuwaiti universities.",
                  role: "Co-I",
                  amount: "4,000"
                },
                {
                  source: "AUK Internal Grant",
                  year: "2022",
                  title: "Air quality prediction using neural networks enhanced with Gray Wolf Optimizer during the COVID-19 pandemic: a Kuwait case study.",
                  role: "PI",
                  amount: "500"
                },
                {
                  source: "KFAS External Grant",
                  year: "2025",
                  title: "Enhancing Government Digital Transformation: Investigating the Role of Personal Skills, Data Literacy, and Digital Entrepreneurship in Improving Public Sector Performance in Kuwait.",
                  role: "PI",
                  amount: "4,800"
                },
                {
                  source: "KFAS External Grant",
                  year: "2025",
                  title: "Artificially Intelligent Hemodynamics for AAA Growth Modeling.",
                  role: "Co-I",
                  collaborator: "PI: Dr. Helmi Temimi, Abdullah Al Salem University",
                  amount: "9,600"
                },
                {
                  source: "Kuwait University Grant",
                  year: "2025",
                  title: "Measuring the prevalence probability of ADHD among male and female students at elementary and middle public schools in Kuwait and its relationship with demographic variables.",
                  role: "Co-PI",
                  collaborator: "PI: Dr. Hamad Alaslawi",
                  projectNo: "RX01/24",
                  amount: "7,500"
                },
                {
                  source: "Kuwait University Grant",
                  year: "2025",
                  title: "Immunohistochemical study on PDGFRA-mutant gastrointestinal stromal tumors (GISTs).",
                  role: "Co-PI",
                  collaborator: "PI: Dr. Rola Ali",
                  projectNo: "MG01/24",
                  amount: "4,000"
                },
                {
                  source: "AUK Grant",
                  year: "2025",
                  title: "The Role of Security in Mobile Payment Platforms in Emerging Markets: A Comparative Study of Gulf States.",
                  role: "Co-PI",
                  collaborator: "PI: Sarah AlShamali",
                  amount: "2,500"
                },
                {
                  source: "AUK Grant",
                  year: "2025",
                  title: "Implementing a Trained GPT for Math Tutoring in Math 102: Enhancing Learning Outcomes through AI at AUK.",
                  role: "Co-PI",
                  collaborator: "PI: Leen Maher T. Taha",
                  amount: "500"
                }
              ].map((grant, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="border-l-4 border-primary/40 pl-4 md:pl-6 py-3 hover:border-primary transition-colors group"
                  data-testid={`grant-item-${index}`}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {grant.source}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">{grant.year}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      grant.role === 'PI' 
                        ? 'bg-accent/20 text-accent' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {grant.role}
                    </span>
                  </div>
                  <p className="font-serif text-sm md:text-base text-foreground leading-relaxed mb-2 group-hover:text-primary/90 transition-colors">
                    {grant.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    {grant.collaborator && (
                      <span className="italic">{grant.collaborator}</span>
                    )}
                    {grant.projectNo && (
                      <span>Project No. {grant.projectNo}</span>
                    )}
                    <span className="font-semibold text-accent">
                      KWD {grant.amount}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4"
            >
              <div className="text-sm text-muted-foreground font-serif">
                <span className="font-semibold text-foreground">9</span> Competitive Grants
              </div>
              <div className="text-sm font-semibold text-accent">
                Total Funding: KWD 40,430
              </div>
            </motion.div>
          </div>
        </section>

        <section id="initiatives" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Strategic Initiatives</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Brain,
                  title: "AI Adoption & LLM Deployment",
                  period: "2024–2025",
                  items: [
                    "Led ChatGPT-EDU institutional integration at AUK",
                    "Developed custom GPTs and AI workflows for faculty, staff, and students",
                    "Created AI governance protocols and evaluation metrics"
                  ]
                },
                {
                  icon: Sparkles,
                  title: "ESG Reporting & Analytics",
                  period: "2024–2025",
                  items: [
                    "Oversaw ESG data collection and reporting",
                    "Developed automated ESG dashboards",
                    "Aligned sustainability indicators with institutional goals"
                  ]
                },
                {
                  icon: Database,
                  title: "Data Governance & Predictive Analytics",
                  period: "Ongoing",
                  items: [
                    "Designed university-wide data governance policy",
                    "Built ML models for enrollment forecasting and retention prediction",
                    "Implemented course performance analytics systems"
                  ]
                },
                {
                  icon: Award,
                  title: "Accreditation Leadership",
                  period: "MSCHE, AACSB, QS",
                  items: [
                    "Produced institutional evidence and KPI dashboards",
                    "Developed strategic assessment metrics",
                    "Integrated AI-based analytics into accreditation processes"
                  ]
                },
                {
                  icon: Users,
                  title: "AUK Data Club",
                  period: "Founder & Mentor",
                  items: [
                    "Guided students to win datathons",
                    "Mentored students to publish peer-reviewed work",
                    "Training in ML, data engineering, AI ethics, and research methods"
                  ]
                },
                {
                  icon: Lightbulb,
                  title: "Capacity Building Programs",
                  period: "Ongoing",
                  items: [
                    "Faculty training workshops in data analytics and AI adoption",
                    "Grant writing training and proposal support",
                    "Cross-institutional research collaborations"
                  ]
                }
              ].map((initiative, index) => (
                <motion.div
                  key={initiative.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-card border border-border p-6 rounded-sm"
                  data-testid={`initiative-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-sm shrink-0">
                      <initiative.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                        {initiative.title}
                      </h3>
                      <p className="text-sm text-accent font-medium mb-3">{initiative.period}</p>
                      <ul className="space-y-1">
                        {initiative.items.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <ChevronRight className="w-3 h-3 mt-1 text-accent shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Featured Projects</h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "CHAOS Scale for ADHD Monitoring Study",
                  client: "Kuwaiti Association for Learning Differences (KALD)",
                  period: "August 2023 – February 2024",
                  description: "Led a large-scale cross-sectional validity study assessing ADHD symptoms in 2,600+ school-aged children across Kuwait.",
                  impact: "Improved local accuracy of ADHD diagnosis by 86%, providing a validated tool for educators, clinicians, and policymakers."
                },
                {
                  title: "Household Energy Consumption Study",
                  client: "Kuwait Institute for Scientific Research (KISR)",
                  period: "November 2022 – January 2023",
                  description: "Conducted a nationwide study analyzing factors driving domestic electricity consumption across all governorates.",
                  impact: "Insights for targeted energy efficiency strategies and policy planning for Kuwait's energy sustainability."
                },
                {
                  title: "Job Skills Gap in Private Sector",
                  client: "Kuwait Institute for Scientific Research (KISR)",
                  period: "July 2022 – September 2022",
                  description: "Designed and implemented a large-scale survey of 450 private sector companies to assess the gap between higher education outcomes and labor market needs.",
                  impact: "Delivered an automated, dynamic reporting system to support decision-making and workforce development strategies."
                },
                {
                  title: "Kuwait Vision 2035 Productivity Project",
                  client: "Kuwait Institute for Scientific Research (KISR)",
                  period: "February 2021 – June 2021",
                  description: "Conducted a large-scale economic survey of 1,000 Kuwaiti companies to collect financial and productivity data.",
                  impact: "Evidence-based insights informing economic foundations of Kuwait Vision 2035 and private sector development."
                },
                {
                  title: "Kuwait Industrial Survey 2018",
                  client: "Public Authority for Industry (PAI)",
                  period: "August 2018 – January 2019",
                  description: "Led a comprehensive study providing an evidence-based overview of Kuwait's economy across four critical sectors.",
                  impact: "Strategic reference for policymakers and industry leaders in shaping Kuwait's industrial policy and economic vision."
                },
                {
                  title: "Employee Vision & Mission Awareness",
                  client: "Kuwait Oil Company (KOC)",
                  period: "June 2018 – September 2018",
                  description: "Assessed employee motivation, alignment, and sense of purpose within Operations Department in relation to strategic vision.",
                  impact: "Actionable insights to enhance employee engagement and strengthen alignment with organizational goals."
                }
              ].map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-card border border-border p-6 rounded-sm hover:shadow-md transition-shadow"
                  data-testid={`project-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-sm shrink-0 hidden md:block">
                      <Briefcase className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-foreground">
                            {project.title}
                          </h3>
                          <p className="text-sm text-primary font-medium">{project.client}</p>
                        </div>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded shrink-0">
                          {project.period}
                        </span>
                      </div>
                      <p className="font-serif text-sm text-foreground/80 mb-3">
                        {project.description}
                      </p>
                      <div className="flex items-start gap-2 text-sm">
                        <span className="font-semibold text-accent shrink-0">Impact:</span>
                        <span className="text-muted-foreground">{project.impact}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="py-16 bg-white dark:bg-[hsl(220,25%,8%)]">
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
                  icon: Building2,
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

        <section id="expertise" className="py-16 bg-white dark:bg-[hsl(220,25%,8%)]">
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
                  href="mailto:aalsaber@auk.edu.kw"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-background text-foreground rounded-sm font-medium hover:shadow-lg transition-all duration-300"
                  data-testid="button-email"
                >
                  <Mail className="w-4 h-4" />
                  aalsaber@auk.edu.kw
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

      <footer className="border-t border-border py-8 bg-white dark:bg-[hsl(220,25%,8%)]">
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
    </div>
  );
}
