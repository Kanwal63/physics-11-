document.addEventListener('DOMContentLoaded', () => {

    // ## QUESTIONS DATA UPDATED TO "SOUND" CHAPTER ##
    const questions_data = [
        {"question": "Which is an example of a longitudinal wave?", "urdu_question": "ان میں سے کون سی لانگیٹیوڈینل ویو کی مثال ہے؟",
         "options": [["Sound wave", "آواز کی لہر"], ["Light wave", "روشنی کی لہر"], ["Radio wave", "ریڈیو لہر"], ["Water wave", "پانی کی لہر"]],
         "answer": "Sound wave"},
        {"question": "How does sound travel from its source to your ear?", "urdu_question": "آواز اپنے ماخذ سے آپ کے کان تک کیسے سفر کرتی ہے؟",
         "options": [["By changes in air pressure", "ہوا کے دباؤ میں تبدیلی سے"], ["By vibrations in wires", "تاروں میں تھرتھراہٹ سے"], ["By electromagnetic waves", "الیکٹرومیگنیٹک لہروں سے"], ["By infrared waves", "انفراریڈ لہروں سے"]],
         "answer": "By changes in air pressure"},
        {"question": "Astronauts in space need radio links to communicate because:", "urdu_question": "خلا میں خلا بازوں کو بات چیت کے لیے ریڈیو لنکس کی ضرورت کیوں ہوتی ہے؟",
         "options": [["Sound waves travel very slowly in space", "آواز کی لہریں خلا میں بہت آہستہ سفر کرتی ہیں"], ["Sound waves travel very fast in space", "آواز کی لہریں خلا میں بہت تیز سفر کرتی ہیں"], ["Sound waves cannot travel in space", "آواز کی لہریں خلا میں سفر نہیں کر سکتیں"], ["Sound waves have low frequency", "آواز کی لہروں کی فریکوئنسی کم ہوتی ہے"]],
         "answer": "Sound waves cannot travel in space"},
        {"question": "The loudness of a sound is most closely related to its:", "urdu_question": "آواز کی بلندی کا سب سے گہرا تعلق کس چیز سے ہے؟",
         "options": [["Frequency", "فریکوئنسی"], ["Period", "پیریڈ"], ["Wavelength", "ویو لینتھ"], ["Amplitude", "ایمپلیٹیوڈ"]],
         "answer": "Amplitude"},
        {"question": "For a normal person, the audible frequency range for sound is:", "urdu_question": "ایک عام انسان کے لیے قابلِ سماعت فریکوئنسی کی حد کیا ہے؟",
         "options": [["10 Hz to 10 kHz", "10 ہرٹز سے 10 کلو ہرٹز"], ["20 Hz to 20 kHz", "20 ہرٹز سے 20 کلو ہرٹز"], ["25 Hz to 25 kHz", "25 ہرٹز سے 25 کلو ہرٹز"], ["30 Hz to 30 kHz", "30 ہرٹز سے 30 کلو ہرٹز"]],
         "answer": "20 Hz to 20 kHz"},
        {"question": "When the frequency of a sound wave is increased, which of the following will decrease?", "urdu_question": "جب آواز کی لہر کی فریکوئنسی بڑھائی جاتی ہے تو درج ذیل میں سے کیا کم ہوگا؟",
         "options": [["Wavelength", "ویو لینتھ"], ["Period", "پیریڈ"], ["Amplitude", "ایمپلیٹیوڈ"], ["Both Wavelength and Period", "ویو لینتھ اور پیریڈ دونوں"]],
         "answer": "Both Wavelength and Period"},
        {"question": "The characteristic of sound by which we can distinguish between a shrill and a grave sound is:", "urdu_question": "آواز کی وہ خصوصیت جس سے ہم ایک تیز اور بھاری آواز میں فرق کر سکتے ہیں، کیا کہلاتی ہے؟",
         "options": [["Loudness", "بلندی"], ["Pitch", "پچ"], ["Quality", "کوالٹی"], ["Intensity", "شدت"]],
         "answer": "Pitch"},
        {"question": "Sound energy passing per second through a unit area is called:", "urdu_question": "ایک سیکنڈ میں یونٹ رقبے سے گزرنے والی آواز کی توانائی کیا کہلاتی ہے؟",
         "options": [["Loudness", "بلندی"], ["Pitch", "پچ"], ["Intensity", "شدت"], ["Frequency", "فریکوئنسی"]],
         "answer": "Intensity"},
        {"question": "The unit of Sound Intensity Level is:", "urdu_question": "ساؤنڈ انٹینسٹی لیول کی اکائی کیا ہے؟",
         "options": [["Watt", "واٹ"], ["Hertz", "ہرٹز"], ["Decibel (dB)", "ڈیسیبل (dB)"], ["m/s", "m/s"]],
         "answer": "Decibel (dB)"},
        {"question": "An echo is produced due to:", "urdu_question": " प्रतिध्वनि (echo) किस वजह से پیدا ہوتی ہے؟",
         "options": [["Refraction of sound", "آواز کا انعطاف"], ["Reflection of sound", "آواز کا انعکاس"], ["Diffraction of sound", "آواز کا ڈفریکشن"], ["Interference of sound", "آواز کا انٹرفیئرنس"]],
         "answer": "Reflection of sound"},
        {"question": "To hear a distinct echo, the minimum time interval between the original sound and the echo should be:", "urdu_question": "ایک واضح گونج سننے کے لیے، اصل آواز اور گونج کے درمیان کم از کم وقت کا وقفہ کتنا ہونا چاہیے؟",
         "options": [["0.1 s", "0.1 سیکنڈ"], ["1 s", "1 سیکنڈ"], ["0.5 s", "0.5 سیکنڈ"], ["0.01 s", "0.01 سیکنڈ"]],
         "answer": "0.1 s"},
        {"question": "Sounds of frequency higher than 20,000 Hz are called:", "urdu_question": "20,000 ہرٹز سے زیادہ فریکوئنسی والی آوازوں کو کیا کہتے ہیں؟",
         "options": [["Infrasound", "انفراساؤنڈ"], ["Ultrasound", "الٹراساؤنڈ"], ["Audible sound", "قابلِ سماعت آواز"], ["Music", "موسیقی"]],
         "answer": "Ultrasound"},
        {"question": "Sound is produced by:", "urdu_question": "آواز کیسے پیدا ہوتی ہے؟",
         "options": [["Vibrating bodies", "تھر تھراتے ہوئے اجسام"], ["Static bodies", "ساکن اجسام"], ["Moving charges", "حرکت کرتے چارجز"], ["Heat", "حرارت"]],
         "answer": "Vibrating bodies"},
        {"question": "In which medium does sound travel fastest?", "urdu_question": "آواز کس میڈیم میں سب سے تیز سفر کرتی ہے؟",
         "options": [["Air", "ہوا"], ["Water", "پانی"], ["Vacuum", "خلا"], ["Solid (Steel)", "ٹھوس (اسٹیل)"]],
         "answer": "Solid (Steel)"},
        {"question": "The pitch of a sound depends on its:", "urdu_question": "آواز کی پچ کا انحصار کس پر ہوتا ہے؟",
         "options": [["Amplitude", "ایمپلیٹیوڈ"], ["Speed", "رفتار"], ["Frequency", "فریکوئنسی"], ["Loudness", "بلندی"]],
         "answer": "Frequency"},
        {"question": "Which part of a musical instrument vibrates to produce sound in a guitar?", "urdu_question": "گٹار میں آواز پیدا کرنے کے لیے موسیقی کے آلے کا کونسا حصہ تھرتھراتا ہے؟",
         "options": [["Air column", "ہوا کا کالم"], ["Membrane", "جھلی"], ["Strings", "تار"], ["Wooden body", "لکڑی کا جسم"]],
         "answer": "Strings"},
        {"question": "The technique used to absorb undesirable sounds by soft surfaces is called:", "urdu_question": "نرم سطحوں کے ذریعے ناپسندیدہ آوازوں کو جذب کرنے کی تکنیک کیا کہلاتی ہے؟",
         "options": [["Echo", "گونج"], ["Reverberation", "بازگشت"], ["Acoustic protection", "صوتی تحفظ"], ["Noise pollution", "شور کی آلودگی"]],
         "answer": "Acoustic protection"},
        {"question": "Noise is a form of:", "urdu_question": "شور کس چیز کی ایک قسم ہے؟",
         "options": [["Musical sound", "موسیقی کی آواز"], ["Pleasant sound", "خوشگوار آواز"], ["Unwanted sound", "ناپسندیدہ آواز"], ["Shrill sound", "تیز آواز"]],
         "answer": "Unwanted sound"},
        {"question": "SONAR is a technique that uses:", "urdu_question": "سونار (SONAR) ایک ایسی تکنیک ہے جو استعمال کرتی ہے:",
         "options": [["Infrasound", "انفراساؤنڈ"], ["Light waves", "روشنی کی لہریں"], ["Ultrasound", "الٹراساؤنڈ"], ["Radio waves", "ریڈیو لہریں"]],
         "answer": "Ultrasound"},
        {"question": "The speed of sound in air at room temperature is approximately:", "urdu_question": "کمرے کے درجہ حرارت پر ہوا میں آواز کی رفتار تقریباً کتنی ہوتی ہے؟",
         "options": [["343 m/s", "343 میٹر فی سیکنڈ"], ["1500 m/s", "1500 میٹر فی سیکنڈ"], ["5000 m/s", "5000 میٹر فی سیکنڈ"], ["3 x 10^8 m/s", "3 x 10^8 میٹر فی سیکنڈ"]],
         "answer": "343 m/s"},
        {"question": "A loud sound has a large:", "urdu_question": "ایک بلند آواز کا کیا بڑا ہوتا ہے؟",
         "options": [["Frequency", "فریکوئنسی"], ["Wavelength", "ویو لینتھ"], ["Amplitude", "ایمپلیٹیوڈ"], ["Period", "پیریڈ"]],
         "answer": "Amplitude"},
        {"question": "The voice of women is generally more shrill than men because of:", "urdu_question": "عورتوں کی آواز عام طور پر مردوں سے زیادہ تیز کیوں ہوتی ہے؟",
         "options": [["Higher amplitude", "زیادہ ایمپلیٹیوڈ"], ["Higher frequency", "زیادہ فریکوئنسی"], ["Lower amplitude", "کم ایمپلیٹیوڈ"], ["Lower frequency", "کم فریکوئنسی"]],
         "answer": "Higher frequency"},
        {"question": "The SI unit of intensity of sound is:", "urdu_question": "آواز کی شدت کی SI اکائی کیا ہے؟",
         "options": [["Decibel", "ڈیسیبل"], ["Hertz", "ہرٹز"], ["Watt per square meter (W/m²)", "واٹ فی مربع میٹر"], ["Joule", "جول"]],
         "answer": "Watt per square meter (W/m²)"},
        {"question": "Which property distinguishes between two sounds of the same loudness and pitch?", "urdu_question": "کونسی خصوصیت ایک ہی بلندی اور پچ کی دو آوازوں میں فرق کرتی ہے؟",
         "options": [["Amplitude", "ایمپلیٹیوڈ"], ["Frequency", "فریکوئنسی"], ["Quality (Timbre)", "کوالٹی (ٹمبر)"], ["Speed", "رفتار"]],
         "answer": "Quality (Timbre)"},
        {"question": "Doctors use a stethoscope to hear sounds from the human body. This works on the principle of:", "urdu_question": "ڈاکٹر انسانی جسم سے آوازیں سننے کے لیے اسٹیتھوسکوپ کا استعمال کرتے ہیں۔ یہ کس اصول پر کام کرتا ہے؟",
         "options": [["Reflection of sound", "آواز کا انعکاس"], ["Refraction of sound", "آواز کا انعطاف"], ["Diffraction of sound", "آواز کا ڈفریکشن"], ["Transmission of sound", "آواز کی ترسیل"]],
         "answer": "Transmission of sound"},
        {"question": "The minimum distance from a sound-reflecting surface to hear an echo is:", "urdu_question": "گونج سننے کے لیے آواز کو منعکس کرنے والی سطح سے کم از کم فاصلہ کتنا ہونا چاہیے؟",
         "options": [["10 m", "10 میٹر"], ["17 m", "17 میٹر"], ["25 m", "25 میٹر"], ["34 m", "34 میٹر"]],
         "answer": "17 m"},
        {"question": "A sound of a single frequency is called a:", "urdu_question": "ایک ہی فریکوئنسی کی آواز کو کیا کہتے ہیں؟",
         "options": [["Noise", "شور"], ["Note", "نوٹ"], ["Tone", "ٹون"], ["Pitch", "پچ"]],
         "answer": "Tone"},
        {"question": "What is the primary factor that affects the speed of sound in a gas?", "urdu_question": "گیس میں آواز کی رفتار کو متاثر کرنے والا بنیادی عنصر کیا ہے؟",
         "options": [["Pressure", "دباؤ"], ["Density", "کثافت"], ["Temperature", "درجہ حرارت"], ["Volume", "حجم"]],
         "answer": "Temperature"},
        {"question": "Which of these cannot be used to see internal organs of the body?", "urdu_question": "ان میں سے کیا جسم کے اندرونی اعضاء کو دیکھنے کے لیے استعمال نہیں کیا جا سکتا؟",
         "options": [["Ultrasound", "الٹراساؤنڈ"], ["X-rays", "ایکس رے"], ["MRI", "ایم آر آئی"], ["Infrasound", "انفراساؤنڈ"]],
         "answer": "Infrasound"},
        {"question": "The persistence of sound in a hall due to multiple reflections is called:", "urdu_question": "ایک ہال میں متعدد انعکاس کی وجہ سے آواز کا برقرار رہنا کیا کہلاتا ہے؟",
         "options": [["Echo", "گونج"], ["Noise", "شور"], ["Reverberation", "بازگشت"], ["Pitch", "پچ"]],
         "answer": "Reverberation"},
        {"question": "Sound waves in air are a series of:", "urdu_question": "ہوا میں آواز کی لہریں کس چیز کا ایک سلسلہ ہیں؟",
         "options": [["Crests and troughs", "کرسٹس اور ٹرفس"], ["Compressions and rarefactions", "کمپریشنز اور ریری فیکشنز"], ["Highs and lows", "اونچ نیچ"], ["Electric and magnetic fields", "برقی اور مقناطیسی میدان"]],
         "answer": "Compressions and rarefactions"},
        {"question": "The bell jar experiment proves that sound needs a:", "urdu_question": "بیل جار کا تجربہ ثابت کرتا ہے کہ آواز کو ضرورت ہوتی ہے:",
         "options": [["Source", "ماخذ"], ["Medium", "میڈیم"], ["Listener", "سننے والا"], ["High frequency", "زیادہ فریکوئنسی"]],
         "answer": "Medium"},
        {"question": "Loudness of sound depends on:", "urdu_question": "آواز کی بلندی کا انحصار ہوتا ہے:",
         "options": [["Area of vibrating body", "تھر تھراتے جسم کا رقبہ"], ["Amplitude of vibration", "وائبریشن کا ایمپلیٹیوڈ"], ["Distance from the source", "ماخذ سے فاصلہ"], ["All of the above", "مندرجہ بالا تمام"]],
         "answer": "All of the above"},
        {"question": "The faintest audible sound intensity for the human ear is:", "urdu_question": "انسانی کان کے لیے سب سے مدھم قابلِ سماعت آواز کی شدت ہے:",
         "options": [["0 W/m²", "0 W/m²"], ["1 W/m²", "1 W/m²"], ["10⁻¹² W/m²", "10⁻¹² W/m²"], ["10 W/m²", "10 W/m²"]],
         "answer": "10⁻¹² W/m²"},
        {"question": "A soft sound has a small:", "urdu_question": "ایک مدھم آواز کا کیا چھوٹا ہوتا ہے؟",
         "options": [["Frequency", "فریکوئنسی"], ["Wavelength", "ویو لینتھ"], ["Amplitude", "ایمپلیٹیوڈ"], ["Speed", "رفتار"]],
         "answer": "Amplitude"},
        {"question": "Which animal can hear ultrasound?", "urdu_question": "کون سا جانور الٹراساؤنڈ سن سکتا ہے؟",
         "options": [["Human", "انسان"], ["Bat", "چمگادڑ"], ["Elephant", "ہاتھی"], ["Chicken", "مرغی"]],
         "answer": "Bat"},
        {"question": "The 'quality' of a sound is determined by its:", "urdu_question": "آواز کی 'کوالٹی' کا تعین کس سے ہوتا ہے؟",
         "options": [["Fundamental frequency", "بنیادی فریکوئنسی"], ["Waveform", "ویو فارم"], ["Amplitude", "ایمپلیٹیوڈ"], ["Loudness", "بلندی"]],
         "answer": "Waveform"},
        {"question": "Sound travels slower in:", "urdu_question": "آواز کس میں آہستہ سفر کرتی ہے؟",
         "options": [["Solids", "ٹھوس اشیاء"], ["Liquids", "مائعات"], ["Gases", "گیسیں"], ["Plasma", "پلازما"]],
         "answer": "Gases"},
        {"question": "The unit 'bel' is named after:", "urdu_question": "اکائی 'بیل' کس کے نام پر رکھی گئی ہے؟",
         "options": [["Isaac Newton", "آئزک نیوٹن"], ["Alexander Graham Bell", "الیگزینڈر گراہم بیل"], ["Albert Einstein", "البرٹ آئن سٹائن"], ["Michael Faraday", "مائیکل فیراڈے"]],
         "answer": "Alexander Graham Bell"},
        {"question": "An increase of 10 dB means the sound intensity has increased by:", "urdu_question": "10 ڈیسیبل کے اضافے کا مطلب ہے کہ آواز کی شدت میں اضافہ ہوا ہے:",
         "options": [["2 times", "2 گنا"], ["10 times", "10 گنا"], ["100 times", "100 گنا"], ["1 time", "1 گنا"]],
         "answer": "10 times"},
        {"question": "Why can't you hear sounds in outer space?", "urdu_question": "آپ بیرونی خلا میں آوازیں کیوں نہیں سن سکتے؟",
         "options": [["It's too cold", "وہاں بہت ٹھنڈ ہے"], ["There is no medium", "وہاں کوئی میڈیم نہیں ہے"], ["The pressure is too high", "دباؤ بہت زیادہ ہے"], ["Sound reflects away", "آواز منعکس ہو جاتی ہے"]],
         "answer": "There is no medium"},
        {"question": "The characteristic of sound is also known as timbre.", "urdu_question": "آواز کی کونسی خصوصیت کو ٹمبر بھی کہا جاتا ہے؟",
         "options": [["Loudness", "بلندی"], ["Pitch", "پچ"], ["Quality", "کوالٹی"], ["Intensity", "شدت"]],
         "answer": "Quality"},
        {"question": "What is the relation between speed (v), frequency (f), and wavelength (λ)?", "urdu_question": "رفتار (v)، فریکوئنسی (f)، اور ویو لینتھ (λ) کے درمیان کیا تعلق ہے؟",
         "options": [["v = fλ", "v = fλ"], ["f = vλ", "f = vλ"], ["λ = vf", "λ = vf"], ["v = f/λ", "v = f/λ"]],
         "answer": "v = fλ"},
        {"question": "A normal conversation has an intensity level of about:", "urdu_question": "ایک عام گفتگو کی شدت کی سطح تقریباً کتنی ہوتی ہے؟",
         "options": [["20 dB", "20 ڈیسیبل"], ["40 dB", "40 ڈیسیبل"], ["60 dB", "60 ڈیسیبل"], ["100 dB", "100 ڈیسیبل"]],
         "answer": "60 dB"},
        {"question": "To reduce noise pollution, we can use materials that ____ sound.", "urdu_question": "شور کی آلودگی کو کم کرنے کے لیے، ہم ایسے مواد استعمال کر سکتے ہیں جو آواز کو ____ کرتے ہیں۔",
         "options": [["Reflect", "منعکس"], ["Amplify", "بڑھاتے"], ["Absorb", "جذب"], ["Transmit", "منتقل"]],
         "answer": "Absorb"},
        {"question": "Which of these is a unit of loudness?", "urdu_question": "ان میں سے کون سی بلندی کی اکائی ہے؟",
         "options": [["Hertz", "ہرٹز"], ["Decibel", "ڈیسیبل"], ["Meter", "میٹر"], ["None of these", "ان میں سے کوئی نہیں"]],
         "answer": "None of these"},
        {"question": "A sound wave has a frequency of 340 Hz and speed of 340 m/s. What is its wavelength?", "urdu_question": "ایک آواز کی لہر کی فریکوئنسی 340 ہرٹز اور رفتار 340 میٹر فی سیکنڈ ہے۔ اس کی ویو لینتھ کیا ہے؟",
         "options": [["1 m", "1 میٹر"], ["10 m", "10 میٹر"], ["0.1 m", "0.1 میٹر"], ["100 m", "100 میٹر"]],
         "answer": "1 m"},
        {"question": "The use of curved ceilings in concert halls helps with:", "urdu_question": "کنسرٹ ہالز میں خم دار چھتوں کا استعمال کس میں مدد کرتا ہے؟",
         "options": [["Sound absorption", "آواز کے جذب"], ["Even distribution of sound", "آواز کی یکساں تقسیم"], ["Reducing pitch", "پچ کم کرنے"], ["Creating noise", "شور پیدا کرنے"]],
         "answer": "Even distribution of sound"},
        {"question": "A doctor counts 72 heartbeats in 1 minute. What is the frequency of the heartbeats?", "urdu_question": "ایک ڈاکٹر 1 منٹ میں 72 دل کی دھڑکنیں شمار کرتا ہے۔ دل کی دھڑکنوں کی فریکوئنسی کیا ہے؟",
         "options": [["1.2 Hz", "1.2 ہرٹز"], ["72 Hz", "72 ہرٹز"], ["60 Hz", "60 ہرٹز"], ["1 Hz", "1 ہرٹز"]],
         "answer": "1.2 Hz"},
        {"question": "Sound waves require a material medium for their propagation because they are:", "urdu_question": "آواز کی لہروں کو سفر کے لیے مادی میڈیم کی ضرورت ہوتی ہے کیونکہ وہ ہیں:",
         "options": [["Electromagnetic waves", "الیکٹرومیگنیٹک لہریں"], ["Mechanical waves", "مکینیکل لہریں"], ["Transverse waves", "ٹرانسورس لہریں"], ["Very fast waves", "بہت تیز لہریں"]],
         "answer": "Mechanical waves"},
        {"question": "The eardrum is a part of the:", "urdu_question": "کان کا پردہ کس کا حصہ ہے؟",
         "options": [["Sound source", "آواز کا ماخذ"], ["Sound detector (ear)", "آواز کا پتہ لگانے والا (کان)"], ["Sound medium", "آواز کا میڈیم"], ["Vocal cords", "صوتی cords"]],
         "answer": "Sound detector (ear)"},
        {"question": "A region of low pressure in a longitudinal wave is called:", "urdu_question": "لانگیٹیوڈینل ویو میں کم دباؤ والے خطے کو کیا کہتے ہیں؟",
         "options": [["Compression", "کمپریشن"], ["Rarefaction", "ریری فیکشن"], ["Crest", "کرسٹ"], ["Trough", "ٹرف"]],
         "answer": "Rarefaction"},
        {"question": "A region of high pressure in a longitudinal wave is called:", "urdu_question": "لانگیٹیوڈینل ویو میں زیادہ دباؤ والے خطے کو کیا کہتے ہیں؟",
         "options": [["Compression", "کمپریشن"], ["Rarefaction", "ریری فیکشن"], ["Crest", "کرسٹ"], ["Trough", "ٹرف"]],
         "answer": "Compression"},
        {"question": "The speed of sound depends on the ____ of the medium.", "urdu_question": "آواز کی رفتار میڈیم کی ____ پر منحصر ہے۔",
         "options": [["Elasticity and density", "لچک اور کثافت"], ["Color", "رنگ"], ["Volume", "حجم"], ["Shape", "شکل"]],
         "answer": "Elasticity and density"},
        {"question": "Which of these factors does NOT affect the loudness of a sound?", "urdu_question": "ان میں سے کون سا عنصر آواز کی بلندی کو متاثر نہیں کرتا؟",
         "options": [["Amplitude", "ایمپلیٹیوڈ"], ["Area of vibrating body", "تھر تھراتے جسم کا رقبہ"], ["Frequency", "فریکوئنسی"], ["Distance from source", "ماخذ سے فاصلہ"]],
         "answer": "Frequency"},
        {"question": "A tuning fork produces sound by:", "urdu_question": "ایک ٹیوننگ فورک آواز پیدا کرتا ہے:",
         "options": [["Burning", "جلنے سے"], ["Vibrating", "تھر تھرانے سے"], ["Reflecting light", "روشنی کو منعکس کرنے سے"], ["Chemical reaction", "کیمیائی تعامل سے"]],
         "answer": "Vibrating"},
        {"question": "The painful sound level for human ears is around:", "urdu_question": "انسانی کانوں کے لیے تکلیف دہ آواز کی سطح تقریباً کتنی ہے؟",
         "options": [["80 dB", "80 ڈیسیبل"], ["100 dB", "100 ڈیسیبل"], ["120 dB", "120 ڈیسیبل"], ["150 dB", "150 ڈیسیبل"]],
         "answer": "120 dB"},
        {"question": "How are multiple echoes in a large empty hall reduced?", "urdu_question": "ایک بڑے خالی ہال میں متعدد گونجوں کو کیسے کم کیا جاتا ہے؟",
         "options": [["By polishing the walls", "دیواروں کو پالش کرکے"], ["By using sound-absorbing materials", "آواز جذب کرنے والے مواد کا استعمال کرکے"], ["By increasing the temperature", "درجہ حرارت بڑھا کر"], ["By making the walls smoother", "دیواروں کو ہموار بنا کر"]],
         "answer": "By using sound-absorbing materials"},
        {"question": "If you are on the moon, you cannot hear your friend because:", "urdu_question": "اگر آپ چاند پر ہوں، تو آپ اپنے دوست کو نہیں سن سکتے کیونکہ:",
         "options": [["The moon is too far", "چاند بہت دور ہے"], ["There is no air (medium) on the moon", "چاند پر ہوا (میڈیم) نہیں ہے"], ["Gravity is too low", "کشش ثقل بہت کم ہے"], ["It is too quiet", "وہاں بہت خاموشی ہے"]],
         "answer": "There is no air (medium) on the moon"}
    ];
    
    // State variables
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correct_answers_count = 0;
    let incorrect_answers_count = 0;
    let user_name = '';
    let phone_number = '';
    let timer_id = null;

    // DOM Elements
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const nameEntry = document.getElementById('name-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    // Modal elements
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');

    // Utility to shuffle an array
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function showScreen(screen) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function startQuiz() {
        user_name = nameEntry.value.trim();
        phone_number = phoneEntry.value.trim();

        if (!user_name || !phone_number) {
            alert("Please enter both your name and phone number.");
            return;
        }
        if (!/^\d+$/.test(phone_number)) {
            alert("Phone number must contain only digits (0-9).");
            return;
        }
        
        // Reset and start quiz
        current_question_index = 0;
        score = 0;
        correct_answers_count = 0;
        incorrect_answers_count = 0;
        questions = shuffle([...questions_data]);
        welcomeText.textContent = `Welcome, ${user_name}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timer_id);
        feedbackLabel.textContent = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffled_options = shuffle([...q_data.options]);

            shuffled_options.forEach(option_tuple => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = `${option_tuple[0]} (${option_tuple[1]})`;
                button.dataset.answer = option_tuple[0];
                button.addEventListener('click', () => checkAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showFinalResults();
        }
    }

    function checkAnswer(selectedButton, correct_ans) {
        // Disable all buttons
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        const selected_eng_opt = selectedButton.dataset.answer;

        if (selected_eng_opt === correct_ans) {
            score += 5;
            correct_answers_count++;
            selectedButton.classList.add('correct');
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.style.color = "#27ae60";
        } else {
            incorrect_answers_count++;
            selectedButton.classList.add('wrong');
            feedbackLabel.textContent = `Wrong! The correct answer was: ${correct_ans}`;
            feedbackLabel.style.color = "#e74c3c";
            // Highlight the correct answer
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.dataset.answer === correct_ans) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timer_id = setTimeout(nextQuestion, 3000);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showFinalResults() {
        const total_qs = questions.length;
        const message = `Quiz Complete, ${user_name}!\n\nYour Final Score: ${score} / ${total_qs * 5}\nکیا آپ مین مینو پر واپس جانا چاہتے ہیں؟ (Do you want to return to the main menu?)`;

        if (confirm(message)) {
            showLoginScreen();
        }
    }

    function showLoginScreen() {
        nameEntry.value = "";
        phoneEntry.value = "";
        showScreen(loginScreen);
    }

    function showRecordWindow() {
        const total_questions_attempted = current_question_index;
        const percentage_score = (total_questions_attempted > 0) ? (score / (total_questions_attempted * 5)) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Player Name:</strong> ${user_name}</p>
            <p><strong>Phone Number:</strong> ${phone_number}</p>
            <p><strong>Questions Attempted:</strong> ${total_questions_attempted}</p>
            <p class="correct"><strong>Correct Answers:</strong> ${correct_answers_count}</p>
            <p class="wrong"><strong>Incorrect Answers:</strong> ${incorrect_answers_count}</p>
            <p><strong>Current Score:</strong> ${score}</p>
            <p class="percentage"><strong>Percentage Score:</strong> ${percentage_score.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const total_questions_attempted = current_question_index;
        const percentage_score = (total_questions_attempted > 0) ? (score / (total_questions_attempted * 5)) * 100 : 0;

        const file_content = (
            "--- Player Quiz Record ---\n" +
            `Player Name: ${user_name}\n` +
            `Phone Number: ${phone_number}\n` +
            `Questions Attempted: ${total_questions_attempted}\n` +
            `Correct Answers: ${correct_answers_count}\n` +
            `Incorrect Answers: ${incorrect_answers_count}\n` +
            `Current Score: ${score}\n` +
            `Percentage Score: ${percentage_score.toFixed(2)}%\n` +
            "--------------------------\n"
        );
        
        const blob = new Blob([file_content], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'player_record.txt';
        a.click();
        URL.revokeObjectURL(a.href);
        alert("Player record file 'player_record.txt' is being downloaded.");
    }
    
    // Event Listeners
    startQuizBtn.addEventListener('click', startQuiz);
    viewRecordBtn.addEventListener('click', showRecordWindow);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});