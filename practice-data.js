/* Word cards: category | English | Hindi phonetic guide | Hindi meaning/definition | natural example | Hindi translation. */
const vocabRaw = `Daily life|Actually|ऐक्चुअली|असल में; वास्तविक बात बताने के लिए|Actually, I'm free today.|असल में मैं आज खाली हूँ।
Daily life|Usually|यूज़ुअली|आमतौर पर; अधिकतर समय|I usually walk to work.|मैं आमतौर पर पैदल काम पर जाता हूँ।
Daily life|Perhaps|परहैप्स|शायद; अनिश्चित संभावना|Perhaps we can meet later.|शायद हम बाद में मिल सकते हैं।
Daily life|Enough|इनफ|पर्याप्त; जितना आवश्यक हो|We have enough time.|हमारे पास पर्याप्त समय है।
Daily life|Available|अवेलेबल|उपलब्ध; जो मिल सके या खाली हो|Are you available now?|क्या आप अभी उपलब्ध हैं?
Daily life|Borrow|बॉरो|उधार लेना; बाद में लौटाने के लिए|Can I borrow your pen?|क्या मैं तुम्हारा पेन उधार ले सकता हूँ?
Daily life|Lend|लेंड|उधार देना|Could you lend me your charger?|क्या आप मुझे चार्जर उधार दे सकते हैं?
Daily life|Bring|ब्रिंग|लाना; वक्ता की ओर कुछ ले आना|Please bring your notebook.|अपनी नोटबुक लेकर आना।
Daily life|Take|टेक|ले जाना या लेना|Take your umbrella with you.|अपना छाता साथ ले जाओ।
Daily life|Prefer|प्रिफर|अधिक पसंद करना|I prefer tea to coffee.|मुझे कॉफी से ज्यादा चाय पसंद है।
Daily life|Decide|डिसाइड|निर्णय लेना|We need to decide today.|हमें आज फैसला करना है।
Daily life|Remember|रिमेम्बर|याद रखना|Remember to lock the door.|दरवाज़ा बंद करना याद रखना।
Daily life|Forget|फरगेट|भूल जाना|Don't forget your keys.|अपनी चाबियाँ मत भूलना।
Daily life|Notice|नोटिस|ध्यान देना या देख लेना|Did you notice the change?|क्या तुमने बदलाव देखा?
Daily life|Avoid|अवॉइड|बचना; किसी चीज़ को न करना|Try to avoid traffic.|यातायात की भीड़ से बचने की कोशिश करो।
Daily life|Allow|अलाउ|अनुमति देना|They allow visitors after ten.|वे दस बजे के बाद आने देते हैं।
Daily life|Offer|ऑफर|प्रस्ताव देना|May I offer you some tea?|क्या मैं आपको चाय दे सकता हूँ?
Daily life|Accept|एक्सेप्ट|स्वीकार करना|I accept your invitation.|मैं तुम्हारा निमंत्रण स्वीकार करता हूँ।
Daily life|Refuse|रिफ्यूज़|मना करना|She refused the offer.|उसने प्रस्ताव मना कर दिया।
Daily life|Instead|इन्स्टेड|इसके बदले; विकल्प के तौर पर|Let's walk instead.|चलो इसके बजाय पैदल चलते हैं।
Daily life|Meanwhile|मीनवाइल|इस बीच|Meanwhile, I'll prepare dinner.|इस बीच मैं रात का खाना तैयार करूँगा।
Daily life|Recently|रीसेंटली|हाल ही में|I recently moved here.|मैं हाल ही में यहाँ आया हूँ।
Daily life|Immediately|इमीडियटली|तुरंत|Please call me immediately.|कृपया मुझे तुरंत फोन करो।
Daily life|Eventually|इवेंचुअली|आखिरकार; कुछ समय बाद|Eventually, we got home.|आखिरकार हम घर पहुँचे।
Daily life|Otherwise|अदरवाइज़|वरना; अन्यथा|Hurry up, otherwise we'll be late.|जल्दी करो वरना देर हो जाएगी।
Daily life|Almost|ऑलमोस्ट|लगभग; पूरा होने के करीब|I'm almost ready.|मैं लगभग तैयार हूँ।
Daily life|Quite|क्वाइट|काफी; संदर्भ के अनुसार पूरी तरह भी|It's quite easy.|यह काफी आसान है।
Daily life|Rather|रादर|बल्कि; पसंद के लिए भी|I'd rather stay home.|मैं घर पर रहना पसंद करूँगा।
Daily life|Exactly|इग्ज़ैक्टली|बिल्कुल सही|That's exactly what I mean.|मेरा यही मतलब है।
Daily life|Probably|प्रॉबब्ली|संभवतः; शायद|I'll probably be there.|मैं शायद वहाँ रहूँगा।
Feelings|Confident|कॉन्फिडेंट|आत्मविश्वासी|I feel more confident now.|अब मुझे ज्यादा आत्मविश्वास है।
Feelings|Nervous|नर्वस|घबराया हुआ|I'm nervous about the interview.|मैं इंटरव्यू को लेकर घबराया हूँ।
Feelings|Excited|एक्साइटिड|उत्साहित|I'm excited to learn.|मैं सीखने के लिए उत्साहित हूँ।
Feelings|Disappointed|डिसअपॉइंटिड|निराश; आशा पूरी न होने पर|I was disappointed with the result.|मैं परिणाम से निराश था।
Feelings|Curious|क्यूरियस|जिज्ञासु; जानने की इच्छा वाला|I'm curious about this topic.|मैं इस विषय के बारे में जानना चाहता हूँ।
Feelings|Confused|कन्फ्यूज़्ड|उलझन में|I'm confused about this rule.|मैं इस नियम को लेकर उलझन में हूँ।
Feelings|Relieved|रिलीव्ड|राहत महसूस करना|I felt relieved after the exam.|परीक्षा के बाद मुझे राहत मिली।
Feelings|Grateful|ग्रेटफुल|आभारी|I'm grateful for your support.|मैं आपके सहयोग का आभारी हूँ।
Feelings|Worried|वरीड|चिंतित|Don't be worried about mistakes.|गलतियों की चिंता मत करो।
Feelings|Comfortable|कम्फर्टेबल|सहज या आरामदायक|I'm comfortable with JavaScript.|मैं JavaScript में सहज हूँ।
Feelings|Frustrated|फ्रस्ट्रेटिड|बार-बार बाधा आने से परेशान|I felt frustrated by the bug.|बग के कारण मैं परेशान था।
Feelings|Proud|प्राउड|गर्व महसूस करने वाला|I'm proud of my progress.|मुझे अपनी प्रगति पर गर्व है।
Feelings|Patient|पेशेंट|धैर्य रखने वाला|Be patient with yourself.|अपने साथ धैर्य रखो।
Feelings|Calm|काम|शांत|Stay calm and speak slowly.|शांत रहो और धीरे बोलो।
Feelings|Embarrassed|इम्बैरस्ट|शर्मिंदा या असहज|I felt embarrassed at first.|शुरू में मुझे शर्मिंदगी हुई।
Home & travel|Appointment|अपॉइंटमेंट|मुलाकात का तय समय|I have an appointment at noon.|मेरी दोपहर में तय मुलाकात है।
Home & travel|Journey|जर्नी|यात्रा|Have a safe journey.|आपकी यात्रा सुरक्षित रहे।
Home & travel|Destination|डेस्टिनेशन|गंतव्य; जहाँ पहुँचना हो|We reached our destination.|हम अपने गंतव्य पर पहुँचे।
Home & travel|Departure|डिपार्चर|प्रस्थान|What's the departure time?|जाने का समय क्या है?
Home & travel|Arrival|अराइवल|आगमन|Check the arrival time.|पहुँचने का समय जाँचो।
Home & travel|Nearby|नियरबाय|आस-पास|Is there a pharmacy nearby?|क्या आसपास दवा की दुकान है?
Home & travel|Entrance|एंट्रन्स|प्रवेश द्वार|Wait near the entrance.|प्रवेश द्वार के पास रुको।
Home & travel|Exit|एग्ज़िट|निकास द्वार|Where is the exit?|बाहर निकलने का रास्ता कहाँ है?
Home & travel|Luggage|लगिज|यात्रा का सामान|Where is my luggage?|मेरा सामान कहाँ है?
Home & travel|Reservation|रेज़र्वेशन|पहले से बुकिंग करना|I have a reservation.|मेरी बुकिंग है।
Home & travel|Fare|फेयर|यात्रा का किराया|How much is the bus fare?|बस का किराया कितना है?
Home & travel|Receipt|रिसीट|भुगतान की रसीद|Could I have a receipt?|क्या मुझे रसीद मिल सकती है?
Home & travel|Refund|रीफंड|पैसे वापस मिलना|Can I get a refund?|क्या मुझे पैसे वापस मिल सकते हैं?
Home & travel|Affordable|अफॉर्डेबल|किफायती; खरीदने लायक कीमत|I'm looking for an affordable room.|मैं किफायती कमरा ढूँढ रहा हूँ।
Home & travel|Crowded|क्राउडिड|भीड़भाड़ वाला|The bus is crowded.|बस में भीड़ है।
Home & travel|Convenient|कन्वीनियंट|सुविधाजनक|Is this time convenient for you?|क्या यह समय आपके लिए सुविधाजनक है?
Home & travel|Delay|डिले|देरी|There's a delay due to traffic.|ट्रैफिक के कारण देरी है।
Home & travel|Exchange|एक्सचेंज|बदलना या अदला-बदली|Can I exchange this shirt?|क्या मैं यह शर्ट बदल सकता हूँ?
Home & travel|Ingredients|इन्ग्रीडियंट्स|किसी भोजन की सामग्री|What are the ingredients?|इसकी सामग्री क्या है?
Home & travel|Recommend|रेकमेंड|सुझाव देना|What would you recommend?|आप क्या सुझाएँगे?
Learning|Improve|इम्प्रूव|बेहतर करना|I want to improve my English.|मैं अपनी अंग्रेज़ी सुधारना चाहता हूँ।
Learning|Practice|प्रैक्टिस|अभ्यास; बार-बार करके सीखना|I practice speaking every day.|मैं रोज बोलने का अभ्यास करता हूँ।
Learning|Mistake|मिस्टेक|गलती|Everyone makes mistakes.|हर कोई गलती करता है।
Learning|Correct|करेक्ट|सही; गलती सुधारना|Please correct my sentence.|कृपया मेरा वाक्य सुधारिए।
Learning|Fluent|फ्लूअंट|सहज और धाराप्रवाह बोलने वाला|I want to become fluent.|मैं धाराप्रवाह बनना चाहता हूँ।
Learning|Pronounce|प्रनाउन्स|शब्द का उच्चारण करना|How do you pronounce this word?|इस शब्द का उच्चारण कैसे करते हैं?
Learning|Meaning|मीनिंग|अर्थ|What's the meaning of this word?|इस शब्द का अर्थ क्या है?
Learning|Explain|एक्सप्लेन|समझाना|Could you explain this rule?|क्या आप यह नियम समझा सकते हैं?
Learning|Understand|अंडरस्टैंड|समझना|I understand the main idea.|मुझे मुख्य विचार समझ आता है।
Learning|Recognize|रेकग्नाइज़|पहचान लेना|I recognize this word.|मैं इस शब्द को पहचानता हूँ।
Learning|Review|रिव्यू|दोबारा देखना या समीक्षा करना|Let's review the lesson.|चलो पाठ दोहराते हैं।
Learning|Memorize|मेमराइज़|याद कर लेना|Don't just memorize the rules.|केवल नियम मत रटो।
Learning|Progress|प्रॉग्रेस|प्रगति; आगे बढ़ना|You're making progress.|तुम प्रगति कर रहे हो।
Learning|Challenge|चैलेंज|चुनौती; कठिन कार्य|This is a useful challenge.|यह उपयोगी चुनौती है।
Learning|Effort|एफर्ट|प्रयास|Your effort matters.|तुम्हारी कोशिश मायने रखती है।
Learning|Consistent|कन्सिस्टेंट|नियमित और लगातार|Be consistent with practice.|अभ्यास में नियमित रहो।
Learning|Focus|फोकस|ध्यान केंद्रित करना|Focus on one sentence.|एक वाक्य पर ध्यान दो।
Learning|Attempt|अटेम्प्ट|कोशिश करना|I'll attempt the quiz.|मैं क्विज़ करने की कोशिश करूँगा।
Learning|Example|इग्ज़ाम्पल|उदाहरण|Could you give an example?|क्या आप उदाहरण दे सकते हैं?
Learning|Similar|सिमिलर|मिलता-जुलता|These two words are similar.|ये दो शब्द मिलते-जुलते हैं।
Communication|Clarify|क्लैरिफाई|स्पष्ट करना|Could you clarify your question?|क्या आप अपना सवाल स्पष्ट कर सकते हैं?
Communication|Mention|मेन्शन|उल्लेख करना|You mentioned a new feature.|आपने एक नए फीचर का उल्लेख किया।
Communication|Discuss|डिस्कस|चर्चा करना|Let's discuss the plan.|चलो योजना पर चर्चा करते हैं।
Communication|Suggest|सजेस्ट|सुझाव देना|What do you suggest?|तुम क्या सुझाव देते हो?
Communication|Agree|अग्री|सहमत होना|I agree with your idea.|मैं आपके विचार से सहमत हूँ।
Communication|Disagree|डिसअग्री|असहमत होना|I respectfully disagree.|मैं सम्मानपूर्वक असहमत हूँ।
Communication|Interrupt|इंटरप्ट|बीच में रोकना|Sorry to interrupt.|बीच में रोकने के लिए माफ़ी।
Communication|Respond|रिस्पॉन्ड|जवाब देना|Please respond when you're free.|खाली होने पर जवाब दीजिए।
Communication|Confirm|कन्फर्म|पुष्टि करना|Could you confirm the time?|क्या आप समय की पुष्टि कर सकते हैं?
Communication|Inform|इन्फॉर्म|सूचित करना|I'll inform the team.|मैं टीम को सूचित करूँगा।
Communication|Request|रिक्वेस्ट|अनुरोध|I'd like to request more time.|मैं अधिक समय का अनुरोध करना चाहूँगा।
Communication|Apologize|अपॉलजाइज़|माफ़ी माँगना|I apologize for the confusion.|मैं उलझन के लिए माफ़ी चाहता हूँ।
Communication|Concern|कन्सर्न|चिंता या मुद्दा|I understand your concern.|मैं आपकी चिंता समझता हूँ।
Communication|Appreciate|अप्रिशिएट|सराहना करना; आभारी होना|I appreciate your feedback.|मैं आपकी प्रतिक्रिया की सराहना करता हूँ।
Communication|Convince|कन्विन्स|तर्क से विश्वास दिलाना|How can we convince the client?|हम क्लाइंट को कैसे मना सकते हैं?
Communication|Express|एक्सप्रेस|व्यक्त करना|Express your ideas clearly.|अपने विचार स्पष्ट रूप से व्यक्त करो।
Communication|Opinion|अपिनियन|राय|What's your opinion?|आपकी राय क्या है?
Communication|Understandable|अंडरस्टैंडेबल|समझने योग्य|That's completely understandable.|यह पूरी तरह समझने योग्य है।
Communication|Polite|पलाइट|विनम्र|Use polite language.|विनम्र भाषा इस्तेमाल करो।
Communication|Sincerely|सिन्सियरली|ईमानदारी से; पत्र का औपचारिक अंत|I sincerely appreciate your help.|मैं सच में आपकी मदद की सराहना करता हूँ।
Career|Opportunity|ऑपर्च्यूनिटी|अवसर; आगे बढ़ने का मौका|I'm looking for an opportunity.|मैं एक अवसर की तलाश में हूँ।
Career|Experience|एक्सपीरियंस|अनुभव; करके प्राप्त ज्ञान|I have experience with React.|मुझे React का अनुभव है।
Career|Skill|स्किल|कौशल; काम करने की क्षमता|Communication is an important skill.|संवाद एक महत्वपूर्ण कौशल है।
Career|Qualification|क्वालिफिकेशन|योग्यता; प्रमाणित शिक्षा या क्षमता|What qualifications are required?|कौन सी योग्यताएँ चाहिए?
Career|Requirement|रिक्वायरमेंट|ज़रूरत या आवश्यक शर्त|Let's clarify the requirements.|चलो आवश्यकताएँ स्पष्ट करते हैं।
Career|Responsibility|रिस्पॉन्सिबिलिटी|ज़िम्मेदारी|This is my responsibility.|यह मेरी ज़िम्मेदारी है।
Career|Achievement|अचीवमेंट|उपलब्धि|Describe a real achievement.|एक वास्तविक उपलब्धि बताओ।
Career|Candidate|कैंडिडेट|उम्मीदवार|We're interviewing candidates.|हम उम्मीदवारों का इंटरव्यू ले रहे हैं।
Career|Recruiter|रिक्रूटर|भर्ती करने वाला व्यक्ति|The recruiter called me.|रिक्रूटर ने मुझे फोन किया।
Career|Vacancy|वेकन्सी|खाली पद|Is there a developer vacancy?|क्या डेवलपर का पद खाली है?
Career|Resume|रेज़्यूमे|कौशल व शिक्षा का संक्षिप्त विवरण|I've attached my resume.|मैंने अपना रिज्यूमे जोड़ा है।
Career|Apply|अप्लाई|आवेदन करना|I'd like to apply for this role.|मैं इस भूमिका के लिए आवेदन करना चाहता हूँ।
Career|Interview|इंटरव्यू|नौकरी के लिए बातचीत या परीक्षण|I have an interview tomorrow.|मेरा कल इंटरव्यू है।
Career|Strength|स्ट्रेंथ|ताकत; अच्छा गुण|Problem-solving is my strength.|समस्या सुलझाना मेरी ताकत है।
Career|Weakness|वीकनेस|कमज़ोरी; सुधार की जगह|I'm working on this weakness.|मैं इस कमज़ोरी में सुधार कर रहा हूँ।
Career|Contribute|कन्ट्रिब्यूट|योगदान देना|I'd like to contribute to the team.|मैं टीम में योगदान देना चाहता हूँ।
Career|Collaborate|कलैबरेट|मिलकर काम करना|I can collaborate with designers.|मैं डिज़ाइनरों के साथ काम कर सकता हूँ।
Career|Reliable|रिलायबल|भरोसेमंद|We need a reliable solution.|हमें भरोसेमंद समाधान चाहिए।
Career|Adapt|अडैप्ट|नई स्थिति के अनुसार बदलना|I can adapt to new tools.|मैं नए टूल्स के अनुसार ढल सकता हूँ।
Career|Ambitious|ऐम्बिशस|लक्ष्य पाने की प्रबल इच्छा वाला|She's ambitious and hardworking.|वह महत्वाकांक्षी और मेहनती है।
Career|Eager|ईगर|उत्सुक|I'm eager to learn.|मैं सीखने को उत्सुक हूँ।
Career|Pursue|पर्सू|किसी लक्ष्य या पढ़ाई को जारी रखना|I'm pursuing a degree.|मैं डिग्री की पढ़ाई कर रहा हूँ।
Career|Graduate|ग्रैजुएट|डिग्री पूरी करना; डिग्रीधारी|I plan to graduate next year.|मैं अगले साल डिग्री पूरी करने की योजना बना रहा हूँ।
Career|Deadline|डेडलाइन|काम पूरा करने की अंतिम समयसीमा|We can meet the deadline.|हम समयसीमा पूरी कर सकते हैं।
Career|Feedback|फीडबैक|सुधार के लिए प्रतिक्रिया|Thank you for the feedback.|प्रतिक्रिया के लिए धन्यवाद।
Career|Salary|सैलरी|नियमित वेतन|Could you share the salary range?|क्या आप वेतन की सीमा बता सकते हैं?
Career|Flexible|फ्लेक्सिबल|लचीला; बदलने के लिए तैयार|My schedule is flexible.|मेरा समय लचीला है।
Career|Relevant|रेलवंट|संबंधित और उपयोगी|Share relevant examples.|संबंधित उदाहरण दें।
Career|Suitable|सूटेबल|उपयुक्त|This role is suitable for beginners.|यह भूमिका शुरुआती लोगों के लिए उपयुक्त है।
Career|Potential|पोटेन्शल|संभावना या क्षमता|This project has potential.|इस प्रोजेक्ट में संभावना है।
Developer|Implement|इम्प्लिमेंट|किसी योजना या फीचर को लागू करना|I implemented the login page.|मैंने लॉगिन पेज लागू किया।
Developer|Deploy|डिप्लॉय|ऐप को उपयोग के लिए प्रकाशित करना|We deployed the application.|हमने ऐप तैनात की।
Developer|Debug|डीबग|कोड में त्रुटि ढूँढकर सुधारना|I'll debug the issue.|मैं समस्या की त्रुटि खोजकर सुधारूँगा।
Developer|Issue|इशू|समस्या या चर्चा का विषय|I found an issue in the API.|मुझे API में एक समस्या मिली।
Developer|Feature|फीचर|सुविधा या विशेष कार्यक्षमता|This feature is ready.|यह फीचर तैयार है।
Developer|Maintain|मेन्टेन|बनाए रखना और संभालना|We maintain the codebase.|हम कोडबेस संभालते हैं।
Developer|Optimize|ऑप्टिमाइज़|दक्षता बढ़ाना|We optimized the database query.|हमने डेटाबेस क्वेरी को बेहतर किया।
Developer|Efficient|इफिशंट|कम संसाधन से अच्छा काम करने वाला|This algorithm is more efficient.|यह एल्गोरिदम अधिक दक्ष है।
Developer|Scalable|स्केलेबल|बढ़ते उपयोग को संभाल सकने वाला|We need a scalable architecture.|हमें बढ़ते उपयोग को संभालने वाली संरचना चाहिए।
Developer|Secure|सिक्योर|सुरक्षित|We use secure authentication.|हम सुरक्षित प्रमाणीकरण उपयोग करते हैं।
Developer|Validate|वैलिडेट|जाँचकर सही होने की पुष्टि करना|Validate the input first.|पहले इनपुट की जाँच करें।
Developer|Handle|हैंडल|संभालना|We handle errors gracefully.|हम त्रुटियों को ठीक ढंग से संभालते हैं।
Developer|Fetch|फेच|प्राप्त करना|The app fetches data from an API.|ऐप API से डेटा लेती है।
Developer|Render|रेंडर|स्क्रीन पर दिखाने के लिए तैयार करना|React renders the component.|React कंपोनेंट को दिखाती है।
Developer|Reusable|रीयूज़ेबल|फिर से इस्तेमाल किया जा सके|I built reusable components.|मैंने दोबारा इस्तेमाल होने वाले कंपोनेंट बनाए।
Developer|Responsive|रिस्पॉन्सिव|स्क्रीन के अनुसार आकार बदलने वाला|The design is responsive.|डिज़ाइन अलग स्क्रीन के अनुसार बदलता है।
Developer|Integrate|इंटिग्रेट|जोड़कर साथ काम कराना|I integrated the payment gateway.|मैंने पेमेंट गेटवे जोड़ा।
Developer|Resolve|रिज़ॉल्व|समस्या का समाधान करना|We resolved the issue.|हमने समस्या हल की।
Developer|Estimate|एस्टिमेट|अनुमान लगाना|Can we estimate the effort?|क्या हम प्रयास का अनुमान लगा सकते हैं?
Developer|Document|डॉक्यूमेंट|लिखित रूप में जानकारी दर्ज करना|I'll document the API.|मैं API की जानकारी लिखूँगा।
Natural phrases|By the way|बाय द वे|वैसे; नया संबंधित विषय शुरू करना|By the way, are you free tomorrow?|वैसे, क्या तुम कल खाली हो?
Natural phrases|Never mind|नेवर माइंड|कोई बात नहीं; चिंता छोड़ दो|Never mind, I found it.|कोई बात नहीं, मुझे मिल गया।
Natural phrases|It depends|इट डिपेंड्ज़|यह परिस्थिति पर निर्भर है|It depends on the deadline.|यह समयसीमा पर निर्भर है।
Natural phrases|Let me check|लेट मी चेक|मुझे जाँच करने दो|Let me check my schedule.|मुझे अपना समय देख लेने दो।
Natural phrases|No worries|नो वरीज़|कोई चिंता नहीं|No worries, take your time.|कोई बात नहीं, अपना समय लो।
Natural phrases|Sounds good|साउंड्ज़ गुड|अच्छा लगता है; सहमति|Sounds good, let's do it.|अच्छा है, चलो करते हैं।
Natural phrases|Fair enough|फेयर इनफ|ठीक है; आपकी बात वाजिब है|Fair enough, I'll try your approach.|ठीक है, मैं तुम्हारा तरीका आज़माऊँगा।
Natural phrases|Not really|नॉट रियली|वास्तव में नहीं; नरम इनकार|Not really, I'm a bit tired.|नहीं, मैं थोड़ा थका हूँ।
Natural phrases|I'm afraid|आइम अफ्रेड|दुख है कि; विनम्र नकारात्मक सूचना|I'm afraid I can't attend.|माफ़ कीजिए, मैं शामिल नहीं हो सकता।
Natural phrases|Go ahead|गो अहेड|आगे बढ़िए; अनुमति देना|Go ahead and ask your question.|पूछिए, अपना सवाल पूछिए।
Natural phrases|Hold on|होल्ड ऑन|ज़रा रुकिए|Hold on, I'll be right back.|रुकिए, मैं अभी लौटता हूँ।
Natural phrases|Take care|टेक केयर|अपना ख्याल रखना|Take care, see you soon.|ख्याल रखना, जल्द मिलेंगे।
Natural phrases|Make sense|मेक सेंस|समझ में आना या तार्किक होना|That makes sense.|यह बात समझ में आती है।
Natural phrases|Get in touch|गेट इन टच|संपर्क करना|I'll get in touch tomorrow.|मैं कल संपर्क करूँगा।
Natural phrases|As soon as possible|ऐज़ सून ऐज़ पॉसिबल|जितनी जल्दी संभव हो|I'll send it as soon as possible.|मैं इसे जितनी जल्दी हो सके भेजूँगा।
Natural phrases|Keep in mind|कीप इन माइंड|ध्यान में रखना|Keep the deadline in mind.|समयसीमा ध्यान में रखना।
Natural phrases|On the same page|ऑन द सेम पेज|एक जैसी समझ या सहमति होना|Let's make sure we're on the same page.|चलो पक्का करें कि हमारी समझ एक जैसी है।
Natural phrases|In the meantime|इन द मीनटाइम|इसी बीच|In the meantime, I'll test the code.|इसी बीच मैं कोड जाँचूँगा।
Natural phrases|Look forward to|लुक फॉरवर्ड टू|उत्सुकता से इंतज़ार करना|I look forward to hearing from you.|मैं आपके जवाब का इंतज़ार करूँगा।
Natural phrases|Catch up|कैच अप|पुरानी बातों पर फिर बातचीत या छूटा काम पूरा करना|Let's catch up this weekend.|इस सप्ताहांत हालचाल करते हैं।
Natural phrases|Figure out|फिगर आउट|समझना या समाधान निकालना|We'll figure it out.|हम इसका समाधान निकाल लेंगे।
Natural phrases|Put off|पुट ऑफ़|टालना|Don't put off your practice.|अपना अभ्यास मत टालो।
Natural phrases|Find out|फाइंड आउट|पता लगाना|Let's find out what happened.|चलो पता करते हैं क्या हुआ।
Natural phrases|Run out of|रन आउट ऑफ|किसी चीज़ का समाप्त हो जाना|We've run out of milk.|हमारा दूध खत्म हो गया है।
Natural phrases|Pick up|पिक अप|उठाना; सहज रूप से सीखना; किसी को लेने जाना|I picked up a few new words.|मैंने कुछ नए शब्द सीख लिए।
Natural phrases|Look after|लुक आफ्टर|देखभाल करना|Can you look after the dog?|क्या तुम कुत्ते का ध्यान रख सकते हो?
Natural phrases|Turn down|टर्न डाउन|प्रस्ताव अस्वीकार करना; आवाज़ कम करना|She turned down the offer.|उसने प्रस्ताव ठुकरा दिया।
Natural phrases|Carry on|कैरी ऑन|जारी रखना|Please carry on.|कृपया जारी रखें।
Natural phrases|Get along|गेट अलॉन्ग|अच्छे संबंध होना|I get along with my teammates.|मेरे साथियों के साथ मेरे अच्छे संबंध हैं।
Natural phrases|Break the ice|ब्रेक दी आइस|पहली मुलाकात की झिझक दूर करना|A small joke can break the ice.|एक छोटा मज़ाक झिझक दूर कर सकता है।
Natural phrases|A piece of cake|अ पीस ऑफ केक|बहुत आसान काम|That task was a piece of cake.|वह काम बहुत आसान था।
Natural phrases|Once in a blue moon|वन्स इन अ ब्लू मून|बहुत कम बार|I eat out once in a blue moon.|मैं बहुत कम बाहर खाना खाता हूँ।
Natural phrases|Under the weather|अंडर द वेदर|थोड़ा अस्वस्थ महसूस करना|I'm feeling under the weather.|मैं थोड़ा अस्वस्थ महसूस कर रहा हूँ।
Natural phrases|Call it a day|कॉल इट अ डे|आज का काम समाप्त करना|Let's call it a day.|चलो आज का काम खत्म करते हैं।
Natural phrases|On time|ऑन टाइम|समय पर|I arrived on time.|मैं समय पर पहुँचा।
Natural phrases|In time|इन टाइम|देर होने से पहले|We arrived in time for the train.|हम ट्रेन छूटने से पहले पहुँचे।
Natural phrases|As far as I know|ऐज़ फार ऐज़ आई नो|जहाँ तक मुझे पता है|As far as I know, it's working.|जहाँ तक मुझे पता है, यह काम कर रहा है।
Natural phrases|To be honest|टू बी ऑनिस्ट|ईमानदारी से कहूँ तो|To be honest, I need more practice.|ईमानदारी से कहूँ तो मुझे और अभ्यास चाहिए।
Natural phrases|In other words|इन अदर वर्ड्ज़|दूसरे शब्दों में|In other words, we need a simpler solution.|दूसरे शब्दों में, हमें सरल समाधान चाहिए।
Natural phrases|For instance|फॉर इंस्टन्स|उदाहरण के लिए|For instance, we could use caching.|उदाहरण के लिए, हम कैशिंग उपयोग कर सकते हैं।
Natural phrases|So far|सो फार|अब तक|So far, everything is going well.|अब तक सब अच्छा चल रहा है।
Verb forms|Go – went – gone|गो – वेंट – गॉन|जाना; V1–V2–V3|I went home yesterday.|मैं कल घर गया।
Verb forms|Come – came – come|कम – केम – कम|आना|She came early.|वह जल्दी आई।
Verb forms|Eat – ate – eaten|ईट – एट – ईटन|खाना|I have eaten lunch.|मैं खाना खा चुका हूँ।
Verb forms|Drink – drank – drunk|ड्रिंक – ड्रैंक – ड्रंक|पीना|He drank some water.|उसने पानी पिया।
Verb forms|Do – did – done|डू – डिड – डन|करना|I've done my homework.|मैंने गृहकार्य कर लिया है।
Verb forms|Make – made – made|मेक – मेड – मेड|बनाना|She made a cake.|उसने केक बनाया।
Verb forms|Take – took – taken|टेक – टुक – टेकन|लेना|I've taken the keys.|मैंने चाबियाँ ले ली हैं।
Verb forms|Give – gave – given|गिव – गेव – गिवन|देना|He gave me a book.|उसने मुझे किताब दी।
Verb forms|Get – got – got/gotten|गेट – गॉट – गॉट/गॉटन|पाना; gotten अमेरिकी प्रयोग में भी|I got a message.|मुझे संदेश मिला।
Verb forms|See – saw – seen|सी – सॉ – सीन|देखना|I saw the film.|मैंने फिल्म देखी।
Verb forms|Hear – heard – heard|हियर – हर्ड – हर्ड|सुनना|I heard a noise.|मैंने आवाज़ सुनी।
Verb forms|Speak – spoke – spoken|स्पीक – स्पोक – स्पोकन|बोलना|I've spoken to the manager.|मैंने मैनेजर से बात की है।
Verb forms|Say – said – said|से – सेड – सेड|कहना|She said hello.|उसने नमस्ते कहा।
Verb forms|Tell – told – told|टेल – टोल्ड – टोल्ड|किसी को बताना|He told me the truth.|उसने मुझे सच बताया।
Verb forms|Write – wrote – written|राइट – रोट – रिटन|लिखना|I've written an email.|मैंने ईमेल लिख दिया है।
Verb forms|Read – read – read|रीड – रेड – रेड|पढ़ना; spelling समान, ध्वनि अलग|I read the story yesterday.|मैंने कल कहानी पढ़ी।
Verb forms|Know – knew – known|नो – न्यू – नोन|जानना|I knew the answer.|मुझे उत्तर पता था।
Verb forms|Think – thought – thought|थिंक – थॉट – थॉट|सोचना|I thought about it.|मैंने इसके बारे में सोचा।
Verb forms|Understand – understood – understood|अंडरस्टैंड – अंडरस्टुड – अंडरस्टुड|समझना|I understood the lesson.|मैंने पाठ समझा।
Verb forms|Find – found – found|फाइंड – फाउंड – फाउंड|ढूँढ पाना|I found my keys.|मुझे चाबियाँ मिल गईं।
Verb forms|Leave – left – left|लीव – लेफ्ट – लेफ्ट|छोड़ना या जाना|She left at five.|वह पाँच बजे चली गई।
Verb forms|Buy – bought – bought|बाय – बॉट – बॉट|खरीदना|I bought a notebook.|मैंने नोटबुक खरीदी।
Verb forms|Bring – brought – brought|ब्रिंग – ब्रॉट – ब्रॉट|लाना|He brought some fruit.|वह फल लाया।
Verb forms|Catch – caught – caught|कैच – कॉट – कॉट|पकड़ना|We caught the bus.|हमने बस पकड़ ली।
Verb forms|Teach – taught – taught|टीच – टॉट – टॉट|पढ़ाना|She taught me English.|उसने मुझे अंग्रेज़ी सिखाई।
Verb forms|Learn – learned/learnt – learned/learnt|लर्न – लर्न्ड/लर्न्ट – लर्न्ड/लर्न्ट|सीखना|I learned a new skill.|मैंने नया कौशल सीखा।
Verb forms|Build – built – built|बिल्ड – बिल्ट – बिल्ट|निर्माण करना|I built a website.|मैंने वेबसाइट बनाई।
Verb forms|Send – sent – sent|सेंड – सेंट – सेंट|भेजना|I've sent the document.|मैंने दस्तावेज़ भेज दिया है।
Verb forms|Spend – spent – spent|स्पेंड – स्पेंट – स्पेंट|खर्च करना या समय बिताना|I spent an hour studying.|मैंने पढ़ने में एक घंटा बिताया।
Verb forms|Meet – met – met|मीट – मेट – मेट|मिलना|I met my friend.|मैं अपने दोस्त से मिला।
Verb forms|Begin – began – begun|बिगिन – बिगैन – बिगन|शुरू करना|The meeting has begun.|मीटिंग शुरू हो चुकी है।
Verb forms|Break – broke – broken|ब्रेक – ब्रोक – ब्रोकन|तोड़ना|The glass broke.|गिलास टूट गया।
Verb forms|Choose – chose – chosen|चूज़ – चोज़ – चोज़न|चुनना|We chose a simple design.|हमने सरल डिज़ाइन चुना।
Verb forms|Drive – drove – driven|ड्राइव – ड्रोव – ड्रिवन|वाहन चलाना|She drove to work.|वह गाड़ी चलाकर काम पर गई।
Verb forms|Fall – fell – fallen|फॉल – फेल – फॉलन|गिरना|The book fell off the table.|किताब मेज़ से गिर गई।
Verb forms|Feel – felt – felt|फील – फेल्ट – फेल्ट|महसूस करना|I felt happy.|मुझे खुशी हुई।
Verb forms|Forget – forgot – forgotten|फरगेट – फरगॉट – फरगॉटन|भूलना|I've forgotten the password.|मैं पासवर्ड भूल चुका हूँ।
Verb forms|Grow – grew – grown|ग्रो – ग्रू – ग्रोन|बढ़ना या उगना|The plant has grown.|पौधा बढ़ गया है।
Verb forms|Keep – kept – kept|कीप – केप्ट – केप्ट|रखना|I kept the receipt.|मैंने रसीद रख ली।
Verb forms|Lose – lost – lost|लूज़ – लॉस्ट – लॉस्ट|खोना|I've lost my pen.|मेरा पेन खो गया है।
Verb forms|Pay – paid – paid|पे – पेड – पेड|भुगतान करना|She paid the bill.|उसने बिल चुकाया।
Verb forms|Put – put – put|पुट – पुट – पुट|रखना|I put the cup on the table.|मैंने कप मेज़ पर रखा।
Verb forms|Run – ran – run|रन – रैन – रन|दौड़ना या चलाना|The program ran successfully.|प्रोग्राम सफलतापूर्वक चला।
Verb forms|Rise – rose – risen|राइज़ – रोज़ – रिज़न|ऊपर उठना|The sun has risen.|सूरज निकल चुका है।
Verb forms|Sit – sat – sat|सिट – सैट – सैट|बैठना|He sat near the window.|वह खिड़की के पास बैठा।
Verb forms|Stand – stood – stood|स्टैंड – स्टुड – स्टुड|खड़ा होना|She stood near the door.|वह दरवाज़े के पास खड़ी हुई।
Verb forms|Sleep – slept – slept|स्लीप – स्लेप्ट – स्लेप्ट|सोना|I slept well.|मैं अच्छी तरह सोया।
Verb forms|Wake – woke – woken|वेक – वोक – वोकन|जागना|I woke up early.|मैं जल्दी जागा।
Verb forms|Wear – wore – worn|वेयर – वॉर – वॉर्न|पहनना|He wore a blue shirt.|उसने नीली शर्ट पहनी।
Verb forms|Win – won – won|विन – वन – वन|जीतना|Our team won the match.|हमारी टीम मैच जीती।
Verb forms|Work – worked – worked|वर्क – वर्क्ड – वर्क्ड|काम करना; नियमित verb|I worked yesterday.|मैंने कल काम किया।
Verb forms|Study – studied – studied|स्टडी – स्टडीड – स्टडीड|पढ़ना; consonant + y → ied|I studied for two hours.|मैंने दो घंटे पढ़ाई की।
Verb forms|Try – tried – tried|ट्राइ – ट्राइड – ट्राइड|कोशिश करना|I tried again.|मैंने फिर कोशिश की।
Word pairs|Easy ↔ difficult|ईज़ी – डिफिकल्ट|आसान ↔ कठिन|This question is easy, but that one is difficult.|यह सवाल आसान है, लेकिन वह कठिन है।
Word pairs|Possible ↔ impossible|पॉसिबल – इम्पॉसिबल|संभव ↔ असंभव|Is it possible to finish today?|क्या आज खत्म करना संभव है?
Word pairs|Confident ↔ unsure|कॉन्फिडेंट – अनश्योर|आत्मविश्वासी ↔ अनिश्चित|I'm confident about the plan but unsure about the timing.|मुझे योजना पर भरोसा है लेकिन समय निश्चित नहीं है।
Word pairs|Increase ↔ decrease|इन्क्रीस – डिक्रीस|बढ़ना/बढ़ाना ↔ घटाना|We need to decrease loading time.|हमें लोडिंग समय कम करना है।
Word pairs|Include ↔ exclude|इन्क्लूड – एक्स्क्लूड|शामिल करना ↔ बाहर रखना|Please include the login feature.|कृपया लॉगिन फीचर शामिल करें।
Word pairs|Accept ↔ reject|एक्सेप्ट – रिजेक्ट|स्वीकार ↔ अस्वीकार|She accepted the offer.|उसने प्रस्ताव स्वीकार किया।
Word pairs|Allow ↔ prohibit|अलाउ – प्रोहिबिट|अनुमति देना ↔ प्रतिबंध लगाना|Visitors are allowed during the day.|आगंतुकों को दिन में अनुमति है।
Word pairs|Success ↔ failure|सक्सेस – फेल्यर|सफलता ↔ असफलता|Failure can teach us useful lessons.|असफलता हमें उपयोगी सीख दे सकती है।
Word pairs|Arrive ↔ depart|अराइव – डिपार्ट|पहुँचना ↔ रवाना होना|The train departs at six.|ट्रेन छह बजे रवाना होती है।
Word pairs|Begin ≈ start|बिगिन – स्टार्ट|शुरू करना; अक्सर समान अर्थ|Let's start the meeting.|चलो मीटिंग शुरू करते हैं।
Word pairs|Help ≈ assist|हेल्प – असिस्ट|मदद करना; assist थोड़ा formal|Can I assist you?|क्या मैं आपकी मदद कर सकता हूँ?
Word pairs|Buy ≈ purchase|बाय – पर्चस|खरीदना; purchase अधिक औपचारिक|I purchased a new laptop.|मैंने नया लैपटॉप खरीदा।
Word pairs|Ask ≈ inquire|आस्क – इन्क्वायर|पूछना; inquire जानकारी माँगने के लिए|I'd like to inquire about the position.|मैं पद के बारे में पूछना चाहता हूँ।
Word pairs|Finish ≈ complete|फिनिश – कम्प्लीट|पूरा करना; context के अनुसार समान|I completed the task.|मैंने काम पूरा किया।
Word pairs|Correct ↔ incorrect|करेक्ट – इनकरेक्ट|सही ↔ गलत|The second answer is incorrect.|दूसरा उत्तर गलत है।
Word pairs|Expensive ↔ affordable|एक्सपेंसिव – अफोर्डेबल|महँगा ↔ किफायती; हमेशा पूर्ण विपरीत नहीं|We need an affordable option.|हमें किफायती विकल्प चाहिए।
Word pairs|Quick ≈ fast|क्विक – फास्ट|जल्दी; कई संदर्भ में समान|Thanks for the quick response.|जल्दी जवाब देने के लिए धन्यवाद।
Word pairs|Calm ↔ anxious|काम – ऐंक्शस|शांत ↔ चिंतित|Try to stay calm during the interview.|इंटरव्यू के दौरान शांत रहने की कोशिश करो।
Word pairs|Remember ↔ forget|रिमेम्बर – फरगेट|याद रखना ↔ भूलना|Remember to send the file.|फाइल भेजना याद रखना।
Word pairs|Early ↔ late|अर्ली – लेट|जल्दी ↔ देर|We arrived early.|हम जल्दी पहुँचे।`;
const vocabulary = vocabRaw.trim().split("\n").map((line,i)=>{const [category,word,pron,meaning,example,hi]=line.split("|");return {id:i+1,category,word,pron,meaning,example,hi};});
const rawStories = [
["The lost notebook","🌿","A1","Real life",["Ravi has a blue notebook.~रवि के पास एक नीली नोटबुक है।","He uses it every day to learn English.~वह रोज़ अंग्रेज़ी सीखने के लिए उसका इस्तेमाल करता है।","One morning, the notebook is not in his bag.~एक सुबह नोटबुक उसके बैग में नहीं है।","His sister says, 'Look on the table.'~उसकी बहन कहती है, 'मेज़ पर देखो।'","The notebook is under a book.~नोटबुक एक किताब के नीचे है।","Ravi smiles and goes to school.~रवि मुस्कुराता है और स्कूल जाता है।"],"Where is the notebook?","Under a book.","On the bus.","In his bag.","Under a book means एक किताब के नीचे।"],
["A surprising phone call","📞","A1","Real life",["Aanya calls her cousin after lunch.~आन्या दोपहर के खाने के बाद अपने कज़िन को फोन करती है।","He doesn't answer the phone.~वह फोन नहीं उठाता।","She calls again in the evening.~वह शाम को फिर कॉल करती है।","This time, he answers and says, 'I'm at the station.'~इस बार वह जवाब देता है और कहता है, 'मैं स्टेशन पर हूँ।'","He is coming to visit her.~वह उससे मिलने आ रहा है।","She prepares dinner for him.~वह उसके लिए रात का खाना तैयार करती है।"],"Where is her cousin?","At the station.","At school.","At a restaurant.","At the station = स्टेशन पर।"],
["The light in the library","🕯️","A2","Mystery",["Maya studies in the library every evening.~माया हर शाम लाइब्रेरी में पढ़ती है।","Today, she has been reading for two hours.~आज वह दो घंटे से पढ़ रही है।","Suddenly, a light turns on upstairs.~अचानक ऊपर एक लाइट जल जाती है।","She has never seen anyone there.~उसने वहाँ कभी किसी को नहीं देखा है।","She asks the librarian about it.~वह लाइब्रेरियन से इसके बारे में पूछती है।","He laughs and explains that the light is on a timer.~वह हँसता है और बताता है कि लाइट टाइमर पर है।"],"Why does the light turn on?","It is on a timer.","Maya turned it on.","A ghost appeared.","It is on a timer = यह टाइमर पर है।"],
["The bus I missed","🚌","A2","Comedy",["I woke up late yesterday.~मैं कल देर से उठा।","By the time I reached the bus stop, the bus had left.~जब मैं बस स्टॉप पहुँचा तब बस जा चुकी थी।","I was waiting for the next bus when my friend called.~मैं अगली बस का इंतज़ार कर रहा था जब दोस्त का फोन आया।","He said, 'Where are you going? It's Sunday!'~उसने कहा, 'कहाँ जा रहे हो? आज रविवार है!'","I laughed at myself and went home.~मैं खुद पर हँसा और घर चला गया।","Tomorrow, I'll check the calendar first.~कल मैं पहले कैलेंडर देखूँगा।"],"Why was the trip unnecessary?","It was Sunday.","The bus was broken.","His friend had moved.","Sunday was the unexpected detail."],
["A cup of courage","☕","A2","Motivation",["Neha wants to order coffee in English.~नेहा अंग्रेज़ी में कॉफी ऑर्डर करना चाहती है।","She thinks, 'I might make a mistake.'~वह सोचती है, 'शायद मुझसे गलती हो जाए।'","Her friend says, 'You should try.'~उसका दोस्त कहता है, 'तुम्हें कोशिश करनी चाहिए।'","Neha asks, 'Could I have a small coffee, please?'~नेहा पूछती है, 'क्या मुझे एक छोटी कॉफी मिल सकती है?'","The barista smiles and says, 'Of course.'~कॉफी बनाने वाला मुस्कुराकर कहता है, 'बिल्कुल।'","Neha learns that she can communicate even with simple words.~नेहा सीखती है कि सरल शब्दों से भी बात कर सकती है।"],"Which polite request did Neha use?","Could I have a small coffee?","Give me coffee now.","I should have coffee yesterday.","Could I have ...? is a polite request."],
["The message I should have read","✉️","A2–B1","Comedy",["Arjun has to attend a meeting at nine.~अर्जुन को नौ बजे मीटिंग में जाना है।","He arrives early, but nobody is there.~वह जल्दी पहुँचता है, लेकिन वहाँ कोई नहीं है।","He checks his phone and finds a new message.~वह फोन देखता है और नया संदेश पाता है।","The team moved the meeting online.~टीम ने मीटिंग ऑनलाइन कर दी थी।","He thinks, 'I should have checked my messages.'~वह सोचता है, 'मुझे अपने संदेश जाँच लेने चाहिए थे।'","He opens his laptop and manages to join on time.~वह लैपटॉप खोलता है और समय पर जुड़ जाता है।"],"What should Arjun have done?","Checked his messages.","Bought a phone.","Cancelled the meeting.","Should have + V3 describes what was advisable in the past."],
["A tiny room, a big idea","🪴","B1","Real life",["Sara works in a small room near the station.~सारा स्टेशन के पास छोटे कमरे में काम करती है।","Although the room is small, it is quiet.~कमरा छोटा होने के बावजूद शांत है।","She puts a plant on the desk and a shelf above it.~वह मेज़ पर पौधा और उसके ऊपर शेल्फ लगाती है।","She enjoys writing stories there.~उसे वहाँ कहानियाँ लिखना पसंद है।","Her friend says the new space is better than the old one.~उसका दोस्त कहता है नई जगह पुरानी से बेहतर है।","Sara agrees because she can focus more easily.~सारा सहमत है क्योंकि वह आसानी से ध्यान लगा पाती है।"],"Why does Sara like the room?","She can focus more easily.","It is very crowded.","It is larger than a palace.","Because introduces a reason."],
["A conversation at the station","🚆","B1","Travel",["A traveller asks, 'Excuse me, how can I get to platform three?'~एक यात्री पूछता है, 'माफ़ कीजिए, प्लेटफॉर्म तीन कैसे जाऊँ?'","A woman replies, 'Go straight and turn left.'~एक महिला जवाब देती है, 'सीधे जाइए और बाएँ मुड़िए।'","He doesn't catch the last part.~वह आखिरी बात समझ नहीं पाता।","He asks her to repeat it slowly.~वह उनसे धीरे दोबारा कहने को कहता है।","She kindly repeats the directions.~वह विनम्रता से रास्ता दोहराती हैं।","He thanks her and catches his train.~वह धन्यवाद देता है और ट्रेन पकड़ लेता है।"],"What did the traveller do when he didn't understand?","Asked her to repeat it.","Walked away silently.","Bought another ticket.","Could you repeat that? is a useful clarification."],
["The missing key","🔍","B1","Mystery",["The office door was locked when Dev arrived.~देव के आने पर ऑफिस का दरवाज़ा बंद था।","His colleague said that the key had been left inside.~उसके सहकर्मी ने कहा कि चाबी अंदर छोड़ दी गई थी।","If they couldn't open the door, they would miss their meeting.~अगर दरवाज़ा न खोल पाते तो मीटिंग छूट जाती।","Dev noticed a note that was taped to the wall.~देव ने दीवार पर चिपका नोट देखा।","It said the spare key was kept at reception.~उसमें लिखा था कि अतिरिक्त चाबी रिसेप्शन पर रखी है।","The problem was solved in five minutes.~पाँच मिनट में समस्या सुलझ गई।"],"Where was the spare key kept?","At reception.","Inside Dev's bag.","At the station.","Was kept is passive voice."],
["A little misunderstanding","💭","B1–B2","Comedy",["Leena told her colleague that the task was a piece of cake.~लीना ने सहकर्मी से कहा कि काम बहुत आसान था।","He took the expression literally and brought a cake.~उसने मुहावरे का शाब्दिक अर्थ लिया और केक ले आया।","Leena laughed and explained what she had meant.~लीना हँसी और अपना मतलब समझाया।","They decided to take a break anyway.~फिर भी उन्होंने विराम लेने का फैसला किया।","By the way, the cake was delicious.~वैसे, केक स्वादिष्ट था।","They returned to work with a smile.~वे मुस्कुराकर काम पर लौटे।"],"What does a piece of cake mean here?","A very easy task.","A slice of dessert only.","A difficult deadline.","This phrase is an idiom."],
["A better client meeting","💼","B1–B2","Career",["Nisha was asked to build a dashboard for a client.~निशा को क्लाइंट के लिए डैशबोर्ड बनाने को कहा गया।","Instead of guessing, she asked for clarification.~अनुमान लगाने के बजाय उसने स्पष्टीकरण माँगा।","She summarized the scope and agreed on a deadline.~उसने दायरा संक्षेप में बताया और समयसीमा पर सहमति बनाई।","When she encountered a bug, she informed the client early.~बग आने पर उसने क्लाइंट को जल्दी सूचना दी।","She proposed a simpler solution and explained the trade-off.~उसने सरल समाधान सुझाया और समझौते को स्पष्ट किया।","The client appreciated her clear communication.~क्लाइंट ने उसके स्पष्ट संवाद की सराहना की।"],"What did Nisha do instead of guessing?","Asked for clarification.","Hid the problem.","Changed the deadline without asking.","Clarification = स्पष्ट जानकारी।"],
["The interview that changed my approach","🎯","B1–B2","Career",["A developer prepared an introduction but forgot to practice aloud.~एक डेवलपर ने परिचय तैयार किया पर बोलकर अभ्यास भूल गया।","During the interview, the interviewer asked an unfamiliar question.~इंटरव्यू में एक अनजान सवाल पूछा गया।","Rather than pretending, he said, 'I'm not sure, but here's how I'd approach it.'~दिखावा करने के बजाय उसने कहा, 'निश्चित नहीं हूँ, लेकिन इस तरह कोशिश करूँगा।'","He explained a simple solution and discussed its limitations.~उसने सरल समाधान और सीमाएँ समझाईं।","The interview helped him discover what to improve.~इंटरव्यू ने उसे सुधार की जगह पहचानने में मदद की।","He now practices speaking and technical explanations every day.~अब वह रोज बोलने और तकनीकी व्याख्या का अभ्यास करता है।"],"What did he do when he was unsure?","Explained how he would approach it.","Pretended to know everything.","Stopped answering all questions.","An honest approach is better than inventing knowledge."]
];
const stories=rawStories.map((s,i)=>({id:i+1,title:s[0],icon:s[1],level:s[2],genre:s[3],lines:s[4].map(l=>{const [en,hi]=l.split("~");return {en,hi};}),question:s[5],answer:s[6],options:[s[6],s[7],s[8]],explanation:s[9]}));
const conversationRaw = [
["First meeting","👋","Meeting a new person",["Hi! Nice to meet you.","Nice to meet you, too.","Nice to meet you भी पहली मुलाकात में बोलते हैं।"],["What do you do?","I'm a student, and I'm learning web development.","अपने बारे में वर्तमान तथ्य बताओ।"],["That's great! How is it going?","It's going well, thanks. How about you?","छोटा जवाब और वापस सवाल प्राकृतिक लगता है।"]],
["Phone call","📱","Call a recruiter",["Hello, how can I help you?","Hi, I'm calling about the developer position.","calling about = के बारे में फोन करना"],["Are you available for an interview tomorrow?","Yes, I am. Could you confirm the time?","समय की पुष्टि पूछो।"],["I'll send you the details by email.","Thank you. I look forward to hearing from you.","विनम्रता से बात समाप्त करें।"]],
["At a café","☕","Order a drink",["Hi! What would you like?","I'd like a small coffee, please.","I'd like = I would like"],["Would you like anything else?","No, that's all, thank you.","यह विनम्र और natural है।"],["That'll be 150 rupees.","Could I have a receipt, please?","रसीद विनम्र तरीके से माँगें।"]],
["Buying clothes","🛍️","Shopping",["Can I help you find anything?","Yes, I'm looking for a blue shirt.","looking for = तलाश करना"],["Would you like to try this one on?","Do you have a different size?","try on = पहनकर देखना"],["This is the last one. Would you like it?","Let me think about it. Thank you.","तुरंत निर्णय जरूरी नहीं।"]],
["Asking directions","🗺️","Travel",["Hello! Are you looking for something?","Excuse me, how can I get to the station?","Excuse me से विनम्र शुरुआत।"],["Go straight, then turn left at the bank.","Could you repeat that slowly, please?","स्पष्टता माँगें।"],["Sure. Turn left at the bank.","Thank you very much for your help.","धन्यवाद।"]],
["Making plans","📅","Invite a friend",["Are you free this weekend?","I might be free on Sunday.","might = शायद"],["Shall we meet for lunch?","Sounds good! What time works for you?","विकल्प और सहमति।"],["How about one o'clock?","Perfect. See you then!","फिर मिलने का समय तय।"]],
["Not feeling well","🫖","Explain a situation",["How are you feeling today?","I'm feeling a little tired.","स्थिति बताने के लिए present continuous।"],["Why don't you take a break?","That's a good idea. I should get some rest.","should सलाह देता है।"],["Take care!","Thanks, I will.","छोटा और natural जवाब।"]],
["A missed deadline","⏰","Apologize professionally",["We were expecting the file yesterday.","I'm sorry for the delay.","Sorry for + noun/ing"],["What caused the delay?","I encountered an unexpected issue while testing.","समस्या का साफ़ कारण।"],["When can you send the updated file?","I'll review it and confirm the timeline shortly.","जो निभा सकें वही commitment दें।"]],
["Project stand-up","💻","Daily team update",["What did you work on yesterday?","I worked on the login feature.","बीते काम के लिए past simple।"],["What are you working on today?","I'm working on input validation.","चलते काम के लिए present continuous।"],["Are you blocked by anything?","I need clarification on one requirement.","blocker स्पष्ट करें।"]],
["Client requirements","🤝","Discuss a web app",["We need a new dashboard.","Could you clarify who will use the dashboard?","पहले उपयोगकर्ता समझें।"],["It will be used by our administrators.","Just to confirm, do they need different access levels?","confirmation + specific question"],["Yes, they do.","Understood. I'll include that in the proposed scope.","समझ की पुष्टि दें।"]],
["Feedback session","💡","Respond to a review",["The page feels a little slow.","Thanks for the feedback. I'll investigate the issue.","feedback स्वीकार करें।"],["Could we improve the loading time?","Yes. I'll measure it first and identify the bottleneck.","measure first; बिना जाँच वादा न करें।"],["Please keep me updated.","Of course. I'll share my findings.","अगला कदम स्पष्ट करें।"]],
["HR interview","🎯","Fresher introduction",["Tell me about yourself.","I'm a computer science student learning full-stack development.","सच्ची स्थिति बताएं।"],["Why are you interested in this role?","The role aligns with my MERN skills, and I'm eager to learn.","कौशल और सीखने का इरादा।"],["Do you have any questions for us?","Could you tell me about the team's development process?","विनम्र और उपयोगी सवाल।"]],
["Technical interview","🧠","Think aloud",["How would you improve a slow API?","I'd start by measuring response times and checking the database queries.","समस्या पहले मापें।"],["What if you don't know the exact cause?","I'd investigate step by step and test my assumptions.","ईमानदार approach।"],["How would you communicate your findings?","I'd explain the bottleneck, proposed fix, and test results.","साफ़ structured explanation।"]],
["Remote collaboration","🌐","Coordinate with teammate",["Can we move our meeting?","Sure. What time would be convenient for you?","flexible reply"],["Would 3 PM work?","Yes, that works for me. Could you send an invite?","time confirm और invite"],["I'll send it now.","Thanks. Talk to you later!","बात समाप्त करें।"]],
["Asking for help","🙋","Clarify a concept",["How's your learning going?","Pretty well, but I'm confused about this topic.","अपनी उलझन स्पष्ट करें।"],["Which part is unclear?","Could you explain the difference with an example?","नम्र specific question"],["Sure, let's go through it.","Thank you. That would be helpful.","सहयोग स्वीकार करें।"]]
];
const conversations=conversationRaw.map((c,i)=>({id:i+1,title:c[0],icon:c[1],scenario:c[2],turns:c.slice(3).map(t=>({prompt:t[0],reply:t[1],tip:t[2]}))}));
const interviewQuestions=[
["Tell me about yourself.","I'm currently pursuing a degree in computer science and developing my full-stack skills. I've worked on projects using React, Node.js, Express and MongoDB. I'm looking for an opportunity to apply my skills, learn from an experienced team and contribute to real products.","स्थिति → skills → project → लक्ष्य"],
["Why should we hire you?","I believe my skills align with this role. I've practiced building full-stack applications using the MERN stack, and I'm comfortable learning new tools. I would bring a problem-solving mindset, a willingness to learn and a commitment to improving my work.","Skill + सत्य उदाहरण + contribution"],
["Why do you want this role?","This role aligns with my interest in web development. I'm interested in building useful applications, improving my technical skills and learning how a professional development team works.","Role से संबंध बताएं।"],
["What are your strengths?","One of my strengths is my willingness to learn. When I face a problem, I break it down, research possible solutions and test my approach. I try to apply feedback to improve my work.","एक वास्तविक ताकत और उदाहरण जोड़ें।"],
["What's an area you're improving?","I'm working on my spoken English and communication skills. I practice speaking regularly and try to explain technical topics clearly. I believe consistent practice will help me improve.","ईमानदार सुधार और प्रयास।"],
["Describe a project you've built.","One project I worked on was a full-stack web application. I used React for the user interface, Express and Node.js for the backend, and MongoDB for data storage. My contribution included implementing features and testing the application. I learned how the frontend and backend communicate.","अपना वास्तविक project name और contribution जोड़ें।"],
["What is React?","React is a JavaScript library for building user interfaces. It lets us compose reusable components and update the interface when state changes.","Definition + purpose"],
["What is Node.js?","Node.js is a JavaScript runtime that allows us to run JavaScript outside the browser. It is commonly used to build servers, APIs and command-line tools.","Definition + usage"],
["What is Express?","Express is a web framework for Node.js. It simplifies routing, middleware and handling HTTP requests and responses.","Definition + example"],
["What is MongoDB?","MongoDB is a document-oriented database that stores data in flexible BSON documents. It is useful when an application needs to store and query structured data with a flexible schema.","Definition + feature"],
["What is a REST API?","A REST API exposes resources through a stateless interface. In web applications, it commonly uses HTTP methods such as GET, POST, PUT and DELETE to interact with those resources.","Avoid calling every HTTP API REST automatically."],
["What is the difference between authentication and authorization?","Authentication verifies who a user is. Authorization determines what that authenticated user is allowed to access or do.","Clear comparison"],
["How do you debug a problem?","First, I reproduce the issue and check error messages. Then I identify the failing part, test possible causes and apply a fix. Finally, I test again to verify the issue is resolved without introducing regressions.","Step-by-step"],
["What is JavaScript async/await?","Async and await are syntax for working with promises. An async function returns a promise, and await pauses that function until the awaited promise settles, without blocking the entire JavaScript thread.","Definition + behavior"],
["What if you don't know an answer?","I'm not certain about the exact answer. I'd first clarify the requirements, then work through what I know and test my assumptions. I'm happy to learn the correct approach.","ईमानदारी।"],
["Describe a challenge you faced.","In a project, I encountered an issue while implementing a feature. My task was to identify the cause and fix it. I reproduced the issue, inspected the error and tested different approaches. I would describe the actual result and what I learned.","यह STAR template है; वास्तविक घटना जोड़ें।"],
["How do you work with a team?","I try to communicate clearly, share updates and ask questions if requirements are unclear. I listen to feedback and document decisions so everyone has the same understanding.","Team behavior"],
["How would you handle a tight deadline?","I would clarify priorities, break the work into smaller tasks and agree on what is achievable. If I saw a risk to the timeline, I'd communicate it early and propose a practical alternative.","Prioritize and communicate"],
["What are your salary expectations?","I'm open to discussing compensation based on the responsibilities, learning opportunities and market range for this role. Could you share the budgeted salary range?","अपनी जरूरत के अनुसार बदलें।"],
["Do you have any questions for us?","Yes, could you tell me what success looks like for a junior developer in the first three months? I'd also like to know about the team's development and feedback process.","दो उपयोगी सवाल।"]
].map((q,i)=>({id:i+1,question:q[0],answer:q[1],tip:q[2]}));
