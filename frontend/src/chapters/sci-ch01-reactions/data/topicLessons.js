/**
 * Complete 9-Topic Lesson Content for Class 10 Science Chapter 1
 * (exact order of attached NCERT 2026-27 PDF).
 */
export const SCIENCE_CH01_TOPICS_DATA = {
  'chemical-equations': {
    sectionCode: '1.1',
    slug: 'chemical-equations',
    title: 'Chemical Equations',
    accent: '#10B981',
    visualType: 'mg-combustion',
    legendElements: ['Mg', 'O'],
    whatIsIt:
      'A chemical equation is a short way to write a chemical reaction using element symbols and chemical formulas instead of long sentences.',
    whyWeUseIt:
      'Writing "Magnesium reacts with oxygen to form magnesium oxide" takes a full line. Writing Mg + O₂ → MgO is fast, clear, and understood by students worldwide.',
    howItWorks:
      'Put the starting substances (Reactants) on the LEFT side of the arrow, and the new substances formed (Products) on the RIGHT side. The arrow (→) shows the direction of change.',
    dailyExample:
      'Burning a clean magnesium ribbon in air gives a dazzling white flame and turns into white ash called magnesium oxide (2Mg + O₂ → 2MgO).',
    keyFormula: '2\\text{Mg}(s) + \\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{MgO}(s)',
    pointsToRemember: [
      'Reactants sit on the left-hand side (LHS); Products sit on the right-hand side (RHS).',
      'Clean magnesium ribbon with sandpaper before burning to remove the dull magnesium oxide layer.',
      '4 signs a reaction happened: change in state, change in colour, gas evolved, or temperature change.',
      'State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.',
    ],
  },
  'balancing-chemical-equations': {
    sectionCode: '1.1.2',
    slug: 'balancing-chemical-equations',
    title: 'Writing & Balancing Chemical Equations',
    accent: '#22D3EE',
    visualType: 'balancing-h2o',
    legendElements: ['H', 'O'],
    whatIsIt:
      'Balancing a chemical equation means making sure the exact same number of atoms of EVERY element appear on both the reactant side and the product side.',
    whyWeUseIt:
      'According to the Law of Conservation of Mass, atoms can NEVER be created or destroyed during a chemical reaction — they only rearrange into new bonds!',
    howItWorks:
      'Count the atoms of each element on LHS and RHS. Put numbers IN FRONT of formulas (coefficients) until both sides match. NEVER change the small subscript numbers inside a formula!',
    dailyExample:
      'Hydrogen (H₂) burns in oxygen (O₂) to make water (H₂O). One O₂ molecule brings 2 oxygen atoms, so it MUST make 2 water molecules (2H₂O), which needs 2 H₂ molecules: 2H₂ + O₂ → 2H₂O.',
    keyFormula: '2\\text{H}_2(g) + \\text{O}_2(g) \\longrightarrow 2\\text{H}_2\\text{O}(l)',
    pointsToRemember: [
      'NEVER change subscripts (changing H₂O to H₂O₂ turns water into hydrogen peroxide!).',
      'Only adjust whole-number coefficients in front of the chemical formulas.',
      'Law of Conservation of Mass: Total mass of reactants = Total mass of products.',
      'NCERT example: 3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g).',
    ],
  },
  'combination-reactions': {
    sectionCode: '1.2.1',
    slug: 'combination-reactions',
    title: 'Combination Reactions',
    accent: '#F59E0B',
    visualType: 'combination-beaker',
    legendElements: ['Ca', 'O', 'H'],
    whatIsIt:
      'A combination reaction is a chemical reaction in which two or more substances (elements or compounds) join together to form ONE single new product (A + B → C).',
    whyWeUseIt:
      'Many useful materials and energy sources work by combination — from making slaked lime for whitewashing walls to burning coal and respiration inside our cells.',
    howItWorks:
      'Reactants collide, break their old bonds, and lock together into one combined molecule. Reactions that also release heat into the beaker are called exothermic reactions.',
    dailyExample:
      'Activity 1.4: Adding water slowly to quick lime (CaO) makes slaked lime Ca(OH)₂ and makes the beaker hot! Whitewashing uses this solution, which reacts with CO₂ in air to give shiny marble-like CaCO₃.',
    keyFormula: '\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}',
    pointsToRemember: [
      'Single product on the RHS = Combination reaction.',
      'Exothermic reactions release heat (respiration, burning natural gas CH₄, slaking lime).',
      'Respiration formula: C₆H₁₂O₆(aq) + 6O₂(aq) → 6CO₂(aq) + 6H₂O(l) + energy.',
      'Decomposition of vegetable matter into compost is also exothermic.',
    ],
  },
  'decomposition-reactions': {
    sectionCode: '1.2.2',
    slug: 'decomposition-reactions',
    title: 'Decomposition Reactions',
    accent: '#F43F5E',
    visualType: 'decomposition-lab',
    legendElements: ['Fe', 'S', 'O', 'H', 'Ag', 'Cl'],
    whatIsIt:
      'A decomposition reaction is the exact opposite of combination: ONE single compound breaks down into two or more simpler substances (C → A + B).',
    whyWeUseIt:
      'Industries use thermal decomposition of limestone (CaCO₃ → CaO + CO₂) to make cement, electrolysis of water to get pure H₂ & O₂, and silver halides in black-and-white photography.',
    howItWorks:
      'Breaking chemical bonds needs energy! That energy can be supplied in 3 ways: Heat (Thermal), Electricity (Electrolytic), or Sunlight (Photolytic). Because energy is absorbed, these are endothermic reactions.',
    dailyExample:
      'Activity 1.7 (Electrolysis): Passing 6V current through water splits H₂O into Hydrogen and Oxygen gas — notice Hydrogen gas collected is DOUBLE the volume of Oxygen!',
    keyFormula: '2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)',
    pointsToRemember: [
      'Thermal: 2FeSO₄ → Fe₂O₃ + SO₂ + SO₃ (green crystals turn reddish-brown); 2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂ (brown NO₂ fumes).',
      'Electrolytic: 2H₂O → 2H₂ + O₂ (2:1 volume ratio of Hydrogen to Oxygen).',
      'Photolytic: 2AgCl(s) → 2Ag(s) + Cl₂(g) (white turns grey in sunlight); 2AgBr works the same.',
      'Reactions that absorb energy (like Ba(OH)₂ + NH₄Cl turning cold) are Endothermic.',
    ],
  },
  'displacement-reactions': {
    sectionCode: '1.2.3',
    slug: 'displacement-reactions',
    title: 'Displacement Reactions',
    accent: '#6366F1',
    visualType: 'displacement-lab',
    legendElements: ['Fe', 'Cu', 'S', 'O'],
    whatIsIt:
      'A displacement reaction happens when a MORE reactive element kicks out (displaces) a LESS reactive element from its compound (A + BC → AC + B).',
    whyWeUseIt:
      'Used to extract metals (like thermite welding with Fe₂O₃ + 2Al), purify silver from silver nitrate using copper, and predict which metals react with acids.',
    howItWorks:
      'Think of a stronger player replacing a weaker player in a team. Iron, Zinc, and Lead are more reactive than Copper, so they push Copper out of copper sulphate or copper chloride solutions.',
    dailyExample:
      'Activity 1.9: Dip clean iron nails into blue copper sulphate (CuSO₄). After 20 minutes, the blue liquid fades to pale green (FeSO₄) and the nail gets a brownish copper coat!',
    keyFormula: '\\text{Fe}(s) + \\text{CuSO}_4(aq) \\longrightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)',
    pointsToRemember: [
      'Iron nail turns brown because copper metal deposits on it.',
      'Blue CuSO₄ solution fades to pale green FeSO₄.',
      'Zn + CuSO₄ → ZnSO₄ + Cu and Pb + CuCl₂ → PbCl₂ + Cu are also displacement reactions.',
      'Only a MORE reactive element can displace a LESS reactive one.',
    ],
  },
  'double-displacement-reactions': {
    sectionCode: '1.2.4',
    slug: 'double-displacement-reactions',
    title: 'Double Displacement Reactions',
    accent: '#A78BFA',
    visualType: 'double-displacement',
    legendElements: ['Na', 'Ba', 'S', 'O', 'Cl'],
    whatIsIt:
      'A double displacement reaction is one in which two reacting compounds EXCHANGE their ions (partners) to form two new compounds (AB + CD → AD + CB).',
    whyWeUseIt:
      'Helps chemists test for unknown ions in water, remove impurities, and make insoluble solids called precipitates cleanly.',
    howItWorks:
      'When two clear aqueous solutions are mixed, positive and negative ions swap partners. If one new pair is insoluble in water, it forms solid particles (a precipitate) that settle down!',
    dailyExample:
      'Activity 1.10: Mixing sodium sulphate (Na₂SO₄) and barium chloride (BaCl₂) instantly forms a milky white solid precipitate of barium sulphate (BaSO₄↓). Activity 1.2 gives yellow PbI₂↓!',
    keyFormula: '\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\longrightarrow \\text{BaSO}_4(s)\\!\\downarrow + 2\\text{NaCl}(aq)',
    pointsToRemember: [
      'Exchange of ions between two compounds = Double Displacement.',
      'Any reaction forming an insoluble solid (precipitate) is a Precipitation Reaction.',
      'Ba²⁺ + SO₄²⁻ → BaSO₄(s) white precipitate.',
      'Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ (yellow precipitate) + 2KNO₃(aq).',
    ],
  },
  'oxidation-and-reduction': {
    sectionCode: '1.2.5',
    slug: 'oxidation-and-reduction',
    title: 'Oxidation and Reduction (Redox)',
    accent: '#EC4899',
    visualType: 'copper-redox',
    legendElements: ['Cu', 'O', 'H'],
    whatIsIt:
      'Oxidation is gaining oxygen (or losing hydrogen). Reduction is losing oxygen (or gaining hydrogen). When both happen in the same reaction, it is called a Redox reaction.',
    whyWeUseIt:
      'Redox powers batteries, metal extraction from ores (like ZnO + C → Zn + CO), bleaching, and energy release in living cells.',
    howItWorks:
      'One reactant donates oxygen (gets reduced) while the other reactant accepts oxygen (gets oxidised). Neither happens completely alone!',
    dailyExample:
      'Activity 1.11: Heating shiny brown copper powder in air coats it with black CuO (copper is oxidised). Passing H₂ gas over hot black CuO turns it shiny brown again (CuO reduced, H₂ oxidised)!',
    keyFormula: '\\text{CuO}(s) + \\text{H}_2(g) \\xrightarrow{\\Delta} \\text{Cu}(s) + \\text{H}_2\\text{O}(l)',
    pointsToRemember: [
      'Gain of Oxygen OR Loss of Hydrogen = Oxidation.',
      'Loss of Oxygen OR Gain of Hydrogen = Reduction.',
      'In CuO + H₂ → Cu + H₂O: CuO is reduced; H₂ is oxidised.',
      'In MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂: HCl is oxidised to Cl₂; MnO₂ is reduced to MnCl₂.',
    ],
  },
  corrosion: {
    sectionCode: '1.3.1',
    slug: 'corrosion',
    title: 'Corrosion',
    accent: '#D97706',
    visualType: 'corrosion-rust',
    legendElements: ['Fe', 'O', 'H'],
    whatIsIt:
      'Corrosion is the slow eating away (damage) of metal surfaces when they react with air, moisture (water), or acids around them.',
    whyWeUseIt:
      'Every year huge money is spent replacing rusted bridges, car bodies, ships, and iron railings. Knowing how corrosion happens teaches us how to stop it!',
    howItWorks:
      'Exposed iron reacts slowly with oxygen and water vapour in humid air to form flaky reddish-brown hydrated iron oxide (rust), which crumbles and exposes fresh iron underneath.',
    dailyExample:
      'An iron nail or tawa left in damp air gets coated with reddish-brown rust. Silver turns black in air, and copper develops a greenish coating!',
    keyFormula: '4\\text{Fe}(s) + 3\\text{O}_2(g) + x\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{Fe}_2\\text{O}_3\\!\\cdot\\!x\\text{H}_2\\text{O}(s)',
    pointsToRemember: [
      'Rusting of iron = reddish-brown flaky powder.',
      'Corrosion of silver = black coating; corrosion of copper = green coating.',
      'Prevent iron rusting by painting, oiling, greasing, or galvanising (zinc coating).',
      'Paint acts as a physical barrier blocking oxygen and moisture from touching iron.',
    ],
  },
  rancidity: {
    sectionCode: '1.3.2',
    slug: 'rancidity',
    title: 'Rancidity',
    accent: '#14B8A6',
    visualType: 'rancidity-pack',
    legendElements: ['N', 'O'],
    whatIsIt:
      'Rancidity is the spoiling of foods containing fats and oils when they get oxidised by oxygen in the air, giving them a bad smell and unpleasant taste.',
    whyWeUseIt:
      'Understanding rancidity explains why food manufacturers pack snacks carefully so they stay crunchy, safe, and tasty for months.',
    howItWorks:
      'Oxygen molecules in the air react slowly with oil/fat molecules. Blocking oxygen or slowing oxidation stops the food from turning rancid.',
    dailyExample:
      'Why are chip bags puffed up? Factories flush chip packets with unreactive Nitrogen gas (N₂) instead of air so the oil in chips cannot oxidise!',
    keyFormula: '\\text{Fats / Oils} + \\text{O}_2 \\longrightarrow \\text{Oxidised Rancid Food}',
    pointsToRemember: [
      'Rancidity = oxidation of fats and oils causing bad smell and taste.',
      'Prevention 1: Flush packets with inert Nitrogen gas (N₂).',
      'Prevention 2: Store food in airtight containers or refrigerators.',
      'Prevention 3: Add substances that prevent oxidation (antioxidants).',
    ],
  },
};
