// Python for Embedded Hardware and IoT Prototyping - 50 MCQs
// 3rd Year ECE - 5 Units
// Topics: Hardware Interfacing, MicroPython, Testing, IoT Systems, System Integration

const pythoniotQuestions = [
    // Unit 1: Python for Hardware Interfacing (10 questions)
    {
        question: "When initializing a serial port using serial.Serial('/dev/ttyUSB0', 9600, timeout=1), what does timeout=1 control?",
        options: [
            "The port automatically closes if no data is sent within 1 second.",
            "A read() call blocks for at most 1 second before returning available or empty bytes.",
            "The transmission speed is capped at 1 byte per second.",
            "The script pauses for 1 second before opening the port."
        ],
        correct: 1,
        unit: "Unit 1"
    },
    {
        question: "In RPi.GPIO, what is the difference between GPIO.BOARD and GPIO.BCM numbering?",
        options: [
            "BOARD uses physical pin numbers on the header; BCM uses Broadcom SoC channel numbers.",
            "BOARD enables internal pull-up resistors automatically; BCM does not.",
            "BOARD only supports digital I/O; BCM supports hardware PWM.",
            "BOARD is for Arduino boards; BCM is for Raspberry Pi boards."
        ],
        correct: 0,
        unit: "Unit 1"
    },
    {
        question: "Why do I2C communication lines (SDA and SCL) require pull-up resistors?",
        options: [
            "To step down 5V signals to 3.3V logic levels.",
            "Because I2C drivers are open-drain and can only pull the bus low, requiring resistors to pull it high.",
            "To prevent electromagnetic interference over long cables.",
            "To increase the clock frequency above 1 MHz."
        ],
        correct: 1,
        unit: "Unit 1"
    },
    {
        question: "How does full-duplex communication occur in a 4-wire SPI bus?",
        options: [
            "Data is sent on MOSI during clock rising edges and received on MOSI during falling edges.",
            "The master sends a command byte, releases the bus, and waits for the slave to reply.",
            "Bits are shifted out on MOSI and shifted in on MISO simultaneously on every clock pulse.",
            "The slave pulls the Chip Select (CS) line low whenever it wants to transmit data."
        ],
        correct: 2,
        unit: "Unit 1"
    },
    {
        question: "When controlling a servo motor or dimming an LED using PWM in Python, which parameter determines the position or brightness?",
        options: [
            "Peak-to-peak voltage amplitude",
            "Duty cycle",
            "Phase offset",
            "Baud rate"
        ],
        correct: 1,
        unit: "Unit 1"
    },
    {
        question: "What common issue must be handled when reading a 16-bit sensor register over I2C using smbus2?",
        options: [
            "Endianness (whether the sensor sends the Most Significant Byte or Least Significant Byte first).",
            "Automatic conversion of binary data into ASCII strings.",
            "Clock stretching timeouts caused by Python's garbage collector.",
            "Voltage drops across the MISO line."
        ],
        correct: 0,
        unit: "Unit 1"
    },
    {
        question: "What is the purpose of RTS (Request to Send) and CTS (Clear to Send) pins in UART?",
        options: [
            "Synchronizing the bit clock between two microcontrollers.",
            "Hardware flow control to prevent receiver buffer overflow.",
            "Encrypting serial packets in hardware.",
            "Switching between 3.3V and 5V logic levels."
        ],
        correct: 1,
        unit: "Unit 1"
    },
    {
        question: "Why is a microcontroller (like an Arduino) preferred over a Raspberry Pi for strict, microsecond-accurate real-time tasks?",
        options: [
            "Arduino executes Python natively without an interpreter.",
            "Raspberry Pi lacks hardware timers and GPIO interrupts.",
            "Arduino runs bare-metal code without operating system scheduling jitter.",
            "Arduino uses 5V logic, which travels faster through copper wires."
        ],
        correct: 2,
        unit: "Unit 1"
    },
    {
        question: "In Python's spidev library, how does a master select one specific slave device on a shared SPI bus?",
        options: [
            "By sending an 8-bit device address before the data payload.",
            "By pulling that specific slave's Chip Select (CS / SS) line low.",
            "By changing the clock frequency to match the target slave.",
            "By modulating the MISO line."
        ],
        correct: 1,
        unit: "Unit 1"
    },
    {
        question: "Why should GPIO.cleanup() be called when a Raspberry Pi Python script exits?",
        options: [
            "To reboot the processor and clear kernel memory leaks.",
            "To reset used GPIO pins back to safe input states and avoid 'channel in use' warnings.",
            "To turn off the 5V power pins on the header.",
            "To save the state of the pins to non-volatile flash memory."
        ],
        correct: 1,
        unit: "Unit 1"
    },

    // Unit 2: MicroPython & Embedded Python Programming (10 questions)
    {
        question: "Which hardware constraint primarily differentiates MicroPython from standard desktop CPython?",
        options: [
            "MicroPython does not support object-oriented programming (classes).",
            "MicroPython is optimized to run in kilobytes of RAM and flash without an operating system.",
            "MicroPython cannot perform floating-point arithmetic.",
            "MicroPython compiles directly to raw machine code before flashing."
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "What is the purpose of flashing MicroPython firmware onto an ESP32 or RP2040 board?",
        options: [
            "To erase the bootloader permanently.",
            "To install the MicroPython runtime interpreter and core hardware libraries onto the microcontroller's flash memory.",
            "To convert the microcontroller into a USB mass-storage drive only.",
            "To unlock higher CPU clock speeds."
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "During boot on a MicroPython board, in what order are the two standard system files executed?",
        options: [
            "main.py first, followed by boot.py",
            "boot.py first, followed by main.py",
            "init.py first, followed by run.py",
            "Only main.py is executed; boot.py is ignored."
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "Which standard MicroPython module provides low-level access to GPIO pins, hardware timers, ADC, PWM, I2C, and SPI?",
        options: [
            "RPi.GPIO",
            "pyserial",
            "machine",
            "gpiozero"
        ],
        correct: 2,
        unit: "Unit 2"
    },
    {
        question: "Why should you avoid allocating memory (e.g., creating lists or formatting strings) inside a MicroPython hardware Interrupt Service Routine (ISR)?",
        options: [
            "Garbage collection cannot run inside an ISR, which can cause a MemoryError crash.",
            "Interrupts automatically disable the microcontroller's RAM.",
            "Strings cannot be stored in microcontroller flash memory.",
            "ISRs only execute assembly instructions."
        ],
        correct: 0,
        unit: "Unit 2"
    },
    {
        question: "Which function in micropython allows an ISR to safely schedule a heavier function to run later in the main execution thread?",
        options: [
            "micropython.defer()",
            "micropython.schedule()",
            "time.sleep_ms()",
            "machine.idle()"
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "How do you configure a non-blocking periodic task using machine.Timer in MicroPython?",
        options: [
            "Call time.sleep() inside a while True: loop.",
            "Initialize a Timer with mode=Timer.PERIODIC, a period in milliseconds, and a callback function.",
            "Use input() to pause execution until a timer pin goes high.",
            "Set Timer.ONE_SHOT inside a recursive function."
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "When interfacing an SSD1306 OLED display with MicroPython over I2C, what is the role of the framebuf module?",
        options: [
            "It regulates the power supply voltage to the OLED panel.",
            "It provides an in-memory pixel buffer for drawing text, lines, and shapes before pushing data to the display.",
            "It converts Wi-Fi packets into video streams.",
            "It compresses image files stored on an SD card."
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "What tool is commonly used via command line to flash MicroPython .bin firmware onto an ESP32?",
        options: [
            "pip",
            "esptool.py",
            "pytest",
            "gcc"
        ],
        correct: 1,
        unit: "Unit 2"
    },
    {
        question: "Why is time.ticks_diff(time.ticks_ms(), start) preferred over standard subtraction (now - start) for timing intervals in MicroPython?",
        options: [
            "It automatically converts milliseconds to microseconds.",
            "It safely handles integer wrap-around when the internal millisecond counter overflows.",
            "It pauses background interrupts during the calculation.",
            "Standard subtraction is not supported on 32-bit microcontrollers."
        ],
        correct: 1,
        unit: "Unit 2"
    },

    // Unit 3: Prototyping, Simulation, and Testing (10 questions)
    {
        question: "What is the primary purpose of automating SPICE circuit simulations using Python (e.g., PySpice)?",
        options: [
            "To physically route copper traces on a multi-layer PCB.",
            "To programmatically run parameter sweeps (like varying resistance or temperature) and analyze waveform outputs.",
            "To flash compiled firmware onto an STM32 microcontroller.",
            "To replace oscilloscopes during final hardware manufacturing."
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "Which type of SPICE analysis calculates the steady-state DC operating point of a circuit before transient behavior begins?",
        options: [
            ".AC analysis",
            ".OP analysis",
            ".NOISE analysis",
            ".FOUR analysis"
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "What is PyVISA used for in automated hardware validation?",
        options: [
            "Simulating digital logic gates in Python.",
            "Controlling benchtop test instruments (oscilloscopes, multimeters, power supplies) over GPIB, USB, or Ethernet.",
            "Generating Gerber files for PCB fabrication.",
            "Testing web dashboards for SQL injection vulnerabilities."
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "In PyVISA, which standard text-based command language is typically sent to benchtop instruments (e.g., *IDN? or MEAS:VOLT:DC?)?",
        options: [
            "SQL",
            "SCPI (Standard Commands for Programmable Instruments)",
            "VHDL",
            "G-code"
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "In pytest, what is a 'fixture' commonly used for during automated hardware-in-the-loop (HIL) testing?",
        options: [
            "Physically soldering components onto a test jig.",
            "Setting up and tearing down hardware resources (such as opening a serial port or powering on a supply) before and after tests.",
            "Generating random circuit schematics.",
            "Compiling Python scripts into C executables."
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "What is the key difference between a 'Bed-of-Nails' ICT (In-Circuit Test) and a Functional Test (FCT) during PCB validation?",
        options: [
            "ICT probes individual PCB nodes/components for shorts, opens, and values; FCT verifies the assembled board operates as intended under power.",
            "ICT only tests wireless connectivity; FCT only checks bare copper traces.",
            "ICT is done in software simulation; FCT is done manually with a magnifying glass.",
            "There is no difference; the terms are interchangeable."
        ],
        correct: 0,
        unit: "Unit 3"
    },
    {
        question: "Which pytest decorator allows you to run the exact same hardware test function across multiple input voltages or baud rates?",
        options: [
            "@pytest.fixture",
            "@pytest.mark.parametrize",
            "@pytest.skip",
            "@pytest.yield"
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "In SPICE automation, what does a .TRAN (Transient) simulation analyze?",
        options: [
            "Circuit frequency response across a logarithmic range of frequencies.",
            "Circuit voltages and currents as a function of time.",
            "Thermal dissipation across PCB copper pours.",
            "Manufacturing yield tolerances."
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "Why is Hardware-in-the-Loop (HIL) testing critical before deploying embedded IoT devices?",
        options: [
            "It eliminates the need to write unit tests.",
            "It tests actual firmware running on real target hardware against simulated or automated real-world sensor/fault conditions.",
            "It automatically fixes hardware layout errors on the PCB.",
            "It guarantees zero power consumption in sleep mode."
        ],
        correct: 1,
        unit: "Unit 3"
    },
    {
        question: "When automating a power supply with PyVISA, why should you include a short delay or status check after changing output voltage before reading a multimeter?",
        options: [
            "Python cannot execute two write() commands consecutively.",
            "To allow the power supply's output capacitors and the device under test (DUT) to settle to the new steady-state voltage.",
            "Because SCPI commands take 5 seconds to travel over USB.",
            "To prevent the multimeter fuse from blowing."
        ],
        correct: 1,
        unit: "Unit 3"
    },

    // Unit 4: IoT Systems (10 questions)
    {
        question: "Why is MQTT widely preferred over HTTP for resource-constrained IoT sensor nodes?",
        options: [
            "MQTT uses a lightweight binary header (as small as 2 bytes) and a publish/subscribe model, reducing bandwidth and power overhead.",
            "MQTT encrypts all data automatically without needing TLS certificates.",
            "HTTP cannot transmit JSON formatted payloads.",
            "MQTT works without an underlying TCP/IP network stack."
        ],
        correct: 0,
        unit: "Unit 4"
    },
    {
        question: "In an MQTT architecture, what is the role of the 'Broker'?",
        options: [
            "It physically powers the sensor nodes over Ethernet.",
            "It receives messages published by clients, filters them by topic, and routes them to subscribed clients.",
            "It converts analog sensor voltages into digital packets.",
            "It hosts the HTML/CSS files for the user's browser."
        ],
        correct: 1,
        unit: "Unit 4"
    },
    {
        question: "What does MQTT Quality of Service (QoS) Level 1 guarantee?",
        options: [
            "Fire-and-forget delivery with no acknowledgment.",
            "Message delivery at least once (duplicates are possible if acknowledgments are lost).",
            "Message delivery exactly once using a 4-part handshake.",
            "Guaranteed delivery within 1 millisecond."
        ],
        correct: 1,
        unit: "Unit 4"
    },
    {
        question: "In an MQTT topic hierarchy like factory/floor1/motor3/temperature, what does the # wildcard represent when subscribing?",
        options: [
            "A single topic level only.",
            "All remaining multi-level subtopics under that branch.",
            "An encrypted or private topic.",
            "Retained messages only."
        ],
        correct: 1,
        unit: "Unit 4"
    },
    {
        question: "What happens when an MQTT client publishes a message with the retain=True flag?",
        options: [
            "The broker stores the last known message for that topic and immediately sends it to any new subscriber.",
            "The sensor node saves the message to its local SD card.",
            "The broker blocks all other clients from publishing to that topic.",
            "The message is broadcast to every topic on the server."
        ],
        correct: 0,
        unit: "Unit 4"
    },
    {
        question: "Which HTTP method is standard for an IoT device sending new telemetry data to a RESTful cloud API?",
        options: [
            "GET",
            "POST",
            "DELETE",
            "HEAD"
        ],
        correct: 1,
        unit: "Unit 4"
    },
    {
        question: "Why are WebSockets often used in IoT web dashboards instead of traditional HTTP polling?",
        options: [
            "WebSockets allow full-duplex, real-time server-to-browser data pushes without repeated HTTP request overhead.",
            "WebSockets do not require an IP address.",
            "Traditional HTTP cannot display graphs or charts.",
            "WebSockets use less RAM on the user's desktop computer."
        ],
        correct: 0,
        unit: "Unit 4"
    },
    {
        question: "What is the purpose of an MQTT 'Last Will and Testament' (LWT) message?",
        options: [
            "To wipe the microcontroller's flash memory if it is stolen.",
            "To notify subscribed clients automatically if a device disconnects ungracefully (e.g., power loss or network drop).",
            "To schedule firmware updates before a battery dies.",
            "To log the total uptime of the MQTT broker."
        ],
        correct: 1,
        unit: "Unit 4"
    },
    {
        question: "Which serialization format is most commonly used in modern IoT REST APIs and MQTT payloads for human-readable key-value data?",
        options: [
            "JSON",
            "XML",
            "BMP",
            "WAV"
        ],
        correct: 0,
        unit: "Unit 4"
    },
    {
        question: "Why is TLS/SSL (e.g., MQTTS on port 8883 or HTTPS on port 443) essential in cloud-connected IoT systems?",
        options: [
            "It compresses payloads to save cellular data.",
            "It provides encryption and server/client authentication to prevent eavesdropping and spoofing.",
            "It increases Wi-Fi signal range.",
            "It automatically assigns static IP addresses to sensors."
        ],
        correct: 1,
        unit: "Unit 4"
    },

    // Unit 5: Mini Project (System Integration & Architecture) (10 questions)
    {
        question: "When designing a battery-powered IoT environmental sensor node, which strategy yields the greatest battery life improvement?",
        options: [
            "Increasing the CPU clock frequency so code finishes faster while keeping Wi-Fi constantly connected.",
            "Using Deep Sleep mode between readings and keeping Wi-Fi/radio transmissions brief and infrequent.",
            "Turning off all serial print statements in the code.",
            "Using a larger pull-up resistor on the I2C bus."
        ],
        correct: 1,
        unit: "Unit 5"
    },
    {
        question: "What is the primary role of a hardware Watchdog Timer (WDT) in an unattended embedded Python project?",
        options: [
            "To track the exact date and time for timestamping sensor logs.",
            "To automatically reset the microcontroller if the software hangs or enters an infinite loop.",
            "To measure the PWM duty cycle of a cooling fan.",
            "To alert the user when the battery drops below 20%."
        ],
        correct: 1,
        unit: "Unit 5"
    },
    {
        question: "Why is implementing non-blocking connection logic (e.g., Wi-Fi and MQTT reconnect routines) crucial in a field-deployed IoT node?",
        options: [
            "To prevent a temporary router outage from permanently crashing or freezing sensor data collection.",
            "Because MicroPython throws a syntax error if Wi-Fi is disconnected.",
            "To allow multiple microcontrollers to share the same MAC address.",
            "To speed up ADC sampling rates."
        ],
        correct: 0,
        unit: "Unit 5"
    },
    {
        question: "When driving a high-current DC relay or solenoid from a 3.3V microcontroller GPIO pin, why is a transistor/MOSFET driver and flyback diode required?",
        options: [
            "GPIO pins cannot supply sufficient current and inductive loads generate high-voltage back-EMF spikes when switched off.",
            "Relays require a high-frequency PWM signal to stay closed.",
            "The diode converts 3.3V DC into 12V AC.",
            "Without a diode, the I2C bus address will reset."
        ],
        correct: 0,
        unit: "Unit 5"
    },
    {
        question: "What is a common best practice for handling credentials (Wi-Fi SSID, passwords, API keys) in an embedded Python project?",
        options: [
            "Hardcode them directly inside main.py before uploading to GitHub.",
            "Store them in a separate, untracked configuration file (e.g., secrets.py or config.json) excluded via .gitignore.",
            "Encode them in Base64 inside the MQTT topic name.",
            "Store them in volatile RAM so they are erased on every reboot."
        ],
        correct: 1,
        unit: "Unit 5"
    },
    {
        question: "If an IoT automation node loses internet access temporarily, how can data loss be prevented?",
        options: [
            "Increase the MQTT QoS level to 0.",
            "Buffer timestamped readings locally in flash/ring-buffer storage and flush them once connectivity returns.",
            "Rapidly reboot the microcontroller every 5 seconds until Wi-Fi returns.",
            "Switch the I2C bus to SPI mode."
        ],
        correct: 1,
        unit: "Unit 5"
    },
    {
        question: "During system integration, you notice that reading an analog sensor on an ESP32 produces erratic values only while Wi-Fi is actively transmitting. What is the most likely cause?",
        options: [
            "Wi-Fi radio bursts draw high peak currents causing power supply rail sag, or ADC2 channels conflict with the Wi-Fi driver.",
            "The I2C pull-up resistors are too small.",
            "MicroPython disables floating-point math during Wi-Fi transfers.",
            "The MQTT broker is sending corrupted packets."
        ],
        correct: 0,
        unit: "Unit 5"
    },
    {
        question: "What is the purpose of adding 'hysteresis' (a deadband) in an automated thermostat or pump controller project?",
        options: [
            "To calibrate the sensor against a reference thermometer.",
            "To prevent rapid, repetitive relay switching ('chattering') when the sensor value fluctuates right around the threshold.",
            "To reduce the size of JSON payloads sent to the dashboard.",
            "To encrypt actuator commands."
        ],
        correct: 1,
        unit: "Unit 5"
    },
    {
        question: "Which architectural pattern cleanly separates hardware drivers, networking logic, and control rules in a Mini Project?",
        options: [
            "Writing the entire application inside a single 1,000-line while True: loop in main.py.",
            "Modularizing code into separate Python modules/classes (e.g., sensors.py, network_mgr.py, controller.py).",
            "Putting all application logic inside boot.py.",
            "Using global variables exclusively across interrupt handlers."
        ],
        correct: 1,
        unit: "Unit 5"
    },
    {
        question: "Before finalizing an IoT automation prototype for deployment, which validation step verifies end-to-end reliability?",
        options: [
            "Running a single successful sensor read in the Thonny REPL.",
            "Conducting a multi-hour soak test simulating power cycles, network drops, and edge-case sensor inputs.",
            "Checking only that the PCB dimensions match the enclosure.",
            "Removing all try...except error handling blocks to improve execution speed."
        ],
        correct: 1,
        unit: "Unit 5"
    }
];
