/* ============================================================
   data.js  –  All passages, questions and answer keys
   Research: Effects of Inclusive Language on Reading Comprehension
   ============================================================ */

const APP_DATA = {

  /* ── READING PASSAGES ─────────────────────────────────────── */
  texts: [
    {
      id: 1,
      type: 'inclusive',
      topic: 'Equality in the Classroom',
      passage: `Every student has the right to choose <strong>their</strong> own path after finishing school. Some of them decide to pursue higher education, while others prefer to enter the workforce directly. Teachers and counselors encourage each student to reflect on <strong>their</strong> strengths and interests. A student who feels represented in the classroom is more likely to participate actively and develop confidence in <strong>their</strong> abilities.
<br><br>
Schools that use inclusive language create environments where everyone — regardless of gender, background, or ability — feels welcomed and valued. When a teacher addresses <strong>their</strong> students with respectful and neutral language, <strong>they</strong> contribute to a more equitable and supportive learning community.
<br><br>
Research suggests that students who identify with the characters or subjects in a text tend to engage more deeply with the content, improving both comprehension and retention.`,
      questions: [
        { id: 1,  type: 'mcq', dimension: 'literal',      text: 'According to the text, what do teachers and counselors encourage students to do?',                                              options: ['Choose a university immediately', 'Reflect on their strengths and interests', 'Avoid entering the workforce', 'Focus only on academic subjects'],                                                         answer: 1 },
        { id: 2,  type: 'mcq', dimension: 'literal',      text: 'What pronoun does the text use to refer to a student without specifying gender?',                                              options: ['He / his', 'She / her', 'They / their', 'It / its'],                                                                                                                                                  answer: 2 },
        { id: 3,  type: 'mcq', dimension: 'literal',      text: 'According to the text, inclusive schools create environments where everyone feels:',                                           options: ['Stressed and pressured', 'Confused about their future', 'Welcomed and valued', 'Obligated to attend university'],                                                                                      answer: 2 },
        { id: 4,  type: 'mcq', dimension: 'inferential',  text: 'What can be inferred about a student who does NOT feel represented in the classroom?',                                         options: ['They will always succeed academically', 'They may participate less and feel less confident', 'They prefer to work individually', 'They have more career options'],                                      answer: 1 },
        { id: 5,  type: 'mcq', dimension: 'inferential',  text: 'Why might the use of inclusive language improve reading comprehension according to the text?',                                  options: ['Because it makes texts longer', 'Because students identify more with the content', 'Because it uses more advanced vocabulary', 'Because it avoids grammar rules'],                                     answer: 1 },
        { id: 6,  type: 'mcq', dimension: 'inferential',  text: "The phrase 'equitable and supportive learning community' most likely means:",                                                  options: ['A community where only top students benefit', 'A fair environment where all students are supported', 'A school with expensive technology', 'A place where teachers make all decisions'],               answer: 1 },
        { id: 7,  type: 'tf',  dimension: 'literal',      text: 'The text states that only students with high grades can choose their own path after school.',                                  answer: false },
        { id: 8,  type: 'tf',  dimension: 'literal',      text: 'According to the text, teachers who use respectful language contribute to a more equitable community.',                        answer: true  },
        { id: 9,  type: 'tf',  dimension: 'inferential',  text: 'The text suggests that inclusive language has no effect on student engagement.',                                               answer: false },
        { id: 10, type: 'tf',  dimension: 'inferential',  text: 'Research mentioned in the text links student identification with a text to better comprehension and retention.',               answer: true  }
      ]
    },

    {
      id: 2,
      type: 'traditional',
      topic: 'Equality in the Classroom',
      passage: `Every student has the right to choose <strong>his</strong> own path after finishing school. Some of them decide to pursue higher education, while others prefer to enter the workforce directly. Teachers and counselors encourage each student to reflect on <strong>his</strong> strengths and interests. A student who feels represented in the classroom is more likely to participate actively and develop confidence in <strong>his</strong> abilities.
<br><br>
Schools that use clear and direct language create environments where everyone — regardless of gender, background, or ability — feels welcomed and valued. When a teacher addresses <strong>his</strong> students with respectful and consistent language, <strong>he</strong> contributes to a more equitable and supportive learning community.
<br><br>
Research suggests that students who identify with the characters or subjects in a text tend to engage more deeply with the content, improving both comprehension and retention.`,
      questions: [
        { id: 1,  type: 'mcq', dimension: 'literal',      text: 'According to this text, what do teachers and counselors encourage each student to do?',                                        options: ['Choose a career before graduating', 'Reflect on his strengths and interests', 'Only focus on science subjects', 'Avoid asking for guidance'],                                                         answer: 1 },
        { id: 2,  type: 'mcq', dimension: 'literal',      text: 'What pronoun is used in this text to refer to a teacher?',                                                                     options: ['They / their', 'She / her', 'He / his', 'It / its'],                                                                                                                                                  answer: 2 },
        { id: 3,  type: 'mcq', dimension: 'literal',      text: 'According to this text, what type of language do schools use to create welcoming environments?',                               options: ['Inclusive and gender-neutral language', 'Clear and direct language', 'Academic and formal language', 'Simple and repetitive language'],                                                               answer: 1 },
        { id: 4,  type: 'mcq', dimension: 'inferential',  text: 'A female student reading this text might feel that the language is:',                                                          options: ['Fully representative of her experience', 'Directed primarily at male students', 'Too complex to understand', 'Written in a foreign language'],                                                          answer: 1 },
        { id: 5,  type: 'mcq', dimension: 'inferential',  text: "What effect might the repeated use of 'he/his' have on a student who does not identify as male?",                             options: ['It makes the text easier to read', 'It may reduce their sense of inclusion', 'It improves grammar awareness', 'It has no effect whatsoever'],                                                         answer: 1 },
        { id: 6,  type: 'mcq', dimension: 'inferential',  text: 'Compared to the previous text, this text communicates a similar message but differs mainly in:',                               options: ['The topic it addresses', 'The pronouns used to refer to students and teachers', 'The conclusions about education', 'The number of ideas presented'],                                                  answer: 1 },
        { id: 7,  type: 'tf',  dimension: 'literal',      text: "In this text, the pronoun 'his' is used generically to refer to any student, regardless of gender.",                          answer: true  },
        { id: 8,  type: 'tf',  dimension: 'literal',      text: 'This text states that language in the classroom has no impact on student participation.',                                      answer: false },
        { id: 9,  type: 'tf',  dimension: 'inferential',  text: 'The main idea of this text is identical to the main idea of the inclusive version.',                                           answer: true  },
        { id: 10, type: 'tf',  dimension: 'inferential',  text: 'Both texts agree that students who identify with the content of a text tend to comprehend it better.',                         answer: true  }
      ]
    },

    {
      id: 3,
      type: 'inclusive',
      topic: 'Career Choices and Identity',
      passage: `Young people today face a wide range of career possibilities. Whether someone wants to become an engineer, a nurse, an artist, or an entrepreneur, <strong>they</strong> deserve equal encouragement and support from <strong>their</strong> teachers and family. Counselors play a key role in helping students discover <strong>their</strong> potential, regardless of who they are.
<br><br>
When career guidance materials use gender-neutral language, every student — regardless of <strong>their</strong> identity — can see themselves in the options presented. A student who reads about <em>'a doctor and <strong>their</strong> patients'</em> rather than <em>'a doctor and his patients'</em> is more likely to feel that the profession is open to <strong>them</strong>.
<br><br>
The language we use shapes not only how we think about ourselves, but also what we believe is possible.`,
      questions: [
        { id: 1,  type: 'mcq', dimension: 'literal',      text: 'According to the text, who plays a key role in helping students discover their potential?',                                     options: ['Parents and siblings', 'Counselors and teachers', 'Government officials', 'University professors'],                                                                                                    answer: 1 },
        { id: 2,  type: 'mcq', dimension: 'literal',      text: 'What example does the text use to illustrate inclusive language in career guidance?',                                          options: ["'A nurse and his patients'", "'A doctor and his patients'", "'A doctor and their patients'", "'A teacher and her students'"],                                                                         answer: 2 },
        { id: 3,  type: 'mcq', dimension: 'literal',      text: 'According to the text, what does the language we use shape?',                                                                  options: ["The school's budget and resources", 'How we think about ourselves and what we believe is possible', "The government's education policies", 'The difficulty of academic subjects'],                     answer: 1 },
        { id: 4,  type: 'mcq', dimension: 'inferential',  text: 'What does the text imply about career guidance materials that use gendered language?',                                         options: ['They are more accurate and professional', 'They may exclude some students from seeing themselves in certain careers', 'They are preferred by most teachers', "They have no effect on students' decisions"],  answer: 1 },
        { id: 5,  type: 'mcq', dimension: 'inferential',  text: "The phrase 'the language we use shapes what we believe is possible' suggests that:",                                           options: ['Language is only important for writers', 'Language influences our perception of opportunities', 'Students should learn more languages', 'Vocabulary tests improve career prospects'],                   answer: 1 },
        { id: 6,  type: 'mcq', dimension: 'inferential',  text: 'Which statement best summarizes the main argument of this text?',                                                              options: ['Career guidance should focus only on academic subjects', 'Inclusive language in career materials helps all students see themselves in various professions', 'Gender-neutral language is too complex for students', 'Students should choose careers based on tradition'],  answer: 1 },
        { id: 7,  type: 'tf',  dimension: 'literal',      text: 'The text argues that only certain students deserve encouragement in their career choices.',                                    answer: false },
        { id: 8,  type: 'tf',  dimension: 'literal',      text: 'The text states that a student is more likely to feel a profession is open to them when gender-neutral language is used.',    answer: true  },
        { id: 9,  type: 'tf',  dimension: 'inferential',  text: 'According to the text, inclusive language has no connection to how students perceive their opportunities.',                    answer: false },
        { id: 10, type: 'tf',  dimension: 'inferential',  text: 'The text mentions that language affects not only self-perception but also beliefs about what is achievable.',                  answer: true  }
      ]
    },

    {
      id: 4,
      type: 'traditional',
      topic: 'Career Choices and Identity',
      passage: `Young people today face a wide range of career possibilities. Whether a man wants to become an engineer or a woman wants to become a nurse, <strong>he or she</strong> deserves equal encouragement and support from <strong>his or her</strong> teachers and family. Counselors play a key role in helping each student discover <strong>his or her</strong> potential.
<br><br>
When career guidance materials use gender-specific language, students can see themselves reflected in the roles assigned to their gender. A student who reads about <em>'a doctor and <strong>his</strong> patients'</em> may associate the medical profession with male professionals.
<br><br>
The language <strong>he or she</strong> encounters in educational settings influences how <strong>he or she</strong> thinks about future roles and responsibilities.`,
      questions: [
        { id: 1,  type: 'mcq', dimension: 'literal',      text: 'According to this text, who plays a key role in helping students discover their potential?',                                   options: ['Parents and siblings', 'Counselors', 'Government officials', 'University professors'],                                                                                                                 answer: 1 },
        { id: 2,  type: 'mcq', dimension: 'literal',      text: 'What pronoun combination does this text use to refer to a student?',                                                           options: ['They / their', 'She / her only', 'He or she / his or her', 'It / its'],                                                                                                                               answer: 2 },
        { id: 3,  type: 'mcq', dimension: 'literal',      text: 'What example does this text use involving a medical professional?',                                                            options: ["'A nurse and their patients'", "'A doctor and his patients'", "'A doctor and her patients'", "'A teacher and their students'"],                                                                        answer: 1 },
        { id: 4,  type: 'mcq', dimension: 'inferential',  text: "What does the text imply a student might associate the medical profession with after reading 'a doctor and his patients'?",   options: ['Female professionals', 'Non-binary professionals', 'Male professionals', 'International professionals'],                                                                                                answer: 2 },
        { id: 5,  type: 'mcq', dimension: 'inferential',  text: 'Compared to the inclusive version of this topic, what is the main difference in language use?',                               options: ['This text avoids mentioning careers', 'This text uses gender-specific pronouns while the other uses gender-neutral ones', 'The other text focuses only on female students', 'This text uses more complex vocabulary'],  answer: 1 },
        { id: 6,  type: 'mcq', dimension: 'inferential',  text: 'What effect might the language used in this text have on a student who does not fit the traditional gender binary?',          options: ['It would make the text easier to understand', 'It might make them feel excluded from certain career options', 'It would motivate them to study harder', 'It has no effect on career perceptions'],         answer: 1 },
        { id: 7,  type: 'tf',  dimension: 'literal',      text: 'This text uses gender-neutral pronouns throughout to refer to all students.',                                                  answer: false },
        { id: 8,  type: 'tf',  dimension: 'literal',      text: 'According to this text, the language encountered in educational settings influences how students think about future roles.',   answer: true  },
        { id: 9,  type: 'tf',  dimension: 'inferential',  text: 'The main topic of this text is identical to the main topic of the inclusive version.',                                         answer: true  },
        { id: 10, type: 'tf',  dimension: 'inferential',  text: 'This text implies that associating professions with specific genders may limit how students perceive career opportunities.',   answer: true  }
      ]
    },

    {
      id: 5,
      type: 'inclusive',
      topic: 'Language and Belonging in Schools',
      passage: `The words we use in the classroom carry significant meaning. When teachers refer to <em>'all students'</em> and use pronouns like <strong>'they'</strong> to describe individuals, they signal that every person in the room is acknowledged and valued. A school that promotes inclusive communication fosters a sense of belonging for all learners — those who identify as male, female, non-binary, or any other identity.
<br><br>
Studies in educational linguistics suggest that students who feel seen through language demonstrate higher levels of engagement, better academic performance, and greater emotional well-being.
<br><br>
Language is not merely a tool for transmitting information; it is a powerful force that shapes identity, builds community, and either opens or closes doors of opportunity. When institutions commit to using language that includes everyone, they take a meaningful step toward genuine educational equity.`,
      questions: [
        { id: 1,  type: 'mcq', dimension: 'literal',      text: 'According to the text, what do schools that promote inclusive communication foster?',                                          options: ['Academic competition among students', 'A sense of belonging for all learners', 'A focus on standardized testing', 'Strict discipline policies'],                                                        answer: 1 },
        { id: 2,  type: 'mcq', dimension: 'literal',      text: 'What does the text say language is, beyond a tool for transmitting information?',                                              options: ['A set of grammar rules', 'A commercial product', 'A powerful force that shapes identity and builds community', 'A subject studied only in literature class'],                                           answer: 2 },
        { id: 3,  type: 'mcq', dimension: 'literal',      text: 'According to studies mentioned in the text, students who feel seen through language demonstrate:',                             options: ['Lower academic performance', 'Higher engagement, better performance, and greater well-being', 'Increased test anxiety', 'Less need for teacher support'],                                              answer: 1 },
        { id: 4,  type: 'mcq', dimension: 'inferential',  text: "The phrase 'language either opens or closes doors of opportunity' most likely means:",                                         options: ['Language determines school entrance requirements', "The way we speak can expand or limit people's perceived possibilities", 'Students must speak multiple languages to succeed', 'Grammar mistakes prevent career advancement'],  answer: 1 },
        { id: 5,  type: 'mcq', dimension: 'inferential',  text: 'What does the text imply about institutions that do not use inclusive language?',                                              options: ['They are more academically rigorous', 'They may fail to provide genuine educational equity', 'They produce better academic results', 'They follow international education standards'],                  answer: 1 },
        { id: 6,  type: 'mcq', dimension: 'inferential',  text: 'Based on all five texts, which conclusion is best supported?',                                                                 options: ['Traditional language is always clearer than inclusive language', 'Inclusive language positively influences student engagement and comprehension', 'Students prefer traditional texts for academic tasks', 'The type of pronoun used does not affect reading comprehension'],  answer: 1 },
        { id: 7,  type: 'tf',  dimension: 'literal',      text: 'The text states that inclusive language benefits only students who identify as non-binary.',                                   answer: false },
        { id: 8,  type: 'tf',  dimension: 'literal',      text: "According to the text, using 'they' to describe individuals signals that every person is acknowledged.",                      answer: true  },
        { id: 9,  type: 'tf',  dimension: 'inferential',  text: 'The text claims that language plays no role in shaping identity or building community.',                                       answer: false },
        { id: 10, type: 'tf',  dimension: 'inferential',  text: 'The text suggests that institutional commitment to inclusive language is a step toward educational equity.',                   answer: true  }
      ]
    }
  ],

  /* ── PART B: LIKERT QUESTIONNAIRE ───────────────────────────── */
  partB: {
    scale: [
      { value: 1, label: 'Strongly Disagree' },
      { value: 2, label: 'Disagree' },
      { value: 3, label: 'Neither Agree nor Disagree' },
      { value: 4, label: 'Agree' },
      { value: 5, label: 'Strongly Agree' }
    ],
    dimensions: [
      {
        id: 1,
        name: 'Perception of Inclusive Language in Educational Texts',
        code: 'D1',
        items: [
          { id: 1,  text: "When a text uses 'they/their' instead of 'he/his,' it is easier for me to feel included.", reversed: false },
          { id: 2,  text: 'I notice when a text uses language that includes all genders.', reversed: false },
          { id: 3,  text: 'Reading texts with inclusive language makes me feel more motivated to read.', reversed: false },
          { id: 4,  text: 'I find it easier to understand texts that use neutral pronouns.', reversed: false },
          { id: 5,  text: 'I feel that educational texts in English should represent all students, regardless of gender.', reversed: false },
          { id: 6,  text: 'I pay attention to the pronouns used in English reading texts.', reversed: false },
          { id: 7,  text: 'I believe that inclusive language in texts makes them feel more modern and relevant.', reversed: false }
        ]
      },
      {
        id: 2,
        name: 'Reading Comprehension and Language Type',
        code: 'D2',
        items: [
          { id: 8,  text: 'I understand English texts better when they use inclusive language.', reversed: false },
          { id: 9,  text: 'The type of pronoun used in a text does not affect my reading comprehension.', reversed: true, note: 'Reverse-scored item' },
          { id: 10, text: "When a text exclusively uses 'he/his' to refer to all students, I feel it is incomplete.", reversed: false },
          { id: 11, text: 'I pay more attention to a text that uses language that represents everyone.', reversed: false },
          { id: 12, text: 'I find it distracting when a text uses only masculine pronouns to refer to all students.', reversed: false },
          { id: 13, text: 'Texts with inclusive language are just as easy to understand as traditional texts.', reversed: false },
          { id: 14, text: 'I feel more engaged with reading tasks when the text uses language I can identify with.', reversed: false },
          { id: 15, text: 'Seeing myself represented in a text helps me focus and understand the content better.', reversed: false }
        ]
      },
      {
        id: 3,
        name: 'Attitudes toward Inclusive Language in the Classroom',
        code: 'D3',
        items: [
          { id: 16, text: 'I believe teachers should use inclusive language in English class materials.', reversed: false },
          { id: 17, text: 'Using inclusive language in the classroom makes the environment feel safer for me.', reversed: false },
          { id: 18, text: 'I have noticed teachers using inclusive language during English lessons.', reversed: false },
          { id: 19, text: 'I think the language used in school texts influences how much I identify with the content.', reversed: false },
          { id: 20, text: 'I feel that my school promotes the use of inclusive language in the classroom.', reversed: false },
          { id: 21, text: 'I would prefer English textbooks that use gender-neutral language.', reversed: false },
          { id: 22, text: 'I think all students benefit when schools use inclusive language, regardless of their gender identity.', reversed: false }
        ]
      }
    ]
  },

  /* ── SCORING SCALES ─────────────────────────────────────────── */
  scoring: {
    partA: {
      levels: [
        { label: 'Excellent',          min: 45, max: 50, pct: '90%–100%', descriptor: 'Outstanding reading comprehension',   color: '#00873D' },
        { label: 'Good',               min: 35, max: 44, pct: '70%–88%',  descriptor: 'Satisfactory reading comprehension', color: '#4CAF50' },
        { label: 'Acceptable',         min: 25, max: 34, pct: '50%–68%',  descriptor: 'Basic reading comprehension',        color: '#FF9800' },
        { label: 'Needs Improvement',  min: 15, max: 24, pct: '30%–48%',  descriptor: 'Limited reading comprehension',      color: '#F44336' },
        { label: 'Insufficient',       min: 0,  max: 14, pct: '0%–28%',   descriptor: 'Very limited reading comprehension', color: '#B71C1C' }
      ],
      perText: [
        { label: 'Excellent',          min: 9, max: 10, pct: '90%–100%' },
        { label: 'Good',               min: 7, max: 8,  pct: '70%–80%'  },
        { label: 'Acceptable',         min: 5, max: 6,  pct: '50%–60%'  },
        { label: 'Needs Improvement',  min: 3, max: 4,  pct: '30%–40%'  },
        { label: 'Insufficient',       min: 0, max: 2,  pct: '0%–20%'   }
      ]
    },
    partB: {
      levels: [
        { label: 'Very Favorable',    min: 93,  max: 110, pct: '85%–100%', descriptor: 'Highly positive perception of inclusive language',     color: '#00873D' },
        { label: 'Favorable',         min: 75,  max: 92,  pct: '68%–84%',  descriptor: 'Generally positive perception',                        color: '#4CAF50' },
        { label: 'Neutral',           min: 56,  max: 74,  pct: '51%–67%',  descriptor: 'Ambivalent or undecided perception',                   color: '#FF9800' },
        { label: 'Unfavorable',       min: 38,  max: 55,  pct: '35%–50%',  descriptor: 'Generally negative perception',                        color: '#F44336' },
        { label: 'Very Unfavorable',  min: 22,  max: 37,  pct: '20%–34%',  descriptor: 'Strongly negative perception of inclusive language',   color: '#B71C1C' }
      ]
    }
  }
};
