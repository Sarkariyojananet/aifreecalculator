import type { Locale } from '../../config';
import type { StaticPageTranslation } from '../../types';

export const DISCLAIMER_TRANSLATIONS: Record<Locale, StaticPageTranslation> = {
  en: {
    locale: 'en',
    status: 'translated',
    name: 'Disclaimer',
    metaTitle: "Calculator Disclaimer",
    metaDescription: "Understand the limitations of estimates and why professional checks may be needed.",
    h1: "Calculator Disclaimer",
    intro: "The outputs are estimates from selected inputs and assumptions. They are not a diagnosis, structural design, tax determination or guaranteed financial result.",
    sections: [
      {
        title: '1. Civil & Structural Engineering BOQ Disclaimer',
        content: `Our construction calculators (such as RCC Slab Steel, RCC Beam Rebar, Concrete Material Breakup, Steel Weight per meter, Brickwork mortar counts, Plaster, Paint, and Master BOQ estimates) apply standardized rule-of-thumb ratios, standard density coefficients (e.g. steel density 7850 kg/m³, dry volume multiplier 1.54 for concrete), and generalized code practices.

• Not a Structural Drawing: Computations do not account for site-specific soil bearing capacity, seismic zone parameters, wind load coefficients, deflection criteria, or localized municipal building bylaws.
• Licensed Engineer Sign-Off: All structural elements (rebar diameter, spacing, bend allowances, lap lengths, footing dimensions) must be formally designed and stamped by a licensed structural engineer before construction or bar bending commences.
• Material Wastage: Actual job site material quantities may deviate based on contractor handling, cutting wastage (typically 5–10%), sand moisture bulking, and aggregate grading.`
      },
      {
        title: '2. Financial, Banking, Investment & Tax Disclaimer',
        content: `Financial tools (including Home Loan EMI, SIP Wealth Forecasts, Compound Interest, Income Tax, GST, and Salary take-home calculations) operate on mathematical compounding formulas and static tax rate assumptions:

• Not Certified Financial Advice: Outputs do not constitute binding loan sanction schedules from commercial banks or formal tax declarations to government revenue authorities.
• Dynamic Interest & Market Volatility: Actual bank EMI amounts may vary based on daily reducing balance rules, processing fees, loan rest periods, and floating repo rate revisions. Mutual fund SIP returns are subject to market risks; historical performance does not guarantee future results.
• Tax Law Complexity: Tax computations reflect standard brackets and deductions. Specific exemptions, surcharges, and local rebates may vary. Consult a Certified Financial Planner (CFP) or Chartered Accountant (CA).`
      },
      {
        title: '3. Medical & Nutritional Health Disclaimer',
        content: `Health calculators (such as Body Mass Index, Basal Metabolic Rate via Mifflin-St Jeor / Harris-Benedict formulas, Calorie counters, and Body Fat estimators) are statistical screening formulas designed for general healthy adult populations:

• Not Medical Advice or Clinical Diagnosis: These tools do not distinguish between lean muscle mass and adipose tissue, nor do they consider pregnancy, endocrine disorders, metabolic conditions, or pediatric growth curves.
• Always Consult Healthcare Providers: Never initiate extreme caloric deficits, rapid weight alteration regimens, or strenuous physical training based solely on algorithmic estimates without consulting a qualified physician or registered clinical dietitian.`
      },
      {
        title: '4. Mathematical Accuracy & Floating-Point Precision',
        content: `While our algorithms are tested against standard scientific constants and double-precision arithmetic, slight rounding variances may occur due to browser floating-point representations or decimal truncation. For mission-critical aerospace, lab science, or high-frequency engineering applications, always verify with dedicated specialized software.`
      },
      {
        title: '5. Third-Party Advertisements & External Links',
        content: `AI Free Calculator displays third-party advertisements (such as Google AdSense, AdX, and partner networks). The presence of any advertisement or outbound hyperlink does not imply endorsement, warranty, or recommendation of the advertised products, loan offers, construction supplies, or medical services.`
      },
      {
        title: '6. User Acknowledgment & Sole Assumption of Risk',
        content: `By utilizing AI Free Calculator, you expressly understand and agree that any reliance upon any calculation, formula, estimate, or information provided by this website is at your own sole risk. The creators, developers, and operators of AI Free Calculator shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use any tool on this site.`
      }
    ]
  },
  hi: {
    locale: 'hi',
    status: 'translated',
    name: 'अस्वीकरण',
    metaTitle: "कैलकुलेटर अस्वीकरण",
    metaDescription: "अनुमान की सीमाएँ और पेशेवर जाँच की आवश्यकता समझें।",
    h1: "कैलकुलेटर अस्वीकरण",
    intro: "नतीजे चुने हुए मापदंडों के अनुमान हैं। ये निदान, संरचनात्मक डिज़ाइन, कर निर्धारण या निश्चित वित्तीय रिटर्न नहीं हैं।",
    sections: [
      {
        title: '1. सिविल एवं स्ट्रक्चरल इंजीनियरिंग BOQ अस्वीकरण',
        content: `हमारे निर्माण कैलकुलेटर (जैसे आरसीसी स्लैब स्टील, बीम सरिया, कंक्रीट सामग्री अनुपात, स्टील वजन प्रति मीटर, ईंट-चिनाई मसाला और पेंट अनुमान) मानक अंगूठा-नियमों और घनत्व गुणांकों (जैसे स्टील घनत्व 7850 kg/m³, कंक्रीट सूखा आयतन 1.54) पर काम करते हैं:

• कोई स्ट्रक्चरल ड्राइंग नहीं: ये गणनाएँ साइट की मिट्टी की भार वहन क्षमता (SBC), भूकंपीय क्षेत्र, हवा के दबाव या स्थानीय नगर निगम उप-नियमों को स्वतः समायोजित नहीं करती हैं।
• लाइसेंस प्राप्त इंजीनियर की पुष्टि: वास्तविक निर्माण या सरिया कटिंग शुरू करने से पहले सभी स्ट्रक्चरल विवरणों (सरिया व्यास, स्पेसिंग, लैप लंबाई, फुटिंग आकार) का किसी लाइसेंस प्राप्त स्ट्रक्चरल इंजीनियर से विधिवत प्रमाणित होना अनिवार्य है।
• सामग्री की बर्बादी (Wastage): वास्तविक निर्माण स्थल पर कटिंग वेस्टेज (5-10%), रेत की नमी (Bulking) और हैंडलिंग के कारण वास्तविक मात्रा भिन्न हो सकती है।`
      },
      {
        title: '2. वित्तीय, बैंकिंग एवं कराधान (Tax) अस्वीकरण',
        content: `वित्तीय टूल्स (जैसे होम लोन EMI, SIP रिटर्न, चक्रवृद्धि ब्याज, आयकर और GST कैलकुलेटर) मानक चक्रवृद्धि सूत्रों और सामान्य टैक्स स्लैब पर आधारित हैं:

• कोई वित्तीय सलाह नहीं: ये परिणाम बैंकों की ओर से अंतिम ऋण स्वीकृति पत्र या आयकर विभाग के लिए कानूनी कर विवरणी नहीं हैं।
• ब्याज दरों में बदलाव: वास्तविक बैंक EMI दैनिक रिड्यूसिंग बैलेंस, प्रोसेसिंग शुल्क और फ्लोटिंग ब्याज दरों के अनुसार बदल सकती है। म्यूचुअल फंड निवेश बाजार जोखिमों के अधीन हैं।
• कर कानूनों की जटिलता: व्यक्तिगत कटौतियां और धारा 87A जैसी विशेष छूट क्षेत्राधिकार के अनुसार भिन्न हो सकती हैं। अंतिम निर्णय से पहले हमेशा किसी चार्टर्ड अकाउंटेंट (CA) से परामर्श लें।`
      },
      {
        title: '3. चिकित्सा एवं पोषण स्वास्थ्य अस्वीकरण',
        content: `स्वास्थ्य कैलकुलेटर (जैसे बॉडी मास इंडेक्स BMI, Mifflin-St Jeor सूत्र द्वारा BMR, दैनिक कैलोरी और बॉडी फैट कैलकुलेटर) सामान्य वयस्क आबादी के लिए सांख्यिकीय फॉर्मूले हैं:

• चिकित्सीय निदान नहीं: ये टूल्स मांसपेशियों के वजन और वसा ऊतक में अंतर नहीं करते हैं, न ही ये गर्भावस्था या चयापचय विकारों को ध्यान में रखते हैं।
• डॉक्टर से परामर्श: केवल ऑनलाइन गणना के आधार पर किसी भी अत्यधिक डाइटिंग, वजन घटाने के नुस्खे या कड़े व्यायाम की शुरुआत न करें। हमेशा किसी योग्य चिकित्सक या डायटीशियन से सलाह लें।`
      },
      {
        title: '4. गणितीय सटीकता एवं फ्लोटिंग-पॉइंट सीमाएं',
        content: `यद्यपि हमारे एल्गोरिदम सत्यापित गणितीय सिद्धांतों पर काम करते हैं, फिर भी कंप्यूटर ब्राउज़र के फ्लोटिंग-पॉइंट राउंडिंग के कारण दशमलव के अंतिम अंकों में सूक्ष्म भिन्नता संभव है। अति-संवेदनशील वैज्ञानिक या प्रयोगशाला कार्यों के लिए समर्पित सॉफ़्टवेयर से पुनः जांच करें।`
      },
      {
        title: '5. तृतीय-पक्ष विज्ञापन (Google AdSense) एवं बाहरी लिंक',
        content: `वेबसाइट पर Google AdSense द्वारा प्रदर्शित विज्ञापन या बाहरी लिंक किसी भी उत्पाद, ऋण योजना या चिकित्सा सेवा का समर्थन नहीं करते हैं। किसी भी बाहरी उत्पाद या सेवा के उपयोग का निर्णय उपयोगकर्ता का निजी दायित्व होगा।`
      },
      {
        title: '6. उपयोगकर्ता सहमति एवं जोखिम का दायित्व',
        content: `AI Free Calculator का उपयोग करके आप स्पष्ट रूप से स्वीकार करते हैं कि इस साइट पर उपलब्ध किसी भी सूत्र या परिणाम पर निर्भरता पूर्णतः आपके अपने जोखिम पर है। इसके संचालक किसी भी प्रत्यक्ष या अप्रत्यक्ष वित्तीय, निर्माण या स्वास्थ्य संबंधी नुकसान के लिए उत्तरदायी नहीं होंगे।`
      }
    ]
  },
  es: {
    locale: 'es',
    status: 'translated',
    name: 'Descargo de responsabilidad',
    metaTitle: "Aviso legal de las calculadoras",
    metaDescription: "Comprende las limitaciones de estimaciones y comprobaciones profesionales.",
    h1: "Aviso legal de las calculadoras",
    intro: "Los resultados son estimaciones según los datos y supuestos. No constituyen diagnóstico, diseño estructural, determinación fiscal ni rendimiento garantizado.",
    sections: [
      {
        title: '1. Obra Civil y Estructuras (Medición y Cómputo)',
        content: `Nuestras calculadoras de construcción (cálculo de acero en losas y vigas, dosificación de hormigón, peso unitario del acero 7850 kg/m³, coeficiente de volumen seco 1.54 y ladrillos) aplican ratios técnicos estándar:

• No Sustituye a un Proyecto Estructural: Los cálculos no analizan la capacidad portante del terreno, acciones sísmicas o normativas urbanísticas locales.
• Firma Técnica Obligatoria: Toda armadura (diámetros, separaciones, solapes y anclajes) debe ser calculada y visada formalmente por un ingeniero estructural o arquitecto colegiado antes del hormigonado.
• Margen de Desperdicio: Las compras de material deben contemplar entre un 5% y un 10% adicional por mermas de corte, solapes y manipulación en obra.`
      },
      {
        title: '2. Ámbito Financiero, Bancario y Tributario',
        content: `Las herramientas financieras (cuotas EMI de hipotecas, planes de ahorro periódico SIP, cálculo de impuestos e IVA) se rigen por fórmulas matemáticas teóricas y tipos impositivos estándar:

• Ausencia de Asesoramiento Financiero: Los cálculos no representan ofertas vinculantes de entidades bancarias ni declaraciones fiscales definitivas.
• Variabilidad de Tipos y Mercados: Las cuotas de amortización real pueden variar según comisiones bancarias o tipos de interés variables. La rentabilidad histórica de inversiones no asegura rendimientos futuros.
• Complejidad Tributaria: Las deducciones y tramos aplicables varían según la situación de cada contribuyente. Consulte a un asesor fiscal o gestor colegiado.`
      },
      {
        title: '3. Salud, Nutrición y Bienestar',
        content: `Las calculadoras de salud (Índice de Masa Corporal IMC, Tasa Metabólica Basal BMR según Mifflin-St Jeor y gasto calórico) son herramientas estadísticas de cribado para adultos sanos:

• No Constituyen Diagnóstico Médico: Estos modelos no discriminan entre masa muscular magra y grasa corporal, ni contemplan patologías endocrinas o embarazo.
• Consulta Médica Previa: Nunca inicie restricciones calóricas severas ni planes de entrenamiento de alta intensidad basándose únicamente en estimaciones automáticas sin la supervisión de un médico o dietista-nutricionista.`
      },
      {
        title: '4. Precisión Aritmética y Redondeo Digital',
        content: `Aunque nuestros algoritmos utilizan aritmética de coma flotante de doble precisión, pueden existir mínimas discrepancias de redondeo derivadas del motor JavaScript del navegador. Para proyectos críticos de alta ingeniería o laboratorio, verifique los valores con software especializado.`
      },
      {
        title: '5. Publicidad de Terceros (Google AdSense)',
        content: `Los anuncios desplegados en el sitio a través de Google AdSense o enlaces externos no implican patrocinio, garantía ni recomendación de las ofertas de préstamo, materiales de construcción o productos médicos anunciados.`
      },
      {
        title: '6. Asunción de Riesgo por el Usuario',
        content: `Al hacer uso de AI Free Calculator, usted acepta que la utilización de cualquier cifra o estimación se realiza bajo su entera responsabilidad, quedando los desarrolladores y propietarios del sitio exonerados de cualquier reclamación por daños y perjuicios.`
      }
    ]
  },
  ja: {
    locale: 'ja',
    status: 'translated',
    name: '免責事項',
    metaTitle: "計算ツールの免責事項",
    metaDescription: "各計算ツールの結果は教育・検討用の推定値です。医療・税務・構造設計の最終判断は必ず有資格の専門家へご確認いただく点をご案内します。",
    h1: "計算ツールの免責事項",
    intro: "出力は入力値と仮定に基づく推定であり、診断、構造設計、税額確定、運用益の保証ではありません。",
    sections: [
      {
        title: '1. 建築・土木構造計算および材料積算に関する免責',
        content: `当サイトの建築計算ツール（RCスラブ鉄筋量、梁配筋、生コン配合比、鉄筋単位重量 7850 kg/m³、コンクリート空積比 1.54、塗装・モルタル積算等）は、標準的な経験式と基準係数に基づいています：

• 構造設計図面ではありません：地盤耐力、地震地域係数、風荷重、たわみ制限等の個別敷地条件は反映されません。
• 一級建築士・構造専門家による承認：実際の鉄筋加工・配筋・基礎施工にあたっては、必ず有資格の建築士または構造設計者による正式な設計図面と承認が必要です。
• 現場ロス（割増率）：実際の施工現場では、切断ロス（通常5〜10%）、材料の運搬損耗、砂の水分膨張等による差異が発生します。`
      },
      {
        title: '2. 金融・ローン・資産運用および税務に関する免責',
        content: `金融ツール（住宅ローン毎月返済額、積立投信シミュレーション、複利計算、所得税試算等）は、理論的複利計算式および一般的な標準税率に基づいて動作します：

• 正式な金融・税務助言ではありません：算出値は金融機関による確定的な融資承認や、税務署への正式な申告書を構成するものではありません。
• 金利変動および市場リスク：実際の住宅ローン返済額は店頭金利の改定や諸費用により変動します。また投資信託等の実績値は将来の運用成果を保証するものではありません。
• 個別税制の確認：各種控除や優遇税制は個人の状況によって異なります。具体的な税務申告については税理士またはファイナンシャルプランナー（FP）にご相談ください。`
      },
      {
        title: '3. 医療・健康および栄養計算に関する免責',
        content: `健康計算ツール（BMI、Mifflin-St Jeor式による基礎代謝量BMR、TDEE消費カロリー等）は、健康な成人集団を対象とした一般的な統計推計式です：

• 医師の診断・指導に代わるものではありません：筋肉量と体脂肪率の差異、妊娠、内分泌疾患、成長期の個体差は考慮されていません。
• 専門医への相談：計算ツールの数値のみに依存して急激な減量、過度な食事制限、激しい運動を開始せず、必ず医師や管理栄養士の専門的指導を受けてください。`
      },
      {
        title: '4. 数値計算の精度および丸め誤差について',
        content: `計算アルゴリズムは十分な検証を行っていますが、ブラウザ環境の浮動小数点演算や端数処理により、極めて微小な丸め誤差が生じる場合があります。人命に関わる重要科学技術計算では専用ソフトウェアによる再検証を行ってください。`
      },
      {
        title: '5. 第三者広告（Google AdSense）および外部リンク',
        content: `当サイトに掲載されるGoogle AdSense等の広告や外部リンク先の商品は、当サイトが推奨・保証するものではありません。広告先の利用に関しては、利用者ご自身の判断と責任において行ってください。`
      },
      {
        title: '6. 利用者の自己責任と責任の免除',
        content: `当サイトの計算結果や情報の利用によって利用者が被った直接的・間接的な損害（施工トラブル、投資損失、追徴税等）について、AI Free Calculator の運営者は一切の法的責任を負いかねます。`
      }
    ]
  },
  fr: {
    locale: 'fr',
    status: 'translated',
    name: 'Avertissement légal',
    metaTitle: "Avertissement des calculateurs",
    metaDescription: "Comprenez les limites des estimations et les vérifications professionnelles.",
    h1: "Avertissement des calculateurs",
    intro: "Les résultats sont des estimations selon les données et hypothèses ; ni diagnostic, ni conception structurelle, ni décision fiscale ni rendement garanti.",
    sections: [
      {
        title: '1. Génie Civil, Bâtiment et Métrés de Structure',
        content: `Nos outils pour la construction (ferraillage des dalles et poutres, dosages de béton, poids de l'acier à 7850 kg/m³, coefficient de foisonnement 1.54 et métrés de maçonnerie) s’appuient sur des ratios professionnels standards :

• Ne Constitue Pas une Étude de Structure : Ces estimations ne prennent pas en compte la portance effective du sol, les contraintes sismiques ou les règles d’urbanisme locales.
• Validation par un Bureau d’Études Obligatoire : Tout plan de ferraillage et dimensionnement d'éléments porteurs doit être impérativement validé et paraphé par un ingénieur béton armé ou architecte qualifié.
• Marges de Perte Matériaux : Une surconsommation de 5 à 10 % liée aux chutes de coupe et aux tolérances de chantier doit être systématiquement intégrée aux approvisionnements.`
      },
      {
        title: '2. Domaine Financier, Prêts Bancaires et Fiscalité',
        content: `Nos simulateurs de crédits (mensualités d'emprunt immobilier, épargne programmée SIP, barèmes d'impôt et TVA) appliquent des règles d’amortissement arithmétique standard :

• Absence d'Offre Commerciale Ferme : Les montants simulés ne préjugent en rien de l'accord définitif d'un établissement bancaire ni d'un avis d’imposition officiel.
• Taux Variables et Risques de Marché : Les mensualités réelles peuvent fluctuer selon les variations d’indices et les frais d’assurance. Les performances financières passées ne garantissent pas les rendements futurs.
• Conseil Personnalisé : Compte tenu de la complexité fiscale, nous vous invitons à solliciter l'avis d'un expert-comptable ou d'un conseiller patrimonial agréé.`
      },
      {
        title: '3. Santé, Diététique et Dépense Calorique',
        content: `Les calculateurs de bien-être (Indice de Masse Corporelle IMC, Métabolisme de Base BMR et dépenses caloriques journalières) reposent sur des équations statistiques valables pour une population adulte standard :

• Ne Constitue Pas un Diagnostic Médical : Ces outils ne distinguent pas la masse musculaire de la masse adipeuse et ne conviennent pas aux pathologies métaboliques, femmes enceintes ou enfants.
• Accompagnement Médical Requis : Tout régime restrictif ou programme physique soutenu doit être initié après consultation d’un médecin traitant ou d’un professionnel de santé diplômé.`
      },
      {
        title: '4. Précision Mathématique et Représentation Flottante',
        content: `Bien que nos algorithmes soient rigoureusement éprouvés, d'infimes variations d'arrondi peuvent se produire du fait du moteur de calcul JavaScript embarqué. Pour des applications scientifiques de haute précision, utilisez des outils logiciels dédiés.`
      },
      {
        title: '5. Annonces Publicitaires Tiers (Google AdSense)',
        content: `Les annonces diffusées sur nos pages via Google AdSense ou tout lien sortant vers des sites partenaires n'impliquent aucune validation ni recommandation des offres commerciales ou produits tiers concernés.`
      },
      {
        title: '6. Limitation Globale de Responsabilité',
        content: `L’utilisation d’AI Free Calculator s’effectue sous la responsabilité exclusive de l’utilisateur. Les concepteurs du site déclinent toute responsabilité en cas de préjudices matériels, erreurs de chantier ou pertes financières découlant de l'exploitation des calculs.`
      }
    ]
  },
  de: {
    locale: 'de',
    status: 'translated',
    name: 'Haftungsausschluss',
    metaTitle: "Rechner-Haftungshinweis",
    metaDescription: "Verstehe Schätzgrenzen und die Notwendigkeit fachlicher Kontrolle.",
    h1: "Rechner-Haftungshinweis",
    intro: "Ausgaben sind Schätzungen anhand von Eingaben und Annahmen, keine Diagnose, Tragwerksplanung, Steuerfestsetzung oder garantierte Rendite.",
    sections: [
      {
        title: '1. Bauwesen, Statik und Materialmengenermittlung',
        content: `Unsere bautechnischen Rechner (u. a. für Deckenbewehrung, Stahlträger, Betonmischungsverhältnisse, Stahl-Rohdichte 7850 kg/m³ und Mauerwerk) beruhen auf anerkannten baupraktischen Faustformeln:

• Keine statische Ausführungsplanung: Die Berechnungen berücksichtigen weder standortspezifische Bodenpressungen (Baugrundgutachten) noch Schnee-, Wind- oder Erdbebenlasten.
• Erfordernis geprüfter Tragwerksplanung: Vor Baubeginn und vor der Bewehrungsstahl-Biegung muss jeder tragende Bauteilnachweis durch einen qualifizierten Tragwerksplaner oder Statiker aufgestellt und freigegeben werden.
• Baustellenverschnitt: In der Praxis sind stets Zuschläge von 5–10 % für Schnittverluste, Überlappungslängen und Schwindmaße einzuplanen.`
      },
      {
        title: '2. Finanzen, Kredite, Geldanlage und Steuern',
        content: `Die finanzmathematischen Werkzeuge (z. B. Darlehens-Annuitäten, Zinseszins-Sparpläne, Einkommensteuer und Mehrwertsteuer) beruhen auf mathematischen Zinsmodellen und standardisierten Steuersätzen:

• Keine verbindliche Anlage- oder Steuerberatung: Die Resultate begründen weder eine Darlehenszusage von Kreditinstituten noch ersetzen sie die steuerliche Veranlagung durch Finanzbehörden.
• Zinssatzänderungen und Anlagerisiken: Zinsanpassungsklauseln, Tilgungswechsel und Gebühren können reale Monatsraten verändern. Historische Fondsrenditen bieten keine Gewähr für künftige Gewinne.
• Fachlicher Vorbehalt: Wenden Sie sich bei konkreten Finanzierungsentscheidungen stets an einen zugelassenen Steuerberater oder Bankberater.`
      },
      {
        title: '3. Medizin, Ernährung und Vitaldaten',
        content: `Die Rechner im Gesundheitsbereich (wie Body-Mass-Index BMI, Grundumsatz nach Mifflin-St Jeor und Kalorienbedarfsrechner) nutzen statistische Referenzformeln für gesunde Erwachsene:

• Keine medizinische Diagnose: Sie differenzieren nicht zwischen Skelettmuskulatur und Fettgewebe und sind für Schwangere oder Personen mit Stoffwechselerkrankungen nicht aussagekräftig.
• Ärztliche Rücksprache: Beginnen Sie drastische Kaloriendefizite oder anstrengende Trainingsprogramme niemals allein auf Basis automatisierter Rechnerwerte ohne vorherige ärztliche Begutachtung.`
      },
      {
        title: '4. Mathematische Genauigkeit und Rundungseffekte',
        content: `Trotz sorgfältiger Implementierung können bedingt durch die browserinterne Fließkomma-Arithmetik minimale Rundungsabweichungen im Nachkommabereich auftreten. Für hochpräzise wissenschaftliche Laboranwendungen sind spezialisierte Systeme heranzuziehen.`
      },
      {
        title: '5. Werbeanzeigen Dritter (Google AdSense)',
        content: `Die auf der Website über Google AdSense geschalteten Anzeigen oder Verlinkungen zu externen Partnern stellen keine Empfehlung oder Gütebestätigung der beworbenen Bauprodukte, Finanzangebote oder medizinischen Waren durch uns dar.`
      },
      {
        title: '6. Risikoübernahme durch den Nutzer',
        content: `Die Nutzung der auf AI Free Calculator bereitgestellten Berechnungen erfolgt auf eigenes Risiko. Eine Haftung der Betreiber für wirtschaftliche Nachteile, Bauausführungsfehler oder Steuernachforderungen ist vollumfänglich ausgeschlossen.`
      }
    ]
  },
  pt: {
    locale: 'pt',
    status: 'translated',
    name: 'Aviso legal',
    metaTitle: "Aviso sobre calculadoras",
    metaDescription: "Entenda as limitações das estimativas e verificações profissionais.",
    h1: "Aviso sobre calculadoras",
    intro: "Os resultados são estimativas segundo dados e hipóteses, não diagnóstico, projeto estrutural, determinação fiscal ou retorno garantido.",
    sections: [
      {
        title: '1. Engenharia Civil, Estruturas e Quantitativos de Obra',
        content: `Nossos utilitários de construção civil (dimensionamento de armaduras em lajes e vigas, dosagem de concreto, peso específico do aço 7850 kg/m³, fator de empolamento 1.54 e alvenaria) aplicam fórmulas empíricas usuais:

• Não Substitui Projeto Executivo Estrutural: As estimativas não contemplam a capacidade de suporte do solo (sondagem SPT), esforços de vento ou normas municipais locais.
• Anotação de Responsabilidade Técnica (ART): Todo elemento estrutural (bitolas de armadura, espaçamentos, comprimentos de transpasse e fundações) requer projeto formal assinado por engenheiro calculista habilitado.
• Margem de Perda de Materiais: Recomenda-se prever entre 5% e 10% adicionais para compensar perdas de corte de barras, quebras de blocos e tolerâncias construtivas.`
      },
      {
        title: '2. Área Financeira, Bancária e Tributária',
        content: `As ferramentas de cálculo financeiro (parcelas de financiamento imobiliário, aportes de investimentos SIP, amortizações e tributos) utilizam equações padrão de juros compostos:

• Ausência de Parecer Financeiro: Os valores obtidos não representam compromisso firme de concessão de crédito por instituições financeiras nem substituem declarações de renda oficiais.
• Oscilações de Mercado: O valor real das parcelas pode variar conforme tarifas bancárias e taxas de juros flutuantes. Rentabilidade passada não representa garantia de retorno futuro.
• Complexidade Fiscal: Consulte um contador registrado ou planejador financeiro certificado para avaliar deduções específicas e conformidade tributária.`
      },
      {
        title: '3. Saúde, Nutrição e Condicionamento Físico',
        content: `As calculadoras biológicas (Índice de Massa Corporal IMC, Taxa Metabólica Basal BMR e gasto calórico diário) utilizam aproximações estatísticas para indivíduos adultos:

• Não Constituem Diagnóstico Clínico: Esses modelos matemáticos não distinguem massa muscular de tecido adiposo, nem contemplam particularidades de gestantes ou patologias endócrinas.
• Avaliação Médica Indispensável: Dietas com restrição calórica severa ou treinos de alta intensidade não devem ser iniciados sem a supervisão direta de um médico ou nutricionista.`
      },
      {
        title: '4. Precisão Numérica e Arredondamentos',
        content: `Embora os códigos empreguem precisão dupla, pequenas discrepâncias de arredondamento podem decorrer do processamento interno do navegador. Para aplicações industriais ou laboratoriais críticas, utilize softwares técnicos certificados.`
      },
      {
        title: '5. Publicidade de Terceiros (Google AdSense)',
        content: `A exibição de anúncios pelo Google AdSense ou links para websites externos não configura endosso, recomendação ou garantia sobre a qualidade de materiais de construção, empréstimos bancários ou produtos ofertados.`
      },
      {
        title: '6. Assunção de Riscos pelo Usuário',
        content: `O uso das ferramentas do AI Free Calculator é de inteira responsabilidade do usuário. Os desenvolvedores e mantenedores do portal não respondem por prejuízos materiais, retrabalhos de obra ou desvios de orçamento decorrentes da utilização dos dados.`
      }
    ]
  },
  ko: {
    locale: 'ko',
    status: 'translated',
    name: '면책 조항',
    metaTitle: "계산기 면책 안내",
    metaDescription: "모든 계산 결과는 교육 및 사전 검토용 추정치입니다. 의료, 세무, 구조 설계 등 중요한 결정은 반드시 전문가와 확인하시기 바랍니다.",
    h1: "계산기 면책 안내",
    intro: "출력값은 입력과 가정에 따른 추정이며 의료 진단, 구조 설계, 세금 확정 또는 수익 보장이 아닙니다.",
    sections: [
      {
        title: '1. 건축·토목 및 구조 자재 물량 산출 관련 면책',
        content: `당사의 건축 계산기(RC 슬래브 철근량, 보 배근, 콘크리트 배합비, 단위중량 7850 kg/m³, 할증률 계수 및 조적벽돌 소요량)는 일반적인 실무 표준 지침에 기초하여 산출됩니다:

• 정식 구조설계 도면 불인정: 산출된 수치는 대지 지반 지내력, 풍하중, 내진등급, 지역별 건축 조례를 반영하지 않습니다.
• 공인 건축구조기술사 확인 필수: 모든 하중 지지 부재(철근 직경, 배근 간격, 이음 길이, 정착 길이 등)는 착공 전 반드시 공인 구조기술사나 건축사의 정식 도면 승인을 받아야 합니다.
• 현장 할증률(Wastage): 실제 현장 시공 시 철근 가공 절단 손실(통상 5~10%), 골재 수분율 변동으로 인해 추가 물량이 필요할 수 있습니다.`
      },
      {
        title: '2. 금융, 대출 상환 및 세무 관련 면책',
        content: `금융 계산 도구(주택담보대출 EMI 상환액, 적립식 펀드 시뮬레이션, 복리 계산 및 세금 추정치)는 수학적 이자 공식에 기초합니다:

• 공인 금융·세무 자문 불포함: 계산 결과는 시중 은행의 확정 대출 승인서나 국세청 정식 납세고지서의 효력을 갖지 않습니다.
• 금리 변동성: 변동금리 적용 및 대출 부대비용에 따라 실제 월 상환액은 달라질 수 있으며, 과거 투자 수익률이 미래 수익을 보장하지 않습니다.
• 세법의 특수성: 세금 감면 규정은 개인별 요건에 따라 상이하므로 공인회계사나 세무사와의 사전 상담이 필수적입니다.`
      },
      {
        title: '3. 보건, 영양 및 신체 대사량 관련 면책',
        content: `건강 계산기(체질량지수 BMI, Mifflin-St Jeor 공식 기반 기초대사량 BMR, 일일 소모 칼로리 TDEE)는 일반 성인을 위한 통계적 스크리닝 도구입니다:

• 의학적 진단 불대체: 근육량과 체지방률의 차이, 임신 여부, 갑상선 질환 등 대사 이상 증상을 개별적으로 식별하지 못합니다.
• 전문의 상담 권장: 단순 연산 수치에만 의존하여 극단적인 식이요법이나 고강도 운동을 시작하지 마시고, 반드시 의사 또는 임상영양사의 상담을 받으시기 바랍니다.`
      },
      {
        title: '4. 수치 연산 정밀도 및 부동소수점 오차 안내',
        content: `알고리즘의 신뢰성을 지속적으로 검증하고 있으나, 웹 브라우저 자바스크립트 엔진의 부동소수점 연산 특성상 극미한 소수점 절사 오차가 발생할 수 있습니다. 고도의 연구용 실험에는 전용 연산 소프트웨어를 활용하시기 바랍니다.`
      },
      {
        title: '5. 제3자 광고 (Google AdSense) 및 외부 링크',
        content: `Google AdSense 등을 통해 웹사이트에 표시되는 광고 및 외부 사이트 링크는 당사의 공식 추천이나 보증을 의미하지 않으며, 광고 상품의 선택과 책임은 이용자 본인에게 있습니다.`
      },
      {
        title: '6. 이용자 본인의 위험 부담 원칙',
        content: `AI Free Calculator의 도구를 이용함으로써 발생하는 모든 의사결정과 시공, 금융상 결과에 대한 책임은 전적으로 이용자 본인에게 있으며, 사이트 운영진은 이에 대한 어떠한 법적 손해배상 책임도 부담하지 않습니다.`
      }
    ]
  },
  it: {
    locale: 'it',
    status: 'translated',
    name: 'Disclaimer',
    metaTitle: "Avvertenze sui calcolatori",
    metaDescription: "Comprendi le limitazioni delle stime e le verifiche professionali.",
    h1: "Avvertenze sui calcolatori",
    intro: "I risultati sono stime secondo i dati e le ipotesi, non diagnosi, progettazione strutturale, determinazione fiscale o rendimento garantito.",
    sections: [
      {
        title: '1. Ingegneria Edile, Strutture e Computi Metrici',
        content: `I nostri calcolatori di cantiere (armatura per solette e travi, dosaggio calcestruzzo, peso specifico acciaio 7850 kg/m³, coefficiente di volume secco 1.54 e murature) adottano formule pratiche standard:

• Non Sostituiscono la Progettazione Esecutiva: Non tengono conto della capacità portante del terreno (relazione geotecnica), della zona sismica o dei regolamenti edilizi comunali.
• Obbligo di Asseverazione Tecnica: Ogni elemento portante (diametro tondini, passo ferri, lunghezze di sormonto e armature di fondazione) deve essere calcolato e timbrato da un ingegnere strutturista iscritto all'albo prima dell'inizio delle opere.
• Tolleranze e Scarti di Cantiere: Negli ordini dei materiali occorre prevedere una maggiorazione del 5–10% per sfridi di taglio e cali di lavorazione.`
      },
      {
        title: '2. Settore Finanziario, Mutui e Imposte',
        content: `I simulatori finanziari (rate mutuo EMI, piani di accumulo SIP, calcolo dell'IVA e imposte) applicano formule di capitalizzazione standard:

• Nessuna Consulenza Finanziaria: I risultati non hanno valore di delibera bancaria vincolante né di dichiarazione fiscale certificata.
• Tassi Variabili e Rischi di Mercato: L'importo effettivo delle rate può mutare in funzione dell'andamento dell'Euribor o delle commissioni applicate dalla banca. I rendimenti passati non garantiscono quelli futuri.
• Consulenza con Professionisti: Data l'articolazione della normativa tributaria, consigliamo di verificare detrazioni e agevolazioni con un commercialista abilitato.`
      },
      {
        title: '3. Salute, Nutrizione e Fabbisogno Energetico',
        content: `Le calcolatrici per il benessere (Indice di Massa Corporea BMI, Metabolismo Basale BMR con formula Mifflin-St Jeor e consumo calorico) sono basate su equazioni statistiche valide per la popolazione adulta generale:

• Non Costituiscono Diagnosi Medica: Non distinguono la massa magra dalla massa grassa e non sono calibrate per gravidanze o disfunzioni ormonali.
• Controllo Medico Preventivo: Prima di iniziare diete ipocaloriche restrittive o allenamenti agonistici, consulta sempre un medico specialista o un nutrizionista.`
      },
      {
        title: '4. Precisione Aritmetica e Arrotondamenti del Browser',
        content: `Pur applicando controlli rigorosi sugli algoritmi, minime discrepanze di arrotondamento possono derivare dalla gestione dei numeri a virgola mobile da parte del browser. Per impieghi di ingegneria critica, utilizza software dedicati certificati.`
      },
      {
        title: '5. Annunci Pubblicitari (Google AdSense)',
        content: `La presenza di annunci Google AdSense o collegamenti ipertestuali a siti terzi non costituisce avallo né garanzia da parte nostra circa le offerte bancarie, i materiali edili o i trattamenti commerciali pubblicizzati.`
      },
      {
        title: '6. Responsabilità Esclusiva dell’Utente',
        content: `L'impiego dei calcoli e dei parametri forniti da AI Free Calculator avviene a esclusivo rischio e pericolo dell'utente. I gestori del sito declinano ogni responsabilità per danni diretti o indiretti legati all'utilizzo dei dati.`
      }
    ]
  }
};
