-- =========================================================
-- English Master · Seed de contenido: Curso A1 - Beginner
-- Parte 1 de 2 del nivel A1 (8 de ~14-16 lecciones planeadas)
-- =========================================================
-- CÓMO USAR ESTE ARCHIVO
-- 1) Corre primero database/schema.sql actualizado (crea/migra las
--    tablas y el sistema de niveles A1-C2).
-- 2) Copia y pega TODO este archivo en Supabase → SQL Editor → Run.
-- 3) Es seguro volver a correrlo: borra y vuelve a insertar solo el
--    contenido de este curso (no toca otros cursos ni usuarios).
-- =========================================================

-- Limpieza idempotente: si vuelves a correr este script, se reemplaza
-- el contenido de este curso en vez de duplicarlo. Los ejercicios y
-- preguntas se borran en cascada automáticamente (ver schema.sql).
delete from lecciones where curso_id = 'a1000000-0000-4000-8000-000000000000';
delete from cursos where id = 'a1000000-0000-4000-8000-000000000000';

-- =========================================================
-- CURSO
-- =========================================================
insert into cursos (id, titulo, descripcion, nivel, categoria, cantidad_lecciones, duracion, imagen_url)
values (
  'a1000000-0000-4000-8000-000000000000',
  'Inglés A1 - Beginner',
  'Los cimientos del inglés desde cero: el verbo to be, pronombres, artículos, plurales, there is/there are, demostrativos, preposiciones de lugar y el presente simple.',
  'A1',
  'Gramática',
  8,
  '6 horas',
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80'
);

-- =========================================================
-- LECCIÓN 1 · El verbo TO BE (presente)
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000001',
  'a1000000-0000-4000-8000-000000000000',
  '1. El verbo To Be (presente)',
$txt$OBJETIVO
Aprender a usar am/is/are para hablar de identidad, estado, origen, edad y profesión.

EXPLICACIÓN Y CUÁNDO SE USA
El verbo "to be" (ser/estar) es el más importante del inglés y NO se conjuga como los verbos normales: cambia según el pronombre. Se usa para presentarte, decir tu nacionalidad, tu edad, tu profesión y tus emociones.

ESTRUCTURA
Afirmativa: Sujeto + am/is/are + complemento.
  I am happy. / You are a student. / She is from Mexico.
Negativa: Sujeto + am not / isn't / aren't + complemento.
  I am not tired. / They aren't here. / He isn't a doctor.
Interrogativa: Am/Is/Are + sujeto + complemento?
  Am I late? / Are you ready? / Is she your sister?

CONTRACCIONES
I'm, you're, he's, she's, it's, we're, they're · Negativas: isn't, aren't (I am not no se contrae a "amn't").

REGLAS CLAVE
- I siempre va con am. He/She/It van con is. You/We/They van con are.
- Después de "be" en presente simple no se usa otro verbo: "be" ya es el verbo principal.
- Con profesiones y nacionalidades como sustantivo, no olvides el artículo: "He is a doctor" (no "He is doctor").

EXCEPCIONES
- Con países casi nunca usamos "the" (Mexico, Spain), salvo casos como "the UK" o "the USA".

ERRORES COMUNES
1. He am → He is.
2. I is → I am.
3. She are → She is.
4. He is teacher → He is a teacher (falta el artículo).
5. He's from the Mexico → He's from Mexico (sin artículo).
6. She is happy? → Is she happy? (la pregunta invierte el orden).

PRONUNCIACIÓN
"is" suena /ɪz/, "are" suena /ɑːr/ (como "ar" alargada). En habla rápida, "is" y "are" casi desaparecen dentro de las contracciones: she's, we're.

CONSEJO PARA RECORDARLO
Memoriza la tabla como una cancioncita: I-am, you-are, he/she/it-is, we-are, you-are, they-are. Practícala en voz alta hasta que sea automática.

MINI EXAMEN (con respuestas)
1. I ___ a student. → am
2. She ___ from Peru. → is
3. They ___ not here. → are
4. ___ he your father? → Is
5. We ___ tired. → are

RESUMEN
"To be" cambia según el pronombre (am/is/are), no lleva otro verbo detrás en presente simple, y sus contracciones son esenciales para sonar natural.$txt$,
  ARRAY[
    $e$I am a teacher. → Soy profesor.$e$,
    $e$She is my friend. → Ella es mi amiga.$e$,
    $e$They are happy. → Ellos están felices.$e$,
    $e$He is from Spain. → Él es de España.$e$,
    $e$We are students. → Nosotros somos estudiantes.$e$,
    $e$I am not hungry. → No tengo hambre.$e$,
    $e$She isn't at home. → Ella no está en casa.$e$,
    $e$Are you Brazilian? → ¿Eres brasileño?$e$,
    $e$Is he your brother? → ¿Es él tu hermano?$e$,
    $e$I'm 25 years old. → Tengo 25 años.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'am / is / are', 'traduccion', 'soy/estoy, es/está, son/están'),
    jsonb_build_object('palabra', $v$isn't / aren't$v$, 'traduccion', 'no es/no está, no son/no están'),
    jsonb_build_object('palabra', 'from', 'traduccion', 'de (origen)'),
    jsonb_build_object('palabra', 'years old', 'traduccion', 'años (de edad)'),
    jsonb_build_object('palabra', 'student', 'traduccion', 'estudiante'),
    jsonb_build_object('palabra', 'teacher', 'traduccion', 'profesor/a'),
    jsonb_build_object('palabra', 'happy', 'traduccion', 'feliz'),
    jsonb_build_object('palabra', 'tired', 'traduccion', 'cansado/a')
  ),
  '25 min',
  1
);

-- =========================================================
-- LECCIÓN 2 · Pronombres personales y posesivos
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000002',
  'a1000000-0000-4000-8000-000000000000',
  '2. Pronombres personales y posesivos',
$txt$OBJETIVO
Usar correctamente los pronombres de sujeto, objeto y los posesivos para no repetir nombres.

EXPLICACIÓN Y CUÁNDO SE USA
Los pronombres reemplazan al sustantivo. Personales de sujeto: I, you, he, she, it, we, you, they. De objeto: me, you, him, her, it, us, you, them. Posesivos (adjetivo, van antes de un sustantivo): my, your, his, her, its, our, their. Posesivos independientes (van solos, sin sustantivo): mine, yours, his, hers, its, ours, theirs.

ESTRUCTURA
Afirmativa: Sujeto + verbo + (objeto). I love her. / This is my book. / The book is mine.
Negativa: Sujeto + don't/doesn't + verbo + objeto. I don't see him.
Interrogativa: Do/Does + sujeto + verbo + objeto? Do you know them?

CONTRACCIONES
No tienen contracción propia, pero se combinan con "is": it's (it is) vs its (posesivo, sin apóstrofe).

REGLAS CLAVE
- El posesivo adjetivo va ANTES del sustantivo: my car. El independiente va SOLO: The car is mine.
- "I" es sujeto, "me" es objeto: nunca "Me go", siempre "I go".
- "You" es igual en singular y plural, y sirve tanto para "tú" como para "usted".

EXCEPCIONES
- "Its" (posesivo, sin apóstrofe) se confunde muy fácil con "it's" (= it is). Son palabras distintas que suenan igual.

ERRORES COMUNES
1. Me like → I like.
2. He love she → He loves her.
3. The book is my → The book is mine.
4. Its a cat → It's a cat.
5. The cat eats it's food → its food.
6. This is your's → yours (sin apóstrofe).

PRONUNCIACIÓN
"Their/there/they're" suenan igual (/ðer/) pero se escriben distinto según la función: posesivo, lugar, o contracción de "they are".

CONSEJO PARA RECORDARLO
Trucos rápidos: si va pegado a un sustantivo, es posesivo adjetivo (my car); si va solo al final de la frase, es posesivo independiente (the car is mine).

MINI EXAMEN (con respuestas)
1. ___ am happy. (I/me) → I
2. This is ___ book. (my/mine) → my
3. The book is ___. (my/mine) → mine
4. She loves ___. (he/him) → him
5. Do you know ___? (she/her) → her

RESUMEN
Sujeto (I) ≠ objeto (me); posesivo adjetivo (my) va con sustantivo, posesivo independiente (mine) va solo.$txt$,
  ARRAY[
    $e$I see him. → Lo veo.$e$,
    $e$She loves me. → Ella me ama.$e$,
    $e$This is my dog. → Este es mi perro.$e$,
    $e$The dog is mine. → El perro es mío.$e$,
    $e$We help them. → Los ayudamos.$e$,
    $e$He reads his book. → Él lee su libro.$e$,
    $e$That car is hers. → Ese coche es suyo.$e$,
    $e$It is our house. → Es nuestra casa.$e$,
    $e$Do you know her? → ¿La conoces?$e$,
    $e$Are these books theirs? → ¿Son estos libros suyos?$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'I / me', 'traduccion', 'yo / me, mí'),
    jsonb_build_object('palabra', 'he / him', 'traduccion', 'él / lo, le'),
    jsonb_build_object('palabra', 'she / her', 'traduccion', 'ella / la, le'),
    jsonb_build_object('palabra', 'we / us', 'traduccion', 'nosotros / nos'),
    jsonb_build_object('palabra', 'they / them', 'traduccion', 'ellos / los, les'),
    jsonb_build_object('palabra', 'my / mine', 'traduccion', 'mi / mío'),
    jsonb_build_object('palabra', 'your / yours', 'traduccion', 'tu / tuyo'),
    jsonb_build_object('palabra', $v$its / it's$v$, 'traduccion', 'su (de cosa/animal) / es (it is)')
  ),
  '25 min',
  2
);

-- =========================================================
-- LECCIÓN 3 · Artículos (a / an / the)
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000003',
  'a1000000-0000-4000-8000-000000000000',
  '3. Artículos (a / an / the)',
$txt$OBJETIVO
Elegir correctamente entre a, an, the o ningún artículo.

EXPLICACIÓN Y CUÁNDO SE USA
El inglés tiene artículos indefinidos "a/an" (un, una) y el definido "the" (el, la, los, las). "A" va antes de sonido consonante, "an" antes de sonido vocal. "The" señala algo específico o ya conocido por ambos hablantes.

ESTRUCTURA
Afirmativa: (a/an/the) + sustantivo. I have a dog. / She is an engineer. / The dog is big.
Negativa: sujeto + verbo + (a/an/the) + sustantivo. I don't have a cat.
Interrogativa: Do/Does + sujeto + have + a/an/the + sustantivo? Do you have a pen?

CONTRACCIONES
No aplica (los artículos no se contraen).

REGLAS CLAVE
- "a" + sonido consonante: a book, a university (suena /ju/). "an" + sonido vocal: an apple, an hour (la "h" es muda).
- No se usa artículo para hablar en general: I like music (no "the music").
- "the" para cosas únicas: the sun, the moon, the internet.
- Sin artículo con países (Mexico), salvo excepciones: the UK, the USA, the Netherlands.

EXCEPCIONES
- "University" empieza con vocal escrita pero suena /ju/ (consonante), por eso usa "a": a university.
- "Hour" empieza con consonante escrita pero la "h" es muda, por eso usa "an": an hour.

ERRORES COMUNES
1. a apple → an apple.
2. an book → a book.
3. a hour → an hour.
4. the Mexico → Mexico.
5. I love the music (en general) → I love music.
6. an university → a university.

PRONUNCIACIÓN
"The" se pronuncia /ðə/ antes de consonante y /ði/ antes de vocal (the apple).

CONSEJO PARA RECORDARLO
No mires la letra, escucha el SONIDO: si suena a consonante usa "a", si suena a vocal usa "an".

MINI EXAMEN (con respuestas)
1. I have ___ apple. → an
2. She is ___ engineer. → an
3. ___ sun is bright. → The
4. He is ___ honest man. → an
5. We love ___ music. → (sin artículo)

RESUMEN
"A/an" presentan algo por primera vez (según el sonido inicial); "the" señala algo específico; y en generalizaciones no se usa artículo.$txt$,
  ARRAY[
    $e$I have a cat. → Tengo un gato.$e$,
    $e$She is an actress. → Ella es actriz.$e$,
    $e$He bought an hourglass. → Compró un reloj de arena.$e$,
    $e$The cat is on the table. → El gato está en la mesa.$e$,
    $e$A dog is friendly. → Un perro es amigable.$e$,
    $e$The sun is hot. → El sol está caliente.$e$,
    $e$I love music. → Amo la música.$e$,
    $e$He is a university student. → Es un estudiante universitario.$e$,
    $e$We need an umbrella. → Necesitamos un paraguas.$e$,
    $e$Pass me the salt. → Pásame la sal.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'a', 'traduccion', 'un/una (antes de consonante)'),
    jsonb_build_object('palabra', 'an', 'traduccion', 'un/una (antes de vocal)'),
    jsonb_build_object('palabra', 'the', 'traduccion', 'el/la/los/las (específico)'),
    jsonb_build_object('palabra', 'umbrella', 'traduccion', 'paraguas'),
    jsonb_build_object('palabra', 'engineer', 'traduccion', 'ingeniero/a'),
    jsonb_build_object('palabra', 'university', 'traduccion', 'universidad')
  ),
  '20 min',
  3
);

-- =========================================================
-- LECCIÓN 4 · Plural de los sustantivos
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000004',
  'a1000000-0000-4000-8000-000000000000',
  '4. Plural de los sustantivos',
$txt$OBJETIVO
Formar correctamente el plural regular e identificar los plurales irregulares más comunes.

EXPLICACIÓN Y CUÁNDO SE USA
En inglés, para hablar de más de una cosa o persona, el sustantivo cambia de forma (normalmente agregando -s). Se usa cada vez que hablas de cantidades mayores a uno.

ESTRUCTURA
Regla general: sustantivo + s. book → books, car → cars.
Terminaciones en -s, -ss, -sh, -ch, -x, -z: + es. bus → buses, box → boxes, watch → watches.
Terminaciones en consonante + y: se cambia "y" por "ies". city → cities, baby → babies.
Terminaciones en vocal + y: solo + s. boy → boys, day → days.
Terminaciones en -f/-fe: cambian a "ves" (con excepciones). leaf → leaves, knife → knives (pero roof → roofs).

CONTRACCIONES
No aplica.

REGLAS CLAVE
- Si el sustantivo termina en consonante + "y", la "y" se convierte en "ies".
- Muchos plurales son irregulares y hay que memorizarlos: man→men, woman→women, child→children, person→people, foot→feet, tooth→teeth, mouse→mice.
- Algunos sustantivos no cambian en plural: sheep, fish, deer.

EXCEPCIONES
- "Roof" → roofs (no "rooves"), "chief" → chiefs. No todas las palabras en -f siguen la regla de -ves.

ERRORES COMUNES
1. citys → cities.
2. childs → children.
3. mans → men.
4. boxs → boxes.
5. peoples → people (ya es plural).
6. sheeps → sheep (no cambia).

PRONUNCIACIÓN
La "-s" final suena /s/ después de sonido sordo (books /bʊks/), /z/ después de sonido sonoro (dogs /dɒgz/), y /ɪz/ después de -s/-sh/-ch/-x (boxes /ˈbɒksɪz/).

CONSEJO PARA RECORDARLO
Agrupa los irregulares más comunes en una sola frase para memorizarlos: "the man and the woman have two children and three mice" — repítela hasta automatizarla.

MINI EXAMEN (con respuestas)
1. one city, two ___ → cities
2. one child, two ___ → children
3. one box, two ___ → boxes
4. one foot, two ___ → feet
5. one sheep, two ___ → sheep

RESUMEN
La mayoría de los plurales solo agregan -s o -es según la terminación, pero existe un grupo de plurales irregulares (man→men, child→children...) que se memorizan aparte.$txt$,
  ARRAY[
    $e$I have two cats. → Tengo dos gatos.$e$,
    $e$There are five buses. → Hay cinco autobuses.$e$,
    $e$The babies are sleeping. → Los bebés están durmiendo.$e$,
    $e$Two men are talking. → Dos hombres están hablando.$e$,
    $e$The children are playing. → Los niños están jugando.$e$,
    $e$I have big feet. → Tengo pies grandes.$e$,
    $e$There are three boxes. → Hay tres cajas.$e$,
    $e$The leaves are falling. → Las hojas están cayendo.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'child / children', 'traduccion', 'niño/a / niños'),
    jsonb_build_object('palabra', 'man / men', 'traduccion', 'hombre / hombres'),
    jsonb_build_object('palabra', 'woman / women', 'traduccion', 'mujer / mujeres'),
    jsonb_build_object('palabra', 'foot / feet', 'traduccion', 'pie / pies'),
    jsonb_build_object('palabra', 'tooth / teeth', 'traduccion', 'diente / dientes'),
    jsonb_build_object('palabra', 'person / people', 'traduccion', 'persona / personas'),
    jsonb_build_object('palabra', 'mouse / mice', 'traduccion', 'ratón / ratones')
  ),
  '20 min',
  4
);

-- =========================================================
-- LECCIÓN 5 · Demostrativos (this / that / these / those)
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000005',
  'a1000000-0000-4000-8000-000000000000',
  '5. Demostrativos (this, that, these, those)',
$txt$OBJETIVO
Señalar personas u objetos según su distancia y número (cerca/lejos, singular/plural).

EXPLICACIÓN Y CUÁNDO SE USA
Los demostrativos indican qué cosa o persona estamos señalando. "This" (esto/esta, cerca, singular), "that" (eso/esa, lejos, singular), "these" (estos/estas, cerca, plural), "those" (esos/esas, lejos, plural).

ESTRUCTURA
Afirmativa: This/That/These/Those + is/are + complemento. This is my phone. / Those are my friends.
Negativa: This/That + isn't ... · These/Those + aren't ... This isn't my bag.
Interrogativa: Is this...? / Are these...? Is that your car?

CONTRACCIONES
This is → this's NO existe como contracción естándar; se usa "this is" completo. That is → that's.

REGLAS CLAVE
- Cerca + singular = this. Lejos + singular = that. Cerca + plural = these. Lejos + plural = those.
- Concuerdan en número con el verbo "be": this/that + is; these/those + are.
- También se usan como adjetivos antes de un sustantivo: this book, those shoes.

EXCEPCIONES
- En conversación telefónica en inglés se usa "this" para uno mismo y "that" para el otro: "Hi, this is Ana. Is that Carlos?"

ERRORES COMUNES
1. This are my books → These are my books.
2. Those is my shoes → Those are my shoes.
3. That are my friend → That is my friend.
4. These book → This book / These books.
5. Is these your pen? → Is this your pen?

PRONUNCIACIÓN
"This/these" tienen el sonido /ð/ inicial (como en "the"), muy común confundirlo con /d/ o /z/ para hispanohablantes: practica poniendo la lengua entre los dientes.

CONSEJO PARA RECORDARLO
Piensa en una regla de dos ejes: distancia (this/that = cerca/lejos) y cantidad (this/these = singular/plural, that/those = singular/plural).

MINI EXAMEN (con respuestas)
1. ___ is my pen (in my hand). → This
2. ___ are my shoes (on my feet). → These
3. ___ is your car (over there)? → that
4. ___ are your parents (over there)? → those
5. ___ isn't my bag. → This

RESUMEN
This/these = cerca; that/those = lejos. This/that = singular; these/those = plural.$txt$,
  ARRAY[
    $e$This is my phone. → Este es mi teléfono.$e$,
    $e$That is your car. → Ese es tu coche.$e$,
    $e$These are my friends. → Estos son mis amigos.$e$,
    $e$Those are your shoes. → Esos son tus zapatos.$e$,
    $e$Is this your bag? → ¿Esta es tu bolsa?$e$,
    $e$Are those your parents? → ¿Esos son tus padres?$e$,
    $e$This isn't my book. → Este no es mi libro.$e$,
    $e$I like these earrings. → Me gustan estos aretes.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'this', 'traduccion', 'este/esta (cerca, singular)'),
    jsonb_build_object('palabra', 'that', 'traduccion', 'ese/esa (lejos, singular)'),
    jsonb_build_object('palabra', 'these', 'traduccion', 'estos/estas (cerca, plural)'),
    jsonb_build_object('palabra', 'those', 'traduccion', 'esos/esas (lejos, plural)'),
    jsonb_build_object('palabra', 'over there', 'traduccion', 'allá, por allá')
  ),
  '20 min',
  5
);

-- =========================================================
-- LECCIÓN 6 · There is / There are
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000006',
  'a1000000-0000-4000-8000-000000000000',
  '6. There is / There are',
$txt$OBJETIVO
Describir qué existe o hay en un lugar, usando there is (singular) y there are (plural).

EXPLICACIÓN Y CUÁNDO SE USA
"There is / there are" se usa para decir que algo existe o está presente en un lugar (equivale a "hay" en español). No confundir con "their" (posesivo) ni con "they're" (they are).

ESTRUCTURA
Afirmativa: There is + sustantivo singular/incontable. / There are + sustantivo plural.
  There is a book on the table. / There are three chairs.
Negativa: There isn't + singular. / There aren't + plural.
  There isn't a pool. / There aren't any chairs.
Interrogativa: Is there + singular...? / Are there + plural...?
  Is there a bank near here? / Are there any students?

CONTRACCIONES
There is → there's. There are no tiene contracción hablada estándar.

REGLAS CLAVE
- El verbo concuerda con el sustantivo que sigue, NO con "there": there IS a car (singular), there ARE two cars (plural).
- En preguntas y negativas usamos "any" con plurales/incontables: Are there any apples? There aren't any apples.
- Con singular usamos "a/an": Is there a supermarket?

EXCEPCIONES
- Con sustantivos incontables (water, money, information) siempre se usa "there is": There is some water in the bottle.

ERRORES COMUNES
1. There is two books → There are two books.
2. There are a car → There is a car.
3. It is a park near here → There is a park near here.
4. There isn't some apples → There aren't any apples.
5. There are a lot of information → There is a lot of information (incontable).

PRONUNCIACIÓN
"There" y "their" suenan exactamente igual (/ðer/); solo el contexto y la escritura los diferencian.

CONSEJO PARA RECORDARLO
Pregúntate: ¿lo que sigue es UNO o son VARIOS? Uno → there IS. Varios → there ARE. El verbo siempre "mira" al sustantivo, no a "there".

MINI EXAMEN (con respuestas)
1. ___ a cat in the garden. → There is
2. ___ five students in the class. → There are
3. ___ any milk in the fridge? → Is there
4. ___ a bathroom on this floor? → Is there
5. ___ no chairs in the room. → There are

RESUMEN
"There is/are" indica existencia (hay). El verbo concuerda con lo que viene después: singular → is, plural → are.$txt$,
  ARRAY[
    $e$There is a book on the table. → Hay un libro en la mesa.$e$,
    $e$There are three chairs. → Hay tres sillas.$e$,
    $e$There isn't a pool here. → No hay piscina aquí.$e$,
    $e$There aren't any apples. → No hay manzanas.$e$,
    $e$Is there a bank near here? → ¿Hay un banco cerca de aquí?$e$,
    $e$Are there any students in the room? → ¿Hay estudiantes en la sala?$e$,
    $e$There is some water in the bottle. → Hay un poco de agua en la botella.$e$,
    $e$There are a lot of people. → Hay mucha gente.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', $v$there is / there's$v$, 'traduccion', 'hay (singular)'),
    jsonb_build_object('palabra', 'there are', 'traduccion', 'hay (plural)'),
    jsonb_build_object('palabra', 'any', 'traduccion', 'ningún/alguno (negativas y preguntas)'),
    jsonb_build_object('palabra', 'a lot of', 'traduccion', 'mucho/muchos'),
    jsonb_build_object('palabra', 'near here', 'traduccion', 'cerca de aquí')
  ),
  '25 min',
  6
);

-- =========================================================
-- LECCIÓN 7 · Preposiciones de lugar (in / on / at / under / next to...)
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000007',
  'a1000000-0000-4000-8000-000000000000',
  '7. Preposiciones de lugar (in, on, at...)',
$txt$OBJETIVO
Describir dónde está algo o alguien usando las preposiciones de lugar más comunes.

EXPLICACIÓN Y CUÁNDO SE USA
Las preposiciones de lugar indican la posición de algo. Las tres más importantes son "in" (dentro de un espacio cerrado o área grande), "on" (sobre una superficie) y "at" (en un punto específico).

ESTRUCTURA
Sujeto + verbo (be/otros) + preposición + lugar.
  The keys are in the drawer. / The book is on the table. / She is at the door.

CONTRACCIONES
No aplica.

REGLAS CLAVE
- "In": espacios cerrados o áreas grandes (in the box, in the room, in London, in the car).
- "On": superficies o líneas (on the table, on the wall, on the bus, on the second floor).
- "At": puntos específicos o direcciones (at the door, at the bus stop, at 25 Oak Street, at home).
- Otras muy usadas: under (debajo), over (encima, sin tocar), next to (al lado de), between (entre dos), behind (detrás), in front of (delante de).

EXCEPCIONES
- "In the car" pero "on the bus/train/plane" (vehículos grandes usan "on").
- "At home", "at school", "at work" son expresiones fijas, no siguen la regla general.

ERRORES COMUNES
1. in the table → on the table.
2. on the box → in the box.
3. at the room → in the room.
4. in the bus → on the bus.
5. I am in home → I am at home.

PRONUNCIACIÓN
"At" se pronuncia /æt/ (corta y cerrada); no confundir con "add" /æd/.

CONSEJO PARA RECORDARLO
Imagina una pirámide de tamaño: AT (un punto) < ON (una superficie) < IN (un espacio/volumen). Del más pequeño/específico al más grande/contenedor.

MINI EXAMEN (con respuestas)
1. The cat is ___ the box. → in
2. The picture is ___ the wall. → on
3. She is ___ the bus stop. → at
4. The keys are ___ the table (debajo). → under
5. The bank is ___ the pharmacy (al lado). → next to

RESUMEN
"In" = dentro; "on" = sobre una superficie; "at" = en un punto específico. Además: under, over, next to, between, behind, in front of.$txt$,
  ARRAY[
    $e$The keys are in the drawer. → Las llaves están en el cajón.$e$,
    $e$The book is on the table. → El libro está sobre la mesa.$e$,
    $e$She is at the door. → Ella está en la puerta.$e$,
    $e$The cat is under the bed. → El gato está debajo de la cama.$e$,
    $e$The lamp is next to the sofa. → La lámpara está al lado del sofá.$e$,
    $e$The bank is between the pharmacy and the school. → El banco está entre la farmacia y la escuela.$e$,
    $e$We are at home. → Estamos en casa.$e$,
    $e$They are on the bus. → Ellos están en el autobús.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'in', 'traduccion', 'dentro de, en (espacio)'),
    jsonb_build_object('palabra', 'on', 'traduccion', 'sobre, en (superficie)'),
    jsonb_build_object('palabra', 'at', 'traduccion', 'en (punto específico)'),
    jsonb_build_object('palabra', 'under', 'traduccion', 'debajo de'),
    jsonb_build_object('palabra', 'next to', 'traduccion', 'al lado de'),
    jsonb_build_object('palabra', 'between', 'traduccion', 'entre'),
    jsonb_build_object('palabra', 'behind', 'traduccion', 'detrás de'),
    jsonb_build_object('palabra', 'in front of', 'traduccion', 'delante de')
  ),
  '25 min',
  7
);

-- =========================================================
-- LECCIÓN 8 · Presente Simple (afirmativo)
-- =========================================================
insert into lecciones (id, curso_id, titulo, explicacion, ejemplos, vocabulario, duracion, orden)
values (
  'a1000000-0000-4000-8000-000000000008',
  'a1000000-0000-4000-8000-000000000000',
  '8. Presente Simple (afirmativo)',
$txt$OBJETIVO
Hablar de rutinas, hechos generales y horarios usando el presente simple en afirmativo.

EXPLICACIÓN Y CUÁNDO SE USA
El presente simple describe acciones habituales, rutinas, hechos generales y verdades. Se usa mucho con expresiones de frecuencia como always, usually, often, sometimes, never, every day.

ESTRUCTURA
Afirmativa: Sujeto + verbo (base) [+ s/es con he/she/it] + complemento.
  I work in an office. / She works in an office. / They live in Lima.

CONTRACCIONES
No aplica en afirmativo (sí en negativo: don't/doesn't, que se ve en la siguiente lección).

REGLAS CLAVE
- Con he/she/it se agrega "-s" al verbo: work → works, play → plays.
- Verbos terminados en -s, -sh, -ch, -x, -o: se agrega "-es": watch → watches, go → goes, do → does.
- Verbos terminados en consonante + y: la "y" cambia a "ies": study → studies, fly → flies.
- Verbos terminados en vocal + y: solo se agrega "-s": play → plays.

EXCEPCIONES
- "Have" es irregular con he/she/it: have → has (no "haves").
- "Be" no sigue esta regla porque no es un verbo normal (ver Lección 1).

ERRORES COMUNES
1. She work → She works.
2. He go → He goes.
3. They studys → They study (sujeto plural, sin -s).
4. She haves → She has.
5. He watchs TV → He watches TV.
6. I works → I work (solo he/she/it llevan -s).

PRONUNCIACIÓN
La "-s" final del verbo se pronuncia igual que la de los plurales: /s/, /z/ o /ɪz/ según el sonido final del verbo (works /wɜːrks/, plays /pleɪz/, watches /ˈwɒtʃɪz/).

CONSEJO PARA RECORDARLO
Regla mnemotécnica: "HE-SHE-IT necesitan una S" — es el único caso del presente simple afirmativo donde el verbo cambia de forma.

MINI EXAMEN (con respuestas)
1. She ___ (work) in a bank. → works
2. They ___ (live) in Bogotá. → live
3. He ___ (study) every day. → studies
4. It ___ (rain) a lot here. → rains
5. We ___ (have) breakfast at 7. → have

RESUMEN
El presente simple se usa para rutinas y hechos generales; solo con he/she/it el verbo agrega -s/-es/-ies, siguiendo reglas ortográficas claras.$txt$,
  ARRAY[
    $e$I work in an office. → Trabajo en una oficina.$e$,
    $e$She works in a hospital. → Ella trabaja en un hospital.$e$,
    $e$They live in Lima. → Ellos viven en Lima.$e$,
    $e$He studies English every day. → Él estudia inglés todos los días.$e$,
    $e$It rains a lot in April. → Llueve mucho en abril.$e$,
    $e$We have breakfast at seven. → Desayunamos a las siete.$e$,
    $e$She goes to school by bus. → Ella va a la escuela en autobús.$e$,
    $e$My brother plays football on Sundays. → Mi hermano juega fútbol los domingos.$e$
  ],
  jsonb_build_array(
    jsonb_build_object('palabra', 'work / works', 'traduccion', 'trabajar/trabaja'),
    jsonb_build_object('palabra', 'live / lives', 'traduccion', 'vivir/vive'),
    jsonb_build_object('palabra', 'study / studies', 'traduccion', 'estudiar/estudia'),
    jsonb_build_object('palabra', 'have / has', 'traduccion', 'tener/tiene'),
    jsonb_build_object('palabra', 'go / goes', 'traduccion', 'ir/va'),
    jsonb_build_object('palabra', 'every day', 'traduccion', 'todos los días'),
    jsonb_build_object('palabra', 'usually', 'traduccion', 'usualmente'),
    jsonb_build_object('palabra', 'always / never', 'traduccion', 'siempre / nunca')
  ),
  '30 min',
  8
);

-- =========================================================
-- EJERCICIOS INTERACTIVOS (3 por lección: opción múltiple,
-- completar espacios y traducción). Se muestran en la vista
-- de la lección dentro de la app.
-- =========================================================

-- Lección 1 · To Be
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001011', 'a1000000-0000-4000-8000-000000000001', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001012', 'a1000000-0000-4000-8000-000000000001', 'completar'),
  ('a1000000-0000-4000-8000-000000001013', 'a1000000-0000-4000-8000-000000000001', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001011', '___ you from Colombia?', '["Am", "Is", "Are"]'::jsonb, 'Are'),
  ('a1000000-0000-4000-8000-000000001012', 'She ___ my sister. (be)', null, 'is'),
  ('a1000000-0000-4000-8000-000000001013', 'Traduce: "Ella no está en casa."', null, $a$She isn't at home.$a$);

-- Lección 2 · Pronombres
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001021', 'a1000000-0000-4000-8000-000000000002', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001022', 'a1000000-0000-4000-8000-000000000002', 'completar'),
  ('a1000000-0000-4000-8000-000000001023', 'a1000000-0000-4000-8000-000000000002', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001021', 'This pen is ___.', '["my", "mine", "me"]'::jsonb, 'mine'),
  ('a1000000-0000-4000-8000-000000001022', '___ loves me. (she)', null, 'She'),
  ('a1000000-0000-4000-8000-000000001023', 'Traduce: "El perro es mío."', null, 'The dog is mine.');

-- Lección 3 · Artículos
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001031', 'a1000000-0000-4000-8000-000000000003', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001032', 'a1000000-0000-4000-8000-000000000003', 'completar'),
  ('a1000000-0000-4000-8000-000000001033', 'a1000000-0000-4000-8000-000000000003', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001031', 'She is ___ engineer.', '["a", "an", "the"]'::jsonb, 'an'),
  ('a1000000-0000-4000-8000-000000001032', 'I have ___ apple. (a/an)', null, 'an'),
  ('a1000000-0000-4000-8000-000000001033', 'Traduce: "Amo la música."', null, 'I love music.');

-- Lección 4 · Plurales
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001041', 'a1000000-0000-4000-8000-000000000004', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001042', 'a1000000-0000-4000-8000-000000000004', 'completar'),
  ('a1000000-0000-4000-8000-000000001043', 'a1000000-0000-4000-8000-000000000004', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001041', 'One child, two ___.', '["childs", "children", "childes"]'::jsonb, 'children'),
  ('a1000000-0000-4000-8000-000000001042', 'There are three ___. (box)', null, 'boxes'),
  ('a1000000-0000-4000-8000-000000001043', 'Traduce: "Tengo dos gatos."', null, 'I have two cats.');

-- Lección 5 · Demostrativos
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001051', 'a1000000-0000-4000-8000-000000000005', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001052', 'a1000000-0000-4000-8000-000000000005', 'completar'),
  ('a1000000-0000-4000-8000-000000001053', 'a1000000-0000-4000-8000-000000000005', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001051', '___ are my shoes (on my feet).', '["This", "These", "Those"]'::jsonb, 'These'),
  ('a1000000-0000-4000-8000-000000001052', 'Is ___ your car? (over there)', null, 'that'),
  ('a1000000-0000-4000-8000-000000001053', 'Traduce: "Esos son tus zapatos."', null, 'Those are your shoes.');

-- Lección 6 · There is / There are
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001061', 'a1000000-0000-4000-8000-000000000006', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001062', 'a1000000-0000-4000-8000-000000000006', 'completar'),
  ('a1000000-0000-4000-8000-000000001063', 'a1000000-0000-4000-8000-000000000006', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001061', '___ a book on the table.', '["There is", "There are", "Is there"]'::jsonb, 'There is'),
  ('a1000000-0000-4000-8000-000000001062', '___ three chairs in the room. (there is / there are)', null, 'There are'),
  ('a1000000-0000-4000-8000-000000001063', 'Traduce: "¿Hay un banco cerca de aquí?"', null, 'Is there a bank near here?');

-- Lección 7 · Preposiciones de lugar
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001071', 'a1000000-0000-4000-8000-000000000007', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001072', 'a1000000-0000-4000-8000-000000000007', 'completar'),
  ('a1000000-0000-4000-8000-000000001073', 'a1000000-0000-4000-8000-000000000007', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001071', 'The cat is ___ the box.', '["in", "on", "at"]'::jsonb, 'in'),
  ('a1000000-0000-4000-8000-000000001072', 'The picture is ___ the wall. (preposition)', null, 'on'),
  ('a1000000-0000-4000-8000-000000001073', 'Traduce: "Las llaves están en el cajón."', null, 'The keys are in the drawer.');

-- Lección 8 · Presente Simple (afirmativo)
insert into ejercicios (id, leccion_id, tipo) values
  ('a1000000-0000-4000-8000-000000001081', 'a1000000-0000-4000-8000-000000000008', 'seleccion_multiple'),
  ('a1000000-0000-4000-8000-000000001082', 'a1000000-0000-4000-8000-000000000008', 'completar'),
  ('a1000000-0000-4000-8000-000000001083', 'a1000000-0000-4000-8000-000000000008', 'traducir');
insert into preguntas (ejercicio_id, enunciado, opciones, respuesta_correcta) values
  ('a1000000-0000-4000-8000-000000001081', 'She ___ in a hospital.', '["work", "works", "working"]'::jsonb, 'works'),
  ('a1000000-0000-4000-8000-000000001082', 'He ___ every day. (study)', null, 'studies'),
  ('a1000000-0000-4000-8000-000000001083', 'Traduce: "Ellos viven en Lima."', null, 'They live in Lima.');

-- =========================================================
-- Fin del seed A1 · parte 1. La parte 2 añadirá: can/can't,
-- imperativos, presente continuo, adjetivos posesivos vs
-- comparativos básicos, "like + gerundio", pasado simple de
-- "to be" y verbos regulares — hasta completar el nivel A1.
-- =========================================================
