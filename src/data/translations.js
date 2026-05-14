export const translations = {
    en: {
        // Navbar
        nav: {
            brand: 'SiliconSoul',
            learn: 'Learn',
            build: 'Build',
            simulate: 'Simulate',
            quiz: 'Quiz'
        },

        // Home Page
        home: {
            hero: {
                title: 'Master the Machine',
                subtitle: 'An interactive journey into the heart of the computer. Build, simulate, and understand every component.',
                startLearning: 'Start Learning',
                buildPC: 'Build PC'
            }
        },

        // Learn Page
        learn: {
            title: 'Component Library',
            subtitle: 'Explore the building blocks of a computer'
        },

        // Component Detail Page
        componentDetail: {
            specs: 'Specifications',
            details: 'Details',
            function: 'Function',
            internals: 'Internals',
            manufacturing: 'Manufacturing',
            interaction: 'How it Interacts'
        },

        // Builder Page
        builder: {
            title: 'PC Builder',
            subtitle: 'Build your computer by selecting components',
            instructions: 'Select components from the left and drag them to the build area',
            selectComponent: 'Select Component',
            buildArea: 'Build Area',
            completion: 'Build Complete!',
            completionMsg: 'Congratulations! You have built a complete PC.',
            reset: 'Reset Build',
            viewSimulator: 'View in Simulator'
        },

        // Simulator Page
        simulator: {
            title: 'System Simulator',
            subtitle: 'See how components work together',
            powerOn: 'Power On',
            powerOff: 'Power Off',
            reset: 'Reset',
            status: {
                off: 'System Off',
                booting: 'Booting...',
                running: 'System Running',
                post: 'POST - Checking Hardware',
                loadingOS: 'Loading Operating System',
                ready: 'Ready'
            }
        },

        // Quiz Page
        quiz: {
            title: 'Test Your Knowledge',
            subtitle: 'Answer questions about computer components',
            startQuiz: 'Start Quiz',
            nextQuestion: 'Next Question',
            submitAnswer: 'Submit Answer',
            viewResults: 'View Results',
            score: 'Your Score',
            correct: 'Correct!',
            incorrect: 'Incorrect',
            tryAgain: 'Try Again',
            backToQuiz: 'Back to Quiz',
            question: 'Question',
            of: 'of'
        },

        // Common UI
        common: {
            loading: 'Loading...',
            error: 'Error',
            back: 'Back',
            next: 'Next',
            previous: 'Previous',
            close: 'Close',
            save: 'Save',
            cancel: 'Cancel'
        }
    },

    mr: {
        // Navbar
        nav: {
            brand: 'सिलिकॉनसोल',
            learn: 'शिका',
            build: 'तयार करा',
            simulate: 'सिम्युलेट',
            quiz: 'प्रश्नमंजुषा'
        },

        // Home Page
        home: {
            hero: {
                title: 'मशीनमध्ये प्रभुत्व मिळवा',
                subtitle: 'संगणकाच्या हृदयात एक परस्परसंवादी प्रवास. प्रत्येक घटक तयार करा, सिम्युलेट करा आणि समजून घ्या.',
                startLearning: 'शिकायला सुरुवात करा',
                buildPC: 'पीसी तयार करा'
            }
        },

        // Learn Page
        learn: {
            title: 'घटक ग्रंथालय',
            subtitle: 'संगणकाचे मूलभूत घटक एक्सप्लोर करा'
        },

        // Component Detail Page
        componentDetail: {
            specs: 'तपशील',
            details: 'विवरण',
            function: 'कार्य',
            internals: 'आंतरिक रचना',
            manufacturing: 'निर्मिती',
            interaction: 'परस्परसंवाद कसा होतो'
        },

        // Builder Page
        builder: {
            title: 'पीसी बिल्डर',
            subtitle: 'घटक निवडून आपला संगणक तयार करा',
            instructions: 'डावीकडून घटक निवडा आणि बिल्ड क्षेत्रात ड्रॅग करा',
            selectComponent: 'घटक निवडा',
            buildArea: 'बिल्ड क्षेत्र',
            completion: 'बिल्ड पूर्ण झाले!',
            completionMsg: 'अभिनंदन! आपण एक संपूर्ण पीसी तयार केला आहे.',
            reset: 'बिल्ड रीसेट करा',
            viewSimulator: 'सिम्युलेटरमध्ये पहा'
        },

        // Simulator Page
        simulator: {
            title: 'सिस्टम सिम्युलेटर',
            subtitle: 'घटक एकत्र कसे काम करतात ते पहा',
            powerOn: 'पॉवर चालू करा',
            powerOff: 'पॉवर बंद करा',
            reset: 'रीसेट',
            status: {
                off: 'सिस्टम बंद',
                booting: 'बूट होत आहे...',
                running: 'सिस्टम चालू आहे',
                post: 'पोस्ट - हार्डवेअर तपासत आहे',
                loadingOS: 'ऑपरेटिंग सिस्टम लोड होत आहे',
                ready: 'तयार'
            }
        },

        // Quiz Page
        quiz: {
            title: 'तुमचे ज्ञान तपासा',
            subtitle: 'संगणक घटकांबद्दल प्रश्नांची उत्तरे द्या',
            startQuiz: 'प्रश्नमंजुषा सुरू करा',
            nextQuestion: 'पुढील प्रश्न',
            submitAnswer: 'उत्तर सबमिट करा',
            viewResults: 'परिणाम पहा',
            score: 'तुमचा स्कोअर',
            correct: 'बरोबर!',
            incorrect: 'चूक',
            tryAgain: 'पुन्हा प्रयत्न करा',
            backToQuiz: 'प्रश्नमंजुषेकडे परत',
            question: 'प्रश्न',
            of: 'च्या'
        },

        // Common UI
        common: {
            loading: 'लोड होत आहे...',
            error: 'त्रुटी',
            back: 'मागे',
            next: 'पुढे',
            previous: 'मागील',
            close: 'बंद करा',
            save: 'जतन करा',
            cancel: 'रद्द करा'
        }
    }
};

export const getTranslation = (lang) => translations[lang] || translations.en;
