// Each pair of questions belongs to the corresponding topic. Options are shuffled per attempt.
const bank = [
[
["घूमते shaft का व्यास भार के अनुसार चुनना किस क्षेत्र का काम है?","Machine design","Thermal engineering","Fluid mechanics","Refrigeration","Machine design में load, material और allowable stress देखकर माप चुनते हैं।"],
["पाइप का क्षेत्रफल 0.02 m² और औसत वेग 3 m/s है। Discharge कितना है?","0.06 m³/s","0.006 m³/s","1.5 m³/s","6 m³/s","Q = Av = 0.02 × 3 = 0.06 m³/s यानी 60 L/s."],
["100 mm² की छड़ पर 2 kN का अक्षीय बल है। औसत stress कितना है?","20 MPa","0.02 MPa","200 MPa","2 MPa","2 kN = 2000 N. σ = 2000/100 = 20 N/mm² = 20 MPa."],
["500 mm की छड़ 1 mm बढ़ती है। Strain का दशमलव मान क्या है?","0.002","0.2","2","500","ε = ΔL/L = 1/500 = 0.002. प्रतिशत में यही 0.2% है।"],
["तापमान मापकर heater का काम बदलने वाली व्यवस्था कौन सी है?","Closed-loop control","Open-loop control","केवल timer","बिना sensor का drive","Measured output से अगला command बदलता है। इसी को feedback कहते हैं।"],
["लक्ष्य 900 rpm और measured speed 930 rpm है। Error = target − measured कितना है?","−30 rpm","+30 rpm","0 rpm","+1830 rpm","900 − 930 = −30 rpm. ऋणात्मक चिह्न बताता है कि चाल लक्ष्य से अधिक है।"],
["हर pulse पर निश्चित कोण से घूमने के लिए कौन-सी motor उपयुक्त है?","Stepper motor","सामान्य DC fan motor","Single-phase induction motor","बिना drive की induction motor","Stepper में pulses गिनकर commanded angular displacement तय कर सकते हैं।"],
["Robot काँच की शीट suction cup से उठाता है। End effector क्या है?","Suction cup","Proximity sensor","Controller","Power supply","सिरे पर लगा cup सीधे वस्तु पर काम करता है। Sensor केवल स्थिति पहचानता है।"],
["इनमें ferrous material कौन-सा है?","Cast iron","Brass","Copper","Aluminium","Ferrous का आधार iron है। Brass, copper और zinc की मिश्रधातु है।"],
["Glass fibres को resin में जोड़कर बना पदार्थ किस वर्ग में आएगा?","Composite","शुद्ध धातु","एकल ceramic","Ferrous alloy","Fibre मजबूती देते हैं और resin उन्हें साथ रखता है। दोनों के गुण मिलते हैं।"],
["टूटने से पहले अधिक ऊर्जा सोखने का गुण कौन-सा है?","Toughness","Hardness","Density","Conductivity","Toughness ऊर्जा अवशोषण से जुड़ी है। Hardness स्थानीय indentation का प्रतिरोध है।"],
["धातु को बिना टूटे पतले तार में खींच सकने का गुण क्या है?","Ductility","Malleability","Brittleness","Hardness","Ductility खिंचाव में स्थायी deformation की क्षमता है। Malleability दबाकर sheet बनाने में उपयोगी है।"]
],[
["Casting में अंदर खोखला रास्ता बनाने के लिए क्या लगाएँगे?","Core","Riser","Sprue","Runner","Core जहाँ जगह घेरता है वहाँ धातु नहीं भरती। निकालने पर अंदर रास्ता बचता है।"],
["जमते समय धातु के संकुचन की पूर्ति कौन करता है?","Riser","Drag","Core print","Pattern","Riser में बची पिघली धातु सिकुड़ते भाग को feed करती है।"],
["Pattern को mould तोड़े बिना निकालने के लिए कौन-सा allowance है?","Draft","Shrinkage","Machining","Distortion","Draft से खड़ी सतह को हल्का taper मिलता है। Pattern निकालते समय रगड़ घटती है।"],
["रेत से गैस बाहर न निकलने पर किस गुण की कमी जाँचेंगे?","Permeability","Refractoriness","Hardness","Ductility","Permeability से गैस रास्ता पाती है। Refractoriness ऊँचा ताप सहने का गुण है।"],
["दहन गैसों से अलग रखकर छोटा नमूना गरम करना है। क्या चुनेंगे?","Muffle furnace","Blast furnace","Rolling mill","Sand mould","Muffle का अलग chamber नमूने को combustion products के सीधे संपर्क से बचाता है।"],
["Mould पूरा भरने से पहले धातु जम गई। दोष का नाम क्या है?","Misrun","Blowhole","Slag inclusion","Excess draft","प्रवाह समय से पहले रुकने पर आकृति अधूरी रह जाती है। Blowhole फँसी गैस से बनता है।"],
["Billet को die से धकेलकर एकसमान लम्बी profile बनती है। कौन-सी प्रक्रिया है?","Extrusion","Drawing","Rolling","Casting","Extrusion में धक्का दिया जाता है। Drawing में बाहर की ओर खींचते हैं।"],
["Hot working तय करने का सही आधार क्या है?","Recrystallisation ताप से ऊपर","कमरे के ताप से ऊपर","हमेशा 450°C से अधिक","Melting point से ऊपर","यह सीमा पदार्थ पर निर्भर है। Forming में धातु ठोस ही रहती है।"],
["Base metal ठोस है और filler का liquidus 620°C है। प्रक्रिया क्या है?","Brazing","Soldering","Arc fusion welding","Forging","Filler की सीमा 450°C से अधिक है और base metal नहीं पिघला, इसलिए brazing है।"],
["Arc welding में मुख्य ऊष्मा स्रोत क्या है?","Electric arc","Oxy-fuel flame","Rolling friction","Liquid resin","Electrode और workpiece के बीच arc की गर्मी किनारों को पिघलाती है। लौ gas welding में मिलती है।"],
["चालक workpiece से नियंत्रित sparks द्वारा material हटाना क्या है?","EDM","ECM","FDM","SLA","Electrical Discharge Machining में sparks से सूक्ष्म material हटता है। ECM में electrochemical dissolution होता है।"],
["3D printing में CAD model और layer building के बीच कौन-सा काम है?","Slicing","Forging","Brazing","Sand ramming","Slicing से हर layer का आकार और tool path तय होता है। फिर परतें बनती हैं।"]
],[
["Single-acting pump की suction stroke में कौन-सी स्थिति सही है?","आयतन बढ़े, inlet खुले","आयतन घटे, inlet खुले","दोनों valves खुले","आयतन बढ़े, delivery खुले","आयतन बढ़ने से cylinder का pressure गिरता है। दबाव का अंतर पानी को अंदर लाता है।"],
["Double-acting pump की खासियत क्या है?","दोनों strokes में delivery","एक चक्कर में केवल suction","बिना piston के काम","केवल एक working face","Piston की दोनों तरफ chambers हैं। एक ओर suction हो तो दूसरी ओर delivery होती है।"],
["Centrifugal pump की volute का मुख्य काम क्या है?","कुछ velocity head को pressure head बनाना","बिजली पैदा करना","पानी को vapour बनाना","Impeller को घुमाना","बढ़ते flow area से चाल कम हो सकती है और static pressure बढ़ता है। Shaft impeller को घुमाता है।"],
["सामान्य centrifugal pump में शुरू करने से पहले हवा हटाकर पानी भरना क्या है?","Priming","Cavitation","Throttling","Scavenging","Priming से casing और suction pipe पानी से भरते हैं जिससे अपेक्षित pressure difference बन सके।"],
["पानी का Q = 0.01 m³/s, H = 20 m, ρ = 1000 kg/m³ और g = 9.81 m/s² है। Hydraulic power कितनी है?","1.962 kW","19.62 kW","1962 kW","0.1962 kW","ρgQH = 1000 × 9.81 × 0.01 × 20 = 1962 W = 1.962 kW."],
["Hydraulic output 1.8 kW और shaft input 2.4 kW है। Overall efficiency कितनी है?","75%","60%","133.3%","25%","η = output/input = 1.8/2.4 = 0.75. इसे प्रतिशत में 75% लिखें।"],
["फ्रिज 6 kJ ऊष्मा हटाकर 2 kJ काम लेता है। COP और बाहर छोड़ी गई heat क्या हैं?","3 और 8 kJ","4 और 6 kJ","3 और 4 kJ","0.33 और 8 kJ","COP = 6/2 = 3 और QH = 6 + 2 = 8 kJ. दोनों में अलग numerator का ध्यान रखें।"],
["2 TR के AC की cooling capacity लगभग कितनी है?","7.034 kW","2 kW","3.517 kW","1.759 kW","1 TR ≈ 3.517 kW cooling. 2 × 3.517 = 7.034 kW. Input power के लिए COP भी चाहिए।"],
["VCRS में कमरे की ऊष्मा refrigerant कहाँ लेता है?","Evaporator","Compressor","Condenser","Expansion valve","Evaporator में कम ताप का refrigerant ऊष्मा लेकर vapour बनता है। Condenser बाहर heat छोड़ता है।"],
["किस refrigeration system में generator को दी गई heat मुख्य input होती है?","Vapour absorption","सामान्य vapour compression","Air cycle","केवल throttling valve","Absorption में absorber, liquid pump और generator मिलकर compressor की भूमिका निभाते हैं।"],
["Cooling mode में split AC के बाहर आम तौर पर क्या होता है?","Compressor और condenser","केवल indoor blower","केवल evaporator","Evaporator और room filter","Outdoor unit में compression और heat rejection होते हैं। इससे कमरे में शोर घटता है।"],
["ठंडी coil पर कमरे की नमी कब पानी बनेगी?","Coil का ताप dew point से नीचे हो","Coil हमेशा कमरे से गर्म हो","Fan बंद होते ही","Compressor बाहर रखा हो","Dew point से ठंडी सतह पर जलवाष्प संघनित होती है। इससे हवा की humidity घटती है।"]
],[
["दो parallel shafts को विपरीत दिशा में चलाने के लिए किस belt व्यवस्था को चुनेंगे?","Cross belt","Open belt","Open stepped drive","सिर्फ खुली flat belt","Belt crossing से दूसरी pulley का rotation उलटता है। Open में direction समान है।"],
["इनमें positive belt drive कौन-सी है?","Timing belt","Flat belt","साधारण V-belt","Round belt","Toothed belt में दाँत pulley के साथ जुड़ते हैं। सामान्य belts में friction पर निर्भरता होती है।"],
["Driver 200 mm, 900 rpm है। Driven 300 mm और कुल slip 2% है। वास्तविक speed कितनी है?","588 rpm","600 rpm","612 rpm","1323 rpm","Ideal N₂ = 900 × 200/300 = 600 rpm. Slip के बाद 600 × 0.98 = 588 rpm."],
["Belt tight side पर खिंचती और slack side पर सिकुड़ती है। इसका नाम क्या है?","Creep","Slip","Backlash","Priming","Creep का मूल कारण elastic strain है। Slip में surfaces की आपसी फिसलन होती है।"],
["D₁ = D₂ = 0.4 m, C = 2 m हो तो open belt length लगभग कितनी है?","5.257 m","4.400 m","6.513 m","5.337 m","बराबर diameter पर difference term शून्य है। L = 4 + π × 0.4 ≈ 5.257 m."],
["Cross belt length के correction term में क्या आता है?","(D₁ + D₂)²/(4C)","(D₁ − D₂)²/(4C)","(D₁ + D₂)/(4C)","(D₁ − D₂)²/C","Cross की internal tangent में radii जुड़ती हैं। Open की external tangent में अंतर आता है।"],
["Tight side 400 N, slack side 150 N और belt speed 8 m/s है। Power कितनी है?","2 kW","4.4 kW","3.2 kW","1.2 kW","P = (400 − 150) × 8 = 2000 W = 2 kW. दोनों tensions को घटाएँ।"],
["Flat belt tension ratio में 150° का कौन-सा मान डालेंगे?","2.618 rad","150 rad","0.833 rad","1.500 rad","θ = 150 × π/180 = 5π/6 ≈ 2.618 rad. Exponent μθ में radian चाहिए।"],
["काटती हुई axes वाले shafts के लिए कौन-सा gear सही है?","Bevel","Spur","Rack","सामान्य worm pair","Bevel gears का pitch surface शंकु जैसा है। Worm pair की axes आम तौर पर नहीं काटतीं।"],
["20 teeth वाला driver 900 rpm पर 60 teeth का external gear चलाता है। Output क्या है?","300 rpm, विपरीत दिशा","300 rpm, समान दिशा","2700 rpm, विपरीत दिशा","900 rpm, समान दिशा","900 × 20/60 = 300 rpm. एक external mesh से दिशा बदलती है।"],
["Simple train में एक idler जोड़ें और बाकी gears वही रहें तो क्या बदलेगा?","दिशा बदलेगी, speed का परिमाण वही","Speed दोगुनी होगी","Ratio में idler teeth बचेंगे","दिशा और speed दोनों वही","Idler का tooth count numerator और denominator में कट जाता है। एक अतिरिक्त external mesh दिशा पलटता है।"],
["Compound train में 20 teeth से 40, फिर उसी shaft के 15 से 45 teeth चलते हैं। Input 900 rpm है। Output क्या है?","150 rpm","300 rpm","450 rpm","600 rpm","Nout = 900 × (20/40) × (15/45) = 150 rpm. दोनों stages के ratios गुणा करें।"]
],[
["सीलबंद piston-cylinder में heat आ सकती है लेकिन mass नहीं। यह कैसा system है?","Closed","Open","Isolated","Steady-flow open","सीमा से mass नहीं गुजरता। Heat या work जा सकना closed system में सम्भव है।"],
["समान अवस्था में gas की मात्रा दोगुनी करें। कौन-सी property दोगुनी होगी?","Total volume","Temperature","Pressure","Density","Volume extensive है। बाकी intensive properties समान अवस्था में नहीं बदलतीं।"],
["Rigid tank में ideal gas का absolute pressure 100 kPa और ताप 300 K है। 450 K पर क्या pressure होगा?","150 kPa","66.7 kPa","250 kPa","450 kPa","Fixed mass और V पर p/T स्थिर है। p₂ = 100 × 450/300 = 150 kPa."],
["निश्चित mass की ideal gas का T स्थिर है। Volume आधा करें तो absolute pressure कैसा होगा?","दोगुना","आधा","चार गुना","समान","Boyle’s law से pV स्थिर होता है। Volume घटे तो pressure उसी अनुपात में बढ़ता है।"],
["बंद gas को 500 J heat मिली और उसने 150 J work किया। KE और PE स्थिर हैं। ΔU कितना है?","+350 J","+650 J","−350 J","−650 J","Heat अंदर और work बाहर धनात्मक हैं। ΔU = 500 − 150 = +350 J."],
["Isolated system में irreversible process हो तो कुल entropy का क्या होगा?","बढ़ेगी","घटेगी","हर बार शून्य होगी","हमेशा समान रहेगी","Mass और heat का exchange नहीं है। Irreversibility से entropy generation धनात्मक होता है।"],
["Piston से crankpin तक बल कौन पहुँचाता है?","Connecting rod","Flywheel","Injector","Inlet valve","Connecting rod का बल offset crankpin पर torque देता है और crankshaft घूमता है।"],
["TDC से BDC के बीच piston की दूरी क्या कहलाती है?","Stroke","Bore","Clearance volume","Pitch","Stroke दोनों चरम स्थितियों की दूरी है। Bore cylinder का अंदरूनी व्यास है।"],
["Four-stroke CI engine के intake में सामान्यतः क्या आता है?","केवल हवा","तैयार petrol-air मिश्रण","केवल diesel","Exhaust gas ही","पहले हवा compress होकर गर्म होती है। अंत में fuel inject होने पर self-ignition होता है।"],
["एक cylinder वाला four-stroke engine 1800 rpm पर चलता है। प्रति मिनट power strokes कितने हैं?","900","1800","3600","450","एक cycle में दो revolutions और एक power stroke है। 1800/2 = 900."],
["Series hybrid में पहियों को सीधे mechanical torque कौन देता है?","Traction motor","सिर्फ IC engine","Fuel tank","Generator का shaft सीधे","Engine generator चलाता है। बिजली motor तक जाती है और वही पहिए चलाती है।"],
["Regenerative braking में ऊर्जा का मुख्य रास्ता क्या है?","पहिए → motor-generator → battery","Battery → heater → पहिए","Engine → exhaust → battery","Battery → motor → पहिए","धीमा होते समय motor generator की तरह काम करती है। कुछ kinetic energy विद्युत ऊर्जा बनकर battery में लौटती है।"]
]];
function record(key){const [u,i]=key.split('.').map(Number),[q,...a]=bank[u][i];return {key,u,i,t:Math.floor(i/2),q,why:a.pop(),options:a}}
function shuffle(values){const a=values.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function newQuiz(id, pool){
 let keys;
 if(pool)keys=shuffle(pool);
 else if(id==='mixed'){
  const pairs=units.map((unit,u)=>shuffle(unit.topics.map((_,i)=>u+'.'+(2*i+Math.floor(Math.random()*2)))).slice(0,2));
  keys=[...shuffle(pairs.map(p=>p[0])),...shuffle(pairs.map(p=>p[1]))];
 }else keys=shuffle(bank[id].map((_,i)=>id+'.'+i));
 return {index:0,keys,order:keys.map(()=>shuffle([0,1,2,3])),answers:[],finished:false};
}
function score(run){return run.answers.filter(a=>a===0).length}
function missed(run){return run.keys.filter((k,i)=>run.answers[i]!==undefined&&run.answers[i]!==0)}
function submitChoice(run,v){if(!run||run.finished||run.answers.length!==run.index||!Number.isInteger(v)||v<0||v>3)return false;run.answers.push(v);return true}
