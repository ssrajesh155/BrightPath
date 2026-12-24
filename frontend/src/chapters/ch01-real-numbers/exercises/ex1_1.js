export const EXERCISE_1_1 = {
  code: '1.1',
  slug: 'exercise-1-1',
  title: "Euclid's Division Algorithm",
  subtitle: 'Find HCF by repeated division and prove remainder patterns.',
  accent: '#6366F1',
  items: [
    {
      code: '1.1-q1-i',
      label: 'Q1 (i)',
      parentQuestion: 'Q1. Use Euclid’s division algorithm to find the HCF of:',
      questionText: 'Find the HCF of 135 and 225 using Euclid’s division algorithm.',
      questionLatex: '\\text{HCF}(135,\\, 225)',
      simpleMeaning: 'Find the biggest number that divides both 135 and 225 completely with zero remainder.',
      requiredConcept: "Euclid's Division Lemma: a = bq + r where 0 ≤ r < b. Repeat until remainder r = 0.",
      visualType: 'euclid-blocks',
      visualConfig: {
        rounds: [
          { dividend: 225, divisor: 135, quotient: 1, remainder: 90 },
          { dividend: 135, divisor: 90, quotient: 1, remainder: 45 },
          { dividend: 90, divisor: 45, quotient: 2, remainder: 0 },
        ],
      },
      steps: [
        {
          title: 'Compare the two numbers',
          formulaLatex: '225 > 135',
          explanation: 'Start by putting the bigger number (225) as the dividend and the smaller number (135) as the divisor.',
        },
        {
          title: 'Step 1 of division',
          formulaLatex: '225 = 135 \\times 1 + 90',
          explanation: '135 fits into 225 only 1 time, leaving a remainder of 90. Since 90 ≠ 0, keep going!',
        },
        {
          title: 'Step 2 of division',
          formulaLatex: '135 = 90 \\times 1 + 45',
          explanation: 'Now 135 becomes the dividend and remainder 90 becomes the divisor. Leftover is 45 ≠ 0.',
        },
        {
          title: 'Step 3 — remainder becomes zero!',
          formulaLatex: '90 = 45 \\times 2 + 0',
          explanation: '45 fits into 90 exactly 2 times with remainder 0. Stop here! The divisor of this step (45) is the HCF.',
        },
      ],
      finalAnswer: 'HCF(135, 225) = 45',
      finalAnswerLatex: '\\text{HCF}(135,\\, 225) = 45',
      practice: {
        prompt: 'What is the HCF of 135 and 225?',
        placeholder: 'Enter a number (e.g. 45)',
        acceptedAnswers: ['45'],
        hint: 'Check the remainder after 225 = 135×1 + 90, then divide 135 by 90.',
      },
    },
    {
      code: '1.1-q1-ii',
      label: 'Q1 (ii)',
      parentQuestion: 'Q1. Use Euclid’s division algorithm to find the HCF of:',
      questionText: 'Find the HCF of 196 and 38220 using Euclid’s division algorithm.',
      questionLatex: '\\text{HCF}(196,\\, 38220)',
      simpleMeaning: 'Find the largest number that divides both 196 and 38220 with no leftover.',
      requiredConcept: "Euclid's Division Algorithm: divide bigger number by smaller number until r = 0.",
      visualType: 'euclid-blocks',
      visualConfig: {
        isLongDivision: true,
        rounds: [
          { dividend: 38220, divisor: 196, quotient: 195, remainder: 0 },
        ],
        slices: [
          { label: '382 ÷ 196', calc: '196 × 1 = 196, rem = 186' },
          { label: '1862 ÷ 196', calc: '196 × 9 = 1764, rem = 98' },
          { label: '980 ÷ 196', calc: '196 × 5 = 980, rem = 0' },
        ],
      },
      steps: [
        {
          title: 'Choose dividend and divisor',
          formulaLatex: '38220 > 196',
          explanation: '38220 is bigger, so we divide 38220 by 196.',
        },
        {
          title: 'First digits slice (382)',
          formulaLatex: '382 = 196 \\times 1 + 186',
          explanation: 'Take the first 3 digits (382). 196 fits 1 time; remainder is 186. Bring down 2 to get 1862.',
        },
        {
          title: 'Second digits slice (1862)',
          formulaLatex: '1862 = 196 \\times 9 + 98',
          explanation: '196 × 9 = 1764. Subtracting gives 98. Bring down the last 0 to get 980.',
        },
        {
          title: 'Final slice — exact zero remainder!',
          formulaLatex: '38220 = 196 \\times 195 + 0',
          explanation: '196 × 5 = 980 gives remainder 0 in the very first Euclid step! So HCF is 196.',
        },
      ],
      finalAnswer: 'HCF(196, 38220) = 196',
      finalAnswerLatex: '\\text{HCF}(196,\\, 38220) = 196',
      practice: {
        prompt: 'What is the HCF of 196 and 38220?',
        placeholder: 'Enter a number',
        acceptedAnswers: ['196'],
        hint: 'Try multiplying 196 × 195!',
      },
    },
    {
      code: '1.1-q1-iii',
      label: 'Q1 (iii)',
      parentQuestion: 'Q1. Use Euclid’s division algorithm to find the HCF of:',
      questionText: 'Find the HCF of 867 and 255 using Euclid’s division algorithm.',
      questionLatex: '\\text{HCF}(867,\\, 255)',
      simpleMeaning: 'Find the greatest common divisor of 867 and 255 using repeated division.',
      requiredConcept: "Euclid's Division Algorithm: a = bq + r until remainder is 0.",
      visualType: 'euclid-blocks',
      visualConfig: {
        rounds: [
          { dividend: 867, divisor: 255, quotient: 3, remainder: 102 },
          { dividend: 255, divisor: 102, quotient: 2, remainder: 51 },
          { dividend: 102, divisor: 51, quotient: 2, remainder: 0 },
        ],
      },
      steps: [
        {
          title: 'Compare both numbers',
          formulaLatex: '867 > 255',
          explanation: 'Start by dividing the bigger number 867 by 255.',
        },
        {
          title: 'Round 1 division',
          formulaLatex: '867 = 255 \\times 3 + 102',
          explanation: '255 × 3 = 765, leaving remainder 867 − 765 = 102.',
        },
        {
          title: 'Round 2 division',
          formulaLatex: '255 = 102 \\times 2 + 51',
          explanation: 'Divide 255 by remainder 102. 102 × 2 = 204, leaving 51.',
        },
        {
          title: 'Round 3 — remainder is 0!',
          formulaLatex: '102 = 51 \\times 2 + 0',
          explanation: '51 divides 102 cleanly twice. Remainder = 0, so the HCF is 51.',
        },
      ],
      finalAnswer: 'HCF(867, 255) = 51',
      finalAnswerLatex: '\\text{HCF}(867,\\, 255) = 51',
      practice: {
        prompt: 'What is the HCF of 867 and 255?',
        placeholder: 'Enter a number',
        acceptedAnswers: ['51'],
        hint: 'First remainder is 102. Next divide 255 by 102.',
      },
    },
    {
      code: '1.1-q2',
      label: 'Q2',
      questionText:
        'Show that any positive odd integer is of the form 6q + 1, or 6q + 3, or 6q + 5, where q is some integer.',
      questionLatex: '\\text{Odd integer} = 6q+1,\\; 6q+3,\\; \\text{or } 6q+5',
      simpleMeaning: 'When you divide any positive odd number by 6, prove the remainder can ONLY be 1, 3, or 5.',
      requiredConcept: "Euclid's Division Lemma with divisor b = 6: remainders r can only be 0, 1, 2, 3, 4, or 5.",
      visualType: 'modulo-wheel',
      visualConfig: { divisor: 6, oddOnly: true },
      steps: [
        {
          title: 'Set divisor b = 6',
          formulaLatex: 'a = 6q + r,\\quad 0 \\le r < 6',
          explanation: 'Let a be any positive integer and pick b = 6. The possible remainders r are 0, 1, 2, 3, 4, or 5.',
        },
        {
          title: 'List all 6 possible forms',
          formulaLatex: '6q,\\; 6q+1,\\; 6q+2,\\; 6q+3,\\; 6q+4,\\; 6q+5',
          explanation: 'Every single positive integer falls into one of these 6 lanes on the modulo wheel.',
        },
        {
          title: 'Remove the even lanes (r = 0, 2, 4)',
          formulaLatex: '6q = 2(3q),\\quad 6q+2 = 2(3q+1),\\quad 6q+4 = 2(3q+2)',
          explanation: 'All three are divisible by 2, so they are EVEN numbers. An odd number cannot be in these lanes.',
        },
        {
          title: 'Only odd lanes remain!',
          formulaLatex: '6q+1,\\quad 6q+3,\\quad 6q+5',
          explanation: 'Each leaves remainder 1 when divided by 2, so every positive odd integer must be 6q+1, 6q+3, or 6q+5.',
        },
      ],
      finalAnswer: 'Proved: every positive odd integer has the form 6q + 1, 6q + 3, or 6q + 5.',
      finalAnswerLatex: 'a \\in \\{6q+1,\\; 6q+3,\\; 6q+5\\}',
      practice: {
        prompt: 'When dividing a positive odd number by 6, what is the largest possible remainder?',
        placeholder: 'Enter one digit',
        acceptedAnswers: ['5'],
        hint: 'Possible odd remainders smaller than 6 are 1, 3, and ...',
      },
    },
    {
      code: '1.1-q3',
      label: 'Q3',
      questionText:
        'An army contingent of 616 members is to march behind an army band of 32 members in a parade. The two groups are to march in the same number of columns. What is the maximum number of columns in which they can march?',
      questionLatex: '\\text{Max columns} = \\text{HCF}(616,\\, 32)',
      simpleMeaning: 'Find the biggest number of equal columns that fit BOTH 616 soldiers and 32 band members with nobody left out.',
      requiredConcept: "Maximum equal columns = HCF(616, 32), found by Euclid's Division Algorithm.",
      visualType: 'parade-grid',
      visualConfig: { army: 616, band: 32, columns: 8 },
      steps: [
        {
          title: 'Understand the goal',
          formulaLatex: '\\text{Columns} = \\text{HCF}(616,\\, 32)',
          explanation: 'Both groups need the exact same number of columns and zero leftover members — that means finding HCF(616, 32).',
        },
        {
          title: 'Round 1 of Euclid’s division',
          formulaLatex: '616 = 32 \\times 19 + 8',
          explanation: '32 × 19 = 608 soldiers fit cleanly into 32 columns, leaving 8 leftover soldiers.',
        },
        {
          title: 'Round 2 — remainder becomes 0!',
          formulaLatex: '32 = 8 \\times 4 + 0',
          explanation: 'Now divide 32 by remainder 8. It divides evenly (4 rows)! Remainder = 0, so HCF = 8.',
        },
        {
          title: 'Verify the parade grid',
          formulaLatex: '8 \\text{ columns: } 4 \\text{ band rows} + 77 \\text{ army rows}',
          explanation: '32 ÷ 8 = 4 neat rows for the band, and 616 ÷ 8 = 77 neat rows for the army contingent!',
        },
      ],
      finalAnswer: 'Maximum number of columns = 8',
      finalAnswerLatex: '\\text{Maximum columns} = 8',
      practice: {
        prompt: 'What is the maximum number of columns?',
        placeholder: 'Enter number of columns',
        acceptedAnswers: ['8'],
        hint: 'Compute HCF(616, 32): 616 = 32 × 19 + 8.',
      },
    },
    {
      code: '1.1-q4',
      label: 'Q4',
      questionText:
        'Use Euclid’s division lemma to show that the square of any positive integer is either of the form 3m or 3m + 1 for some integer m.',
      questionLatex: 'a^2 = 3m \\text{ or } 3m + 1',
      simpleMeaning: 'Square ANY positive whole number and divide by 3 — prove the remainder is always 0 or 1 (never 2).',
      requiredConcept: "Write a = 3q + r (r = 0, 1, 2), square each case, and pull out 3.",
      visualType: 'square-proof',
      visualConfig: { mode: 'square', divisor: 3 },
      steps: [
        {
          title: 'Write any integer with divisor 3',
          formulaLatex: 'a = 3q,\\quad 3q + 1,\\quad \\text{or } 3q + 2',
          explanation: 'By Euclid’s lemma with b = 3, remainders can only be 0, 1, or 2.',
        },
        {
          title: 'Case 1: a = 3q',
          formulaLatex: 'a^2 = (3q)^2 = 9q^2 = 3(3q^2) = 3m',
          explanation: 'Here m = 3q² is an integer. Zero leftover tiles!',
        },
        {
          title: 'Case 2: a = 3q + 1',
          formulaLatex: 'a^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1 = 3m + 1',
          explanation: 'Here m = 3q² + 2q. Exactly 1 leftover tile!',
        },
        {
          title: 'Case 3: a = 3q + 2',
          formulaLatex: 'a^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1 = 3m + 1',
          explanation: 'Split 4 into 3 + 1 so 3 goes inside the group! Again only 1 leftover tile — never 2.',
        },
      ],
      finalAnswer: 'Proved: the square of any positive integer is of the form 3m or 3m + 1.',
      finalAnswerLatex: 'a^2 \\in \\{3m,\\; 3m+1\\}',
      practice: {
        prompt: 'Can the square of a positive integer leave remainder 2 when divided by 3? (yes/no)',
        placeholder: 'yes or no',
        acceptedAnswers: ['no'],
        hint: 'Check Case 3: 4 = 3(1) + 1 leaves remainder 1, not 2.',
      },
    },
    {
      code: '1.1-q5',
      label: 'Q5',
      questionText:
        'Use Euclid’s division lemma to show that the cube of any positive integer is of the form 9m, 9m + 1 or 9m + 8.',
      questionLatex: 'a^3 = 9m,\\; 9m+1,\\; \\text{or } 9m+8',
      simpleMeaning: 'Cube ANY positive integer and divide by 9 — prove the remainder can ONLY be 0, 1, or 8.',
      requiredConcept: "Use b = 3 (smart shortcut since 3³ = 27 is divisible by 9!), so a = 3q, 3q+1, or 3q+2.",
      visualType: 'square-proof',
      visualConfig: { mode: 'cube', divisor: 9 },
      steps: [
        {
          title: 'Smart choice: pick divisor b = 3',
          formulaLatex: 'a = 3q,\\quad 3q + 1,\\quad \\text{or } 3q + 2',
          explanation: 'Instead of 9 cases, pick b = 3! Cubing 3q gives 27q³, which already contains 9 cleanly.',
        },
        {
          title: 'Case 1: a = 3q',
          formulaLatex: 'a^3 = (3q)^3 = 27q^3 = 9(3q^3) = 9m',
          explanation: 'With m = 3q³, remainder is 0.',
        },
        {
          title: 'Case 2: a = 3q + 1',
          formulaLatex: 'a^3 = 27q^3 + 27q^2 + 9q + 1 = 9(3q^3 + 3q^2 + q) + 1 = 9m + 1',
          explanation: 'Every term with q is a multiple of 9! Only +1 remains outside.',
        },
        {
          title: 'Case 3: a = 3q + 2',
          formulaLatex: 'a^3 = 27q^3 + 54q^2 + 36q + 8 = 9(3q^3 + 6q^2 + 4q) + 8 = 9m + 8',
          explanation: 'Again all q-terms group into 9m, leaving remainder 8. Proved!',
        },
      ],
      finalAnswer: 'Proved: the cube of any positive integer is of the form 9m, 9m + 1, or 9m + 8.',
      finalAnswerLatex: 'a^3 \\in \\{9m,\\; 9m+1,\\; 9m+8\\}',
      practice: {
        prompt: 'What remainder does 2³ = 8 leave when divided by 9?',
        placeholder: 'Enter a digit',
        acceptedAnswers: ['8'],
        hint: 'Since 8 < 9, the remainder is 8 itself.',
      },
    },
  ],
};
