const fx=(title,eq,help,params,solve,links)=>({title,eq,help,params,solve,links});
const formulas=[
[
fx("Pressure और flow rate","p = F/A   ·   Q = Av","F सतह पर लम्बवत बल, A क्षेत्रफल और v औसत normal velocity है। एकसमान दबाव के लिए Pa = N/m². यहाँ Q पानी का volumetric flow है।",[["F (N)",100],["A (m²)",0.02],["v (m/s)",3]],(f,a,v)=>[["p",f+" / "+a,f/a,"Pa"],["Q",a+" × "+v,a*v,"m³/s"]],[0]),
fx("Stress, strain और Young’s modulus","σ = F/A   ·   ε = ΔL/L   ·   E = σ/ε","सीधी छड़ पर axial tension लें। A मूल क्षेत्रफल, L मूल लंबाई और ΔL वृद्धि है। E का यह संबंध केवल linear elastic सीमा में है। 1 N/mm² = 1 MPa.",[["F (N)",2000],["A (mm²)",100],["L (mm)",500],["ΔL (mm)",0.05]],(f,a,l,d)=>[["σ",f+" / "+a,f/a,"MPa"],["ε",d+" / "+l,d/l,""],["E","("+f+" / "+a+") × ("+l+" / "+d+") / 1000",f*l/(a*d*1000),"GPa"]],[1,5]),
fx("Control error","e = r − y","r लक्ष्य (setpoint) और y मापा हुआ output है। दोनों का unit एक रखें। ऋणात्मक error का अर्थ है कि output लक्ष्य से ऊपर है।",[["r (rpm)",900,"signed"],["y (rpm)",930,"signed"]],(r,y)=>[["e",r+" − ("+y+")",r-y,"rpm"]],[2,3])
],[
fx("Pattern का माप","Lₚ ≈ L × (1 + a/100)","यहाँ L तैयार casting का माप और a प्रति 100 mm casting पर जोड़ा जाने वाला linear shrinkage allowance है। केवल यह allowance लें। वास्तविक दर alloy और प्रक्रिया पर निर्भर है।",[["L (mm)",200],["a (%)",1,"zero"]],(l,a)=>[["अतिरिक्त लंबाई",l+" × "+a+" / 100",l*a/100,"mm"],["Lₚ",l+" × (1 + "+a+"/100)",l*(1+a/100),"mm"]],[0,1]),
fx("Rolling में thickness reduction","Reduction = (h₀ − h₁) / h₀ × 100%","h₀ शुरू की और h₁ अंत की मोटाई है। प्रतिशत निकालते समय आरम्भिक मोटाई से भाग दें।",[["h₀ (mm)",10],["h₁ (mm)",8]],(a,b)=>b>a?"Rolling reduction में अंतिम मोटाई आरम्भिक से अधिक नहीं हो सकती।":[["Reduction","("+a+" − "+b+") / "+a+" × 100",(a-b)/a*100,"%"]],[3]),
fx("3D printing की layers","n = ⌈H / t⌉","H build height और t समान nominal layer thickness है। इस सरल अनुमान में supports, base और बदलती layer height नहीं हैं। अधूरी परत के लिए अगले पूर्ण अंक तक बढ़ाएँ।",[["H (mm)",24],["t (mm)",0.2]],(h,t)=>[["n","⌈"+h+" / "+t+"⌉",Math.ceil(Number((h/t).toPrecision(14))),"layers"]],[5])
],[
fx("Pump power और efficiency","Pₕ = ρgQH   ·   η = Pₕ / Pᵢₙ","दोनों pumps के लिए ρ घनत्व, Q discharge, H total head और Pᵢₙ shaft input हैं। g = 9.81 m/s². 1 L/s = 0.001 m³/s. Watt से kW के लिए 1000 से भाग दें।",[["ρ (kg/m³)",1000],["Q (m³/s)",0.01],["H (m)",20],["Pᵢₙ (kW)",2.5]],(r,q,h,p)=>{const w=r*9.81*q*h;return w>p*1000+1e-8?"दिए हुए आँकड़ों से output, input से अधिक है। Q, H और power की इकाई जाँचें।":[["Pₕ",[r,9.81,q,h].join(" × "),w,"W"],["η","Pₕ / ("+p+" × 1000) × 100",w/(10*p),"%"]]},[0,1,2]),
fx("Refrigerator का COP","COPᵣ = Qₗ/W   ·   Qₕ = Qₗ + W","Qₗ ठंडे भाग से ली गई heat, W compressor का work input और Qₕ गर्म भाग को दी गई heat है। एक cycle के मान लें या सभी rates एक ही unit में लें।",[["Qₗ (kJ)",6],["W (kJ)",2]],(q,w)=>[["COPᵣ",q+" / "+w,q/w,""],["Qₕ",q+" + "+w,q+w,"kJ"]],[3,4]),
fx("TR से cooling और input power","Cooling (kW) ≈ 3.517 × TR","TR cooling capacity है। विद्युत शक्ति निकालने के लिए cooling rate को पूरे AC के COP से भाग दें।",[["Capacity (TR)",1.5],["COP",3]],(tr,c)=>[["Cooling",tr+" × 3.517",tr*3.517,"kW"],["Input","("+tr+" × 3.517) / "+c,tr*3.517/c,"kW"]],[3,5])
],[
fx("Belt speed और velocity ratio","N₂ = N₁(D₁/D₂)(1 − s/100)","1 driver और 2 driven हैं। D diameter, N rpm और s कुल slip प्रतिशत है। Belt की मोटाई और creep नगण्य मानें। s = 0 पर N₁D₁ = N₂D₂.",[["N₁ (rpm)",900],["D₁ (mm)",200],["D₂ (mm)",300],["s (%)",2,"zero"]],(n,a,b,s)=>s>100?"Slip को 0 से 100 प्रतिशत तक रखें।":[["Ideal",n+" × "+a+" / "+b,n*a/b,"rpm"],["N₂",n+" × "+a+" / "+b+" × (1 − "+s+"/100)",n*a/b*(1-s/100),"rpm"]],[0,1]),
fx("Open और cross belt length","L ≈ 2C + π(D₁ + D₂)/2 + x²/(4C)","D₁ व D₂ pulley diameters और C centre distance हैं। Open में x = |D₁ − D₂| और cross में x = D₁ + D₂. यह approximation x/(2C) छोटा होने पर अच्छी है। नीचे exact tangent geometry से भी तुलना करें।",[["D₁ (m)",0.2],["D₂ (m)",0.4],["C (m)",2]],(a,b,c)=>{if(2*c<=a+b)return "Pulleys अलग रखने के लिए 2C, D₁ + D₂ से बड़ा होना चाहिए।";return [Math.abs(a-b),a+b].flatMap((x,i)=>{const z=x/(2*c),base=Math.PI*(a+b)/2,k=i?"Cross":"Open";return [[k+" ≈","2 × "+c+" + π("+a+" + "+b+")/2 + "+fmt(x)+"²/(4 × "+c+")",2*c+base+x*x/(4*c),"m"],[k+" exact","2√(C² − x²/4) + π(D₁ + D₂)/2 + x sin⁻¹(x/2C)",2*c*Math.sqrt(1-z*z)+base+x*Math.asin(z),"m"]]})},[2]),
fx("Flat belt tension और power","T₁/T₂ = e^(μθ)   ·   P = (T₁ − T₂)v","Assignment IV के मान। Slip की सीमा पर centrifugal tension नगण्य है। T₁ tight, T₂ slack tension, μ friction coefficient और θ wrap angle (rad) है। v = πDN/60 के लिए D metre में लें।",[["T₁ (N)",3000],["μ",0.3,"zero"],["θ (°)",150],["D (m)",1],["N (rpm)",300]],(t,m,d,D,n)=>{if(d>360||m*d*Math.PI/180>700)return "एक pulley पर wrap 360° तक लें और μ जाँचें।";const r=d*Math.PI/180,l=t/Math.exp(m*r),v=Math.PI*D*n/60;return [["θ",d+" × π/180",r,"rad"],["T₂",t+" / exp("+m+" × θ)",l,"N"],["v","π × "+D+" × "+n+" / 60",v,"m/s"],["P","("+t+" − T₂) × v / 1000",(t-l)*v/1000,"kW"]]},[3]),
fx("Gear mesh और compound train","N₂/N₁ = Z₁/Z₂","Z दाँतों की संख्या है। पहली जोड़ी के लिए N₂ पढ़ें। दूसरी जोड़ी में gear 3 उसी shaft पर है जिस पर 2, इसलिए N₃ = N₂. External mesh में हर बार दिशा बदलती है।",[["N₁ (rpm)",900],["Z₁",20,"int"],["Z₂",40,"int"],["Z₃",15,"int"],["Z₄",45,"int"]],(n,a,b,c,d)=>[["N₂",n+" × "+a+" / "+b,n*a/b,"rpm"],["N₄","N₂ × "+c+" / "+d,n*a*c/(b*d),"rpm"]],[4,5])
],[
fx("Ideal gas और combined law","pV = mRT   ·   p₁V₁/T₁ = p₂V₂/T₂","m mass और R specific gas constant है। निश्चित mass की ideal gas के लिए absolute p और T (kelvin) रखें। समान T पर Boyle, समान p पर Charles और समान V पर pressure law मिलता है।",[["p₁ (kPa)",100],["V₁ (m³)",2],["T₁ (K)",300],["V₂ (m³)",2],["T₂ (K)",450]],(p,v,t,w,s)=>[["p₂",p+" × "+v+" × "+s+" / ("+t+" × "+w+")",p*v*s/(t*w),"kPa"]],[1]),
fx("First law का energy balance","ΔU = Q − W","Closed system में kinetic और potential energy के बदलाव नगण्य हैं। System ने heat ली तो Q धनात्मक, बाहर दी तो ऋणात्मक। System ने work किया तो W धनात्मक, उस पर work हुआ तो ऋणात्मक। Adiabatic में Q = 0.",[["Q (J)",500,"signed"],["W (J)",150,"signed"]],(q,w)=>[["ΔU",q+" − ("+w+")",q-w,"J"]],[0,2]),
fx("Entropy change","ΔS = Qᵣₑᵥ / T","यह सरल रूप केवल एक स्थिर absolute temperature T पर reversible heat transfer के लिए है। सामान्य reversible path पर δQᵣₑᵥ/T का integral लें।",[["Q rev (J)",600,"signed"],["T (K)",300]],(q,t)=>[["ΔS",q+" / "+t,q/t,"J/K"]],[2]),
fx("Power strokes की संख्या","Four-stroke = zN/2   ·   Two-stroke = zN","N crankshaft rpm और z cylinders की संख्या है। हर cylinder में हर cycle एक power stroke मानें। Four-stroke cycle दो चक्कर और two-stroke cycle एक चक्कर लेता है।",[["N (rpm)",1800],["z",1,"int"]],(n,z)=>[["Four-stroke",z+" × "+n+" / 2",z*n/2,"per min"],["Two-stroke",z+" × "+n,z*n,"per min"]],[3,4])
]];
function fmt(n){if(n===0)return "0";return Math.abs(n)<0.0001||Math.abs(n)>=1e8?n.toExponential(4):String(+n.toFixed(5))}
function calculate(f,raw){
 const vals=raw.map(Number);
 for(const [i,[key,,mode]] of f.params.entries()){
  const x=vals[i];
  if(String(raw[i]).trim()===""||!Number.isFinite(x))return key+" का मान भरें।";
  if(mode==="int"&&(!Number.isSafeInteger(x)||x<1))return key+" के लिए धनात्मक पूर्णांक दें।";
  if(mode==="zero"?x<0:mode!=="signed"&&x<=0)return key+(mode==="zero"?" ऋणात्मक नहीं हो सकता।":" शून्य से बड़ा होना चाहिए।");
 }
 const ans=f.solve(...vals);
 if(typeof ans!=="string"&&ans.some(r=>!Number.isFinite(r[2])))return "आँकड़े बहुत बड़े या छोटे हैं। मान जाँचें।";
 return ans;
}
