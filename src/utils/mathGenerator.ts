import { Question, GradeLevel, MathCategory } from '../types';

// Helper to shuffle array
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Helper to generate a unique set of options including correct one
function parseOptions(correct: number | string, distractors: (number | string)[]): string[] {
  const answers = new Set<string>();
  answers.add(String(correct));
  
  // Clean distractors and add them
  distractors.forEach(d => {
    if (d !== undefined && d !== null) {
      answers.add(String(d));
    }
  });

  // If there are less than 4 options, generate random close neighbors
  let attempts = 0;
  while (answers.size < 4 && attempts < 20) {
    attempts++;
    if (typeof correct === 'number') {
      const offset = Math.floor(Math.random() * 9) - 4; // -4 to +4
      if (offset !== 0) {
        const neighbor = correct + offset;
        if (neighbor >= 0 || correct < 0) {
          answers.add(String(neighbor));
        }
      }
    } else {
      answers.add(`Alternative ${answers.size + 1}`);
    }
  }

  return shuffleArray(Array.from(answers)).slice(0, 4);
}

export function generateQuestion(grade: GradeLevel, category: MathCategory): Question {
  const id = `${grade}-${category}-${Math.random().toString(36).substr(2, 9)}`;
  let mathStr = '';
  let displayStr = '';
  let correct = '';
  let options: string[] = [];
  let explanation = '';
  let points = 20;

  switch (grade) {
    case 'k-1': {
      points = 15;
      if (category === 'Arithmetic') {
        const op = Math.random() > 0.5 ? '+' : '-';
        if (op === '+') {
          const a = Math.floor(Math.random() * 9) + 1; // 1-9
          const b = Math.floor(Math.random() * 9) + 1; // 1-9
          mathStr = `${a} + ${b} = ?`;
          displayStr = `🍎 ${'🔴'.repeat(a)}   +   🍎 ${'🟡'.repeat(b)}\nHow many apples do you have altogether?`;
          correct = String(a + b);
          options = parseOptions(a + b, [a + b + 1, a + b - 1, a + b + 2]);
          explanation = `We count the first group of apples (${a}) and visual markers, then continue counting the second group (${b}). This gives us ${a} + ${b} = ${correct} in total!`;
        } else {
          const a = Math.floor(Math.random() * 8) + 5; // 5-12
          const b = Math.floor(Math.random() * (a - 1)) + 1; // 1 to a-1
          mathStr = `${a} - ${b} = ?`;
          displayStr = `🎈 There are ${a} balloons. ${b} of them pop! 💥\nHow many balloons are left?`;
          correct = String(a - b);
          options = parseOptions(a - b, [a - b + 1, a - b - 1, a]);
          explanation = `Starting with ${a} balloons and taking away ${b} leaves us with ${a} - ${b} = ${correct} balloons.`;
        }
      } else if (category === 'Fractions') {
        const parts = Math.random() > 0.5 ? 2 : 4;
        if (parts === 2) {
          mathStr = '1 of 2 equal parts';
          displayStr = 'If you share a delicious chocolate bar equally with one friend, what is each equal piece called?';
          correct = 'One half (1/2)';
          options = shuffleArray(['One half (1/2)', 'One third (1/3)', 'One fourth (1/4)', 'One whole']);
          explanation = 'Sharing a whole item equally between 2 people splits it into halves. Each person gets one half (1/2).';
        } else {
          mathStr = '1 of 4 equal parts';
          displayStr = 'A pizza is cut into 4 identical, equal slices. What is each single slice called?';
          correct = 'One fourth (1/4)';
          options = shuffleArray(['One half (1/2)', 'One third (1/3)', 'One fourth (1/4)', 'Three fourths']);
          explanation = 'When something is split into 4 equal pieces, each piece is called one fourth or a quarter (1/4).';
        }
      } else if (category === 'Geometry') {
        const isTriangle = Math.random() > 0.5;
        if (isTriangle) {
          mathStr = 'Triangle corners';
          displayStr = 'Count the corners! 🔺\nHow many vertices (corners) does a triangle have?';
          correct = '3';
          options = ['2', '3', '4', '5'];
          explanation = 'A triangle is a shape made of three straight lines. It always has exactly 3 sides and 3 corners.';
        } else {
          mathStr = 'Square sides';
          displayStr = 'Count the straight sides! 🟦\nHow many equal sides does a square have?';
          correct = '4';
          options = ['3', '4', '5', '6'];
          explanation = 'A square has 4 straight, equal-length sides connected by 4 right-angle corners.';
        }
      } else if (category === 'Algebra') {
        // Missing value problems
        const target = Math.floor(Math.random() * 6) + 4; // 4-9
        const given = Math.floor(Math.random() * (target - 1)) + 1; // 1 to target-1
        const missing = target - given;
        mathStr = `${given} + 🌟 = ${target}`;
        displayStr = `Solve the puzzle:\n${given} + 🌟 = ${target}\nWhat number does the star 🌟 hide?`;
        correct = String(missing);
        options = parseOptions(missing, [missing + 1, missing - 1, target]);
        explanation = `To find 🌟, ask: "What do we add to ${given} to make ${target}?" We can count up from ${given} to ${target}, which takes ${missing} steps. So 🌟 is ${missing}!`;
      } else {
        // Word problems
        const sally = Math.floor(Math.random() * 5) + 3; // 3-7
        const sam = Math.floor(Math.random() * 4) + 2; // 2-5
        mathStr = `Word Problem: Sally & Sam`;
        displayStr = `Sally has ${sally} green stickers. Sam gives her ${sam} blue stickers.\nHow many stickers does Sally have in all?`;
        correct = String(sally + sam);
        options = parseOptions(sally + sam, [sally + sam + 1, sally + sam - 1, sally]);
        explanation = `We join the two groups of stickers together: ${sally} stickers plus ${sam} more stickers is ${sally} + ${sam} = ${correct} stickers.`;
      }
      break;
    }

    case '2-3': {
      points = 20;
      if (category === 'Arithmetic') {
        const isMult = Math.random() > 0.5;
        if (isMult) {
          const a = Math.floor(Math.random() * 6) + 4; // 4-9
          const b = Math.floor(Math.random() * 7) + 3; // 3-9
          mathStr = `${a} × ${b} = ?`;
          displayStr = `Solve the multiplication problem:\n${a} × ${b}`;
          correct = String(a * b);
          options = parseOptions(a * b, [a * b + b, a * b - a, a * (b - 1) + 2]);
          explanation = `${a} times ${b} means adding ${a} lots of ${b} (or ${b} lots of ${a}). ${a} × ${b} = ${correct}.`;
        } else {
          const a = Math.floor(Math.random() * 41) + 40; // 40-80
          const b = Math.floor(Math.random() * 21) + 15; // 15-35
          mathStr = `${a} - ${b} = ?`;
          displayStr = `Subtract with column math or mental strategy:\n${a} - ${b}`;
          correct = String(a - b);
          options = parseOptions(a - b, [a - b + 10, a - b - 10, a - b + 2]);
          explanation = `Subtracting ${b} units from ${a} yields ${correct}. Break it down: ${a} - ${b} = (${a} - ${Math.floor(b/10)*10}) - ${b % 10} = ${correct}!`;
        }
      } else if (category === 'Fractions') {
        const denom = Math.random() > 0.5 ? 4 : 8;
        const num = Math.floor(Math.random() * (denom - 1)) + 1;
        mathStr = `Fraction Representation`;
        displayStr = `Leo baked a pie and cut it into ${denom} equal slices. His family ate ${num} pieces. What fraction of the pie did they eat?`;
        correct = `${num}/${denom}`;
        const bad1 = `${denom - num}/${denom}`;
        const bad2 = `1/${denom}`;
        const bad3 = `${num}/10`;
        options = shuffleArray([correct, bad1, bad2, bad3]);
        explanation = `Since the whole is cut into ${denom} equal parts (the denominator) and they ate ${num} parts (the numerator), they ate ${num}/${denom} of the pie.`;
      } else if (category === 'Geometry') {
        const shapes = [
          { name: 'Pentagon', sides: 5 },
          { name: 'Hexagon', sides: 6 },
          { name: 'Octagon', sides: 8 }
        ];
        const chosen = shapes[Math.floor(Math.random() * shapes.length)];
        mathStr = `${chosen.name} sides`;
        displayStr = `What is the name of a polygon shape that has exactly ${chosen.sides} straight sides?`;
        correct = chosen.name;
        options = shuffleArray([chosen.name, 'Pentagon', 'Hexagon', 'Octagon', 'Heptagon'].slice(0, 4));
        explanation = `A polygon's name relates to its sides: Penta = 5 sides, Hexa = 6 sides, Octa = 8 sides. Therefore, the shape is a ${chosen.name}.`;
      } else if (category === 'Algebra') {
        const x = Math.floor(Math.random() * 8) + 3; // 3-10
        const factor = Math.floor(Math.random() * 4) + 3; // 3-6
        const rhs = factor * x;
        mathStr = `${factor} × x = ${rhs}`;
        displayStr = `Find the value of x that makes this math equation true:\n${factor} × x = ${rhs}`;
        correct = String(x);
        options = parseOptions(x, [x + 1, x - 1, rhs / (factor + 1)]);
        explanation = `To isolate x, we can do the opposite action of multiplication: divide both sides by ${factor}. x = ${rhs} ÷ ${factor} = ${correct}.`;
      } else {
        const levels = Math.floor(Math.random() * 4) + 3; // 3-6 boxes
        const boxes = Math.floor(Math.random() * 5) + 6; // 6-10 items each
        mathStr = `Boxes Problem`;
        displayStr = `A toy store receives a shipment of ${levels} crates. Each crate holds ${boxes} action figures.\nIn total, how many action figures did the store receive?`;
        correct = String(levels * boxes);
        options = parseOptions(levels * boxes, [levels * boxes + levels, levels * boxes - boxes, (levels - 1) * boxes]);
        explanation = `Multiply the number of crates by the number of objects per crate: ${levels} × ${boxes} = ${correct} action figures.`;
      }
      break;
    }

    case '4-5': {
      points = 25;
      if (category === 'Arithmetic') {
        const op = Math.random() > 0.5 ? 'longMult' : 'longDiv';
        if (op === 'longMult') {
          const a = Math.floor(Math.random() * 15) + 12; // 12-26
          const b = Math.floor(Math.random() * 9) + 11; // 11-19
          mathStr = `${a} × ${b} = ?`;
          displayStr = `Calculate this double-digit multiplication:\n${a} × ${b}`;
          correct = String(a * b);
          options = parseOptions(a * b, [a * b + 10, a * b - 10, (a + 1) * b]);
          explanation = `Multiplying ${a} × ${b}: We can do ${a} × 10 = ${a*10} and then ${a} × ${b-10} = ${a*(b-10)}, then add them together: ${a*10} + ${a*(b-10)} = ${correct}.`;
        } else {
          const quotient = Math.floor(Math.random() * 12) + 9; // 9-20
          const divisor = Math.floor(Math.random() * 5) + 6; // 6-10
          const dividend = quotient * divisor + 3; // remainder of 3
          mathStr = `${dividend} ÷ ${divisor} = ?`;
          displayStr = `Perform division and look for the quotient and remainder:\nDivide ${dividend} by ${divisor}`;
          correct = `${quotient} R 3`;
          options = shuffleArray([
            `${quotient} R 3`,
            `${quotient + 1} R 1`,
            `${quotient} R 1`,
            `${quotient - 1} R 3`
          ]);
          explanation = `${dividend} divided by ${divisor} is ${quotient} with a remainder of 3 because ${divisor} × ${quotient} = ${divisor * quotient}, and ${dividend} - ${divisor * quotient} = 3.`;
        }
      } else if (category === 'Fractions') {
        const mixedWhole = Math.floor(Math.random() * 3) + 2; // 2-4
        const denom = Math.random() > 0.5 ? 3 : 5;
        const num = Math.floor(Math.random() * (denom - 1)) + 1; // 1 to denom-1
        mathStr = `${mixedWhole} ${num}/${denom} to Improper`;
        displayStr = `Convert this mixed number into an improper fraction (where numerator is larger than denominator):\n${mixedWhole} \u200B${num}/${denom}`;
        const improperNumerator = mixedWhole * denom + num;
        correct = `${improperNumerator}/${denom}`;
        options = shuffleArray([
          correct,
          `${mixedWhole * denom}/${denom}`,
          `${mixedWhole + num}/${denom}`,
          `${improperNumerator + 2}/${denom}`
        ]);
        explanation = `To convert a mixed number, multiply the whole number by the denominator (${mixedWhole} × ${denom} = ${mixedWhole * denom}), then add the numerator (${mixedWhole * denom} + ${num} = ${improperNumerator}). Keep the same denominator to get ${correct}.`;
      } else if (category === 'Geometry') {
        const length = Math.floor(Math.random() * 6) + 8; // 8-13
        const width = Math.floor(Math.random() * 5) + 3; // 3-7
        mathStr = `Area and Perimeter`;
        displayStr = `A rectangular school garden is ${length} meters long and ${width} meters wide. What is the AREA of this garden?`;
        correct = `${length * width} m²`;
        options = shuffleArray([
          `${length * width} m²`,
          `${2 * (length + width)} m²`,
          `${length * width + 5} m²`,
          `${(length - 1) * width} m²`
        ]);
        explanation = `To find the area of a rectangle, multiply its length by its width: Area = Length × Width = ${length} × ${width} = ${length * width} m².`;
      } else if (category === 'Algebra') {
        const x = Math.floor(Math.random() * 10) + 2; // 2-11
        const a = Math.floor(Math.random() * 4) + 2; // 2-5 multiplier
        const b = Math.floor(Math.random() * 9) + 4; // 4-12 constant
        const rhs = a * x + b;
        mathStr = `${a}z + ${b} = ${rhs}`;
        displayStr = `Solve for the variable 'z' in this multi-step equation:\n${a}z + ${b} = ${rhs}`;
        correct = String(x);
        options = parseOptions(x, [x + 1, x - 1, x + 2]);
        explanation = `First subtract ${b} from both sides of the equation: ${a}z = ${rhs} - ${b} = ${rhs - b}. Then divide by ${a} to get z = ${rhs - b} ÷ ${a} = ${correct}.`;
      } else {
        const normalCost = Math.floor(Math.random() * 20) + 30; // $30 - $49
        const saleCost = normalCost - 12;
        const count = Math.floor(Math.random() * 3) + 3; // 3-5 hoodies
        mathStr = `Word Problem: Hoodie Sale`;
        displayStr = `Hoodies are on sale! Normally they cost $${normalCost} each, but they are currently discounted to $${saleCost} each.\nHow much money do you SAVE if you buy ${count} hoodies at the sale price?`;
        correct = `$${12 * count}`;
        options = shuffleArray([
          `$${12 * count}`,
          `$${saleCost * count}`,
          `$${normalCost * count}`,
          `$${10 * count}`
        ]);
        explanation = `For each hoodie, you save ${normalCost} - ${saleCost} = $12. If you buy ${count} hoodies, your total savings are 12 × ${count} = $${12 * count}.`;
      }
      break;
    }

    case '6-8': {
      points = 30;
      if (category === 'Arithmetic') {
        const op = Math.random() > 0.5 ? 'integers' : 'exponents';
        if (op === 'integers') {
          const a = -1 * (Math.floor(Math.random() * 10) + 12); // -12 to -21
          const b = Math.floor(Math.random() * 15) + 5; // 5 to 19 inclusive
          mathStr = `${a} - (-${b}) = ?`;
          displayStr = `Simplify this negative integer expression carefully:\n${a} - (-${b})`;
          const val = a + b;
          correct = String(val);
          options = parseOptions(val, [a - b, -(a + b), val + 5]);
          explanation = `Remember that subtracting a negative number is equivalent to adding its positive counterpart! Therefore, ${a} - (-${b}) = ${a} + ${b} = ${correct}.`;
        } else {
          const base = Math.floor(Math.random() * 3) + 3; // 3-5
          const exponent = Math.floor(Math.random() * 2) + 3; // 3-4
          const ans = Math.pow(base, exponent);
          mathStr = `${base}^${exponent} = ?`;
          displayStr = `Solve the exponential expression:\n${base} raised to the power of ${exponent} (${base}<sup>${exponent}</sup>)`;
          correct = String(ans);
          options = parseOptions(ans, [base * exponent, ans + 10, ans - base]);
          explanation = `An exponent tells you how many times to multiply the base by itself: ${base}<sup>${exponent}</sup> = ${Array(exponent).fill(base).join(' × ')} = ${correct}.`;
        }
      } else if (category === 'Fractions') {
        const percent = Math.random() > 0.5 ? 15 : 25;
        const total = percent === 15 ? 120 : 160;
        mathStr = `${percent}% of ${total}`;
        displayStr = `Find the percentage of the whole number:\nWhat is ${percent}% of ${total}?`;
        const val = (percent / 100) * total;
        correct = String(val);
        options = parseOptions(val, [val + 5, val - 4, (percent * total) / 10]);
        explanation = `${percent}% means ${percent} per 100, which is ${percent/100}. To find ${percent}% of ${total}, multiply (${percent/100}) × ${total} = ${correct}.`;
      } else if (category === 'Geometry') {
        const radius = Math.floor(Math.random() * 5) + 4; // 4-8 radius
        mathStr = `Circle Area`;
        displayStr = `Using \u03C0 \u2248 3.14, calculate the area of a circular target with a radius of ${radius} meters. Rounded to the nearest hundredth.`;
        const area = 3.14 * radius * radius;
        correct = `${area.toFixed(2)} m²`;
        options = shuffleArray([
          `${area.toFixed(2)} m²`,
          ` ${(2 * 3.14 * radius).toFixed(2)} m²`,
          `${(3.14 * radius).toFixed(2)} m²`,
          `${(3.14 * radius * radius + 10).toFixed(2)} m²`
        ]);
        explanation = `The area of a circle is calculated using the formula: Area = \u03C0 × r\u00B2. Here, r = ${radius}, so Area = 3.14 × ${radius}\u00B2 = 3.14 × ${radius * radius} = ${correct}.`;
      } else if (category === 'Algebra') {
        const x = Math.floor(Math.random() * 9) + 4; // 4-12
        const multiplier = Math.floor(Math.random() * 3) + 3; // 3-5
        const c = Math.floor(Math.random() * 8) + 3; // 3-10
        const rhs = multiplier * (x - c);
        mathStr = `${multiplier}(x - ${c}) = ${rhs}`;
        displayStr = `Solve for individual x in the equation:\n${multiplier}(x - ${c}) = ${rhs}`;
        correct = String(x);
        options = parseOptions(x, [x + 2, x - 2, x + c]);
        explanation = `First, divide both sides by the external multiplier ${multiplier}: x - ${c} = ${rhs} ÷ ${multiplier} = ${rhs / multiplier}. Now add ${c} to both sides: x = ${rhs / multiplier} + ${c} = ${correct}.`;
      } else {
        const normalPrice = Math.floor(Math.random() * 41) + 80; // $80 to $120
        const discountRate = 20;
        mathStr = `Discount Problem`;
        displayStr = `A premium skateboard normally costs $${normalPrice}. The shop offers a 20% clearance discount.\nWhat is the discounted sale price of the skateboard before tax?`;
        const savings = (discountRate / 100) * normalPrice;
        const salePrice = normalPrice - savings;
        correct = `$${salePrice.toFixed(2)}`;
        options = shuffleArray([
          `$${salePrice.toFixed(2)}`,
          `$${savings.toFixed(2)}`,
          `$${(normalPrice - 10).toFixed(2)}`,
          `$${(normalPrice * 0.9).toFixed(2)}`
        ]);
        explanation = `A 20% discount means saving 20/100 × $${normalPrice} = $${savings.toFixed(2)}. The sale price is the original price minus savings: $${normalPrice} - $${savings.toFixed(2)} = $${salePrice.toFixed(2)}.`;
      }
      break;
    }

    case '9-12': {
      points = 40;
      if (category === 'Arithmetic') {
        const isLog = Math.random() > 0.5;
        if (isLog) {
          const bases = [2, 3, 5];
          const base = bases[Math.floor(Math.random() * bases.length)];
          const power = Math.floor(Math.random() * 2) + 3; // 3 or 4
          const num = Math.pow(base, power);
          mathStr = `log_${base}(${num}) = ?`;
          displayStr = `Evaluate the logarithm base ${base}:\nlog<sub>${base}</sub>(${num})`;
          correct = String(power);
          options = parseOptions(power, [power + 1, power - 1, base]);
          explanation = `The logarithm log<sub>b</sub>(x) asks: "To what power must we raise base b to get x?" Since ${base}<sup>${power}</sup> = ${num}, log<sub>${base}</sub>(${num}) = ${correct}.`;
        } else {
          // Quadratic formula discriminant or simple factor
          const quadratic = `x² - 5x + 6 = 0`;
          mathStr = `Solve ${quadratic}`;
          displayStr = `Find the solution set (roots) for the algebraic quadratic equation:\nx² - 5x + 6 = 0`;
          correct = `x = 2 and x = 3`;
          options = shuffleArray([
            `x = 2 and x = 3`,
            `x = -2 and x = -3`,
            `x = 1 and x = 6`,
            `x = -1 and x = -6`
          ]);
          explanation = `We can factor the quadratic equation into: (x - 2)(x - 3) = 0. Setting components to 0 gives x - 2 = 0 (so x = 2) or x - 3 = 0 (so x = 3).`;
        }
      } else if (category === 'Fractions') {
        const a = Math.floor(Math.random() * 4) + 2; // 2-5
        const b = Math.floor(Math.random() * 3) + 1; // 1-3
        mathStr = `Properties of Exponents`;
        displayStr = `Simplify this algebraic fractional exponent expression:\n(y<sup>${a*2}</sup> / y<sup>${b}</sup>)<sup>1/2</sup>`;
        const simplifiedPower = (a * 2 - b) / 2;
        correct = `y<sup>${simplifiedPower}</sup>`;
        options = shuffleArray([
          `y<sup>${simplifiedPower}</sup>`,
          `y<sup>${a*2 - b}</sup>`,
          `y<sup>${(a*2) / b}</sup>`,
          `y<sup>${a}</sup>`
        ]);
        explanation = `Inside the parentheses, division of exponents with matching bases means subtraction: y<sup>${a*2} - ${b}</sup> = y<sup>${a*2 - b}</sup>. Applying the outer power of 1/2 multiplies powers: (y<sup>${a*2 - b}</sup>)<sup>1/2</sup> = y<sup>(${a*2-b})/2</sup>.`;
      } else if (category === 'Geometry') {
        const sides = [
          { a: 3, b: 4, c: 5 },
          { a: 5, b: 12, c: 13 },
          { a: 8, b: 15, c: 17 }
        ];
        const chosen = sides[Math.floor(Math.random() * sides.length)];
        mathStr = `Pythagorean Theorem`;
        displayStr = `In a right-angled triangle, the lengths of the two perpendicular legs are ${chosen.a} cm and ${chosen.b} cm. What is the length of the diagonal hypotenuse hypotenuse?`;
        correct = `${chosen.c} cm`;
        options = parseOptions(chosen.c, [chosen.a + chosen.b, chosen.c + 2, chosen.c - 1]);
        explanation = `Using the Pythagorean Theorem (a² + b² = c²): ${chosen.a}² + ${chosen.b}² = c² -> ${chosen.a * chosen.a} + ${chosen.b * chosen.b} = ${chosen.a * chosen.a + chosen.b * chosen.b}. The square root of ${chosen.a * chosen.a + chosen.b * chosen.b} is ${chosen.c} cm.`;
      } else if (category === 'Algebra') {
        // System of equations
        const x = Math.floor(Math.random() * 5) + 3; // 3-7
        const y = Math.floor(Math.random() * 4) + 1; // 1-4
        const sum = x + y;
        const diff = x - y;
        mathStr = `System: x+y=${sum}, x-y=${diff}`;
        displayStr = `Solve the following simultaneous system of linear equations:\nx + y = ${sum}\nx - y = ${diff}\nWhat are the values of x and y?`;
        correct = `x = ${x}, y = ${y}`;
        options = shuffleArray([
          `x = ${x}, y = ${y}`,
          `x = ${y}, y = ${x}`,
          `x = ${x + 1}, y = ${y - 1}`,
          `x = ${sum}, y = ${diff}`
        ]);
        explanation = `Add the two equations together: (x + y) + (x - y) = ${sum} + ${diff} -> 2x = ${sum + diff} -> x = ${(sum + diff) / 2} = ${x}. Substitute x = ${x} back into the first equation: ${x} + y = ${sum} -> y = ${sum - x} = ${y}.`;
      } else {
        const principal = 1000;
        const rate = 10;
        mathStr = `Compound Interest`;
        displayStr = `An investment of $${principal} is placed in a savings account that earns ${rate}% interest compounded annually.\nWhat is the total value of the account after exactly 2 years?`;
        const year1 = principal * 1.1;
        const year2 = year1 * 1.1;
        correct = `$${year2.toFixed(2)}`;
        options = shuffleArray([
          `$${year2.toFixed(2)}`,
          `$${(principal + principal * 0.2).toFixed(2)}`,
          `$${year1.toFixed(2)}`,
          `$${(year2 + 50).toFixed(2)}`
        ]);
        explanation = `For compound interest, we multiply by (1 + r) each year. Year 1: $${principal} × 1.10 = $${year1.toFixed(2)}. Year 2: $${year1.toFixed(2)} × 1.10 = $${year2.toFixed(2)}.`;
      }
      break;
    }
  }

  return {
    id,
    equation: mathStr,
    expression: displayStr,
    category,
    options,
    correctAnswer: correct,
    explanation,
    points
  };
}
