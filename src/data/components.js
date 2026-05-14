// Component data with translations
const componentsData = {
    en: [
        {
            id: 'cpu',
            name: 'Central Processing Unit (CPU)',
            shortName: 'CPU',
            category: 'Processing',
            icon: 'Cpu',
            image: '/images/components/cpu.png',
            summary: 'The brain of the computer. It executes instructions and controls data flow.',
            description: 'The CPU is the primary component of a computer that acts as its "brain." It performs basic arithmetic, logic, controlling, and input/output (I/O) operations specified by the instructions in the program.',
            details: {
                function: 'Executes a sequence of stored instructions called a program. It fetches instructions from memory, decodes them, and executes them (Fetch-Decode-Execute cycle).',
                internals: 'Composed of billions of microscopic transistors etched onto a silicon wafer. Key parts include the ALU (Arithmetic Logic Unit), Control Unit, Registers, and Cache (L1, L2, L3).',
                manufacturing: 'Made from sand (silicon dioxide), which is purified into a silicon ingot, sliced into wafers, and photolithographically etched with transistor patterns. It is then packaged with a heat spreader and pins/contacts.',
                interaction: 'Talks to RAM to fetch data/instructions. Communicates with the GPU for graphics tasks. Uses the Chipset (on motherboard) to talk to storage and peripherals.',
            },
            specs: {
                clockSpeed: '3.5 GHz - 5.0+ GHz',
                cores: '4 - 64+',
                socket: 'LGA1700, AM5',
            },
            visuals: {
                color: '#00f0ff'
            }
        },
        {
            id: 'gpu',
            name: 'Graphics Processing Unit (GPU)',
            shortName: 'GPU',
            category: 'Processing',
            icon: 'Cpu',
            image: '/images/components/gpu.png',
            summary: 'Specialized processor for rendering images, video, and 3D graphics.',
            description: 'While the CPU is a jack-of-all-trades, the GPU is a master of parallel processing. It is designed to rapidly manipulate and alter memory to accelerate the creation of images in a frame buffer intended for output to a display device.',
            details: {
                function: 'Handles complex mathematical calculations required for rendering 3D graphics, visual effects, and video encoding/decoding. Also used for machine learning.',
                internals: 'Contains thousands of small cores designed for parallel tasks. Has its own high-speed memory (VRAM) and specialized units for ray tracing and tensor operations.',
                manufacturing: 'Similar to CPUs but with a much larger die size due to the high core count. Mounted on a PCB with VRAM chips, power delivery components (VRMs), and a massive cooling solution.',
                interaction: 'Receives draw calls and data from the CPU. Processes this data and sends the final image to the monitor.',
            },
            specs: {
                vram: '8GB - 24GB GDDR6X',
                clockSpeed: '1.8 GHz - 2.5 GHz',
                power: '200W - 450W',
            },
            visuals: {
                color: '#7000ff'
            }
        },
        {
            id: 'ram',
            name: 'Random Access Memory (RAM)',
            shortName: 'RAM',
            category: 'Memory',
            icon: 'MemoryStick',
            image: '/images/components/ram.png',
            summary: 'Short-term memory. Stores data that the CPU needs quick access to.',
            description: 'RAM is volatile memory, meaning it loses its data when power is cut. It is much faster than SSDs or HDDs and serves as a workspace for the CPU.',
            details: {
                function: 'Temporarily holds the operating system, running programs, and data currently in use. Allows the CPU to access data in any order (random access) with very low latency.',
                internals: 'Consists of memory cells (capacitors and transistors) organized in grids. Modern RAM (DDR) transfers data on both the rising and falling edges of the clock signal.',
                manufacturing: 'Silicon wafers are fabricated into memory chips, which are then soldered onto a small PCB stick (DIMM) along with a controller chip.',
                interaction: 'Directly connected to the CPU (via the memory controller). Data is loaded from Storage (SSD/HDD) into RAM for the CPU to process.',
            },
            specs: {
                capacity: '16GB - 128GB',
                speed: '3200 MHz - 6000+ MHz',
                type: 'DDR4, DDR5',
            },
            visuals: {
                color: '#00ff9d'
            }
        },
        {
            id: 'motherboard',
            name: 'Motherboard',
            shortName: 'Motherboard',
            category: 'Foundation',
            icon: 'CircuitBoard',
            image: '/images/components/motherboard.png',
            summary: 'The main circuit board that connects all components together.',
            description: 'The backbone of the computer. It provides the electrical connections and communication pathways (buses) between the CPU, GPU, RAM, storage, and peripherals.',
            details: {
                function: 'Distributes power from the PSU to components. Facilitates communication via the Chipset. Houses the BIOS/UEFI firmware.',
                internals: 'A multi-layered PCB (Printed Circuit Board) with copper traces. Contains the CPU socket, RAM slots, PCIe slots, VRMs (Voltage Regulator Modules), and rear I/O ports.',
                manufacturing: 'Layers of fiberglass and copper are laminated together. Traces are etched. Components like capacitors, slots, and ports are soldered (often by robots).',
                interaction: 'Everything plugs into it. It routes data between the CPU and other parts via PCIe lanes and internal buses.',
            },
            specs: {
                formFactor: 'ATX, Micro-ATX, Mini-ITX',
                socket: 'Matches CPU',
                chipset: 'Z790, X670, B650',
            },
            visuals: {
                color: '#ff0055'
            }
        },
        {
            id: 'storage',
            name: 'Storage Drive (SSD/HDD)',
            shortName: 'Storage',
            category: 'Storage',
            icon: 'HardDrive',
            image: '/images/components/storage.png',
            summary: 'Long-term memory. Stores your OS, files, and games permanently.',
            description: 'Unlike RAM, storage is non-volatile. Modern computers use NVMe SSDs for blazing fast speeds, while HDDs are used for mass storage.',
            details: {
                function: 'Retains data even when power is off. Loads the OS and programs into RAM when needed.',
                internals: 'SSD: NAND Flash memory cells and a controller. HDD: Spinning magnetic platters and a read/write head on an actuator arm.',
                manufacturing: 'SSD: Similar to RAM/CPU fabrication. HDD: Precision mechanical assembly in a clean room.',
                interaction: 'Connected to the Motherboard via M.2 (PCIe) or SATA. The CPU requests data, which is then copied to RAM.',
            },
            specs: {
                type: 'NVMe SSD, SATA SSD, HDD',
                capacity: '500GB - 20TB',
                speed: '500 MB/s - 12,000 MB/s',
            },
            visuals: {
                color: '#ffaa00'
            }
        },
        {
            id: 'psu',
            name: 'Power Supply Unit (PSU)',
            shortName: 'PSU',
            category: 'Power',
            icon: 'Zap',
            image: '/images/components/psu.png',
            summary: 'Converts wall power (AC) to computer power (DC).',
            description: 'The heart of the system\'s power. It takes high voltage AC from your wall and converts it into stable 12V, 5V, and 3.3V DC rails for the components.',
            details: {
                function: 'Provides clean, stable power. Protects components from surges and spikes.',
                internals: 'Transformers, capacitors, rectifiers, and switching transistors. Large heatsinks and a fan for cooling.',
                manufacturing: 'Assembly of electronic components onto a PCB, enclosed in a metal box with modular or fixed cables.',
                interaction: 'Connects to the Motherboard (24-pin, CPU 8-pin), GPU (PCIe cables), and SATA devices.',
            },
            specs: {
                wattage: '500W - 1600W',
                efficiency: '80+ Bronze, Gold, Platinum, Titanium',
                modularity: 'Full, Semi, Non',
            },
            visuals: {
                color: '#ffff00'
            }
        },
        {
            id: 'cooler',
            name: 'CPU Cooler',
            shortName: 'Cooler',
            category: 'Cooling',
            icon: 'Wind',
            image: '/images/components/cooler.png',
            summary: 'Keeps the CPU cool to prevent overheating.',
            description: 'The CPU generates a lot of heat while working. The cooler dissipates this heat to ensure the processor operates within safe temperature limits.',
            details: {
                function: 'Transfers heat from the CPU IHS (Integrated Heat Spreader) to fins, where fans blow it away.',
                internals: 'Air Cooler: Metal heatsink (aluminum/copper) + Fan. AIO (Liquid): Pump, Radiator, Tubing, Liquid coolant.',
                manufacturing: 'Heatsinks are machined or extruded from metal. Heat pipes are filled with a small amount of liquid.',
                interaction: 'Sits directly on top of the CPU (with thermal paste). Connects to the motherboard CPU_FAN header.',
            },
            specs: {
                type: 'Air, AIO Liquid',
                tdp: '150W - 300W',
                fanSize: '120mm, 140mm',
            },
            visuals: {
                color: '#00ffff'
            }
        },
        {
            id: 'case',
            name: 'PC Case (Chassis)',
            shortName: 'Case',
            category: 'Chassis',
            icon: 'Box',
            summary: 'The enclosure that holds all components together.',
            description: 'Protects the internal components and provides airflow management. It defines the size and aesthetic of the build.',
            details: {
                function: 'Houses components, protects from dust/damage, and directs airflow.',
                internals: 'Metal frame (Steel/Aluminum), Tempered Glass panels, Drive bays, Cable management channels.',
                manufacturing: 'Stamped and folded metal sheets, painted or powder-coated.',
                interaction: 'Everything is mounted inside it. Front panel buttons connect to the motherboard.',
            },
            specs: {
                formFactor: 'ATX, mATX, ITX',
                material: 'Steel, Aluminum, Glass',
                airflow: 'High Airflow, Silent',
            },
            visuals: {
                color: '#888888'
            }
        },
        {
            id: 'fan',
            name: 'Case Fan',
            shortName: 'Fan',
            category: 'Cooling',
            icon: 'Fan',
            summary: 'Moves air in and out of the case.',
            description: 'Essential for airflow. Intake fans bring cool air in, and exhaust fans push hot air out.',
            details: {
                function: 'Creates positive or negative air pressure to cycle air through the case.',
                internals: 'Motor, Hub, Blades, Frame. Often includes RGB LEDs.',
                manufacturing: 'Injection molded plastic blades and frame. Brushless DC motor.',
                interaction: 'Mounted to the Case. Connected to Motherboard SYS_FAN headers.',
            },
            specs: {
                size: '120mm, 140mm',
                speed: '600 - 2000 RPM',
                airflow: 'CFM',
            },
            visuals: {
                color: '#ffffff'
            }
        },
        {
            id: 'monitor',
            name: 'Monitor',
            shortName: 'Monitor',
            category: 'Peripherals',
            icon: 'Monitor',
            summary: 'The visual output device.',
            description: 'The monitor displays the user interface and graphics generated by the computer. High refresh rates and resolution improve the experience.',
            details: {
                function: 'Displays the video output from the GPU.',
                internals: 'LCD/OLED panel, backlight, control board.',
                manufacturing: 'Layering of glass, liquid crystals, and filters.',
                interaction: 'Connects to GPU via HDMI/DisplayPort.'
            },
            specs: {
                resolution: '3840 x 2160 (4K)',
                refreshRate: '144Hz',
                panelType: 'IPS'
            },
            visuals: {
                color: '#00aaff',
                size: '27 inch'
            }
        },
        {
            id: 'keyboard',
            name: 'Keyboard',
            shortName: 'Keyboard',
            category: 'Peripherals',
            icon: 'Keyboard',
            summary: 'Input device for typing.',
            description: 'A mechanical keyboard provides tactile feedback and durability for typing and gaming.',
            details: {
                function: 'Sends keystrokes to the computer.',
                internals: 'PCB, Switches, Keycaps, Controller.',
                manufacturing: 'Injection molding for case/caps, soldering switches.',
                interaction: 'Connects via USB.'
            },
            specs: {
                switchType: 'Mechanical Red',
                backlight: 'RGB',
                layout: 'Full Size'
            },
            visuals: {
                color: '#ff00ff',
                rgb: true
            }
        },
        {
            id: 'mouse',
            name: 'Mouse',
            shortName: 'Mouse',
            category: 'Peripherals',
            icon: 'Mouse',
            summary: 'Pointing device.',
            description: 'A high-precision mouse is essential for accurate navigation and gaming.',
            details: {
                function: 'Controls the cursor position.',
                internals: 'Optical sensor, switches, microcontroller.',
                manufacturing: 'Plastic molding, sensor calibration.',
                interaction: 'Connects via USB.'
            },
            specs: {
                dpi: '16000',
                buttons: '6',
                sensor: 'Optical'
            },
            visuals: {
                color: '#ffaa00',
                rgb: true
            }
        }
    ],
    mr: [
        {
            id: 'cpu',
            name: 'केंद्रीय प्रक्रिया युनिट (सीपीयू)',
            shortName: 'सीपीयू',
            category: 'प्रक्रिया',
            icon: 'Cpu',
            image: '/images/components/cpu.png',
            summary: 'संगणकाचा मेंदू. हे सूचना कार्यान्वित करते आणि डेटा प्रवाह नियंत्रित करते.',
            description: 'सीपीयू हा संगणकाचा प्राथमिक घटक आहे जो त्याचा "मेंदू" म्हणून काम करतो. हे प्रोग्राममधील सूचनांनुसार मूलभूत अंकगणित, तर्क, नियंत्रण आणि इनपुट/आउटपुट (I/O) ऑपरेशन्स करते.',
            details: {
                function: 'प्रोग्राम नावाच्या संग्रहित सूचनांचा क्रम कार्यान्वित करते. हे मेमरीमधून सूचना आणते, त्यांचे डीकोड करते आणि त्यांची अंमलबजावणी करते (फेच-डीकोड-एक्झिक्यूट सायकल).',
                internals: 'सिलिकॉन वेफरवर कोरलेल्या अब्जावधी सूक्ष्म ट्रान्झिस्टरपासून बनलेले. मुख्य भाग म्हणजे ALU (अरिथमेटिक लॉजिक युनिट), कंट्रोल युनिट, रजिस्टर आणि कॅशे (L1, L2, L3).',
                manufacturing: 'वाळू (सिलिकॉन डायऑक्साइड) पास��न तयार केले जाते, ज्याला शुद्ध करून सिलिकॉन इंगॉटमध्ये बनवले जाते, वेफर्समध्ये कापले जाते आणि ट्रान्झिस्टर पॅटर्नसह फोटोलिथोग्राफिक पद्धतीने कोरले जाते. नंतर हीट स्प्रेडर आणि पिन/कॉन्टॅक्टसह पॅकेज केले जाते.',
                interaction: 'डेटा/सूचना आणण्यासाठी रॅमशी संवाद साधते. ग्राफिक्स कार्यांसाठी GPU शी संवाद साधते. स्टोरेज आणि परिधीय साधनांशी बोलण्यासाठी चिपसेट (मदरबोर्डवर) वापरते.',
            },
            specs: {
                clockSpeed: '३.५ GHz - ५.०+ GHz',
                cores: '४ - ६४+',
                socket: 'LGA1700, AM5',
            },
            visuals: {
                color: '#00f0ff'
            }
        },
        {
            id: 'gpu',
            name: 'ग्राफिक्स प्रोसेसिंग युनिट (जीपीयू)',
            shortName: 'जीपीयू',
            category: 'प्रक्रिया',
            icon: 'Cpu',
            image: '/images/components/gpu.png',
            summary: 'प्रतिमा, व्हिडिओ आणि 3D ग्राफिक्स रेंडरिंगसाठी विशेष प्रोसेसर.',
            description: 'सीपीयू सर्व कामांचा उस्ताद असताना, GPU समांतर प्रक्रियेचा तज्ञ आहे. डिस्प्ले डिव्हाइसवर आउटपुटसाठी फ्रेम बफरमध्ये प्रतिमा तयार करण्याचा वेग वाढवण्यासाठी मेमरी वेगाने हाताळण्यासाठी आणि बदलण्यासाठी डिझाइन केलेले आहे.',
            details: {
                function: '3D ग्राफिक्स, व्हिज्युअल इफेक्ट्स आणि व्हिडिओ एन्कोडिंग/डीकोडिंगसाठी आवश्यक जटिल गणितीय गणना हाताळते. मशीन लर्निंगसाठी देखील वापरले जाते.',
                internals: 'समांतर कार्यांसाठी डिझाइन केलेल्या हजारो लहान कोर असतात. स्वतःची उच्च-गती मेमरी (VRAM) आणि रे ट्रेसिंग आणि टेन्सर ऑपरेशनसाठी विशेष युनिट्स आहेत.',
                manufacturing: 'सीपीयूसारखेच परंतु उच्च कोर संख्येमुळे खूप मोठा डाय आकार. VRAM चिप्स, पॉवर डिलिव्हरी घटक (VRMs) आणि मोठ्या कूलिंग सोल्यूशनसह PCB वर माउंट केलेले.',
                interaction: 'सीपीयू कडून ड्रॉ कॉल्स आणि डेटा प्राप्त करते. हा डेटा प्रक्रिया करते आणि अंतिम प्रतिमा मॉनिटरला पाठवते.',
            },
            specs: {
                vram: '८GB - २४GB GDDR6X',
                clockSpeed: '१.८ GHz - २.५ GHz',
                power: '२००W - ४५०W',
            },
            visuals: {
                color: '#7000ff'
            }
        },
        {
            id: 'ram',
            name: 'रँडम ऍक्सेस मेमरी (रॅम)',
            shortName: 'रॅम',
            category: 'मेमरी',
            icon: 'MemoryStick',
            image: '/images/components/ram.png',
            summary: 'अल्पकालीन मेमरी. सीपीयूला जलद प्रवेश हवा असलेला डेटा संग्रहित करते.',
            description: 'रॅम ही अस्थिर मेमरी आहे, म्हणजेच वीज गेल्यावर त्याचा डेटा नष्ट होतो. ती SSD किंवा HDD पेक्षा खूप वेगवान आहे आणि सीपीयूसाठी कार्यक्षेत्र म्हणून काम करते.',
            details: {
                function: 'ऑपरेटिंग सिस्टम, चालू प्रोग्राम आणि वर्तमानात वापरात असलेला डेटा तात्पुरता ठेवते. सीपीयूला कोणत्याही क्रमात (रँडम ऍक्सेस) अतिशय कमी विलंबासह डेटामध्ये प्रवेश करण्याची परवानगी देते.',
                internals: 'ग्रिडमध्ये आयोजित केलेल्या मेमरी सेल (कॅपेसिटर आणि ट्रान्झिस्टर) चा समावेश आहे. आधुनिक रॅम (DDR) घड्याळ सिग्नलच्या वाढत्या आणि घसरत्या दोन्ही कडांवर डेटा ट्रान्सफर करते.',
                manufacturing: 'सिलिकॉन वेफर्स मेमरी चिप्समध्ये तयार केले जातात, जे नंतर कंट्रोलर चिपसह लहान PCB स्टिक (DIMM) वर सोल्डर केले जातात.',
                interaction: 'सीपीयूशी थेट जोडलेले (मेमरी कंट्रोलरद्वारे). सीपीयू प्रक्रिया करण्यासाठी स्टोरेज (SSD/HDD) मधून रॅममध्ये डेटा लोड केला जातो.',
            },
            specs: {
                capacity: '१६GB - १२८GB',
                speed: '३२०० MHz - ६०००+ MHz',
                type: 'DDR4, DDR5',
            },
            visuals: {
                color: '#00ff9d'
            }
        },
        {
            id: 'motherboard',
            name: 'मदरबोर्ड',
            shortName: 'मदरबोर्ड',
            category: 'पाया',
            icon: 'CircuitBoard',
            image: '/images/components/motherboard.png',
            summary: 'सर्व घटक एकत्र जोडणारा मुख्य सर्किट बोर्ड.',
            description: 'संगणकाचा पाया. हे सीपीयू, जीपीयू, रॅम, स्टोरेज आणि परिधीय साधनांमध्ये विद्युत कनेक्शन आणि संप्रेषण मार्ग (बस) प्रदान करते.',
            details: {
                function: 'PSU पासून घटकांना वीज वितरित करते. चिपसेटद्वारे संवाद सुलभ करते. BIOS/UEFI फर्मवेअर ठेवते.',
                internals: 'कॉपर ट्रेससह बहु-स्तरीय PCB (प्रिंटेड सर्किट बोर्ड). सीपीयू सॉकेट, रॅम स्लॉट्स, PCIe स्लॉट्स, VRMs (व्होल्टेज रेग्युलेटर मॉड्यूल्स) आणि मागील I/O पोर्ट्स असतात.',
                manufacturing: 'फायबरग्लास आणि कॉपरचे स्तर एकत्र लॅमिनेट केले जातात. ट्रेसेस कोरले जातात. कॅपेसिटर, स्लॉट्स आणि पोर्ट्स सारखे घटक सोल्डर केले जातात (बहुतेक रोबोट्सद्वारे).',
                interaction: 'सर्व काही त्यात प्लग केले जाते. PCIe लेन आणि अंतर्गत बसद्वारे सीपीयू आणि इतर भागांमध्ये डेटा रूट करते.',
            },
            specs: {
                formFactor: 'ATX, Micro-ATX, Mini-ITX',
                socket: 'सीपीयूशी जुळते',
                chipset: 'Z790, X670, B650',
            },
            visuals: {
                color: '#ff0055'
            }
        },
        {
            id: 'storage',
            name: 'स्टोरेज ड्राइव्ह (SSD/HDD)',
            shortName: 'स्टोरेज',
            category: 'स्टोरेज',
            icon: 'HardDrive',
            image: '/images/components/storage.png',
            summary: 'दीर्घकालीन मेमरी. तुमचा OS, फाइल्स आणि गेम्स कायमस्वरूपी संग्रहित करते.',
            description: 'रॅमच्या विपरीत, स्टोरेज अ-अस्थिर आहे. आधुनिक संगणक प्रचंड वेगासाठी NVMe SSD वापरतात, तर मास स्टोरेजसाठी HDD वापरले जातात.',
            details: {
                function: 'वीज बंद असतानाही डेटा टिकवून ठेवते. आवश्यकतेनुसार OS आणि प्रोग्राम रॅममध्ये लोड करते.',
                internals: 'SSD: NAND फ्लॅश मेमरी सेल्स आणि कंट्रोलर. HDD: फिरणाऱ्या चुंबकीय प्लॅटर आणि अॅक्च्युएटर आर्मवर रीड/राइट हेड.',
                manufacturing: 'SSD: रॅम/सीपीयू फॅब्रिकेशनसारखेच. HDD: क्लीन रूममध्ये अचूक यांत्रिक असेंब्ली.',
                interaction: 'M.2 (PCIe) किंवा SATA द्वारे मदरबोर्डशी जोडलेले. सीपीयू डेटाची विनंती करते, जो नंतर रॅममध्ये कॉपी केला जातो.',
            },
            specs: {
                type: 'NVMe SSD, SATA SSD, HDD',
                capacity: '५००GB - २०TB',
                speed: '५०० MB/s - १२,००० MB/s',
            },
            visuals: {
                color: '#ffaa00'
            }
        },
        {
            id: 'psu',
            name: 'पॉवर सप्लाय युनिट (PSU)',
            shortName: 'PSU',
            category: 'वीज',
            icon: 'Zap',
            image: '/images/components/psu.png',
            summary: 'भिंतीवरील वीज (AC) ला संगणकाच्या विजेत (DC) रूपांतरित करते.',
            description: 'सिस्टीमच्या विजेचं हृदय. हे तुमच्या भिंतीवरून उच्च व्होल्टेज AC घेते आणि घटकांसाठी स्थिर 12V, 5V, आणि 3.3V DC रेलमध्ये रूपांतरित करते.',
            details: {
                function: 'स्वच्छ, स्थिर वीज पुरवते. सर्ज आणि स्पाइकपासून घटकांचे संरक्षण करते.',
                internals: 'ट्रान्सफॉर्मर, कॅपेसिटर, रेक्टिफायर आणि स्विचिंग ट्रान्झिस्टर. कूलिंगसाठी मोठे हीटसिंक आणि फॅन.',
                manufacturing: 'PCB वर इलेक्ट्रॉनिक घटकांची असेंब्ली, मॉड्युलर किंवा फिक्स्ड केबलसह मेटल बॉक्समध्ये बंद.',
                interaction: 'मदरबोर्ड (२४-पिन, सीपीयू ८-पिन), जीपीयू (PCIe केबल्स), आणि SATA डिव्हाइसेसशी कनेक्ट होते.',
            },
            specs: {
                wattage: '५००W - १६००W',
                efficiency: '80+ Bronze, Gold, Platinum, Titanium',
                modularity: 'संपूर्ण, अर्ध, नाही',
            },
            visuals: {
                color: '#ffff00'
            }
        },
        {
            id: 'cooler',
            name: 'सीपीयू कूलर',
            shortName: 'कूलर',
            category: 'कूलिंग',
            icon: 'Wind',
            image: '/images/components/cooler.png',
            summary: 'जास्त गरम होण्यापासून रोखण्यासाठी सीपीयू थंड ठेवते.',
            description: 'सीपीयू काम करताना भरपूर उष्णता निर्माण करते. कूलर ही उष्णता नष्ट करते आणि प्रोसेसर सुरक्षित तापमान मर्यादेत चालू राहतो याची खात्री करते.',
            details: {
                function: 'सीपीयू IHS (इंटिग्रेटेड हीट स्प्रेडर) पासून फिन्सपर्यंत उष्णता हस्तांतरित करते, जिथे फॅन त्याला उडवतात.',
                internals: 'एअर कूलर: मेटल हीटसिंक (अॅल्युमिनियम/कॉपर) + फॅन. AIO (लिक्विड): पंप, रेडिएटर, ट्यूबिंग, लिक्विड कूलंट.',
                manufacturing: 'हीटसिंक मेटलपासून मशीन केलेले किंवा एक्सट्रूड केलेले असतात. हीट पाईप्स थोड्या प्रमाणात द्रवाने भरलेले असतात.',
                interaction: 'सीपीयूच्या वर थेट बसते (थर्मल पेस्टसह). मदरबोर्ड CPU_FAN हेडरशी जोडते.',
            },
            specs: {
                type: 'एअर, AIO लिक्विड',
                tdp: '१५०W - ३००W',
                fanSize: '१२०mm, १४०mm',
            },
            visuals: {
                color: '#00ffff'
            }
        },
        {
            id: 'case',
            name: 'पीसी केस (चेसिस)',
            shortName: 'केस',
            category: 'चेसिस',
            icon: 'Box',
            summary: 'सर्व घटक एकत्र ठेवणारा आवरण.',
            description: 'अंतर्गत घटकांचे संरक्षण करते आणि एअरफ्लो मॅनेजमेंट प्रदान करते. हे बिल्डचा आकार आणि सौंदर्यशास्त्र परिभाषित करते.',
            details: {
                function: 'घटक ठेवते, धूळ/नुकसानापासून संरक्षण करते आणि एअरफ्लो निर्देशित करते.',
                internals: 'मेटल फ्रेम (स्टील/अॅल्युमिनियम), टेम्पर्ड ग्लास पॅनेल्स, ड्राइव्ह बे, केबल मॅनेजमेंट चॅनेल्स.',
                manufacturing: 'स्टॅम्प केलेली आणि दुमडलेली मेटल शीट्स, रंगवलेली किंवा पावडर-कोटेड.',
                interaction: 'सर्व काही त्याच्या आत माउंट केले आहे. फ्रंट पॅनेल बटणे मदरबोर्डशी जोडतात.',
            },
            specs: {
                formFactor: 'ATX, mATX, ITX',
                material: 'स्टील, अॅल्युमिनियम, ग्लास',
                airflow: 'उच्च एअरफ्लो, शांत',
            },
            visuals: {
                color: '#888888'
            }
        },
        {
            id: 'fan',
            name: 'केस फॅन',
            shortName: 'फॅन',
            category: 'कूलिंग',
            icon: 'Fan',
            summary: 'केसच्या आत आणि बाहेर हवा हलवते.',
            description: 'एअरफ्लोसाठी आवश्यक. इन्टेक फॅन्स थंड हवा आत आणतात, आणि एक्झॉस्ट फॅन्स गरम हवा बाहेर ढकलतात.',
            details: {
                function: 'केसमधून हवा चक्रित करण्यासाठी सकारात्मक किंवा नकारात्मक हवेचा दाब तयार करते.',
                internals: 'मोटर, हब, ब्लेड्स, फ्रेम. अनेकदा RGB LEDs समाविष्ट असतात.',
                manufacturing: 'इंजेक्शन मोल्डेड प्लास्टिक ब्लेड्स आणि फ्रेम. ब्रशलेस DC मोटर.',
                interaction: 'केसला माउंट केलेले. मदरबोर्ड SYS_FAN हेडरशी जोडलेले.',
            },
            specs: {
                size: '१२०mm, १४०mm',
                speed: '६०० - २००० RPM',
                airflow: 'CFM',
            },
            visuals: {
                color: '#ffffff'
            }
        },
        {
            id: 'monitor',
            name: 'Monitor',
            shortName: 'Monitor',
            category: 'Peripherals',
            icon: 'Monitor',
            summary: 'The visual output device.',
            description: 'The monitor displays the user interface and graphics generated by the computer. High refresh rates and resolution improve the experience.',
            details: {
                function: 'Displays the video output from the GPU.',
                internals: 'LCD/OLED panel, backlight, control board.',
                manufacturing: 'Layering of glass, liquid crystals, and filters.',
                interaction: 'Connects to GPU via HDMI/DisplayPort.'
            },
            specs: {
                resolution: '3840 x 2160 (4K)',
                refreshRate: '144Hz',
                panelType: 'IPS'
            },
            visuals: {
                color: '#00aaff',
                size: '27 inch'
            }
        },
        {
            id: 'keyboard',
            name: 'Keyboard',
            shortName: 'Keyboard',
            category: 'Peripherals',
            icon: 'Keyboard',
            summary: 'Input device for typing.',
            description: 'A mechanical keyboard provides tactile feedback and durability for typing and gaming.',
            details: {
                function: 'Sends keystrokes to the computer.',
                internals: 'PCB, Switches, Keycaps, Controller.',
                manufacturing: 'Injection molding for case/caps, soldering switches.',
                interaction: 'Connects via USB.'
            },
            specs: {
                switchType: 'Mechanical Red',
                backlight: 'RGB',
                layout: 'Full Size'
            },
            visuals: {
                color: '#ff00ff',
                rgb: true
            }
        },
        {
            id: 'mouse',
            name: 'Mouse',
            shortName: 'Mouse',
            category: 'Peripherals',
            icon: 'Mouse',
            summary: 'Pointing device.',
            description: 'A high-precision mouse is essential for accurate navigation and gaming.',
            details: {
                function: 'Controls the cursor position.',
                internals: 'Optical sensor, switches, microcontroller.',
                manufacturing: 'Plastic molding, sensor calibration.',
                interaction: 'Connects via USB.'
            },
            specs: {
                dpi: '16000',
                buttons: '6',
                sensor: 'Optical'
            },
            visuals: {
                color: '#ffaa00',
                rgb: true
            }
        }
    ],
};

export const getComponents = (lang = 'en') => {
    return componentsData[lang] || componentsData.en;
};

export const components = componentsData.en;
