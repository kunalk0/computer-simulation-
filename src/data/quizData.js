const quizData = {
    en: [
        {
            id: 1,
            question: "Which component is considered the 'brain' of the computer?",
            options: ["GPU", "CPU", "RAM", "PSU"],
            answer: "CPU",
            explanation: "The CPU (Central Processing Unit) executes instructions and controls data flow, acting as the brain."
        },
        {
            id: 2,
            question: "What does RAM stand for?",
            options: ["Read Access Memory", "Random Access Memory", "Rapid Action Memory", "Run All Memory"],
            answer: "Random Access Memory",
            explanation: "RAM stands for Random Access Memory. It is volatile memory used for temporary storage."
        },
        {
            id: 3,
            question: "Which component is responsible for rendering graphics in games?",
            options: ["CPU", "SSD", "GPU", "Motherboard"],
            answer: "GPU",
            explanation: "The GPU (Graphics Processing Unit) is specialized for parallel processing required for rendering images and 3D graphics."
        },
        {
            id: 4,
            question: "What happens to data in RAM when the power is turned off?",
            options: ["It is saved permanently", "It is lost", "It is compressed", "It is moved to the CPU"],
            answer: "It is lost",
            explanation: "RAM is volatile memory, meaning it requires power to maintain data. When power is lost, the data is wiped."
        },
        {
            id: 5,
            question: "Which component connects all other components together?",
            options: ["Case", "PSU", "Motherboard", "CPU"],
            answer: "Motherboard",
            explanation: "The Motherboard is the main circuit board that provides connections (buses) between all other components."
        },
        {
            id: 6,
            question: "What is the primary function of the PSU?",
            options: ["To store data", "To cool the CPU", "To convert AC power to DC power", "To process graphics"],
            answer: "To convert AC power to DC power",
            explanation: "The PSU (Power Supply Unit) converts high voltage AC power from the wall into stable DC power for the computer."
        },
        {
            id: 7,
            question: "Which of these is a type of long-term storage?",
            options: ["DDR4", "NVMe SSD", "LGA1700", "PCIe"],
            answer: "NVMe SSD",
            explanation: "NVMe SSDs are a type of non-volatile storage used for saving files and the OS permanently."
        },
        {
            id: 8,
            question: "Why do CPUs need a cooler?",
            options: ["To look cool", "To prevent overheating", "To speed up the internet", "To store more data"],
            answer: "To prevent overheating",
            explanation: "CPUs generate a lot of heat during operation. Without a cooler, they would overheat and fail or throttle."
        },
        {
            id: 9,
            question: "What does the 'Case' do?",
            options: ["Processes data", "Stores the OS", "Holds and protects components", "Powers the system"],
            answer: "Holds and protects components",
            explanation: "The Case (Chassis) provides a physical structure to hold components, protect them, and manage airflow."
        },
        {
            id: 10,
            question: "What is the first step when the computer boots up?",
            options: ["Load Windows", "Run a game", "POST (Power-On Self-Test)", "Connect to Wi-Fi"],
            answer: "POST (Power-On Self-Test)",
            explanation: "The BIOS/UEFI performs a POST to check if all hardware is functioning correctly before loading the OS."
        },
        {
            id: 11,
            question: "What is the primary function of a Monitor?",
            options: ["To type text", "To display visual output", "To store files", "To cool the system"],
            answer: "To display visual output",
            explanation: "The monitor connects to the GPU to display the user interface, games, and videos."
        },
        {
            id: 12,
            question: "Which switch type is common in mechanical gaming keyboards?",
            options: ["Membrane", "Red (Linear)", "Touchscreen", "Analog"],
            answer: "Red (Linear)",
            explanation: "Red switches are linear and smooth, making them popular for gaming due to their responsiveness."
        },
        {
            id: 13,
            question: "What does DPI measure in a mouse?",
            options: ["Battery life", "Click speed", "Sensitivity (Dots Per Inch)", "Weight"],
            answer: "Sensitivity (Dots Per Inch)",
            explanation: "DPI (Dots Per Inch) measures how sensitive the mouse is. Higher DPI means the cursor moves further with less physical movement."
        }
    ],
    mr: [
        {
            id: 1,
            question: "संगणकाचा 'मेंदू' कोणता घटक मानला जातो?",
            options: ["जीपीयू", "सीपीयू", "रॅम", "पीएसयू"],
            answer: "सीपीयू",
            explanation: "सीपीयू (सेंट्रल प्रोसेसिंग युनिट) सूचना कार्यान्वित करते आणि डेटा प्रवाह नियंत्रित करते, मेंदू म्हणून काम करते."
        },
        {
            id: 2,
            question: "RAM चा पूर्ण फॉर्म काय आहे?",
            options: ["रीड ऍक्सेस मेमरी", "रँडम ऍक्सेस मेमरी", "रॅपिड ऍक्शन मेमरी", "रन ऑल मेमरी"],
            answer: "रँडम ऍक्सेस मेमरी",
            explanation: "RAM म्हणजे रँडम ऍक्सेस मेमरी. ही तात्पुरत्या स्टोरेजसाठी वापरली जाणारी अस्थिर मेमरी आहे."
        },
        {
            id: 3,
            question: "गेममध्ये ग्राफिक्स रेंडरिंगसाठी कोणता घटक जबाबदार आहे?",
            options: ["सीपीयू", "एसएसडी", "जीपीयू", "मदरबोर्ड"],
            answer: "जीपीयू",
            explanation: "जीपीयू (ग्राफिक्स प्रोसेसिंग युनिट) प्रतिमा आणि 3D ग्राफिक्स रेंडरिंगसाठी आवश्यक समांतर प्रक्रियेसाठी विशेष आहे."
        },
        {
            id: 4,
            question: "वीज बंद केल्यावर रॅममधील डेटाचे काय होते?",
            options: ["तो कायमचा जतन होतो", "तो नष्ट होतो", "तो कॉम्प्रेस होतो", "तो सीपीयूमध्ये हलवला जातो"],
            answer: "तो नष्ट होतो",
            explanation: "रॅम ही अस्थिर मेमरी आहे, म्हणजेच डेटा राखण्यासाठी विजेची आवश्यकता असते. वीज गेल्यावर डेटा पुसला जातो."
        },
        {
            id: 5,
            question: "इतर सर्व घटकांना एकत्र जोडणारा घटक कोणता?",
            options: ["केस", "पीएसयू", "मदरबोर्ड", "सीपीयू"],
            answer: "मदरबोर्ड",
            explanation: "मदरबोर्ड हा मुख्य सर्किट बोर्ड आहे जो इतर सर्व घटकांमध्ये कनेक्शन (बसेस) प्रदान करतो."
        },
        {
            id: 6,
            question: "PSU चे प्राथमिक कार्य काय आहे?",
            options: ["डेटा साठवणे", "सीपीयू थंड करणे", "AC विजेचे DC विजेत रूपांतर करणे", "ग्राफिक्स प्रोसेस करणे"],
            answer: "AC विजेचे DC विजेत रूपांतर करणे",
            explanation: "PSU (पॉवर सप्लाय युनिट) भिंतीवरील उच्च व्होल्टेज AC विजेला संगणकासाठी स्थिर DC विजेत रूपांतरित करते."
        },
        {
            id: 7,
            question: "यापैकी कोणती दीर्घकालीन स्टोरेजची एक प्रकार आहे?",
            options: ["DDR4", "NVMe SSD", "LGA1700", "PCIe"],
            answer: "NVMe SSD",
            explanation: "NVMe SSD हे अ-अस्थिर स्टोरेजचे प्रकार आहेत जे फाइल्स आणि OS कायमस्वरूपी जतन करण्यासाठी वापरले जातात."
        },
        {
            id: 8,
            question: "सीपीयूला कूलरची आवश्यकता का आहे?",
            options: ["छान दिसण्यासाठी", "जास्त गरम होण्यापासून रोखण्यासाठी", "इंटरनेट वेगवान करण्यासाठी", "अधिक डेटा संग्रहित करण्यासाठी"],
            answer: "जास्त गरम होण्यापासून रोखण्यासाठी",
            explanation: "सीपीयू ऑपरेशन दरम्यान भरपूर उष्णता निर्माण करते. कूलरशिवाय ते जास्त गरम होईल आणि निकामी होईल किंवा थ्रॉटल होईल."
        },
        {
            id: 9,
            question: "'केस' काय करते?",
            options: ["डेटा प्रोसेस करते", "OS संग्रहित करते", "घटक ठेवते आणि संरक्षित करते", "सिस्टमला वीज पुरवते"],
            answer: "घटक ठेवते आणि संरक्षित करते",
            explanation: "केस (चेसिस) घटक ठेवण्यासाठी, त्यांचे संरक्षण करण्यासाठी आणि हवा प्रवाह व्यवस्थापित करण्यासाठी भौतिक संरचना प्रदान करते."
        },
        {
            id: 10,
            question: "संगणक बूट होताना पहिली पायरी कोणती आहे?",
            options: ["विंडोज लोड करणे", "गेम चालवणे", "POST (पॉवर-ऑन सेल्फ-टेस्ट)", "वाय-फायशी कनेक्ट करणे"],
            answer: "POST (पॉवर-ऑन सेल्फ-टेस्ट)",
            explanation: "BIOS/UEFI, OS लोड करण्यापूर्वी सर्व हार्डवेअर योग्यरित्या काम करत आहे का हे तपासण्यासाठी POST करते."
        },
        {
            id: 11,
            question: "मॉनिटरचे प्राथमिक कार्य काय आहे?",
            options: ["मजकूर टाइप करणे", "व्हिज्युअल आउटपुट प्रदर्शित करणे", "फाइल्स साठवणे", "सिस्टम थंड करणे"],
            answer: "व्हिज्युअल आउटपुट प्रदर्शित करणे",
            explanation: "मॉनिटर वापरकर्ता इंटरफेस, गेम्स आणि व्हिडिओ प्रदर्शित करण्यासाठी GPU शी कनेक्ट होतो."
        },
        {
            id: 12,
            question: "मेकॅनिकल गेमिंग कीबोर्डमध्ये कोणता स्विच प्रकार सामान्य आहे?",
            options: ["मेम्ब्रेन", "रेड (लिनियर)", "टचस्क्रीन", "अॅनालॉग"],
            answer: "रेड (लिनियर)",
            explanation: "रेड स्विचेस लिनियर आणि गुळगुळीत असतात, ज्यामुळे ते त्यांच्या प्रतिसादासाठी गेमिंगमध्ये लोकप्रिय आहेत."
        },
        {
            id: 13,
            question: "माउसमध्ये DPI काय मोजते?",
            options: ["बॅटरी आयुष्य", "क्लिक वेग", "संवेदनशीलता (डॉट्स पर इंच)", "वजन"],
            answer: "संवेदनशीलता (डॉट्स पर इंच)",
            explanation: "DPI (डॉट्स पर इंच) माउस किती संवेदनशील आहे हे मोजते. उच्च DPI म्हणजे कर्सर कमी हालचालीसह पुढे जातो."
        }
    ]
};

export const getQuizQuestions = (lang = 'en') => {
    return quizData[lang] || quizData.en;
};

// For backward compatibility
export const quizQuestions = quizData.en;
