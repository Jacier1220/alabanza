// ============================================================ Motor de Hosanna para iPhone, sin servidor
// Contesta lo mismo que el servidor de la casa (/api/…), pero desde el propio iPhone. Corre dentro de la app
// (JavaScriptCore), así que sirve también con la pantalla bloqueada. Es la traducción de Yt.java, Oficial.java,
// Parecidas.java, Pistas.java, Portada.java, Album.java, DiscoInfo.java, Tops.java, Enlaces.java y Spotify.java.
// La app le presta: NAT.http(método, dirección, cabeceras, cuerpo, listo(código, texto, direcciónFinal)),
// NAT.leer(clave), NAT.guardar(clave, texto) y NAT.tops() (la lista de coros que viene en la app).
var MotorH = (function () {
'use strict';
const FILTRO = {"WORDS": ["dios", "diosito", "jesus", "jesucristo", "cristo", "senor", "espiritu", "espiritu santo", "alabanz*", "alabar*", "alabad*", "alabemos", "adoracion*", "adorar*", "adorad*", "adorador*", "adoremos", "himno*", "coro", "coros", "gloria", "glorifi*", "aleluya*", "cristian*", "evangel*", "bibli*", "iglesia*", "predic*", "pastor", "pastora", "cruz", "gracia", "salmo*", "jehova*", "oracion*", "orar", "oremos", "worship", "praise", "gospel", "cielo", "padre nuestro", "rey de reyes", "amen", "ministerio*", "ministries", "avivamiento*", "hosanna*", "redentor", "salvador", "salvacion", "mesias", "cordero", "emanuel", "santo", "santidad", "santifi*", "fe", "devocional*", "reflexion*", "sermon*", "culto", "congregacion", "yahweh", "yeshua", "sangre de cristo", "testimonio*", "milagro*", "bendicion*", "bendito", "bendita", "resurreccion", "pentecost*", "apostol*", "profeta*", "evangelio*", "padre celestial", "biblia"], "ARTISTS": ["biper y sus amigos", "biper", "generacion 12 kids", "g12 kids", "pequenos heroes", "miel san marcos kids", "rey de reyes kids", "criancas diante do trono", "diante do trono", "hillsong kids", "listener kids", "cedarmont kids", "shout praises kids", "bethel music kids", "marcos witt", "jesus adrian romero", "marcela gandara", "christine d clario", "miel san marcos", "danilo montero", "alex campos", "julio melgar", "evan craft", "redimi2", "hillsong", "lilly goodman", "averly morillo", "ingrid rosario", "juan carlos alvarado", "marco barrientos", "jaime murrell", "kari jobe", "maverick city", "majo y dan", "tercer cielo", "abel zavala", "gilberto daza", "nancy ramirez", "fernel monroy", "palabra en accion", "ricardo rodriguez", "lowsan melgar", "kike pavon", "coalo zamorano", "jacobo ramos", "vertical worship", "grupo grace", "art aguilera", "jose luis reyes", "edgar lira", "yuri zalazar", "paulo cesar baruk", "dante gebel", "armando alducin", "yiye avila", "sugel michelen", "miguel nunez", "itiel arroyo", "juan manuel vaz", "carlos annacondia", "cash luna", "guillermo maldonado", "david diamond", "chuy olivares", "ana maria pabon", "hector de la cruz", "david gutierrez", "hugo albornoz", "ever rodriguez", "dario salas", "bethel tv", "elevation worship", "bethel music", "oasis ministry", "danny berrios", "ericson alexander molano", "marcos yaroide", "josue del cid", "aline barros", "emir sensini", "jonathan y sarah jerez", "andres spyker", "alejandro bullon", "lucas leys", "daniel habif", "yesenia then", "paul washer", "gadiel espinoza", "planetshakers", "manny montes", "nancy amancio", "alberto mottesi", "claudio freidzon", "sergio scataglini", "juan radhames fernandez", "billy graham", "charles spurgeon", "john macarthur", "musiko", "indiomar", "ander bock", "jay kalyl", "rubinsky rbk", "lizzy parra", "elevation espanol", "gateway worship", "lakewood music", "seth condrey", "josh morales", "gds band", "nxtwave", "samuel arroyave", "priscilla bueno", "yelitza cintron", "juan carlos rosa", "alexis arai", "janaimar", "mosaic msc", "lucia parker", "fleiva music", "twice musica", "jonathan napoles", "paul baloche", "benjamin william hastings", "benjamin hastings", "kim richards", "waleska morales", "ccv music", "mission musica", "merari de la torre", "joncarlos gabriella", "lucas consuegra", "melannie betancourth", "frank miami", "anna ly", "silvia jimenez", "jeremy rosado", "jafet lora", "maverick city music", "forrest frank", "brandon lake", "phil wickham", "for king country", "tobymac", "cece winans", "tasha cobbs", "kirk franklin", "lecrae", "mercyme", "matthew west", "zach williams", "tauren wells", "we the kingdom", "josiah queen", "matt maher", "jeremy camp", "anne wilson", "brooke ligertwood", "cory asbury", "pat barrett", "abbie gamboa", "limoblaze", "steven malcolm", "ryan ellis", "jamie macdonald", "ellie holcomb", "chris renzema", "ben fuller", "needtobreathe", "switchfoot", "we are messengers", "mitch wong", "elevation rhythm", "tye tribbett", "marvin sapp", "todd galberth", "aodhan king", "josh baldwin", "anna golden", "chandler moore", "matt crocker", "franni cash", "jackie hill perry", "gable price", "seph schlueter", "megan woods", "the afters", "charles weems", "tiffany hudson", "kim walker smith", "leanna crawford", "jon reddick", "elyssa figueroa", "francesca battistelli", "rend collective", "john p kee", "zacardi cortez", "1k phew", "calledout music", "david leonard", "koryn hawthorne", "elle limebear", "ryan stevenson", "joe l barnes", "jervis campbell", "jason crabb", "stephen stanley", "sanctus real", "housefires", "the belonging co", "leeland mooring", "consumed by fire", "samantha ebert", "andrew ripp", "chris tomlin", "lauren daigle", "casting crowns", "cody carnes", "naomi raine", "integrity worship", "tomatulugar", "toma tu lugar", "madiel lara", "gabriel emc", "omy alka", "onell diaz", "new wine", "esperanza de vida", "david scarpeta", "lucas conslie", "josh gamez", "hulvey", "jesus culture", "katy nichole", "andy mineo", "patricio mena", "pato mena", "denicher pol", "billy bunster", "inmer benitez", "inmerbenitezvevo", "dagoberto el negrito osorio", "el negrito osorio", "los hijos del rey", "los hijos del trueno", "pello osorio", "martin fontalvo", "angel trujillo cantaautor", "andres martinez paez", "moncho bastidas", "conquistadores de la corona", "daniel calveti", "marcos vidal", "jaci velasquez", "ruth mixter", "alex zurdo", "marcos brunet", "santiago benavides", "roberto orellana", "stanislao marino", "manuel bonilla", "oscar medina", "vino nuevo", "crystal lewis", "voceros de cristo", "israel new breed", "israel houghton", "virginia brito", "avivamiento espiritual", "julio elias", "essential worship", "adoracion la ibi", "renan carias", "los voceros de cristo", "los hermanos alvarado", "miguel cassina", "maranatha latin", "luigi castro", "leonel tuchez", "doris machin", "luis enrique espinosa", "erick porta", "edgar rocha", "alejandro del bosque", "danilo ordonez", "isabelle valdez", "johan y sofi", "samuel troc", "mariannah y diego", "nestor monterroza", "nestor monterrosa", "ovidio aguilar", "ramon bolano", "miguel angel cana", "edilsa segura", "nilson arrieta", "salmista doshor", "pedro pablo quintero", "el philippe", "harold velazquez", "jairon high", "la cuarta tribu", "jey avila", "nelk funez", "rafa dj el cantante de la champeta cristiana", "el combo del rey", "giovanni rios", "jose papo rivera", "puchi colon", "oro de ofir", "los redimidos de jesucristo", "blas m buelvas", "hermanos alvarado", "papo rivera", "paul wilbur", "don moen", "ron kenoly", "nimsy lopez"], "ARTISTS_CANAL": ["luis santiago", "benjamin rivera", "alejandro alonso", "ruth rios", "gladys munoz", "nena leal", "peregrinos y extranjeros", "llamada final", "inspiracion worship", "fermin garcia", "lead", "triple seven", "julissa", "rene gonzalez", "valivan", "3 palavrinhas", "saddleback kids", "rojo", "barak", "living", "elevation", "bethel", "un corazon", "su presencia", "montesanto", "generacion 12", "enlace", "ccn", "torre fuerte", "alfareros", "rescate", "alex sampedro", "annette moreno", "cesar castellanos", "en espiritu y en verdad", "juan carlos ortiz", "lucas marquez", "lucia parker", "majo solis", "pescao vivo", "rabito", "samuel hernandez", "sarai rivera", "bengie", "gabriel rodriguez emc", "niko eme", "viraje", "nxtwave", "twice", "lirios", "eccos", "dariana", "crowder", "cain", "unspoken", "terrian", "sondae", "hillari", "doe", "kb", "leeland", "newsboys", "skillet", "armando sanchez", "luis campos", "los del camino", "bolanito", "alex mosquera", "angel trujillo", "funky", "camino de vida", "aliento", "ruth campos", "julio miguel", "samu robles", "coros pentecostales", "rabito", "blest", "yamilka", "creyente 7", "world worship", "linaje escogido", "rafael zapata", "jorge lozano", "rolando garcia", "joel rocco", "luis puello", "edwin hernandez", "hector fuentes", "alberto cordoba", "pastor rafael rojas"], "BLOCK": ["adios frida kahlo", "bad bunny", "karol g", "j balvin", "maluma", "ozuna", "daddy yankee", "anuel", "feid", "rauw alejandro", "myke towers", "nicky jam", "wisin", "yandel", "don omar", "arcangel", "de la ghetto", "jhayco", "jhay cortez", "sech", "blessd", "ryan castro", "kevin roldan", "j alvarez", "zion y lennox", "jowell y randy", "cosculluela", "tito el bambino", "ivy queen", "natti natasha", "lunay", "chencho corleone", "eladio carrion", "young miko", "tokischa", "el alfa", "bryant myers", "justin quiles", "lenny tavarez", "dalex", "nengo flow", "jory boy", "kendo kaponi", "quevedo", "bizarrap", "duki", "maria becerra", "nicki nicole", "anitta", "becky g", "rosalia", "piso 21", "manuel turizo", "greeicy", "mike bahia", "cali y el dandee", "sebastian yatra", "la insuperable", "bad gyal", "peso pluma", "natanael cano", "fuerza regida", "junior h", "grupo frontera", "carin leon", "christian nodal", "gerardo ortiz", "julion alvarez", "banda ms", "banda el recodo", "los tigres del norte", "vicente fernandez", "alejandro fernandez", "los bukis", "los temerarios", "marco antonio solis", "eslabon armado", "grupo firme", "calibre 50", "los angeles azules", "intocable", "jessi uribe", "paola jara", "yeison jimenez", "pipe bueno", "luis alfonso", "arelys henao", "el andariego", "galy galiano", "giovanny ayala", "dario gomez", "jhonny rivera", "jhon alex castano", "silvestre dangond", "diomedes diaz", "jorge celedon", "binomio de oro", "peter manjarres", "poncho zuleta", "martin elias", "kaleth morales", "ivan villazon", "los diablitos", "los inquietos", "carlos vives", "pastor lopez", "rodolfo aicardi", "la sonora dinamita", "joe arroyo", "grupo niche", "guayacan", "romeo santos", "aventura", "prince royce", "marc anthony", "frank reyes", "anthony santos", "raulin rodriguez", "zacarias ferreira", "yoskar sarante", "el chaval", "tono rosario", "elvis crespo", "olga tanon", "wilfrido vargas", "frankie ruiz", "hector lavoe", "celia cruz", "willie colon", "oscar d leon", "el gran combo", "eddie santiago", "jerry rivera", "gilberto santa rosa", "victor manuelle", "tito rojas", "adanies diaz", "pacho arroyo", "el zaino", "el mantenio", "shakira", "chayanne", "ricky martin", "enrique iglesias", "luis miguel", "juan gabriel", "ana gabriel", "ricardo arjona", "alejandro sanz", "reik", "jesus navarro", "morat", "jesse y joy", "mau y ricky", "ha ash", "sin bandera", "kany garcia", "juanes", "fonseca", "andres cepeda", "thalia", "paulina rubio", "gloria trevi", "gloria estefan", "soda stereo", "gustavo cerati", "enanitos verdes", "hombres g", "heroes del silencio", "caifanes", "cafe tacvba", "aterciopelados", "taylor swift", "ed sheeran", "the weeknd", "dua lipa", "bruno mars", "ariana grande", "billie eilish", "justin bieber", "rihanna", "beyonce", "eminem", "coldplay", "imagine dragons", "maroon 5", "michael jackson", "metallica", "ac dc", "guns n roses", "bon jovi", "perreo", "narcocorrido*", "corridos tumbados", "corrido tumbado", "tiraera", "borracho", "borrachera", "cerveza", "aguardiente", "tequila", "whisky", "guaro", "cantina", "despecho", "despechad*", "sexy", "sensual", "twerk", "explicit", "puta", "perra", "verga", "chingada", "mierda", "fuck", "bitch"], "RABITO": "\\b(melodias|dejame contigo|conmigo en algun lugar|dame dios la calma|amante latino|adios mi linda mama|sabes que te espero|debes creerme|por tu silencio|sigue a mi lado|hace tiempo termino|no me marchare|marta es solo|un hombre enamorado|amarte amarte|a mi vieja casa|ayuda a un nino|tus ojos quisieron|que alguien te ame|soy un perdedor|estrechandome|un hombre solo y mio|amor no me abandones|sabado un dia feliz|perfidia|el idiota|charleston|con mi carino te vas|tu juego termino|un sueno una mujer|una excelente mujer|flor de la canela|un tonto mas|que barbaridad|volver a empezar|puertas de mi corazon|catalina|quiero ser como un nino|tu mano una vez mas|carino de una muchach|te ame tanto|amo tu retrato)|\\b19[67]\\d\\b", "CATOLICO": " ((musica|musicas|canto|cantos|cancion|canciones|alabanza|alabanzas|adoracion|coro|coros|himnos|himno|mix|playlist|oracion|oraciones) (cristianas? )?(y )?catolic[oa]s?|catolic[oa]s? (de adoracion|de alabanza|mix|playlist)|(santa|santo) (misa|rosario)|rezo del rosario|cantos? (de|para) (la )?misa|canciones (de|para) (la )?misa|ave maria|(santisima )?virgen maria|adoracion eucaristica|santisimo sacramento|exposicion del santisimo|coronilla|hakuna|harpa dei|jesed|ain karem|yuli y josh|martin valverde|cristobal fones|frei gilson|padre marcelo rossi|verbum panis) ", "SECTAS": " (iglesia de dios todopoderoso|evangelio de la descension del reino|evangelio del descenso del reino|church of almighty god|igreja de deus todo poderoso|relampago oriental|testigos de jehova|jehova s witnesses|jw org|jw broadcasting|jw music|iglesia la luz del mundo|lldm|santos de los ultimos dias|mormon(es)?|tabernacle choir|coro del tabernaculo|creciendo en gracia|pare de sufrir|la voz de la piedra angular) ", "ESC": {"edwinhernandez": ["La Venida De Cristo", "Coros Alegres", "Coros Clasicos", "El Corrido De Daniel", "La Fe Mueve Montañas", "La Historia Del Apostol Pablo", "No Tengo Fuerzas", "Orando En Silencio", "Por El Mundo Caminaba", "Toma Tu Decisión", "Dios Está Ahí", "Basta Ya", "El Mensaje Del Evangelio", "Gracias Señor", "Jovenes Alegres", "Precio De Sangre", "El Secreto de Sanson", "Diablo Enojado", "Volar Al Cielo", "El Regreso Del Hijo Pródigo", "Seguiré Cantando", "La Samaritana", "Valle de Los Huesos Secos", "Mujeres Llenas Del Poder De Dios", "Ante Dios", "La Venganza De Sanson", "El Milagro En La Hermosa", "Con Manos Alzadas", "Los 3 Hebreos", "Gracias Te Doy Señor", "Sanson III", "Solo 4 Minutos Faltaban", "La Hipocresía", "Ven", "El Error De Sanson", "Por Que Fallé", "Deseando Ayuda", "La Envidia"], "miguelangelcana": ["Cristiano o Fariseo", "El Púlpito de las mentiras", "Perdonados que No perdonan", "El pecado de señalar", "De Rodillas pero Soberbios", "La Iglesia de las apariencias", "A quien estás siguiendo", "El evangelio de la conveniencia", "Predicando lo que no vivimos", "Cuando la religión crucifica", "De Cero y con Dios", "Una Cita con el Dueño de la Vida", "El día que Jesús fue expulsado de una iglesia", "Y si Jesús llegara vestido como yo?", "Dios vio las lágrimas que nadie vio", "El Hombre que fue Rechazado por la Iglesia", "El Médico dijo No Pero Dios dijo Sí", "Dios también se acuerda de los olvidados", "Mi refugio en la tormenta", "A solas con el Padre", "No juzgues antes de tiempo", "Aquella noche hablé con Dios", "La Gloria Siempre Será de Dios", "Jesús si se habría sentado conmigo", "Todos Oraron, Nadie ayudó", "El hermano que nadie visitó", "Con Biblia en la mano y odio en el corazón", "El enemigo celebró demasiado pronto", "Gedeón, el valiente de Dios", "Job, cuando todo se perdió", "El Gigante Cayó", "Lázaro, ven fuera", "Levanta los Muros", "El clamor de Bartimeo", "Levántate y anda", "Junto al camino", "La orilla de su manto", "El jardín que perdimos", "Caín y Abel, Cuando la envidia habla", "Lejos del altar", "Solo Dios tiene la última palabra", "Salí del legalismo"]}, "SOLO_ESTAS": {"grupoinspiracion": [["El Espíritu De Dios Está En Este Lugar", "TpIxiDfOqzo", 464, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["David, David Danzaba", "0mqmnm6Z-jQ", 232, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Aleluya", "9H2lE7RFIws", 274, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Él Me Levantará", "XndGPmXmFv4", 409, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["En El Nombre De Jesús", "cScpJuFKabQ", 275, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Hazme Brillar, Señor", "brsH_qsaY0A", 518, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["El Señor Es Mi Rey", "-BeiPRFphcw", 305, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Mi Corazón Está Dispuesto", "wrr9ljmZrj0", 228, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Te Adoraré", "XOzoUJ8hbDA", 304, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Cuánto Te Anhelo", "Iv3JiVWMm9Y", 409, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Joel 2:16-19", "jH_hm2brvIc", 379, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Poderoso", "B64B-ED2HsE", 178, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Que Tu Gloria (con Fito Delgado)", "0eHUpXHrZXE", 411, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Él Es Grande", "ENc_6lag4Ec", 320, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Tú Has Cambiado", "O58olGrVQe0", 281, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Exaltemos A Cristo", "nS5K4Gtvx_o", 368, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Precioso Espíritu De Dios", "RwWG28c5kVo", 310, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Consolador", "Q18KmCxYS9I", 552, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Que Tu Gloria Llene Este Lugar", "nf45yNe8CUA", 358, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Majestuoso Dios", "HCdq_euEbLI", 380, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Regocíjate Y Canta", "rD3lAxYbP9Y", 328, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Con Su Poder Se Levantó", "Wmez-rmJxW8", 240, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Gózate", "HIVhq0JYmZM", 216, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["El Tiempo Es Hoy", "u2rujZYZkWQ", 300, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Por Todo Lo Que Hiciste En Mí", "ZNSGA4cQaE4", 128, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Canta Aleluya", "aUQA0uPe7X8", 189, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Todopoderoso", "CC49cAFRido", 247, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Cantando Y Danzando", "x9gM0k-90yU", 298, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Solo En Cristo", "NLbQ4ysiiR0", 253, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Tu Amor", "rJGynNeb0V4", 321, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Exalto Tu Nombre", "9SRiorXJlV4", 361, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Te Alabaré", "COYyuvC-5T8", 282, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Jehová Es Dios Poderoso", "TPk95XUUsRA", 271, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["El Ejército De Dios", "d316_XwX4iI", 223, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Conquistemos Las Naciones Para Cristo", "cUw-TtR5WQ8", 236, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Te Alabaré, Señor", "SV4lDrkH4vM", 303, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Espíritu Eres Real", "s3suEeeZoWY", 397, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Manda El Fuego", "BhDwkgIYsPM", 572, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Cántico Profético", "xxgDTJpmOjo", 404, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Derrama Tu Lluvia", "4pGOCaIFat0", 429, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Hay Victoria", "ifmRQ8NkRhI", 550, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Quiero Adorarte", "07SnAI7sb80", 291, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Tú Eres Mi Dios", "VpnLl_ZqoKs", 342, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Tu Presencia, Señor", "9PDm2ZgnML4", 231, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Perfume Agradable", "loo9JCQEKe8", 247, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Me Gozaré", "o2_kRKnnBG4", 360, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Al Sonar De los Panderos", "xj3dbY4GKpU", 263, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Canta Al Señor", "sh0gshO8dj0", 179, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Mi Copa Está Rebosando", "D4h2qVi5_ds", 252, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Tú Eres Santo", "bDaLApamiWk", 344, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Declaramos Hoy Tu Santidad", "ltlB9nOpBHQ", 397, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Conquistaremos Las Naciones", "4kYPr-Akmtk", 323, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Venimos Cantando", "gnc9F3Yahkw", 218, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Con Júbilo Cantamos", "RTfMhVZMPIw", 237, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Jesús, El Mesías", "AOAcnyaoWZw", 157, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Yo Soy Libre", "TTFOycRGjT8", 364, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["El Espíritu De Dios Me Ha Hecho Libre", "OegxqALU5y0", 296, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Santo Eres Tú, Señor", "3xrisB5IqDw", 396, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["Ven, Señor Jesús", "2tnP4I2BgKk", 501, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"], ["En La Presencia Del Señor Hay Libertad", "hIQ7Ab0sAZs", 494, "https://yt3.googleusercontent.com/W2PkrB8gAmdo8fsWOJogEs3wn6vX_6YxIWPut1tpWnWVB79HPe-9nAso9yYje1X4PomHVLxLBYlr11Pqjw=w544-h544-l90-rj"]], "fermingarcia": [["Quiero Llenar (En Vivo)", "IDaNNHAWjQA", 214, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["¡Oh Cuán Dulce! (En Vivo)", "2SEPR4FI8V4", 262, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Solo de Jesús la Sangre (En Vivo)", "0pCKUCY4zI0", 192, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Cántale al Señor (En Vivo)", "Dv9BEbiewdw", 197, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Es Cristo la Roca (En Vivo)", "UGxu0yL8e7c", 173, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Ayer, Hoy y Siempre (En Vivo)", "x_8DZhacruY", 243, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Mi Oración (En Vivo)", "C-wdi06vxtc", 172, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Él Cuida de Mí (En Vivo)", "NuqInVkXsB0", 223, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Al Único Dios (En Vivo)", "u1vc_W0ktXk", 206, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Jesucristo Sea Glorificado (En Vivo)", "W2vsYvOUPrg", 260, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Santo, Santo, Santo (En Vivo)", "OcwiMCmhLH4", 295, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Tomaremos la Tierra (En Vivo)", "0xkGUb_bIzI", 230, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Más Que Vencedor (En Vivo)", "Rx33ZrYrXnE", 411, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Grande Eres Tú (En Vivo)", "X2R6MkmjQOE", 284, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Dios Mío Yo Te Buscaré (En Vivo)", "cwLwqLUInpA", 218, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Con Alegría (En Vivo)", "2hYgiFHsDEw", 297, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Me Entrego a Ti (En Vivo)", "cVq-DmzgOnQ", 347, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Gracias Mi Señor (En Vivo)", "3QTywmanHIw", 319, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Tú Eres Amor (En Vivo)", "b9lN2QXnnqE", 310, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Eres Digno (En Vivo)", "ysv6J3cAxII", 269, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Eres Excelso (En Vivo)", "zyDvvR64LoQ", 284, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Con Mi Dios (En Vivo)", "iWgweqm_--g", 271, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Toda la Casa de Israel (En Vivo)", "CqcWK8VtbDM", 148, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Cantemos a Jesús (En Vivo)", "hLT2tLxBHOI", 186, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Te Proclamamos Rey y Señor (En Vivo)", "80u6_J5cbvY", 184, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Excelente Es Tu Nombre (En Vivo)", "LSIsxynK8S0", 260, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Te Adoro (En Vivo)", "7FtRIuAnPiI", 234, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Con Mis Labios (En Vivo)", "LeRZhdNlY3s", 232, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Abba Padre (En Vivo)", "28sHHs9aMGU", 286, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"], ["Hoy Quiebro Mi Alabastro (En Vivo)", "T3s7mptAFJI", 223, "https://yt3.googleusercontent.com/-DUs-Fshse20Dm8TShjiI9uXhJTe4XrDv_QjOJ0e1NupY_ZRLdaVjwwlOc9jo3l0-IVdeloBq96Ks-u5aA=w544-h544-l90-rj"]]}, "AJ_DISCOS": ["OLAK5uy_nN8AGOBX_-n5kHghMIbLGwNK2GfkLL_Zk", "OLAK5uy_k1ynXNhjevbU-7Yhtcw67T_SWNi3_aArI", "OLAK5uy_mgBQpiZmIeZEtS3eRHqf-M6eTSm33-Ujo", "OLAK5uy_nfwSu7gkHRUMWDVEtKIGFOSBuWQ80Jvnw", "OLAK5uy_lBOI6m3bx4ZOLZQYTDAkAfCm6pw8VRrWQ", "OLAK5uy_nslUfbRxX3ZNN48TiMb5R6Iq9AwmVDILs", "OLAK5uy_mI_hPeQRRjzOJ7t9X_Bdf_yeyQByzsevU", "OLAK5uy_mFIH-l12__UC4UN330XDwtjlWrSPfojwA", "OLAK5uy_ms93z33RfCQicbRqFIJv4IWyaZG4C2FBw", "OLAK5uy_kzAcFObbroCXadeGqDp6tF0CXx-uhWkHI", "OLAK5uy_nz2ZnepYZchpdCx6909TjadlEg0mzeCWk", "OLAK5uy_n5-430VzvPxnucnEZmhbWU-BMEn51HOHE", "OLAK5uy_kPVBw4BQIuR_oS2VqgLuBqDwg67jnYhW8", "OLAK5uy_kdokEU9qFIftibggcUr-GaBnzLJ6hiqs4", "OLAK5uy_kLK2XbQsojoYX_e1fKZ-be6kjTB22KjyA", "OLAK5uy_nxSYa8Vap5MLguyYcj8HvVOSis9hRJWXo", "OLAK5uy_m3rQj8w9KS67KKqUWwWNdEgH0RGaxHPjw", "OLAK5uy_n9YsWjEeNI8-rk6B_NDuzMrO24Lh7ltLY", "OLAK5uy_k6HBN3e4pJDu4F8Wrd3gZllrUo01_C9Kg", "OLAK5uy_mXRbDopRC4CIHt_oEVwekLQMPvzIpttEE", "OLAK5uy_m-1Al5mkM7mCNKDNANEfSvyunZcbAcG_8", "OLAK5uy_mxd8fJcXbNTMVDoUZBob88RxsrQPQ3RKE", "OLAK5uy_kH1MdQehbadOTeuQhCPgw18oexVGBOKZc", "OLAK5uy_mv0NSpdlaRp6GQ37W40oO8Put21lSZ9Vw", "OLAK5uy_kdOD_7jSIxLxKDGbFBPTS-NUjkXcP6-J4", "OLAK5uy_mYn0lilYSiGb_IKRdDcuXxnnQFKFNuwV4", "OLAK5uy_lY_XkOsR9QIWKNFk7bT0gSAfDndsTciKY", "OLAK5uy_nbhmkecHmKppIFFvuY7cOl8_75iDoBf7s", "OLAK5uy_nn-PC9K6X4kVqqy4CMh9v4zalhGaPilTw", "OLAK5uy_m0P3Vq9sgsojErr-UXwmptJG5JRD4WaLM", "OLAK5uy_m5C2UDMDbK7LjE0jkQx4Ga23kpWDklEhA", "OLAK5uy_lgSlb7etPPM91efrNAxPTI-409ygW4Qqo", "OLAK5uy_nrJ2bWsXW1l9s0g5Ix_wwGX_exJLumhI8", "OLAK5uy_n95bqIpKlcjbaLJQm4dnjqmw4FGtzxDOg", "OLAK5uy_lhxtg-8-5Hv4MVhuV8-csiskC5bW3IOsM", "OLAK5uy_lAsQ2cSoBqoXmooGYeEluLMct5CA4M_s8", "OLAK5uy_kwir_Py7Cv2DY0pBkBLI90is7bRzrW0e4", "OLAK5uy_l7VgDoN3TTbNwMMASoT1KJwQ4afPkBjQQ", "OLAK5uy_li9LAI_nL15CqX_PSSdjpdRUy8R5kWLAk", "OLAK5uy_kHtwKlsdHiS2mS1tBFbJc8o30ozyuBbu0", "OLAK5uy_nE2zUVmIBODnA6DmjYXNCqZTdPAJFq5O0", "OLAK5uy_lDzW8nOJQxY2Aitfs4syNjkPjB1vLz8Y8", "OLAK5uy_nQV8JJ0eu0D0dXdM9gLgXT6gpVkyAm1uE"], "AJ_LISTAS": ["PLvl1uMrPdCZMcYdn8p8PsE_uO9RPay5U8", "PLIEYJdCxSXuOhuqXPod8weo9_3e3wRdFK", "PLjHTKsnl473Ccw8z_3n7hJPrGDINHwqiv"], "AJ_CANCIONES": ["fE3rkjndlIc", "yh4KewcwHBc", "UxY0UJAnT3w", "ZOj0ixB_jMs", "et3Sn9E1Qco", "wrJdYpEpm1Q", "D8LlVLvUsgY", "qFMvE4Ibj_4", "GLUxyDAszE4", "A4wF0Zp6my8", "jQ5YqZ2R0FE", "7iLesSbQVlQ", "XCdxKQqeuAo", "01a3GW3wJjY", "oAvsst-ZHyc", "D2x1kcWD5bU", "UkJ93UUyl48", "EDkI2wZic1Q", "CAOrk5dhZeI", "pfLViM5o4to", "YbVA17c-BNE", "Xd0gw9bPVSs", "AQ4Zy5rFfng", "YCll675nRvc", "ZE_jzqcfVwo", "10rEN2Saps4", "4Osb2VyLO64", "83JBPazfVko", "tkeg6x2jXTs", "Ue48ULl5elo", "qHKwbzP0mLw", "8pkQHtpQguE", "QIQyQ61niSk", "lUd9pLiK8AQ", "UbWo3VG_psI", "dSqQvdrKmyw", "Ou7fxypdFfk", "laPvaGKcVXY", "E8vBKP2Pdpo", "P8jW5KgPVkE", "MJEnhDIXvMY", "_XccHzn5ZnA", "uyCohC6u4ms", "1sa1A4MPrDA", "jg5TcRUr8mw", "OBRx_51_XpU", "Gw6KRGrDEK4", "-lgBoyc5Nmg", "l6zSCIMsjtQ", "e70qj6vf3O8", "h_HQL_jjnZU", "HcnWaszaj80", "A5V3SFktBYs", "nlai9XNxNuI", "xOQhKB_8xdI", "JSGUWTEFlWQ", "KeRYOgwHzCc", "RLbzlpiRCI4", "RnuxxChLXgw", "gSjIq_B5QfY", "m7j4Qt46XQM", "Hr4RMIctkuw", "TporRTYs_vE", "0wW-3yUwlbA", "j-LtXMJO90g", "JcBYL09VHxc", "UE5k4-f-Hls", "iF8Y7O6rYn8", "PNcJ6m3e1dc", "WDWJackBTls", "EfidUE_8Nqc", "jkOyZuZkBLQ", "YB_G2ifWwKw", "7ZSRNKdfPo4", "E5ENOdBGnDM", "-x0in2NNL7w", "h3zWZGRobR4", "HWkfr4FuDik", "hfK4OaI1870", "1bPinqMPK8Y", "ES6fViqiCic", "EWpBOqthoXU", "BDWxr6PBrvI", "gh4MdDn8pW0", "0erwAmLT0as", "KYgVbPZOzCc", "uOqhzCIO3Es", "eVq9nNB2RC0", "pjJLaymVoh8", "C17hJrcLFwE", "Z2MffU_vbgs", "l8_hyINpPWo", "RBpiDPoRW2U", "usfFKlfmjDM", "WqtGOnaknAw", "3yX3AlXKeV0", "Tf8BkHKnLtM", "izrcW2Uhchc", "ceIUQ8Zpsc4", "MCD1FdmmB3c", "1JkzvqI9c24", "oLOGMW9wq1Q", "QaQW4YNPF-0", "MAtIIoD5S04", "EeKw55EqByE", "dFocsiNKsoM", "s0DujzpJsd8", "EKwJ9yhJ_7M", "FIBfrnRVwV8", "dRx1Eji43Nk", "OFZvv_IyKac", "lOWg-ynRQ5U", "H8SIC423Lws", "UBv18c0AxBg", "rwoEKizcqIc", "nDl9tlDU9d0", "Jmk2aNF0MuE", "Q_ra7bAsfvk", "HcHIYGRkZME", "KGIxlUg60YU", "9gjM4H2Zeio", "B91DPdn3xvM", "dj4d8Iu5fQg", "_iWoRCoenaQ", "HBc8gVK_HTo", "fEIVzHRWw5k", "YPWdxEexHx8", "s33g0C-YdGE", "obI10JBS7ns", "pXZdAAI0Wus", "DcH7u_kA-B0", "p2e3OuyhclU", "sizekN1BIBU", "xAQyCg7X11o", "ppsc3O9NWns", "1s9RDjZmwH4", "Tt0T-jac1NY", "8vpXcpdHTqY", "eeKo9AlAXwo", "m3rrndZDgBs", "xk32bgZmLgc", "3qHeOT4Bjxk", "bk-2Q1DjYPs", "VDMhnEfl5gg", "Ea_WKPNP71U", "y26xeEhSK3U", "eOOZkHvUTmQ", "_31TCubPchY", "YGRLVjt1WZY", "h8Qio_v1H3Q", "5QNF8Xqjwr0", "TcsEcWeJGVE", "QTXaovC5DOE", "867kCSityUE", "qHkmVx1MPhY", "xNMT8c5HiBk", "3tsBNsPtq08", "FizaYHngE1Q", "xCrQ3aNc5nA", "m5CUCHOKmdY", "NfBnvJWiD6I", "MAvcObtfPw8", "x2aNxxo4Wds", "9tqrD_ixtic", "07l3cwSMybs", "NcMQI3B9Ofo", "K_ffAX3WK8A", "-yY2WYAhte0", "-85Enn9JKpE", "YTcI5kFS41k", "1PNZy5lzsSA", "7UksxFrSwLs", "QrihxhYFUVc", "MKjyLNbL2BM", "_TfKd5Phek8", "qcLJkopZN9c", "7NlyjLhAK_g", "Ta09GiB-5Fk", "nP-g599vmso", "J0qaBAsNaX4", "ws7xYK4ppfw", "izRUHtkvWsk", "L5p3RcP-k_s", "Ze6PRqXVZSE", "AHHOgrMLca0", "yiJkpuWT4lI", "P83uuuBYqd4", "uU3SU1cP7EU", "jT7Dycl59Lw", "uNi356hqm_I", "MOcH6n-lMZQ", "hfrzROdVHWo", "-HMYJr-hqFg", "9GXi8eLG6Ss", "C0F9lsHOzo4", "VB7IiLiBsSw", "P4xjEJI3-Sc", "XtPA2dqtK94", "Kk1rgfV3GWE", "7de9257B7lM", "DvQy4LAiC8U", "e1z2bNm874E", "QR8ZpE6B3oY", "jTVjW31eUCI", "metVqqEd1Bk", "9OBIa0HloI8", "sWAskRsLzsc", "s2TCSZ1ZV6A", "IMQ2jJhVqko", "hbVjU3UYE6k", "B--4ukUbyj8", "7Ys6ull2ilg", "cCG6FSeMiks", "zjBFzWWQRho", "54lBUtfBUbY", "xhVhgf1jMuE", "nDoWUM91098", "_QI00vb1yRM", "oZ_7wW3TeN0", "xV0NdU9C7Ds", "HEf6ydWuNM8", "1t1PgmBq9kI", "cH9EBNODOMc", "WrZpIk8cyng", "Siq78K1iq-s", "rxIq5ml-aZM", "pHx4VlgPAuM", "PI5PmYyoch4", "oWaJwDIyk9w", "64mZz65W5bg", "peDy4Vmsqwo", "UAyDi2dB5lI", "cZ0lHqlOp70", "T7kgYtm_GwI", "cZE1nEk6Z44", "F0YbbIsULfM", "_-nAi_WuTIs", "80miGL9yslo", "DIq-JPFqKnM", "fv06Rrx96Mw", "lAX6LrjgVHc", "4DvPxgfqoig", "c5WZxvBEU1A", "5cV2OhDl8ps", "6xd5bhZEuRE", "AHulCNSci00", "Lgv0_J5bHEw", "JSmkd-ib710", "yk22goXH7B8", "Hn0U_jjDAmw", "FAJ9b4wHMFw", "YfQN89FBVtg", "myF-yXkoR-E", "7Q6FTQy1Cno", "7nrv-h7n2Gw", "KDNRDMTIcYg", "okOT71wERQg", "K8lM1cDtuzI", "DFe6Z9lqXOQ", "KtdOOSaBdHk", "sLn4kKZnwpo", "GYcLuqNCJxU", "OnDIoSMOiaU", "lCHseI0xL4U", "sV3AKeQtIpY", "Lza3zFxR6DM", "0PXA6WvlK6o", "ZrLWOJRtOck", "ZTHrgCnuq1g", "mbWH8jVPKLQ", "jNI8x12SLWs", "BgaY03piluE", "uACmRsPr0qw", "YeGHfh2-iiY", "00u_6UY4YCE", "03cTHZr1WpQ", "q0JSqHwEh8Q", "yFgnfMASfrc", "DlfdOVL1aWs", "OKdmIp93t4U", "vvYmb-bYeDw", "kS_rjf6loiU", "Hg7d3SeWzo0", "GCJcPe9AvyU", "Fwg9EnPOT7Q", "Hzlh8b1B_UY", "nUnBWhSuM-w", "VeTo4fghvqI", "ZmdBZhcAThs", "KlF04uWrI9U", "TD2PaRYZ29M", "HHsjO8OYQ4c", "Sfwf2INHTJ4", "WXyZniCGs-c", "tm7Q2KA7F2s", "0BWh1OHId9U", "QjNCQ4oKegE", "VTrBIlss2ho", "2xZa6WUNwyg", "p4mFFeqHTtA", "93SQyNPt91o", "6VGM1IENUkU", "kH2EH1XPJzg", "kRXxAw13Hhs", "6o5EgUzd4Go", "3qjpalEY2Q8", "6AtulHNIalU", "n-QRNUJtVYI", "bvxi80W6k4Q", "Gu7IvesZfQY", "6zHXneP0zPU", "JbOJXy089tQ", "PP1lVz70-dI", "D4A_5fA_gXI", "TK-_ITEdGfE", "tbqgQpSvoWU", "KTN86PO7HBs", "xKAo4xIYH10", "fFAYuN_O2gY", "gKtf5RgNX6c", "VihM4l4F0vE", "iCu7mQ59jbk", "VhURRCRrO5U", "eM2f3cplel8", "liYsTq4Uclw", "-TWKWPdbR1g", "vuTA-ED-Zhs", "mHJl-t3Oc6U", "GA_x_EmWK6c", "g2ODaqxpMoo", "XF0c2FzFt9w", "RD48gc2ijbU", "xdIpd89JaOk", "PY__VqO5O6Q", "HHZXtK4D2nA", "St2xmaNX8VU", "kLj860rbkvw", "Jiow8oLLalw", "n_P5506cRps", "RUJ2jpuiwjU", "88DLJiCtrhg", "KJHq_csCEr4", "GraZldrlZQg", "cJp1xVqe0fI", "fs-upEMfESs", "F01nDVZiNCI", "GbdRXjVdzZI", "-qIqPr3Ye-Q", "o3r9easP6cA", "KsS4gt-dHWo", "uZhyq6ir_g0", "sJbYADkU7oU", "dHIgXyzBwYE", "4ovwVRRN92I", "fWD9MmRyVzc", "LagQEqs_QbM", "X7LMd2AxDTM", "8x6pp4dvZ5Q", "kfbHcd2DGP4", "hV8uSlreNI0", "5Bxzd57xD9E", "EyDF2l_Q3RI", "QrFNW37DnUs", "aTpOFRWe3pU", "hdx7c3zRhjw", "x3Xbvyogv0I", "VGU9A6clSD8", "zbinsPLa6OA", "7UFj5SqdJms", "Zpk_TEvojT0", "oTGhO5y8HwY", "btTkJ-8UB3M", "OCzcdQ4Xu2c", "7_AlSvkyTUw", "KISW36OpgkY", "C6LksXnk9IA", "F7Ak6NcbDmo", "_e-x-Y7yg44", "0c_cIasIISY", "yyEdwx-aiJg", "zMFtNjwuPbc", "r53oQxVdA_E", "farnn5LPpg0", "zdm4jaKIumk", "tcavddiobhg", "ydg4iwcoSzs", "MnkHG_nzGIo", "zqP180Fpl-E", "2N1fNjH390s", "_rrxfQgcRaU", "tMPJII_3w54", "Bt1ftb51vlw", "eVvVZC10hoo", "gNR6giUUy7Y", "BTsfxgzzgLM", "rerwbe_2bfw", "YMatuYboxkU", "wySXp3jx5R8", "OawM0c6Q3mA", "8ChPSHEr2jc", "ZgZc9d7wE_I"], "AJ_CANALES": ["UCpXjKq1Xb5FkEVyL6Iy-jQQ", "UCTZcNEKq9DZFpk4B1R07BWQ", "UCXivM8avf0vmLLZoDEolSsw", "UCQ75UXGU38plidAHDvaEDew", "UC4TAnNu5g_gJ0zOycerzEmw", "UCK0Dh11RtAHb0YgivWJT3Yw", "UCTXGFDaEyz1akZGXlV8eEYA", "UC_FwHFk2ZX-Az1XXW_Btn6Q", "UCCDnbXAU5bcfWWxhSmZswwA", "UCVCRfmMJ3RUJIn3PlcIhgXg", "UCuPCQPZQRDe_6y07BbIyQuw", "UC4tHrgE1CKaOuKt8IRd2Q_g", "UCAq0pFGa2w9SjxOq0ZxKVIw", "UCzgxx_DM2Dcb9Y1spb9mUJA", "UC4vmTk2ef0T5utotwS2Gx6g", "UCfZN8Fkc_2FmEHKnN-BXZSQ", "UCBC6JSITLTlueLYJxmeL31g", "UCqRktoc-bYidURK3nj2KUHA"], "SOLO": ["losdelcamino", "OLAK5uy_nm9jEoesXRDkyje9LJ_cjxVYIat7iHI2U"]};
const YT = 'https://www.youtube.com', MIN = 60000, HORA = 60 * MIN;
const espera = ms => new Promise(r => setTimeout(r, ms));

// ------------------------------------------------------------ pedir por internet
function http(met, url, cab, cuerpo) {
  return new Promise((ok, mal) => NAT.http(met, url, cab || {}, cuerpo || '', (cod, txt, fin) => cod > 0 ? ok({cod, txt: txt || '', fin: fin || url}) : mal(new Error(txt || 'Sin internet'))));
}
let pausaHasta = 0;
const frenado = () => Date.now() < pausaHasta;
function frenar(e) { pausaHasta = Math.max(pausaHasta, Date.now() + (/HTML|429/.test(String(e && e.message)) ? 15 : 1) * MIN); }

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0';
const UAV = 'com.google.visionos.youtube/1.04(RealityDevice17,1; U; CPU visionOS 26_6_0 like Mac OS X; es_CO)';
const WEB = {clientName: 'WEB', clientVersion: '2.20260805.01.00', platform: 'DESKTOP'};
const REMIX = {clientName: 'WEB_REMIX', clientVersion: '1.20260804.16.00', platform: 'DESKTOP'};
const VISION = {clientName: 'VISIONOS', clientVersion: '1.04', clientScreen: 'WATCH', platform: 'MOBILE', deviceMake: 'Apple', deviceModel: 'RealityDevice17,1', osName: 'visionOS', osVersion: '26.6.0.23O770', utcOffsetMinutes: 0};
let visita = null, visitaT = 0;

// si YouTube dijo «demasiados pedidos», insistir alarga el castigo: solo se prueba uno cada minuto (lo que la persona toca para oír sí pasa)
// YouTube y YouTube Music van aparte. Con la puerta cerrada se contesta «no» de una (así la app le pregunta enseguida al servidor
// en vez de esperar 8 segundos el rechazo) y por detrás va UN pedido de prueba: si pasa, se abre para todos
const puertas = {}; let calma = false;
try { const g = JSON.parse(NAT.leer('freno') || '{}'); for (const k in g) if (Date.now() - g[k] < 20 * MIN) { puertas[k] = {no: true, desde: 0, curso: null}; calma = true; } } catch (e) {}
const apuntarFreno = () => { const g = {}; for (const k in puertas) if (puertas[k].no) g[k] = Date.now(); NAT.guardar('freno', JSON.stringify(g)); };
async function tubo(punto, cuerpo, cli, extra) {
  const p = puertas[cli === REMIX ? 'm' : 'y'] || (puertas[cli === REMIX ? 'm' : 'y'] = {no: false, desde: 0, curso: null});
  if (p.no && punto !== 'player') {
    if (!p.curso && Date.now() >= p.desde) { p.desde = Date.now() + 30000; p.curso = mandar(punto, cuerpo, cli, extra, p).catch(() => {}).then(() => { p.curso = null; }); }
    throw new Error('YouTube está pidiendo una pausa en este internet. Prueba en unos minutos.');
  }
  return mandar(punto, cuerpo, cli, extra, p);
}
async function mandar(punto, cuerpo, cli, extra, puerta) {
  cli = cli || WEB;
  const casa = cli === REMIX ? 'https://music.youtube.com' : YT, vis = cli === VISION;
  const client = Object.assign({hl: cli === WEB ? 'es-CO' : 'es', gl: 'CO'}, cli, vis && visita ? {visitorData: visita} : {});
  const cab = {'Content-Type': 'application/json', 'User-Agent': vis ? UAV : UA};
  if (vis) cab['X-Goog-Api-Format-Version'] = '2';
  else Object.assign(cab, {Origin: casa, Referer: casa + '/', 'X-YouTube-Client-Name': cli === REMIX ? '67' : '1', 'X-YouTube-Client-Version': cli.clientVersion});
  const r = await http('POST', casa + '/youtubei/v1/' + punto + '?prettyPrint=false' + (extra || ''), cab,
    JSON.stringify(Object.assign({context: {client, request: {internalExperimentFlags: [], useSsl: true}, user: {lockedSafetyMode: false}}}, cuerpo)));
  if (r.cod === 403 || r.cod === 429) pausaHasta = Math.max(pausaHasta, Date.now() + (/automated queries|sorry/i.test(r.txt) ? 20 : 1) * MIN);      // está pidiendo calma: lo de fondo espera
  if (r.cod === 429 || r.cod === 403 && /automated queries|sorry/i.test(r.txt)) { if (!puerta.no) puerta.desde = Date.now() + 30000; puerta.no = calma = true; apuntarFreno(); }
  if (r.cod !== 200) throw new Error('YouTube ' + r.cod);
  if (puerta.no && punto !== 'player') { puerta.no = false; calma = Object.values(puertas).some(x => x.no); if (!calma) pausaHasta = 0; apuntarFreno(); }
  let j;
  try { j = JSON.parse(r.txt); } catch (e) { throw new Error('YouTube contestó HTML'); }
  if (cli === REMIX && /pista|karaoke|instrumental|play ?back|backing|accompan|sin voz|minus one|multitrack/i.test(r.txt)) leerPistas(j);
  return j;
}

// ------------------------------------------------------------ leer lo que contesta YouTube
const txt = o => !o ? '' : typeof o === 'string' ? o : o.simpleText !== undefined ? o.simpleText : o.content !== undefined ? String(o.content) : (o.runs || []).map(x => x.text).join('');
const seg = s => /^\d+(:\d\d)+$/.test((s || '').trim()) ? s.trim().split(':').reduce((a, b) => a * 60 + +b, 0) : 0;
function recorrer(o, f) {            // f devuelve true si ya usó ese pedazo
  if (Array.isArray(o)) { for (const x of o) recorrer(x, f); return; }
  if (o && typeof o === 'object') for (const k in o) if (!f(k, o[k])) recorrer(o[k], f);
}
function buscarUno(o, clave) { let r; recorrer(o, (k, v) => { if (r !== undefined) return true; if (k === clave) { r = v; return true; } }); return r; }
function imagen(l) {
  let b = null;
  for (const im of l || []) { const w = im.width || 0; if (!b || (w > 0 && w <= 480 && w > (b.width || 0))) b = im; }
  return b ? limpiaImg(b.url) : null;
}
const limpiaImg = u => u.startsWith('//') ? 'https:' + u : u;
function cuadrada(l) {
  let b = null;
  for (const im of l || []) { const w = im.width || 0; if (w > 0 && w <= 700 && (!b || w > b.width)) b = im; }
  if (!b && l && l.length) b = l[l.length - 1];
  return b ? limpiaImg(b.url) : null;
}
function direccion(e) {
  const b = e && e.browseEndpoint; if (!b) return '';
  if (b.browseId && b.browseId.startsWith('UC')) return YT + '/channel/' + b.browseId;
  return b.canonicalBaseUrl ? YT + b.canonicalBaseUrl : '';
}
const tema = c => (c || '').replace(/\s*[:\-–]\s*(tema|topic)\s*$/i, ' - Topic');     // YouTube lo escribe distinto según el idioma
const canalLimpio = c => !c || /^youtube( music)?$/i.test(c.trim()) ? '' : tema(c);
const item = (t, c, u, th, s, cu) => ({t: t || '', c: canalLimpio(c), u, th: th || null, s: s || 0, cu: cu || '', k: 'song', n: 0, list: false});
const mirar = id => YT + '/watch?v=' + id;
const copia = l => (l || []).map(x => Object.assign({}, x));
const numero = s => { const m = String(s || '').replace(/[.,\s](?=\d{3})/g, '').match(/\d+/); return m ? +m[0] : 0; };

/** Un video, venga en la forma vieja o en la nueva de YouTube; null si no es un video con duración. */
function video(k, v) {
  if (/^(videoRenderer|compactVideoRenderer|gridVideoRenderer|playlistVideoRenderer|playlistPanelVideoRenderer)$/.test(k)) {
    if (!v.videoId || v.isPlayable === false) return null;
    const quien = v.longBylineText || v.ownerText || v.shortBylineText, r = quien && quien.runs && quien.runs[0];
    let d = seg(txt(v.lengthText)) || +v.lengthSeconds || 0;
    if (!d) recorrer(v.thumbnailOverlays, (a, b) => { if (a === 'thumbnailOverlayTimeStatusRenderer') { d = d || seg(txt(b.text)); return true; } });
    return item(txt(v.title), txt(v.ownerText || v.longBylineText || v.shortBylineText), mirar(v.videoId), imagen(v.thumbnail && v.thumbnail.thumbnails), d, r ? direccion(r.navigationEndpoint) : '');
  }
  if (k === 'lockupViewModel' && v.contentType === 'LOCKUP_CONTENT_TYPE_VIDEO') {
    const x = cerrado(v);
    return item(x.t, x.c, mirar(v.contentId), x.th, x.insignias.reduce((a, b) => a || seg(b), 0), x.cu);
  }
  return null;
}
function cerrado(v) {
  const m = v.metadata && v.metadata.lockupMetadataViewModel || {}, insignias = [];
  const im = v.contentImage || {}, t = im.thumbnailViewModel || (im.collectionThumbnailViewModel && im.collectionThumbnailViewModel.primaryThumbnail && im.collectionThumbnailViewModel.primaryThumbnail.thumbnailViewModel) || {};
  recorrer(t.overlays, (a, b) => { if (a === 'thumbnailBadgeViewModel') { insignias.push(b.text || ''); return true; } });
  const filas = m.metadata && m.metadata.contentMetadataViewModel && m.metadata.contentMetadataViewModel.metadataRows || [];
  let c = '', cu = '';
  for (const f of filas) for (const p of f.metadataParts || []) {
    const s = txt(p.text), e = buscarUno(p.text && p.text.commandRuns, 'browseEndpoint');
    if (!c && s && (e && /^(UC|MPLA)/.test(e.browseId || '') || !/\d|visualiza|vista|actualiz|completa|views?\b|updated|full playlist/i.test(s))) { c = s; cu = e ? direccion({browseEndpoint: e}) : ''; }
  }
  return {t: txt(m.title), c, cu, th: imagen(t.image && t.image.sources), insignias};
}
/** Lista, álbum o mix; null si no lo es. */
function lista(k, v) {
  if (k === 'lockupViewModel' && /PLAYLIST|PODCAST|ALBUM/.test(v.contentType || '')) {
    const x = cerrado(v);
    return {t: x.t, c: x.c, cu: x.cu, id: v.contentId, th: x.th, n: x.insignias.reduce((a, b) => a || numero(b), 0)};
  }
  if (k === 'playlistRenderer' || k === 'gridPlaylistRenderer') {
    const r = (v.longBylineText || v.shortBylineText || {}).runs;
    return {t: txt(v.title), c: txt(v.longBylineText || v.shortBylineText), cu: r && r[0] ? direccion(r[0].navigationEndpoint) : '', id: v.playlistId,
      th: imagen((v.thumbnails && v.thumbnails[0] || v.thumbnail || {}).thumbnails), n: numero(v.videoCount || txt(v.videoCountShortText || v.videoCountText))};
  }
  return null;
}
const comoLista = (x, k) => Object.assign(item(x.t, x.c, YT + '/playlist?list=' + x.id, x.th, 0, x.cu), {list: true, k, n: x.n || 0});
function sigueEn(o) {
  let r = null;
  recorrer(o, (k, v) => { if (k === 'continuationItemRenderer') { const c = buscarUno(v, 'continuationCommand'); if (c && c.token) r = c.token; return true; } });
  return r;
}

// ------------------------------------------------------------ búsquedas de YouTube, por páginas: {l: pedazos, sig}
const F = {todo: '8AEB', videos: 'EgIQAfABAQ==', canales: 'EgIQAvABAQ==', listas: 'EgIQAw=='};
function pedazos(j) {
  const l = [];
  const c = j.contents ? j.contents.twoColumnSearchResultsRenderer.primaryContents.sectionListRenderer.contents
    : (j.onResponseReceivedCommands || []).reduce((a, x) => a.concat((x.appendContinuationItemsAction || {}).continuationItems || []), []);
  for (const s of c || []) for (const x of (s.itemSectionRenderer || {}).contents || []) for (const k in x) l.push([k, x[k]]);
  return {l, sig: sigueEn(c)};
}
const buscaYT = async (q, f) => pedazos(await tubo('search', {query: q, params: f}));
const masYT = async s => pedazos(await tubo('search', {continuation: s}));

const M_CANCIONES = 'EgWKAQIIAWoKEAkQBRAKEAMQBA==', M_ALBUMES = 'EgWKAQIYAWoKEAkQChAFEAMQBA==';
function filasMusica(j) {
  const l = []; let sig = null;
  recorrer(j, (k, v) => {
    if (k === 'musicResponsiveListItemRenderer') { l.push(v); return true; }
    if (k === 'nextContinuationData' && !sig) { sig = v.continuation; return true; }
  });
  return {l, sig: sig || sigueEn(j)};
}
const buscaM = async (q, f) => filasMusica(await tubo('search', {query: q, params: f}, REMIX));
const masM = async s => filasMusica(await tubo('search', {continuation: s}, REMIX, '&ctoken=' + encodeURIComponent(s) + '&continuation=' + encodeURIComponent(s)));
const columna = (r, i) => (((r.flexColumns || [])[i] || {}).musicResponsiveListItemFlexColumnRenderer || {}).text || {};
/** Los pedazos separados por « • »: [[{text, navigationEndpoint}…], …] */
function grupos(runs) {
  const g = [[]];
  for (const x of runs || []) if (/^\s*•\s*$/.test(x.text)) g.push([]); else g[g.length - 1].push(x);
  return g.filter(x => x.length);
}
const fotosM = r => buscarUno(r.thumbnail, 'thumbnails');
function cancionM(r) {
  const id = (r.playlistItemData || {}).videoId || (buscarUno(r.overlay, 'watchEndpoint') || {}).videoId; if (!id) return null;
  let g = grupos(columna(r, 1).runs), s = 0;
  g = g.filter(x => { const t = x.map(y => y.text).join(''); if (/^(canción|song)$/i.test(t.trim())) return false; const d = seg(t); if (d) s = d; return !d; });
  if (!s) recorrer(r.fixedColumns, (k, v) => { if (k === 'text' && v && v.runs) { s = s || seg(txt(v)); return true; } });
  const a = g[0] || [], e = a.find(x => x.navigationEndpoint);
  return item(txt(columna(r, 0)), e ? e.text : a.map(x => x.text).join(''), mirar(id), imagen(fotosM(r)), s, e ? direccion(e.navigationEndpoint) : '');
}
function albumM(r) {
  let id = null;
  recorrer(r, (k, v) => { if (k === 'playlistId' && !id && /^OLAK5uy/.test(v)) id = v; });
  if (!id) return null;
  const g = grupos(columna(r, 1).runs), a = g.length > 1 ? g[1] : g[0] || [], e = a.find(x => x.navigationEndpoint);
  return {t: txt(columna(r, 0)), c: a.map(x => x.text).join(''), cu: e ? direccion(e.navigationEndpoint) : '', id, th: imagen(fotosM(r)), n: 0};
}

// ------------------------------------------------------------ filtro cristiano (las mismas listas de Android)
const norm = s => (s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const clean = s => ' ' + norm(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const prep = l => l.map(w => w.endsWith('*') ? ' ' + w.slice(0, -1) : ' ' + w + ' ');
const WORDS = prep(FILTRO.WORDS), ARTISTS = prep(FILTRO.ARTISTS), CANAL = prep(FILTRO.ARTISTS_CANAL), BLOCK = prep(FILTRO.BLOCK);
const tiene = (c, l) => { for (const w of l) if (c.includes(w)) return true; return false; };
const RABITO = new RegExp(FILTRO.RABITO);      // de Rabito solo van sus discos cristianos (no los románticos de 1972 a 1977)
const CATOLICO = new RegExp(FILTRO.CATOLICO), SECTAS = new RegExp(FILTRO.SECTAS), ESC = {};      // sectas: por el canal que publica (una prédica que hable del tema sí pasa)
for (const k in FILTRO.ESC) ESC[k] = FILTRO.ESC[k].map(clean);
const noEscogida = (t, c) => { const l = c && t && ESC[artistaLimpio(c)]; if (!l) return false; const x = clean(t); return / pistas? /.test(x) || !l.some(y => x === y || y.length > 9 && x.includes(y)); };
const blocked = (t, c) => { const x = clean(t + ' ' + (c || '')), h = clean(c); return tiene(x, BLOCK) || noEscogida(t, c) || CATOLICO.test(x) || SECTAS.test(h) || h.includes(' catolic') || x.includes(' rabito ') && (RABITO.test(x) || x === ' rabito rabito '); };
const blockedQuery = q => !!q && tiene(clean(q), BLOCK);
const faithWords = t => !tiene(clean(t), BLOCK) && tiene(clean(t), WORDS);
const RESTO = /^ *(oficial|official|music|musica|topic|vevo|tv|worship|band|ministries|ministerio|en vivo)? *$/;
function christian(t, c) {
  if (blocked(t, c)) return false;
  const x = clean(t + ' ' + (c || ''));
  if (tiene(x, WORDS) || tiene(x, ARTISTS)) return true;
  const ch = clean(c);
  for (const a of CANAL) if (ch.startsWith(a) && RESTO.test(ch.slice(a.length))) return true;
  return false;
}
function christianQuery(q, sermon) {
  const n = clean(q);
  if (sermon) return n.includes(' predica') ? q : q + ' prédica cristiana';
  return tiene(n, WORDS) || tiene(n, ARTISTS) ? q : q + ' cristiana';
}
const artistaLimpio = s => norm(s).replace(/\s*-\s*(topic|tema)$/, '').replace(/(vevo|oficial|official|music|musica|tv)$/, '').replace(/[^a-z0-9]/g, '');
function videoId(u) {
  if (!u) return '';
  const k = u.indexOf('v=');
  if (k >= 0) return u.slice(k + 2).split('&')[0];
  const s = u.lastIndexOf('/');
  return s >= 0 ? u.slice(s + 1) : u;
}
const COMPILA = /\bmix\b|megamix|\bhoras?\b|\b1 hora|album completo|disco completo|full album|enganchad|popurri|medley|lo mejor de|recopilacion|concierto completo|en vivo completo|playlist|\blista\b|\bvol(umen)?\.? ?\d|\d+ ?(alabanzas|canciones|himnos|coros|exitos|temas|adoraciones)|musica (para|de) (orar|dormir|estudiar|fondo)|\bsin anuncios\b|\bnon ?stop\b|\bseguidas\b/;
const isSong = i => i.s >= 60 && i.s <= 660 && !COMPILA.test(norm(i.t));
const addNew = (out, i) => { const id = videoId(i.u); if (!out.some(o => videoId(o.u) === id)) out.push(i); };
/** l = videos ya leídos. */
function collect(l, out, sermon, filtro, noLive) {
  for (const i of l) {
    if (!i || (noLive && i.s <= 0) || (!sermon && i.s > 4 * 3600)) continue;
    if (blocked(i.t, i.c) || (filtro && !christian(i.t, i.c)) || out.some(o => o.u === i.u)) continue;
    out.push(i);
  }
}
const videosDe = l => l.map(([k, v]) => video(k, v)).filter(Boolean);

// ------------------------------------------------------------ memoria (45 min; si ya se está buscando, se espera esa)
const memo = new Map(), enCurso = new Map();
async function guardado(clave, hacer) {
  const m = memo.get(clave);
  if (m && Date.now() - m[0] < 45 * MIN) return copia(m[1]);
  let p = enCurso.get(clave);
  if (!p) {
    p = hacer().then(r => { if (r && r.length) { memo.set(clave, [Date.now(), r]); if (memo.size > 250) memo.delete(memo.keys().next().value); } return r; });
    enCurso.set(clave, p);
    p.then(() => enCurso.delete(clave), () => enCurso.delete(clave));
  }
  return copia(await p);
}
/* Lo que es de OTRO artista que se llama igual. Siempre EXACTO (ese disco, esa canción o ese canal; lista en Ajenos.java), nunca por título ni cantante: lo nuevo siempre sale. */
const AJENO = {d: new Set(FILTRO.AJ_DISCOS.concat(FILTRO.AJ_LISTAS)), c: new Set(FILTRO.AJ_CANCIONES), u: new Set(FILTRO.AJ_CANALES)};
const tocayo = u => AJENO.u.has((u || '').split('/').pop());
const ajeno = u => AJENO.d.has((u || '').split('list=').pop());
const sinTocayos = async p => (await p).filter(i => !tocayo(i.cu) && !tocayo(i.u) && !ajeno(i.u) && !AJENO.c.has(videoId(i.u)));
// 3.4.2: de Grupo Inspiración (hay otro de cumbia) y Fermín García, solo lo revisado; y «Quiero llenar tu trono de alabanza» es de Fermín: va de primera, antes que las resubidas
const solo = n => { const l = FILTRO.SOLO_ESTAS[artistaLimpio(n)]; return l ? l.map(x => item(x[0], n, mirar(x[1]), x[3], x[2], '')) : null; };
const laOriginal = (q, l) => { const f = clean(q).includes(' llenar tu trono') && solo('Fermín García'); return f ? [f[0]].concat(l.filter(i => i.u !== f[0].u)) : l; };
const search = async (q, serm) => blockedQuery(q) ? [] : guardado('s|' + serm + '|' + q, async () => { const l = await sinTocayos(searchRaw(q, serm)); return serm ? l : laOriginal(q, l); });
/** corta = solo las primeras páginas (lo que se ve de una al buscar); la completa llega después con /api/albumes. */
const searchLists = async (q, serm, alb, corta) => {
  if (blockedQuery(q)) return [];
  const k = 'l|' + serm + '|' + alb + '|' + q, m = memo.get(k);
  if (corta && alb && artistaLimpio(q) === FILTRO.SOLO[0]) return [];      // hay otros grupos con ese nombre: sus discos solo de su página oficial (/api/albumes)
  return corta && !(m && Date.now() - m[0] < 45 * MIN) ? guardado(k + '|corta', () => sinTocayos(searchListsRaw(q, serm, alb, 1))) : guardado(k, () => sinTocayos(searchListsRaw(q, serm, alb, 4)));
};
const searchChannels = async q => blockedQuery(q) ? [] : guardado('c|' + q, () => sinTocayos(searchChannelsRaw(q)));
const playlist = (u, filtro) => guardado('p|' + filtro + '|' + u, () => sinTocayos(playlistRaw(u, filtro)));

async function searchRaw(query, serm) {
  const q = christianQuery(query, serm), out = [];
  const normal = (async () => {
    const g = []; let p = await buscaYT(q, F.todo);
    collect(videosDe(p.l), g, serm, true, true);
    if (p.sig && g.length < 20) try { p = await masYT(p.sig); collect(videosDe(p.l), g, serm, true, true); } catch (e) {}
    return g;
  })();
  normal.catch(() => {});
  let alguno = false;
  if (!serm) try {
    let p = await buscaM(q, M_CANCIONES); const m = [];
    alguno = true;
    collect(p.l.map(cancionM), m, false, true, true);
    if (p.sig && m.length < 15) try { p = await masM(p.sig); collect(p.l.map(cancionM), m, false, true, true); } catch (e) {}
    for (const i of m) if (isSong(i)) addNew(out, i);
  } catch (e) {}
  try { for (const i of await normal) if (serm || isSong(i)) addNew(out, i); } catch (e) { if (!alguno) throw e; }
  return out;
}

const sinPar = t => t.replace(/\(.*?\)|\[.*?\]/g, ' ');
async function searchListsRaw(query, serm, alb, vueltas) {
  const todas = [];
  const canciones = search(query, serm).catch(() => []);
  if (alb) {
    let p = await buscaM(query, M_ALBUMES);
    todas.push(...p.l.map(albumM).filter(Boolean));
    for (let n = 0; p.sig && todas.length < 60 && n < vueltas; n++) try { p = await masM(p.sig); todas.push(...p.l.map(albumM).filter(Boolean)); } catch (e) { break; }
  } else {
    let p = await buscaYT(christianQuery(query, serm), F.listas), bruto = p.l.length;
    const meter = () => { for (const [k, v] of p.l) { const x = lista(k, v); if (x && x.id && !/^(OLAK5uy|RD)/.test(x.id)) todas.push(x); } };
    meter();
    for (let n = 0; p.sig && bruto < 60 && n < vueltas; n++) try { p = await masYT(p.sig); bruto += p.l.length; meter(); } catch (e) { break; }
  }
  const confianza = new Set(), cantan = new Set(), pedida = clean(query).trim();
  for (const so of await canciones) {
    const c = artistaLimpio(so.c); if (c.length < 4) continue;
    confianza.add(c);
    if (!serm && clean(sinPar(so.t)).trim() === pedida) cantan.add(c);
  }
  const out = [], ya = new Set();
  for (const p of todas) {
    if (ya.has(p.id) || !(christian(p.t, p.c) || (!blocked(p.t, p.c) && confianza.has(artistaLimpio(p.c))))) continue;
    ya.add(p.id); out.push(comoLista(p, alb ? 'album' : 'playlist'));
  }
  if (alb && cantan.size) {
    const primero = [...cantan][0], suyos = [], igual = [];
    for (const i of out) {
      const a = artistaLimpio(i.c);
      if (a === primero) suyos.push(i); else if (cantan.has(a) || clean(sinPar(i.t)).trim() === pedida) igual.push(i);
    }
    if (suyos.length || igual.length) return suyos.concat(igual);
  }
  return out;
}

function subs(n) { return n <= 0 ? '' : n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' M suscriptores' : n >= 1000 ? Math.floor(n / 1000) + ' mil suscriptores' : n + ' suscriptores'; }
function cuantos(s) {               // «1.23 M de suscriptores», «456 k suscriptores»
  const m = String(s || '').replace(/\u00a0/g, ' ').match(/([\d.,]+)\s*(M|mill|k|mil)?/i); if (!m) return 0;
  const u = (m[2] || '').toLowerCase();
  return u ? Math.round(parseFloat(m[1].replace(',', '.')) * (u[0] === 'm' && u !== 'mil' ? 1e6 : 1e3)) : +m[1].replace(/[.,]/g, '');
}
async function canalesCrudos(query, q) {
  let l = (await buscaYT(query, F.canales)).l;
  // a veces YouTube contesta con canales de otros: si no viene el que se pidió, se le pregunta otra vez
  const esta = x => x.some(([k, v]) => k === 'channelRenderer' && artistaLimpio(tema(txt(v.title))).includes(q));
  if (q.length >= 4 && !esta(l)) try { const o = (await buscaYT(query, F.canales)).l; if (esta(o)) l = o; } catch (e) {}
  const out = [];
  for (const [k, v] of l) {
    if (k !== 'channelRenderer') continue;
    const n = tema(txt(v.title)); if (blocked(n, '') || SECTAS.test(clean(n))) continue;
    const s = cuantos([txt(v.videoCountText), txt(v.subscriberCountText)].find(x => /suscri|subscri/i.test(x)));
    out.push([Object.assign(item(n, subs(s), YT + '/channel/' + v.channelId, imagen(v.thumbnail && v.thumbnail.thumbnails)), {list: true, k: 'channel', n: 0}), christian(n, txt(v.descriptionSnippet)), s]);
  }
  return out;
}
/**
 * Canales. Si se buscó a un cantante salen SOLO los suyos: los que suben sus canciones, sin importar que su nombre no diga nada
 * cristiano (Rabito y Funky no tenían ninguno) y sin los tocayos (el grupo coreano TWICE, una escuela de magia…). No hay lista
 * de bloqueados: un canal nuevo del cantante sale apenas tenga una canción en la búsqueda.
 */
async function searchChannelsRaw(query) {
  const q = artistaLimpio(query), [l, so] = await Promise.all([canalesCrudos(query, q), search(query, false).catch(() => [])]);
  const comun = l.filter(x => x[1]).map(x => x[0]);
  const exactas = so.filter(i => artistaLimpio(i.c) === q).length;
  if (q.length >= 4 && exactas && exactas < 3 && query.trim().includes(' ')) {      // canta casi siempre con otro (Martín Fontalvo con Pello Osorio): los que llevan su nombre y tienen canciones
    const r = l.map(x => x[0]).filter(i => artistaLimpio(i.t).includes(q) && so.some(s => s.cu === i.u)); if (r.length) return r;
  }
  if (q.length < 4 || exactas < 3) return comun;
  const dueno = new Map(), suya = i => (artistaLimpio(i.c) + ' ' + norm(i.t).replace(/[^a-z0-9]/g, '')).includes(q);
  for (const i of so) if (i.cu && suya(i)) dueno.set(i.cu, (dueno.get(i.cu) || 0) + 1);
  const pal = clean(query).trim().split(' ').filter(w => w.length >= 5);      // «Danilo y Gloriana Montero», «Marcos y Fer Brunet»
  // lleva su nombre: seguido, o nombre y apellido con algo en medio; «X Oficial» vale aunque hoy no traiga canciones suyas en la búsqueda
  const ps = clean(query).trim().split(' '), ofi = new RegExp('^' + ps.join(' ') + '( (tv|music|musica|canal|real|banda|worship))* (oficial|official)( (tv|music|musica|canal|real))*$'), mus = new RegExp('^' + ps.join(' ') + '( (tv|music|musica|vevo))+$'), nombre = t => ps.length > 1 && ps.every(w => clean(t).includes(' ' + w + ' '));
  const suyos = l => l.filter(([i, ok, s]) => { const n = dueno.get(i.u) || 0; return n >= 8 || n >= 3 && pal.some(w => clean(i.t).includes(' ' + w + ' ')) || nombre(i.t) && (n > 0 || s >= 50000 && clean(i.t).startsWith(' ' + ps[0] + ' y ')) || artistaLimpio(i.t).includes(q) && (n > 0 || s >= (ps.length > 1 ? 10000 : 50000) && ofi.test(clean(i.t).trim()) || ps.length > 1 && s >= 50000 && mus.test(clean(i.t).trim()) || ok && s >= 50000); }).map(x => x[0]);
  let r = suyos(l);
  if (!r.some(i => !/(- topic|tema)$/.test(norm(i.t)))) try { const v = new Set(r.map(i => i.u)); r = r.concat(suyos(await canalesCrudos(query + ' música cristiana', q)).filter(i => !v.has(i.u))); } catch (e) {}
  return r.length ? r : comun.filter(i => artistaLimpio(i.t) === q);
}

// ------------------------------------------------------------ listas, álbumes y mixes
const idLista = u => { const m = /[?&]list=([\w-]+)/.exec(u || ''); return m ? m[1] : ''; };
const paginas = new Map();          // la primera página de cada lista, para no pedirla dos veces
async function abrirLista(id) {
  const p = paginas.get(id);
  if (p && Date.now() - p[0] < 10 * MIN) return p[1];
  const j = await tubo('browse', {browseId: 'VL' + id});
  const l = []; recorrer(j.contents, (k, v) => { const x = video(k, v); if (x) l.push(x); return !!x; });
  const fotos = [], cab = [j.header, j.sidebar, j.microformat];
  recorrer(cab, (k, v) => { if ((k === 'thumbnails' || k === 'sources') && Array.isArray(v)) { fotos.push(...v); return true; } });
  const g = fotos.filter(x => /googleusercontent|ggpht/.test(x.url || ''));
  const r = {l, sig: sigueEn(j.contents), fotos: g.length ? g : fotos, nombre: txt((j.metadata && j.metadata.playlistMetadataRenderer || {}).title) || txt((buscarUno(j.header, 'pageTitle')))};
  if (!l.length && !r.nombre) throw new Error('Esa lista está vacía o es privada.');
  paginas.set(id, [Date.now(), r]); if (paginas.size > 60) paginas.delete(paginas.keys().next().value);
  return r;
}
async function masLista(sig) {
  const j = await tubo('browse', {continuation: sig}), l = [];
  recorrer(j.onResponseReceivedActions, (k, v) => { const x = video(k, v); if (x) l.push(x); return !!x; });
  return {l, sig: sigueEn(j.onResponseReceivedActions)};
}
async function mezcla(u, vueltas) {      // el «mix» de YouTube de una canción
  const lst = idLista(u); let v = /[?&]v=/.test(u) ? videoId(u) : lst.replace(/^RD(AMVM|MM)?/, '').slice(-11);
  const out = [], ya = new Set(); let n = 1;
  for (let i = 0; i < vueltas; i++) {
    const j = await tubo('next', {videoId: v, playlistId: lst, playlistIndex: n, contentCheckOk: true, racyCheckOk: true});
    const p = (((j.contents || {}).twoColumnWatchNextResults || {}).playlist || {}).playlist; if (!p) break;
    let nuevas = 0;
    for (const x of p.contents || []) for (const k in x) { const y = video(k, x[k]); if (y && !ya.has(y.u)) { ya.add(y.u); out.push(y); nuevas++; } }
    if (!nuevas) break;
    v = videoId(out[out.length - 1].u); n = out.length + 1;
  }
  if (!out.length) throw new Error('YouTube no dio el mix');
  return out;
}
async function playlistRaw(u, filtro) {
  const id = idLista(u), out = [];
  if (!id) throw new Error('Esa dirección no es de una lista');
  if (/^RD/.test(id)) { collect(await mezcla(u, 3), out, true, filtro, false); return out; }
  let p = await abrirLista(id);
  collect(p.l, out, true, filtro, false);
  for (let n = 0; p.sig && out.length < 150 && n < 5; n++) { p = await masLista(p.sig); collect(p.l, out, true, filtro, false); }
  // los álbumes traen la foto del video; se deja la carátula cuadrada del disco
  if (/^OLAK5uy/.test(id)) { const f = cuadrada((await abrirLista(id)).fotos); if (f && /googleusercontent|ggpht/.test(f)) for (const i of out) if (!/googleusercontent|ggpht/.test(i.th || '')) i.th = f; }
  return out;
}

// ------------------------------------------------------------ canales
async function abrirCanal(u) {
  let m = /\/channel\/(UC[\w-]+)/.exec(u), id = m && m[1];
  if (!id) id = ((await tubo('navigation/resolve_url', {url: u})).endpoint || {}).browseEndpoint && buscarUno(await tubo('navigation/resolve_url', {url: u}), 'browseId');
  if (!id) throw new Error('No se encontró ese canal');
  const j = await tubo('browse', {browseId: id}), t = {}, md = (j.metadata || {}).channelMetadataRenderer || {};
  recorrer(j.contents, (k, v) => {
    if (k !== 'tabRenderer') return false;
    const url = (((v.endpoint || {}).commandMetadata || {}).webCommandMetadata || {}).url || '', b = (v.endpoint || {}).browseEndpoint;
    const q = /\/(videos|playlists|releases)$/.exec(url); if (q && b) t[q[1]] = b;
    return true;
  });
  return {nombre: tema(md.title), desc: md.description || '', t};
}
async function pestana(b, vueltas, tope, leer) {
  let j = await tubo('browse', {browseId: b.browseId, params: b.params}), z = null; const out = [];
  recorrer(j.contents, (k, v) => { if (k === 'tabRenderer') { if (v.selected) z = v.content; return true; } });
  for (let n = 0; ; n++) {
    recorrer(z, (k, v) => { const x = leer(k, v); if (x) out.push(x); return !!x; });
    const s = sigueEn(z);
    if (!s || n >= vueltas || out.length >= tope) return out;
    j = await tubo('browse', {continuation: s}); z = j.onResponseReceivedActions;
  }
}
async function channel(u, sigue) {
  const c = await abrirCanal(u), fia = sigue || christian(c.nombre, c.desc);
  const dos = async f => { try { return await f(); } catch (e) { try { return await f(); } catch (e2) { incompleto = true; return []; } } };
  let incompleto = false;
  const [vs, ls] = await Promise.all([
    c.t.videos ? dos(() => pestana(c.t.videos, 6, 200, video)) : [],
    c.t.playlists ? dos(() => pestana(c.t.playlists, 10, 400, lista)) : []]);
  const videos = [];
  for (const v of vs) { if (!v.c) v.c = c.nombre; if (!v.cu) v.cu = u; }
  collect(vs, videos, true, !fia, true);
  const listas = ls.filter(p => p.id && (fia || christian(p.t, p.c))).map(p => Object.assign(comoLista(p, 'playlist'), {c: c.nombre, cu: u}));
  return {listas, videos, incompleto};
}
async function albumesDelCanal(u) {
  const c = await abrirCanal(u); if (!c.t.releases) return [];
  const out = (await pestana(c.t.releases, 10, 300, lista)).filter(p => p.id).map(p => Object.assign(comoLista(p, 'album'), {c: c.nombre, cu: u}));
  // la carátula cuadrada solo de los primeros que se ven: abrir los sesenta de cada búsqueda hacía que YouTube frenara la casa
  if (!calma) await deA(out.slice(0, 6), 2, async i => { const f = cuadrada((await abrirLista(idLista(i.u))).fotos); if (f) i.th = f; }, 8000);
  return out;
}
/** Hace f con cada uno, de a n a la vez, y no espera más de tope ms. */
async function deA(l, n, f, tope) {
  let k = 0; const fin = Date.now() + (tope || 60000);
  const uno = async () => { while (k < l.length && Date.now() < fin) { const i = k++; try { await f(l[i], i); } catch (e) {} } };
  await Promise.race([Promise.all(Array.from({length: n}, uno)), espera(tope || 60000)]);
}
// un corte suelto de internet no puede dejar a un cantante sin discos: se intenta dos veces
const dosVeces = async f => { try { return await f(); } catch (e) { if (frenado()) throw e; await espera(800); return f(); } };
/** Las páginas de YouTube Music del artista: las dueñas de sus canciones cristianas (hay varios con el mismo nombre), la principal de primera. */
async function duenos(art) {
  const a = artistaLimpio(art), n = new Map();
  for (const q of [art + ' música cristiana', art]) {
    for (const s of (await dosVeces(() => buscaM(q, M_CANCIONES))).l.map(cancionM).filter(Boolean)) if (/\/channel\/UC/.test(s.cu || '') && artistaLimpio(s.c) === a && !tocayo(s.cu) && !blocked(s.t, s.c)) n.set(s.cu, (n.get(s.cu) || 0) + 1);
    if (n.size) break;
  }
  if (!n.size && a === 'grupoinspiracion') n.set('https://www.youtube.com/channel/UCqPOLeOz1GWdwMMLMlfzYyA', 3);      // en YouTube Music se llama solo «Inspiración»
  return [...n].sort((x, y) => y[1] - x[1]);
}
/** TODOS los álbumes, sencillos y EP de su página oficial en YouTube Music, con la carátula original. */
async function discografia(art) {
  const d = await duenos(art), out = [], ids = new Set(), tit = new Set();
  for (const [u] of d.filter((x, i) => !i || x[1] >= 3).slice(0, 2)) {
    const filas = [], leer = (j, l) => recorrer(j, (k, v) => {
      if (k !== 'musicTwoRowItemRenderer') return false;
      let id = null; recorrer(v, (x, y) => { if (x === 'playlistId' && !id && /^OLAK5uy/.test(y)) id = y; });
      if (id) l.push({t: txt(v.title), c: art, cu: u, id, th: imagen(buscarUno(v.thumbnailRenderer, 'thumbnails')), n: 0, y: (/\b(19|20)\d\d\b/.exec(txt(v.subtitle)) || [''])[0]});
      return true;
    });
    recorrer((await dosVeces(() => tubo('browse', {browseId: u.split('/').pop()}, REMIX))).contents, (k, v) => {
      if (k !== 'musicCarouselShelfRenderer') return false;
      const l = [], b = buscarUno((v.header || {}).musicCarouselShelfBasicHeaderRenderer, 'browseEndpoint'); leer(v.contents, l);
      if (l.length) filas.push([l, b && /^MPAD/.test(b.browseId || '') ? b : null]);
      return true;
    });
    // YouTube a veces entrega la página incompleta y sin su «Más» (a Roberto Orellana le quitaba 5 discos): se completa con la lista entera
    try { const l = []; leer(await dosVeces(() => tubo('browse', {browseId: 'MPAD' + u.split('/').pop()}, REMIX)), l); if (l.length) filas.push([l, null]); } catch (e) {}
    for (const [l, b] of filas) {
      let todo = l;
      if (b) try { const m = []; leer(await dosVeces(() => tubo('browse', {browseId: b.browseId, params: b.params}, REMIX)), m); if (m.length >= l.length) todo = m; } catch (e) {}
      for (const x of todo) { const k = clean(x.t) + x.y; if (ids.has(x.id) || tit.has(k) || blocked(x.t, art) || ajeno(x.id)) continue; ids.add(x.id); tit.add(k); out.push(comoLista(x, 'album')); }
    }
  }
  out.sort((x, y) => sinVoz(x.t) - sinVoz(y.t));      // los discos de pistas, al final
  for (const x of out) x.de = d.map(y => y[0]);
  return out;
}
async function albumesDelArtista(query, canales, nota) {
  const q = artistaLimpio(query); if (q.length < 4) return [];
  try { const l = await guardado('dis|' + q, () => discografia(query)); if (l.length) return l; } catch (e) { if (nota) nota.incompleto = true; }
  let n = 0;
  for (const c of canales || []) {
    if (c.k !== 'channel' || artistaLimpio(c.t) !== q) continue;
    if (n++ >= 2) break;
    try { const l = await guardado('alb|' + c.u, () => sinTocayos(albumesDelCanal(c.u))); if (l.length) return l; } catch (e) { if (nota) nota.incompleto = true; }
  }
  return [];
}
function juntarAlbumes(of, busc, query) {
  const out = of.slice(), v = new Set(), a = artistaLimpio(query);
  for (const i of of) { v.add(i.u); v.add(clean(i.t)); }
  const de = (of[0] || {}).de;      // de otro con el mismo nombre, no
  for (const i of busc) { if (de && !de.includes(i.cu) || FILTRO.SOLO[0] === a && i.u.split('list=').pop() !== FILTRO.SOLO[1]) continue; if (v.has(i.u) || v.has(clean(i.t)) || artistaLimpio(i.c) !== a || ajeno(i.u)) continue; v.add(i.u); v.add(clean(i.t)); out.push(i); }
  return out;
}
function sinCopias(listas, albumes, query) {      // un disco que se llama como el cantante no puede llevarse todas sus listas
  const el = clean(query).trim();
  const nom = albumes.map(a => clean(a.t).replace(/ (en vivo|live|pistas?( originales)?|vol \d+) /g, ' ').trim()).filter(n => n.length >= 5 && !(' ' + el + ' ').includes(' ' + n + ' ')).map(n => ' ' + n + ' ');
  return listas.filter(l => { const t = clean(l.t); return !nom.some(n => t.includes(n)); });
}

// ------------------------------------------------------------ pistas sin voz y repetidas
const SINVOZ = /\bpistas?\b|karaoke|instrumental|play ?back|\bbacking\b|performance track|accompaniment|acompanamiento|sin voz|solo musica|\bminus one\b|\bmultitracks?\b|\bstems?\b|\bmidi\b|para cantar|solo piano|piano cover|\btutorial\b|\bacordes\b/;
const MIXTO = /(incluye|con|y|mas|\+|&) *(las |sus )?pistas?\b/;
let pistas = null;
const lasPistas = () => pistas || (pistas = new Set((NAT.leer('pistas') || '').split('\n').filter(x => x.length === 11)));
function anotarPista(id) { const p = lasPistas(); if (!id || id.length !== 11 || p.has(id)) return; p.add(id); NAT.guardar('pistas', [...p].slice(-4000).join('\n')); }
const discoDePistas = n => SINVOZ.test(norm(n)) && !MIXTO.test(norm(n));
function leerPistas(j) {
  recorrer(j, (k, r) => {
    if (k !== 'musicResponsiveListItemRenderer') return false;
    const id = (r.playlistItemData || {}).videoId;
    if (id) for (let i = 1; i < (r.flexColumns || []).length; i++) for (const p of columna(r, i).runs || [])
      if ((((p.navigationEndpoint || {}).browseEndpoint || {}).browseId || '').startsWith('MPRE') && discoDePistas(p.text)) anotarPista(id);
    return true;
  });
}
const esPista = u => lasPistas().has(videoId(u));
// 3.2.3 (igual que Oficial.sinCanto y Pistas.revisar de Android): en el AutoPlay nada sin voz
const SOLO_MUSICA = /\bsoaking\b|\bsin letra\b|musica de fondo|fondo musical|musica para (orar|dormir|meditar|la oracion|estudiar)|\bpiano version\b|version (en )?piano|\ben piano\b|\binterlud(e|io)\b|\bpreludio\b|\bobertura\b|\boverture\b|[(\[]\s*(intro|outro)\s*[)\]]|^\s*(intro|outro)\b|\b(violin|saxofon|sax|cello|chelo) (cover|version|instrumental)\b|\borquestad[oa]\b/, CANAL_SIN_VOZ = /\b(instrumental(es)?|karaoke|pistas|playback|soaking|piano)\b/, HABLADO = /\b(the )?truth about\b|\bchristians? ignore\b|\bdocumental\b|\bdocumentary\b|\btestimonio (de|cristiano|impactante|real)\b|\btestimony\b|\bentrevistas?\b|\binterview\b|\bpodcast\b|\bpredicas? (de|cristianas?|completas?|del?)\b|\bpredicacion(es)?\b|\bsermon(es)?\b|\breaccion(a|o|ando)?\b|\breact(s|ion|ing)?\b|\bnoticias? (cristianas?|de|del)\b|\bbiografia de\b|\bla verdad (sobre|detras)\b|\blo que (no sabias|nadie)\b|\bexposed\b|\bexplained\b|\bpolemica\b|\bcontroversia\b/, CANAL_HABLADO = /cristianos ?al ?dia|\bnoticias?\b|\bnews\b|\bpodcast\b/;      // y los videos hablados
const sinCanto = i => sinVoz(i) || SOLO_MUSICA.test(norm(i.t)) || CANAL_SIN_VOZ.test(norm(i.c || '')) || HABLADO.test(norm(i.t)) || CANAL_HABLADO.test(norm(i.c || ''));
const PIANO = /[(\[]\s*piano\s*[)\]]|\bpianos? para\b|\s-\s*piano$|\bsoaking\b|\bsin letra\b|musica de fondo|fondo musical/, revisadas = new Set();
/** De qué disco es cada una, todas en una sola petición: las del disco «… - Pistas» quedan anotadas aunque el título no lo diga. */
async function revisarPistas(l, max) {
  if (revisadas.size > 6000) revisadas.clear();
  const ids = [...new Set(l.filter(i => i && !i.list && !sinVoz(i)).map(i => videoId(i.u)))].filter(x => /^[\w-]{11}$/.test(x) && !revisadas.has(x)).slice(0, max || 80);
  const va = async (p, hondo) => {
    try {
      const j = await tubo('music/get_queue', {videoIds: p}, REMIX);
      recorrer(j, (k, r) => {
        if (k !== 'playlistPanelVideoRenderer') return false;
        for (const x of (r.longBylineText || {}).runs || []) if ((((x.navigationEndpoint || {}).browseEndpoint || {}).browseId || '').startsWith('MPRE') && (discoDePistas(x.text) || PIANO.test(norm(x.text)))) anotarPista(r.videoId);
        const t = txt(r.title); if (SINVOZ.test(norm(t)) || PIANO.test(norm(t))) anotarPista(r.videoId);      // a veces el «(Pista)» solo sale aquí
        return true;
      });
      p.forEach(x => revisadas.add(x));
    } catch (e) {      // si una ya no existe, YouTube contesta 404 por todas: se parte en dos
      if (!/ 40[04]$/.test(e.message) || p.length <= 5 || hondo >= 4) return;
      const m = p.length >> 1; await va(p.slice(0, m), hondo + 1); await va(p.slice(m), hondo + 1);
    }
  };
  for (let k = 0; k < ids.length; k += 40) await va(ids.slice(k, k + 40), 0);
}
const sinVoz = i => typeof i === 'string' ? SINVOZ.test(norm(i)) : SINVOZ.test(norm(i.t)) || esPista(i.u);
function claveT(t) {
  const x = sinPar(norm(t)).replace(/\b(feat|ft)\b.*$/, ' ').replace(/ - (en vivo|live|remaster|version|radio|bonus|acustic).*$/, ' ').replace(/[^a-z0-9]+/g, '');
  return x || norm(t);
}

// ------------------------------------------------------------ canciones oficiales de un cantante
const META = 60, MIXN = 20;
const original = th => !!th && /googleusercontent\.com|ggpht\.com|dzcdn\.net\/images\/cover|mzstatic\.com|coverartarchive\.org/.test(th);
function canalPropio(ch, nombre) {
  let c = clean(ch); const a = clean(nombre);
  if (c.startsWith(' real ') && !a.startsWith(' real ')) c = c.slice(5);
  return c === a || (c.startsWith(a) && RESTO.test(c.slice(a.length)));
}
const ofMem = new Map();
function ofGuardadas(art, meta, vieja) {
  const k = artistaLimpio(art);
  if (meta < META && !vieja) { const l = ofGuardadas(art, META); if (l) return l; }
  const kk = k + (meta < META ? '-mix' : '');
  let m = ofMem.get(kk);
  if (!m) try { m = JSON.parse(NAT.leer('of-' + kk) || 'null'); if (m) ofMem.set(kk, m); } catch (e) {}
  return m && m.l.length && (vieja || Date.now() - m.t < 10 * 24 * HORA) ? copia(m.l) : null;
}
// lo que la persona está esperando pasa primero (hasta tres a la vez); lo que se adelanta solo va de a uno y nunca le quita el puesto
let turnos = 0; const filaT = [];
function moverT() {
  for (;;) {
    let i = filaT.findIndex(x => !x.fondo); if (i < 0 && turnos === 0) i = filaT.length ? 0 : -1;
    if (i < 0 || turnos >= 3) return;
    turnos++; const x = filaT.splice(i, 1)[0];
    x.f().then(x.ok, x.mal).then(() => { turnos--; moverT(); });
  }
}
const turno = (k, fondo, f) => new Promise((ok, mal) => { filaT.push({k, fondo, f, ok, mal}); moverT(); });
function prisa(art) { const k = artistaLimpio(art); for (const x of filaT) if (x.k === k) x.fondo = false; moverT(); }
const ofCurso = new Map();
async function oficiales(art, meta, fondo) {
  const g = solo(art) || ofGuardadas(art, meta); if (g) return g;
  const k = artistaLimpio(art) + (meta < META ? '-mix' : '');
  if (!ofCurso.has(k)) ofCurso.set(k, turno(artistaLimpio(art), !!fondo, async () => {
    const r = [], completa = await ofBuscar(art, meta, r);
    if (!completa) { const v = ofGuardadas(art, meta, true); return v && v.length > r.length ? v : r; }
    if (r.length) { const m = {t: Date.now(), l: r}; ofMem.set(k, m); NAT.guardar('of-' + k, JSON.stringify(m)); }
    return r;
  }).finally(() => ofCurso.delete(k)));
  return copia(await ofCurso.get(k));
}
async function ofBuscar(art, meta, out) {
  if (frenado()) { await delCanal(art, out); return false; }
  const urls = new Set(), tit = new Set(), a = artistaLimpio(art); let dueno = null;
  const busca = [art + ' música cristiana', art];
  for (let b = 0; b < 2; b++) {
    try {
      let p = await buscaM(busca[b], M_CANCIONES);
      for (let n = 1; ; n++) {
        const l = p.l.map(cancionM).filter(Boolean); let nuevas = 0;
        if (!dueno) { const c = new Map(); for (const s of l) if (s.cu && artistaLimpio(s.c) === a) c.set(s.cu, (c.get(s.cu) || 0) + 1); let mx = 0; c.forEach((v, u) => { if (v > mx) { mx = v; dueno = u; } }); }
        for (const s of l) {
          if (out.length >= meta) break;
          if (artistaLimpio(s.c) !== a || (dueno && s.cu && s.cu !== dueno) || blocked(s.t, s.c) || sinVoz(s) || !original(s.th) || !isSong(s)) continue;
          const kt = claveT(s.t); if (urls.has(s.u) || tit.has(kt)) { urls.add(s.u); continue; }
          urls.add(s.u); tit.add(kt); out.push(s); nuevas++;
        }
        if (out.length >= meta || !p.sig || n >= (b ? 4 : 3) || !nuevas) break;
        await espera(250);
        const s = p.sig;
        try { p = await masM(s); } catch (e) { if (/HTML/.test(e.message)) throw e; await espera(1200); p = await masM(s); }
      }
    } catch (e) { frenar(e); if (out.length < 12) await delCanal(art, out); return false; }
    if (out.length >= meta || (meta < META && out.length >= 12)) break;
  }
  if (meta !== META || out.length >= META) return true;
  // lo que falta se completa con los discos del mismo cantante
  try {
    const discos = (await buscaM(art, M_ALBUMES)).l.map(albumM).filter(p => p && artistaLimpio(p.c) === a && !sinVoz(p.t) && !blocked(p.t, '') && original(p.th)).slice(0, 14), temas = [];
    await deA(discos, 3, async (d, i) => { temas[i] = (await abrirLista(d.id)).l; }, 20000);
    for (let i = 0; i < discos.length && out.length < META; i++) {
      const l = temas[i]; if (!l || (!art.trim().includes(' ') && !l.some(s => tit.has(claveT(s.t))))) continue;
      for (const s of l) {
        if (out.length >= META) break;
        if (artistaLimpio(s.c) !== a || sinVoz(s) || blocked(s.t, '') || !isSong(s)) continue;
        const kt = claveT(s.t); if (urls.has(s.u) || tit.has(kt)) continue;
        urls.add(s.u); tit.add(kt); out.push(Object.assign({}, s, {th: discos[i].th}));
      }
    }
    return true;
  } catch (e) { frenar(e); return out.length >= 20; }
}
async function delCanal(art, out) {
  const t = new Set(out.map(i => claveT(i.t)));
  for (const q of [art + ' alabanzas', art + ' video oficial']) try {
    for (const i of await search(q, false)) if (!i.list && isSong(i) && !sinVoz(i) && !blocked(i.t, i.c) && canalPropio(i.c, art) && !t.has(claveT(i.t))) { t.add(claveT(i.t)); out.push(i); }
  } catch (e) {}
}

// ------------------------------------------------------------ parecidas, y que la música siga variada
async function parecidas(u, art) {
  const out = [], v = new Set([u]), id = videoId(u);
  try { for (const i of await playlist(mirar(id) + '&list=RD' + id, true)) { if (out.length >= 25) break; if (i.list || v.has(i.u) || !isSong(i)) { v.add(i.u); continue; } v.add(i.u); out.push(i); } } catch (e) {}
  if (out.length < 8) try {
    const j = await tubo('next', {videoId: id}), l = [];
    recorrer(((j.contents || {}).twoColumnWatchNextResults || {}).secondaryResults, (k, x) => { const y = video(k, x); if (y) l.push(y); return !!y; });
    for (const i of l) if (i.s > 0 && !v.has(i.u) && christian(i.t, i.c) && isSong(i)) { v.add(i.u); out.push(i); }
  } catch (e) {}
  if (out.length < 8 && art) try { for (const i of await search(art, false)) { if (out.length >= 20) break; if (i.list || v.has(i.u) || !isSong(i)) continue; v.add(i.u); out.push(i); } } catch (e) {}
  return out;
}
function artistaDe(i) {
  const c = clean(i.c), t = clean(i.t);
  for (const a of ARTISTS) if (c.includes(a)) return a;
  for (const a of ARTISTS) if (t.includes(a)) return a;
  return artistaLimpio(i.c);
}
function variadas(l, antes, tope, max) {
  const faltan = l.slice(), out = [], van = {}, ult = antes.slice(-3).map(artistaDe);
  while (out.length < max) {
    const k = faltan.findIndex(i => { const a = artistaDe(i); return (van[a] || 0) < tope && !ult.slice(-3).includes(a); });
    if (k < 0) break;
    const s = faltan.splice(k, 1)[0], a = artistaDe(s);
    van[a] = (van[a] || 0) + 1; ult.push(a); out.push(s);
  }
  return out;
}
async function seguir(u, l) {
  const id = videoId(u); if (!id || !u.includes('list=RD' + id)) return l;
  const antes = l.filter(i => videoId(i.u) === id).slice(0, 1);
  l = l.filter(i => !antes.includes(i));
  let v = variadas(l, antes, 2, 25);
  if (v.length < 12 && v.length) try {
    const ya = new Set(l.map(i => i.u)), mas = v.slice();
    for (const i of await parecidas(v[0].u, v[0].c)) if (!sinVoz(i) && videoId(i.u) !== id && !ya.has(i.u)) { ya.add(i.u); mas.push(i); }
    v = variadas(mas, antes, 2, 25);
  } catch (e) {}
  return v.length ? antes.concat(v) : antes.concat(l);
}

// ------------------------------------------------------------ 3.2: que siga sola sin repetir (también con el iPhone bloqueado, que lo pide la app)
const sonaron = new Map(); let gustan = [];
const ART_N = new Set(ARTISTS.map(a => clean(a).trim())), limpioA = t => clean((t || '').replace(/\s*-\s*(topic|tema)\s*$/i, '').replace(/\b(oficial|official|vevo)\b/ig, ' ')).trim();
function claveS(i) {      // la canción sin el cantante, venga delante o detrás: «Barak - Libre» y «Libre | Barak» son la misma
  const p = (i.t || '').split(/\s+[-–|]\s+/), a = limpioA(i.c), m = p.length > 1 ? p.filter(x => { const k = clean(x.replace(/\(.*?\)|\[.*?\]|\b(feat|ft)\b.*$/ig, ' ')).trim(); return k && k !== a && !ART_N.has(k); }) : p;
  return claveT(m[0] || i.t || '');
}
function marcar(i) { for (const k of [videoId(i.u), claveS(i)]) if (k) { sonaron.delete(k); sonaron.set(k, Date.now()); } while (sonaron.size > 3000) sonaron.delete(sonaron.keys().next().value); }
const yaSono = i => [videoId(i.u), claveS(i)].some(k => Date.now() - (sonaron.get(k) || 0) < 48 * HORA);
async function masMusica(u, art) {
  const id = videoId(u), ya = new Set(), out = [], esTubo = /^[\w-]{11}$/.test(id) && /youtu/.test(u);
  const mete = (l, tope) => { let n = 0; for (const i of l) { const k = claveS(i); if (n >= tope) break; if (i.list || !isSong(i) || sinCanto(i) || videoId(i.u) === id || ya.has(k) || yaSono(i)) continue; ya.add(k); out.push(i); n++; } };
  if (esTubo) try { const l = await parecidas(mirar(id), art); await revisarPistas(l); mete(l, 30); } catch (e) {}
  let v = variadas(out, [], 2, 30);
  // pocas o es una canción propia: cantantes que le gustan, y distintos cada vez
  const g = gustan.length ? gustan : ARTISTS.slice(0, 80), pide = [];
  while (pide.length < 6 && pide.length < g.length) { const a = g[Math.floor(Math.random() * g.length)]; if (!pide.includes(a)) pide.push(a); }
  for (let k = 0; k < pide.length && v.length < 20; k += 2) {
    await Promise.all(pide.slice(k, k + 2).map(async a => { try { const n = clean(a).trim(); mete((await search(a, false)).filter(i => (clean(i.c) + clean(i.t)).includes(n)), 4); } catch (e) {} }));
    v = variadas(out, [], 3, 30);
  }
  await revisarPistas(v); v = v.filter(i => !sinVoz(i));
  v.forEach(marcar);
  return v;
}

// ------------------------------------------------------------ carátula oficial de YouTube Music
const nP = s => norm(s).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const palabras = s => new Set(nP(s).split(' ').filter(p => p.length > 2));
const comun = (a, b) => { for (const x of a) if (b.has(x)) return true; return false; };
const contiene = (a, b) => { for (const x of b) if (!a.has(x)) return false; return true; };
function limpiar(t) {
  return (t || '').replace(/[(\[][^)\]]*(video|oficial|official|lyric|letra|audio|en vivo|live|hd|4k|remaster)[^)\]]*[)\]]/gi, ' ')
    .replace(/\b(video|videoclip)\s+(oficial|official)\b/gi, ' ').replace(/\|.*$/, ' ').replace(/[#@].*$/, ' ').replace(/\s+/g, ' ').trim();
}
function partir(titulo, canal) {
  const t = limpiar(titulo), art = (canal || '').replace(/\b(oficial|official|vevo|music|musica|tv|channel|canal)\b/gi, ' ').replace(/- topic\b/i, ' ').trim(), g = t.indexOf(' - ');
  let c = t;
  if (g > 0) { const a = t.slice(0, g), b = t.slice(g + 3), pa = palabras(art); c = !pa.size || comun(palabras(a), pa) ? b : a; }
  return [c, art];
}
/** La canción de YouTube Music que de verdad es esa. */
async function lamisma(titulo, canal, sirve) {
  const [c, art] = partir(titulo, canal), q = palabras(c), pa = palabras(art); if (!q.size) return null;
  for (const s of (await buscaM((c + ' ' + art).trim(), M_CANCIONES)).l.map(cancionM).filter(Boolean).slice(0, 8)) {
    const t = palabras(s.t); let n = 0; for (const p of q) if (t.has(p)) n++;
    if (n < Math.max(1, Math.ceil(q.size * .75)) || (pa.size && !comun(pa, palabras(s.c))) || !sirve(s)) continue;
    return s;
  }
  return null;
}
const MIXES = [' mix ', ' lo mejor ', ' exitos ', ' grandes ', ' horas ', ' hora ', ' recopilacion ', ' enganchados ', ' popurri ', ' medley ', ' coleccion ', ' album completo ', ' sus mejores ', ' 15 ', ' 20 ', ' 25 ', ' 30 ', ' 40 ', ' 50 ', ' 100 ', ' alabanzas ', ' adoraciones ', ' canciones ', ' solo las ', ' anos ', ' conmemorativo ', ' playlist ', ' lista '];
const esMix = t => (t || '').split('/').length >= 3 || MIXES.some(p => (' ' + nP(t) + ' ').includes(p));
const portadas = new Map();
async function portada(t, c) {
  const k = t + '|' + c; if (portadas.has(k)) return portadas.get(k);
  let u = null;
  if (!esMix(t)) {
    const s = await lamisma(t, c, s => /googleusercontent\.com|ggpht\.com/.test(s.th || '') && (sinVoz(t) || !sinVoz(s)));
    if (s) u = s.th.replace(/=w\d+-h\d+[^/?&]*$/, '=w1200-h1200-l90-rj').replace(/=s\d+[^/?&]*$/, '=s1200');
  }
  portadas.set(k, u);
  return u;
}

// ------------------------------------------------------------ el audio
const audios = new Map(), audioCurso = new Map(), cambios = new Map();
async function visitante() {
  if (visita && Date.now() - visitaT < 6 * HORA) return;
  if (visitaCurso) return visitaCurso;
  if (Date.now() < visitaNo) return;
  visitaCurso = pedirVisita().finally(() => { visitaCurso = null; });
  return visitaCurso;
}
let visitaCurso = null, visitaNo = 0;
async function pedirVisita() {
  try { visita = ((await tubo('visitor_id', {}, VISION)).responseContext || {}).visitorData || null; visitaT = Date.now(); } catch (e) { visitaNo = Date.now() + MIN; }
}
const azar = n => { let s = ''; while (s.length < n) s += 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[Math.floor(Math.random() * 64)]; return s; };
async function ficha(id) {
  await visitante();
  return tubo('player', {videoId: id, cpn: azar(16), contentCheckOk: true, racyCheckOk: true}, VISION, '&t=' + azar(12) + '&id=' + id);
}
const COMUNES = new Set('es en pt fr it de nl ru uk pl ro ko ja zh hi ar he tr id tl fil sw qu gn'.split(' '));
/** La voz original; si la «original» viene en un idioma inventado (truco de canales), la de español. */
function originales(l) {
  const tipo = a => { const m = /acont(?:%3D|=)([a-z-]+)/i.exec(decodeURIComponent(a.url || '')); return m ? m[1] : a.audioTrack ? (/original/i.test(a.audioTrack.displayName || '') ? 'original' : 'otra') : null; };
  const idi = a => a.audioTrack ? (a.audioTrack.id || '').split(/[.-]/)[0] : '';
  const o = l.filter(a => tipo(a) === 'original'), s = l.filter(a => { const t = tipo(a); return !t || t === 'original'; });
  if (o.length && idi(o[0]) && !COMUNES.has(idi(o[0]))) { const e = l.filter(a => idi(a) === 'es'); if (e.length) return e; }
  return o.length ? o : s.length ? s : l;
}
async function audioDe(id) {
  const j = await ficha(id), st = j.playabilityStatus || {};
  try { mirarPista(id, (j.videoDetails || {}).shortDescription); } catch (e) {}
  const l = ((j.streamingData || {}).adaptiveFormats || []).filter(f => /^audio\/mp4/.test(f.mimeType || '') && f.url && f.indexRange);
  if (st.status !== 'OK' || !l.length) { const e = new Error(st.reason || 'No se puede oír'); e.dur = +(j.videoDetails || {}).lengthSeconds || 0; e.noSale = st.status !== 'OK' && st.status !== 'LOGIN_REQUIRED'; if (st.status === 'LOGIN_REQUIRED') { visita = null; e.no = true; } throw e; }
  let m = null; for (const f of originales(l)) if (!m || (f.bitrate || 0) > (m.bitrate || 0)) m = f;
  return {id, url: m.url, largo: +m.contentLength, indice: +m.indexRange.end + 1, dur: (+m.approxDurationMs || 0) / 1000, hasta: Date.now() + Math.min(5 * HORA, (+j.streamingData.expiresInSeconds || 21600) * 1000 - 30 * MIN)};
}
async function audio(u, fresco) {
  const id = videoId(u);
  if (fresco) audios.delete(id);
  const m = audios.get(id); if (m && m.hasta > Date.now()) return m;
  if (!audioCurso.has(id)) audioCurso.set(id, (async () => {
    let r;
    try {
      try { r = await audioDe(cambios.get(id) || id); }
      catch (e) { if (e.noSale) throw e; await espera(500); r = await audioDe(cambios.get(id) || id); }
    } catch (e) {
      if (!e.noSale || cambios.has(id)) throw e;
      const o = await reemplazo(id, duras.get(id) || e.dur); if (!o) throw e;      // bloqueada en el país: otra subida de la misma canción
      cambios.set(id, o.id); r = o;
    }
    audios.set(id, r); if (audios.size > 300) audios.delete(audios.keys().next().value);
    return r;
  })().finally(() => audioCurso.delete(id)));
  return audioCurso.get(id);
}
const duras = new Map();      // lo que tiene que durar cada canción encontrada
/** {dur}: lo que dura la original (0 = no se sabe). Un avance de 20 segundos o un mix de una hora no son la misma canción. */
async function reemplazo(id, dur) {
  const r = await http('GET', YT + '/oembed?format=json&url=' + encodeURIComponent(mirar(id)), {}); if (r.cod !== 200) return null;
  const o = JSON.parse(r.txt), autor = (o.author_name || '').replace(/\s*-\s*topic$/i, '').trim(), tit = sinPar(o.title || '').replace(/\s+(feat|ft)\.?\s.*$/i, '').trim();
  if (!tit) return null;
  const t = clean(tit), a = clean(autor).trim().split(' ')[0], l = [], v = new Set([id]);
  for (const q of [tit + ' ' + autor, tit + ' ' + autor + ' letra']) try { for (const i of videosDe((await buscaYT(q, F.videos)).l)) if (!v.has(videoId(i.u))) { v.add(videoId(i.u)); l.push(i); } } catch (e) {}
  for (const pasa of [0, 1]) for (const i of l) {
    if (i.s < 60 && !(dur > 0 && dur < 70) || i.s <= 0 || i.s > 900 || dur > 0 && Math.abs(i.s - dur) > (pasa ? Math.max(20, dur * .2) : 12) || !clean(i.t).includes(t) || blocked(i.t, i.c) || (!pasa && a && !(clean(i.t) + clean(i.c)).includes(a))) continue;
    try { return await audioDe(videoId(i.u)); } catch (e) {}
  }
  return null;
}
function mirarPista(id, d) {
  if (!d || !d.includes('Provided to YouTube by')) return;
  const p = d.split(/\n\s*\n/);
  if (p.length > 2 && p[0].includes('Provided to YouTube by') && discoDePistas(p[2].trim())) anotarPista(id);
}
/** Qué tan duro viene grabada (LUFS): YouTube lo dice, así no hay que bajarla para medirla. */
async function nivel(u) {
  const UAR = 'com.google.android.apps.youtube.vr.oculus/1.65.10 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip';
  const r = await http('POST', YT + '/youtubei/v1/player?prettyPrint=false&fields=playerConfig.audioConfig', {'Content-Type': 'application/json', 'User-Agent': UAR},
    JSON.stringify({context: {client: Object.assign({clientName: 'ANDROID_VR', clientVersion: '1.65.10', deviceMake: 'Oculus', deviceModel: 'Quest 3', androidSdkVersion: 32, osName: 'Android', osVersion: '12L', hl: 'es', gl: 'CO'}, visita ? {visitorData: visita} : {})}, videoId: videoId(u), contentCheckOk: true, racyCheckOk: true}));
  const a = ((JSON.parse(r.txt).playerConfig || {}).audioConfig || {});
  return typeof a.loudnessDb === 'number' ? {db: a.loudnessDb - 14} : {db: null};
}

// ------------------------------------------------------------ información del álbum
const ROL = {'main artist': 'Artista principal', 'featured artist': 'Artista invitado', composer: 'Compositor', lyricist: 'Letrista', 'composer lyricist': 'Compositor y letrista', 'composer, lyricist': 'Compositor y letrista', author: 'Autor', writer: 'Autor', songwriter: 'Autor', producer: 'Productor', 'executive producer': 'Productor ejecutivo', 'co-producer': 'Coproductor', arranger: 'Arreglista', 'music publisher': 'Editorial', publisher: 'Editorial', 'mixing engineer': 'Mezcla', mixer: 'Mezcla', 'mastering engineer': 'Masterización', 'recording engineer': 'Ingeniero de sonido', engineer: 'Ingeniero de sonido', 'associated performer': 'Músico', performer: 'Músico', vocals: 'Voces', vocalist: 'Voces', 'lead vocalist': 'Voces', 'background vocalist': 'Voces', choir: 'Coro', 'studio personnel': 'Estudio', conductor: 'Director'};
const oficialD = d => !!d && d.startsWith('Provided to YouTube by');
const descripcion = async u => (((await ficha(videoId(u))).videoDetails || {}).shortDescription || '').replace(/\r/g, '').trim();
function leerAlbum(desc) {
  const b = desc.split(/\n\s*\n/); if (b.length < 3) return null;
  const ca = b[1].split(/\s*·\s*/), d = {distribuye: b[0].replace(/^Provided to YouTube by\s*/, '').trim(), cancion: ca[0].trim(), artista: [...new Set(ca.slice(1).map(x => x.trim()))].join(', '), album: b[2].trim(), sello: '', p: '', fecha: '', creditos: []};
  for (const y of b.slice(3)) {
    const x = y.trim();
    if (/^[℗©]/.test(x)) { d.p = d.p || x; d.sello = d.sello || x.replace(/^[℗©]\s*(\d{4}\s*)?/, '').trim(); }
    else if (x.startsWith('Released on:')) d.fecha = x.slice(12).trim();
    else if (!x.startsWith('Auto-generated')) for (const r of x.split('\n')) {
      const k = r.indexOf(':'); if (k <= 0 || k > 40) continue;
      const cr = r.slice(0, k).trim(), rol = ROL[cr.toLowerCase()] || (cr.length <= 30 && !cr.includes('http') ? cr : null), q = r.slice(k + 1).trim(); if (!q || !rol) continue;
      const c = d.creditos.find(z => z[0] === rol);
      if (c) { if (!(', ' + c[1] + ',').includes(', ' + q + ',')) c[1] += ', ' + q; } else if (d.creditos.length < 12) d.creditos.push([rol, q]);
    }
  }
  return d.album ? d : null;
}
function base(n) { const s = nP((n || '').replace(/[(\[][^)\]]*(feat|edici|edition|remaster|deluxe|en vivo|live|special|especial|aniversario|anniversary)[^)\]]*[)\]]/gi, ' ')); return s || nP(n); }
async function album(u, t, c, conLista, nota) {
  if (!u || !/youtube\.com\/|youtu\.be\//.test(u) || (u.includes('list=') && !u.includes('v='))) return {no: true};
  let desc = await descripcion(u);
  if (!oficialD(desc)) {
    const o = await lamisma(t, c, () => true); desc = o ? await descripcion(o.u) : '';
    if (!oficialD(desc)) { nota.incompleto = true; return {no: true}; }
  }
  const d = leerAlbum(desc); if (!d) { nota.incompleto = true; return {no: true}; }
  if (!conLista) return d;
  const pri = d.artista.split(',')[0].trim(), na = nP(d.album), quien = palabras(pri); let x = null;
  const delC = async () => albumesDelArtista(pri, await searchChannels(pri));
  try {
    const p = (await buscaM(d.album + ' ' + pri, M_ALBUMES)).l.map(albumM).filter(Boolean).slice(0, 12).find(p => nP(p.t) === na && contiene(palabras(p.c), quien));
    if (p) { x = Object.assign(comoLista(p, 'album'), {c: pri}); const f = cuadrada((await abrirLista(p.id)).fotos); if (f) x.th = f; }
    if (!x) x = (await delC()).find(i => nP(i.t) === na) || null;
    if (!x) {                       // el nombre un poco distinto: vale si la canción está adentro
      const b = base(d.album), can = base(d.cancion), v = new Set(); let n = 0;
      for (const y of (await searchLists(d.album + ' ' + pri, false, true)).concat(await delC())) {
        if (base(y.t) !== b || !contiene(palabras(y.c), quien) || v.has(y.u)) continue;
        v.add(y.u); if (n++ >= 5) break;
        try { if ((await playlist(y.u, false)).some(z => base(z.t) === can)) { x = Object.assign({}, y, {k: 'album', list: true, c: pri}); break; } } catch (e) {}
      }
    }
  } catch (e) {}
  if (!x) { nota.incompleto = true; return d; }
  const o = Object.assign({lista: x, canciones: 0, segundos: 0}, d);
  try { const l = await playlist(x.u, false); o.canciones = l.length; o.segundos = l.reduce((a, i) => a + i.s, 0); } catch (e) {}
  return o;
}

// ------------------------------------------------------------ cuándo salió el disco, cuánto dura y el sello (Deezer y Apple)
async function json(u, cab) { const r = await http('GET', u, cab || {'Accept-Language': 'es'}); if (r.cod !== 200) throw new Error('No respondió (' + r.cod + ')'); return JSON.parse(r.txt); }
async function deezer(p) { const j = await json('https://api.deezer.com/' + p); if (j.error) throw new Error('El catálogo de música no respondió.'); return j; }
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const sinP = t => { const s = sinPar(t).trim(); return nP(s) ? s : t; };
function mismo(a, b) { const q = palabras(a), c = palabras(b); if (!q.size || !c.size) return nP(a) === nP(b); return (q.size === c.size && contiene(q, c)) || (Math.min(q.size, c.size) > 1 && (contiene(q, c) || contiene(c, q))); }
function textoDisco(f, s, sello) {
  const p = (f || '').split('-'), o = [];
  if (p.length === 3 && /^(19|20)\d\d$/.test(p[0]) && +p[1] >= 1 && +p[1] <= 12) o.push('Salió ' + (+p[1] === 1 && +p[2] === 1 ? 'en ' + p[0] : 'el ' + +p[2] + ' de ' + MES[p[1] - 1] + ' de ' + p[0]));
  const m = Math.round((s || 0) / 60); if (m > 0) o.push(m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min');
  return o.join(' · ') + (sello && sello !== 'null' ? (o.length ? '\n' : '') + 'Sello: ' + sello.trim() : '');
}
const discos = new Map();
async function disco(tit, cant, n) {
  const t = (tit || '').replace(/^\s*([aá]lbum|single|sencillo|ep)\s*[-–—:]\s*/i, '').trim(), a = (cant || '').replace(/\s*-\s*(topic|tema)\s*$/i, '').trim();
  if (!nP(t) || !nP(a)) return '';
  const k = t + '|' + a + '|' + n; if (discos.has(k)) return discos.get(k);
  const punt = async (l, nom, quien, cuantas) => {
    let r = null, m = 1e9;
    for (const o of l || []) {
      if (quien && !mismo(a, quien(o))) continue;
      const s = nom(o), ig = nP(s) === nP(t); if (!ig && nP(sinP(s)) !== nP(sinP(t))) continue;
      const nb = await cuantas(o), dif = n > 0 && nb > 0 ? Math.abs(nb - n) : 0; if (dif > 3) continue;
      const p = dif * 2 + (ig ? 0 : 1); if (p < m) { m = p; r = o; }
    }
    return r;
  };
  const cuD = async o => o.nb_tracks || (n > 0 ? (await deezer('album/' + o.id)).nb_tracks : 0) || 0;
  let v = '', mal = null;
  try {
    let o = await punt((await deezer('search/album?limit=25&q=' + encodeURIComponent(a + ' ' + sinP(t)))).data, x => x.title || '', x => (x.artist || {}).name || '', cuD);
    if (!o) { const q = ((await deezer('search/artist?limit=5&q=' + encodeURIComponent(a))).data || []).find(x => mismo(a, x.name)); if (q) o = await punt((await deezer('artist/' + q.id + '/albums?limit=100')).data, x => x.title || '', null, cuD); }
    if (o) { const d = await deezer('album/' + o.id); v = textoDisco(d.release_date, d.duration, d.label || ''); }
  } catch (e) { mal = e; }
  if (!v) try {
    const o = await punt((await json('https://itunes.apple.com/search?media=music&entity=album&country=CO&limit=25&term=' + encodeURIComponent(a + ' ' + sinP(t)))).results, x => (x.collectionName || '').replace(/\s*-\s*(single|ep)\s*$/i, ''), x => x.artistName || '', async x => x.trackCount || 0);
    if (o) { const c = (await json('https://itunes.apple.com/lookup?country=CO&entity=song&limit=200&id=' + o.collectionId)).results || []; v = textoDisco((o.releaseDate || '').replace(/T.*$/, ''), c.reduce((s, x) => s + (x.trackTimeMillis || 0), 0) / 1000, (o.copyright || '').replace(/^\s*[℗©]\s*(\d{4}\s*)?/, '')); }
  } catch (e) { mal = e; }
  if (!v && mal) throw mal;
  discos.set(k, v);
  return v;
}

// ------------------------------------------------------------ links de otras plataformas
const CUALES = 'Spotify, YouTube, YouTube Music, Deezer, Apple Music o SoundCloud';
const UAT = 'Mozilla/5.0 (Linux; Android 13; SM-A325M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36';
function plataforma(l) {
  const m = /^https?:\/\/([^\/?#:]+)/i.exec((l || '').replace(/[^\x21-\x7E]/g, '')); if (!m) return null;
  const h = '.' + m[1].toLowerCase(), f = x => h.endsWith(x);
  return f('.spotify.com') || f('.spotify.link') ? 'Spotify' : f('.music.youtube.com') ? 'YouTube Music' : f('.youtube.com') || f('.youtu.be') ? 'YouTube' : f('.deezer.com') || f('.deezer.page.link') ? 'Deezer' : f('.music.apple.com') ? 'Apple Music' : f('.soundcloud.com') ? 'SoundCloud' : null;
}
function hallarLink(t) {
  for (let u of (t || '').match(/(https?:\/\/|www\.)\S+/gi) || []) { u = u.replace(/[\])>.,;"']+$/, ''); if (!/^http/i.test(u)) u = 'https://' + u; if (plataforma(u)) return u; }
  return /spotify:/.test(t || '') ? t.trim() : null;
}
const pagina = async u => { const r = await http('GET', u, {'User-Agent': UAT, 'Accept-Language': 'es-CO,es;q=0.9'}); return r.fin + '\n' + r.txt; };
async function leerLink(l) {
  const p = plataforma(l), s = {tracks: [], items: [], name: null, cover: null, link: l};
  if (p === 'YouTube' || p === 'YouTube Music') {
    const m = /[?&]list=([A-Za-z0-9_-]{10,})/.exec(l); if (!m) throw new Error('Ese link es de un solo video, no de una lista.');
    s.link = YT + '/playlist?list=' + m[1];
    if (/^RD/.test(m[1])) { s.link = l.replace('music.youtube.com', 'www.youtube.com'); s.items = (await mezcla(s.link, 6)).filter(i => i.s > 0); s.name = 'Mix'; s.cover = s.items[0] && s.items[0].th; }
    else {
      let q = await abrirLista(m[1]); s.name = q.nombre; s.cover = (/^OLAK5uy/.test(m[1]) || !q.l[0] ? cuadrada(q.fotos) : q.l[0].th); const v = q.l.slice();
      for (let n = 0; q.sig && v.length < 2000 && n < 25; n++) { const g = q.sig; try { q = await masLista(g); } catch (e) { await espera(1200); q = await masLista(g); } if (!q.l.length) break; v.push(...q.l); }
      s.items = v.filter(i => i.t && i.s > 0);
    }
  } else if (p === 'Deezer') {
    const re = /deezer\.com\/(?:[a-z]{2}\/)?(playlist|album)\/(\d+)/, m = re.exec(l) || re.exec(await pagina(l)); if (!m) throw new Error('Ese link no es de una lista de Deezer.');
    const b = m[1] + '/' + m[2], i = await deezer(b); s.link = 'https://www.deezer.com/' + b; s.name = i.title || 'Lista de Deezer'; const cd = i.cover_big || null; s.cover = m[1] === 'album' ? cd : i.picture_big || null;
    for (let n = 0; n < 2000; n += 300) { const r = await deezer(b + '/tracks?limit=300&index=' + n); if (!(r.data || []).length) break; for (const t of r.data) s.tracks.push([(t.artist || {}).name || '', t.title || '', '' + (t.duration || 0), (t.album || {}).cover_big || cd]); if (s.tracks.length >= (r.total || 0)) break; }
  } else if (p === 'Apple Music') {
    const h = await pagina(l), k = h.indexOf('serialized-server-data'), a = h.indexOf('>', k), b = h.indexOf('</script>', a); if (k < 0 || a < 0 || b < 0) throw new Error('Apple Music no mostró la lista. ¿Es pública?');
    const z = JSON.parse(h.slice(a + 1, b)), sec = (Array.isArray(z) ? z : z.data)[0].data.sections; let de = ''; s.link = l.replace(/[?#].*$/, '');
    const foto = o => { let w = o.artwork; if (w && w.dictionary) w = w.dictionary; return w && w.url ? w.url.replace('{w}', '600').replace('{h}', '600').replace('{c}', 'bb').replace('{f}', 'jpg') : null; };
    for (const x of sec) {
      const it = x.items || [];
      if (x.itemKind === 'containerDetailHeaderLockup' && it[0]) { s.name = it[0].title; s.cover = foto(it[0]); if ((it[0].subtitleLinks || [])[0]) de = it[0].subtitleLinks[0].title || ''; }
      else if (x.itemKind === 'trackLockup') for (const t of it) if (t.title) s.tracks.push([t.artistName || de, t.title, '' + Math.floor((t.duration || 0) / 1000), foto(t) || s.cover]);
    }
    s.name = s.name || 'Lista de Apple Music';
  } else if (p === 'SoundCloud') { const e = new Error('SoundCloud'); e.alServidor = true; throw e; }
  else {
    const re = /(playlist|album|track)[\/:]([A-Za-z0-9]{22})/, m = re.exec(l) || re.exec(await pagina(l)); if (!m) throw new Error('Ese enlace no es de una lista, álbum o canción de Spotify.');
    const j = /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/.exec(await pagina('https://open.spotify.com/embed/' + m[1] + '/' + m[2])); if (!j) throw new Error('Spotify no mostró la lista. ¿Es pública?');
    const e = JSON.parse(j[1]).props.pageProps.state.data.entity; s.link = 'https://open.spotify.com/' + m[1] + '/' + m[2]; s.name = e.name || e.title || 'Spotify'; s.cover = (((e.coverArt || {}).sources || [])[0] || {}).url || null;
    if (m[1] === 'track') s.tracks.push([(e.artists || []).map(x => x.name).join(', '), s.name, '' + Math.floor((e.duration || 0) / 1000)]);
    else for (const t of e.trackList || []) if (t.title) s.tracks.push([(t.subtitle || '').replace(/\u00a0/g, ' '), t.title, '' + Math.floor((t.duration || 0) / 1000)]);
  }
  if (!s.items.length && !s.tracks.length) throw new Error('Esa lista está vacía o es privada.');
  return s;
}
function cristiana(t, a, i) {
  if (blocked(t, a) || (i && blocked(i.t, i.c))) return false;
  return christian(t, a) || (!!i && christian(i.t, i.c)) || (a || '').split(/[,&]/).some(x => christian(t, x));
}
async function enlace(texto) {
  const l = hallarLink(texto); if (!l) return {error: 'Ese link no es de una lista de ' + CUALES};
  const s = await leerLink(l), n = s.tracks.length + s.items.length;
  const si = s.tracks.filter(t => cristiana(t[1], t[0])).length + s.items.filter(i => cristiana(i.t, i.c, i)).length;
  const fe = si >= n * (s.name && faithWords(s.name) ? .4 : .6), r = {nombre: s.name, th: s.cover, link: s.link, de: plataforma(l) || 'Spotify', fe};
  if (s.items.length) { r.items = s.items.filter(i => fe ? !blocked(i.t, i.c) : cristiana(i.t, i.c, i)); r.fuera = s.items.length - r.items.length; }
  else r.pistas = s.tracks.map(x => [x[0], x[1], x[2], x[3] || '']);
  return r;
}
const MALAS = ['karaoke', 'cover', 'remix', '8d', 'slowed', 'sped up', 'reaccion', 'reaction', 'tutorial', 'acordes', 'piano', 'instrumental', 'pista', 'en vivo', 'live', 'letra en ingles'];
async function encontrar(t, fe) {
  const dur = +t[2] || 0; if (blocked(t[1], t[0])) return {no: 'fe'};
  let i = null;
  if (!frenado()) try {               // la oficial, con su carátula
    const uno = t[0].split(/[,&]| feat/)[0].trim(), k = claveT(t[1]), a = artistaLimpio(uno), todos = artistaLimpio(t[0]); let m = 1e9, n = 0;
    if (k) for (const s of (await buscaM(uno + ' ' + t[1], M_CANCIONES)).l.map(cancionM).filter(Boolean).slice(0, 10)) {
      n++; const c = artistaLimpio(s.c);
      if (claveT(s.t) !== k || !c || !(c.includes(a) || a.includes(c) || todos.includes(c)) || (sinVoz(s) && !sinVoz(t[1]))) continue;
      const p = n + (dur ? Math.abs(s.s - dur) : 0); if (p < m) { m = p; i = s; }
    }
  } catch (e) { frenar(e); }
  if (i) return (fe ? blocked(i.t, i.c) : !cristiana(t[1], t[0], i)) ? {no: 'fe'} : {it: i};
  const pri = t[0].split(',')[0].trim(), nt = norm(t[1]), na = norm(pri); let m = 1e9, n = 0;
  for (const s of videosDe((await buscaYT(pri + ' ' + t[1], F.videos)).l)) {
    if (s.s <= 0) continue; if (++n > 10) break;
    const x = norm(s.t), ch = norm(s.c); let p = dur ? Math.abs(s.s - dur) : 0;
    for (const b of MALAS) if (x.includes(b) && !nt.includes(b)) p += 60;
    if (!x.includes(nt.slice(0, 24))) p += 25;
    if (!x.includes(na) && !ch.includes(na)) p += 20;
    if (/topic/.test(ch) || /audio|letra|lyric/.test(x)) p -= 6;
    if (ch.includes(na)) p -= 8;
    p += n * 1.5; if (p < m) { m = p; i = s; }
  }
  if (i && ((dur && Math.abs(i.s - dur) > 150 && m > 120) || blocked(i.t, i.c) || (!fe && !cristiana(t[1], t[0], i)))) i = null;
  if (!i) return {no: !fe && !cristiana(t[1], t[0]) ? 'fe' : 'nada'};
  if (t[3]) i.th = t[3];
  return {it: i};
}

// ------------------------------------------------------------ Top de Colombia (Deezer)
let tops = null;
async function top(n) {
  if (!tops) {
    const o = NAT.tops(); tops = {hay: {}, chart: o.l.chart || []};
    const meter = c => { for (const k in c) { const a = c[k]; tops.hay[k] = item(a[0], a[1], mirar(a[2]), a[3], a[4], a[5]); } };
    meter(o.c); try { meter(JSON.parse(NAT.leer('tops-canciones') || '{}')); } catch (e) {}
    try { tops.no = JSON.parse(NAT.leer('tops-no') || '{}'); } catch (e) { tops.no = {}; }
  }
  let c = null; try { c = JSON.parse(NAT.leer('tops-conteo') || 'null'); } catch (e) {}
  if (!c || Date.now() - c.t > 6 * HORA) try {
    if ((await deezer('infos')).country_iso === 'CO') {
      const out = [], ya = new Set();
      for (const i of [0, 100]) for (const o of (await deezer('chart/186/tracks?limit=100&index=' + i)).data || []) {
        const a = o.artist.name, t = o.title, k = artistaLimpio(a) + '|' + claveT(t);
        if (!christian('x', a) || blocked(t, a) || sinVoz(t) || ya.has(k)) continue;
        ya.add(k); out.push([artistaLimpio(a) + '|' + clean(t).trim(), a, t, '' + (o.duration || 0), (o.album || {}).cover_xl || '']);
      }
      if (out.length >= 100) { c = {t: Date.now(), l: out}; NAT.guardar('tops-conteo', JSON.stringify(c)); }
    }
  } catch (e) {}
  const filas = c ? c.l : tops.chart, noEsta = k => Date.now() - (tops.no[k] || 0) < 72 * HORA, out = [], u = new Set();
  const armar = () => { out.length = 0; u.clear(); for (const f of filas) { if (out.length >= n) break; const y = tops.hay[f[0]]; if (y && !u.has(y.u)) { u.add(y.u); out.push(Object.assign({}, y)); } else if (!y && f.length >= 5 && !noEsta(f[0])) out.push({pb: f.slice(1, 5), u: ''}); } };
  armar();
  return out;
}

// ------------------------------------------------------------ 2.3: lo más vendido de música cristiana en cada país (Apple), niños (Deezer) y capítulos (pódcast)
const RARA = /sped up|slowed|reverb|karaoke|instrumental|8d audio|ringtone/i, NO_VA = /\b(coro san|coros? parroquial|parroquia|misas?|misionera|jesuitas?|catolic[oa]s?|hakuna|harpa dei|jesed|sagrada familia|familia sagrada|mision pais|virgen|ave maria|rosario|santo rosario|silentium|oracion de|oraciones|poema|audiolibro|sermon|organo melodico|canto gregoriano|gregorian|taize|prayer music|bold voices|corridos con|amadeus|ave marianas|ain karem|laura nyro|studios?|archive room|still heals|abdullah|dawud wharnsby|leyendas legendarias|origen soul|tabernacle choir|byu vocal|michael mclean|candi staton|debby boone|mike curb|jingle bells|as long as you love me|aurelic resonance|prayer ambience|fear not mentality|para orar|ritmo sonoro celestial|ladowski voice|tres caidas|luispo|fomento de las artes|golec uorkiestra|jaroslav krcek|obyone|gospelize|baby baby|drift away|burning bridges|hyland|kid rock|glenda|padre fabio|padre marcelo|frei gilson|congregacion maria|monjes|escolania|fuenllana|cristobal fones|clamor mariano|totus tuus|athenas|celines|martin valverde|fruto del madero|gen verde|marco frisina|joao paulo ii|emmanuel music|felipe josemaria|schola antiqua|floriani|katholika|viva cristo rey|ruah|juliano ravanello|kabarnos|pascua joven|monte mijedo|eucaristia|virolai)\b/, ENTRADA = / (intro|introduccion|interludio|interlude|outro|spoken|hablado) /;
// Apple deja unos 20 «lookup» por minuto. 2.8.5: lo que la persona acaba de abrir (0) pasa primero y sin pausas hasta 16; lo adelantado por detrás (1) usa solo 8
const colaA = [[], []], vecesA = []; let andaA = false, vanA = 0;
/** Apple deja unos 20 pedidos por minuto: van de a uno y con calma. */
function apple(u, luego) { return new Promise((si, no) => { colaA[luego ? 1 : 0].push({u, si, no}); andarA(); }); }
async function andarA() {
  if (andaA) return; andaA = true;
  try {
    for (let x; (x = colaA[0][0] || colaA[1][0]);) {
      const c = colaA[0].length ? 0 : 1;
      if (vanA >= (c ? 1 : 5)) { await espera(60); continue; }      // lo abierto, de a cinco a la vez
      if (/^lookup/.test(x.u)) {
        while (vecesA.length && Date.now() - vecesA[0] > MIN) vecesA.shift();
        if (vecesA.length >= (c ? 10 : 17)) { await espera(500); continue; }
        vecesA.push(Date.now());
      }
      colaA[c].shift();
      vanA++; json('https://itunes.apple.com/' + x.u, {}).then(x.si, x.no).finally(() => vanA--);
    }
  } finally { andaA = false; }
}
async function pais(cc, luego) {
  const cal = u => (u || '').replace(/\/\d+x\d+bb\.\w+$/, '/600x600bb.jpg'), out = [], ya = new Set();
  const mal = (t, a, c) => blocked(t, a) || sinVoz(t) || RARA.test(t + ' ' + c) || NO_VA.test(clean(t + ' ' + a + ' ' + c));
  const pon = (a, t, s, th) => { const k = artistaLimpio(a.split(/[,&]| feat/)[0]) + '|' + claveT(t); if (!ya.has(k)) { ya.add(k); out.push([a, t, '' + Math.round((s || 0) / 1000), cal(th)]); } };
  const e = (await apple(cc + '/rss/topsongs/genre=22/limit=100/json', luego)).feed.entry || [], id = x => x.id.attributes['im:id'], dura = {};
  for (const x of (await apple('lookup?country=' + cc + '&id=' + e.map(id).join(','), luego)).results) dura[x.trackId] = x.trackTimeMillis;
  for (const x of e) { const t = x['im:name'].label, a = x['im:artist'].label; if (!mal(t, a, '')) pon(a, t, dura[id(x)], x['im:image'].slice(-1)[0].label); }
  if (out.length < 100) {      // país con lista corta: una canción de cada álbum cristiano más vendido allá
    const al = (await apple(cc + '/rss/topalbums/genre=22/limit=100/json', luego)).feed.entry || [], mismoN = o => claveT(o.trackName) === claveT(o.collectionName || '');
    for (let d = 0; d < al.length && out.length < 120; d += 40) {
      const una = new Map();
      for (const o of (await apple('lookup?country=' + cc + '&entity=song&limit=200&id=' + al.slice(d, d + 40).map(id).join(','), luego)).results) {
        if (o.wrapperType !== 'track' || o.kind !== 'song' || !(o.trackTimeMillis >= 100000) || ENTRADA.test(clean(o.trackName)) || mal(o.trackName, o.artistName, o.collectionName || '')) continue;
        const v = una.get(o.collectionId); if (!v || (!mismoN(v) && mismoN(o))) una.set(o.collectionId, o);
      }
      for (const o of una.values()) pon(o.artistName, o.trackName, o.trackTimeMillis, o.artworkUrl100);
    }
  }
  return out.slice(0, 120);
}
async function rangos(ids) {
  const r = {};
  for (const q of ids.split(',')) { for (const t of (await deezer('artist/' + q + '/top?limit=100')).data || []) { const k = q + '|' + clean(t.title).trim(); r[k] = Math.max(r[k] || 0, t.rank); } await espera(200); }
  return r;
}
const voz = async (id, n, luego) => (await apple('lookup?id=' + id + '&entity=podcastEpisode&limit=' + (n || 60), luego)).results.filter(x => x.wrapperType === 'podcastEpisode' && /^https:/.test(x.episodeUrl || '') && !/masturba|porno|sexual|\bsex/i.test(x.trackName)).map(x => [x.trackName, x.episodeUrl, Math.round((x.trackTimeMillis || 0) / 1000)]);

// Las canciones de esas listas traen «v=~código&b=datos»: se buscan (una sola) cuando se tocan, y queda anotado cuál es.
let halladas = null; const hallando = new Map();
async function deVerdad(u) {
  const id = videoId(u); if (id[0] !== '~') return u;
  if (!halladas) try { halladas = JSON.parse(NAT.leer('halladas') || '{}'); } catch (e) { halladas = {}; }
  if (!halladas[id]) {
    const b = /[?&]b=([^&]+)/.exec(u); if (!b) { const e = new Error('No se encontró'); e.noSale = true; throw e; }
    if (!hallando.has(id)) hallando.set(id, (async () => {
      const f = JSON.parse(decodeURIComponent(b[1])), r = await encontrar(f, true);
      if (!r.it) { const e = new Error('No encontré «' + f[1] + '»'); e.noSale = !frenado() && !Object.values(puertas).some(p => p.no); throw e; }
      if (r.it.s > 0) duras.set(videoId(r.it.u), r.it.s);
      halladas[id] = videoId(r.it.u); NAT.guardar('halladas', JSON.stringify(halladas));
    })().finally(() => hallando.delete(id)));
    await hallando.get(id);
  }
  const v = halladas[id]; if (!duras.has(v)) try { const s = +JSON.parse(decodeURIComponent(/[?&]b=([^&]+)/.exec(u)[1]))[2]; if (s > 0) duras.set(v, s); } catch (e) {}
  return mirar(v) + (/[?&]list=RD/.test(u) ? '&list=RD' + v : '');
}

// ------------------------------------------------------------ las respuestas, iguales a las del servidor
const salida = l => l.map(i => Object.assign({}, i, {pi: !i.list && esPista(i.u) ? 1 : 0}));
const o0 = f => f.catch(() => []);
const caja = new Map(), cajaCurso = new Map();
async function conCaja(k, vale, hacer) {
  const c = caja.get(k); if (c && c[1] > Date.now()) return JSON.parse(c[0]);
  if (!cajaCurso.has(k)) cajaCurso.set(k, (async () => {
    const nota = {}, r = JSON.stringify(await hacer(nota));
    if (!nota.falta) caja.set(k, [r, Date.now() + (nota.incompleto ? MIN : vale)]); if (caja.size > 150) caja.delete(caja.keys().next().value);
    return r;
  })().finally(() => cajaCurso.delete(k)));
  return JSON.parse(await cajaCurso.get(k));
}
async function buscarTodo(q, pred, nota) {
  const suyas = !pred && solo(q); if (suyas) return {canciones: suyas, albumes: salida(await albumesDelArtista(q, [], nota).catch(() => { nota.falta = true; return []; })), listas: [], canales: []};      // sin resubidas ni lo de otros que se llaman parecido
  const serm = pred || norm(q).includes('predica'), qp = pred && !norm(q).includes('predica') ? q + ' prédica' : q;
  let ult = null; const falta = [], p = (f, n) => f.catch(e => { falta.push(n); ult = e; return []; });
  const [s, a, l, c] = await Promise.all([p(search(qp, serm), 'canciones'), pred ? [] : p(searchLists(qp, serm, true, true), 'albumes'), p(searchLists(qp, serm, false, !pred), 'listas'), p(searchChannels(q), 'canales')]);
  if (falta.length >= (pred ? 3 : 4)) throw ult;
  const r = {canciones: salida(s), albumes: salida(a), listas: salida(l), canales: salida(c)};
  if (falta.length) { nota.falta = true; r.falta = falta; }
  return r;
}
/** Lo que sacaron esos cantantes entre dos fechas. {no}: los que se llaman igual pero no son, para no volver a mirarlos. */
async function nuevos(gente, hay, desde, hasta, ninos) {
  const d = [], no = []; let fallas = 0;
  for (const [quien, num, sellos] of gente) try {
    await espera(350);
    for (const o of (await deezer('artist/' + num + '/albums?limit=60')).data || []) {
      const id = String(o.id), f = o.release_date || '';
      if (f < desde || f > hasta || hay.has(id)) continue;
      if (blocked(o.title, quien) || sinVoz(o.title)) { no.push(id); continue; }
      await espera(350);
      const a = await deezer('album/' + id), g = ((a.genres || {}).data || []).map(x => x.id), sello = a.label || '';
      if (!(g.includes(186) || ninos.includes(quien) && g.includes(95) || sello && sellos.includes(sello)) || /catolic/.test(norm(sello))) { no.push(id); continue; }
      d.push([f, quien, o.title, id, a.record_type, a.cover_xl || '', a.tracks.data.filter(t => !blocked(t.title, t.artist.name)).map(t => [t.title, t.duration, t.artist.name])]);
    }
  } catch (e) { if (++fallas > 3) throw e; }
  return {d, no};
}
// ------------------------------------------------------------ 2.8.4: la carátula del disco en Deezer y Apple (como Caratula.disco en Swift), sin esperar uno detrás del otro
const PAL = t => new Set(nP(t).split(' ').filter(x => x.length > 2)), TOD = t => new Set(nP(t).split(' '));
const cabe = (q, t) => { let n = 0; for (const x of q) if (t.has(x)) n++; return q.size > 0 && n >= Math.max(1, Math.ceil(q.size * 0.75)); };
const iguales = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
function mismoCanta(quien, canta) {
  const q = PAL(quien); if (q.size > 1) return cabe(q, PAL(canta)); if (!q.size) return false;
  return iguales(PAL(canta), q) || canta.split(/\s*(?:&|,|\/|\+| feat\.? | ft\.? | con | y | x )\s*/i).some(p => iguales(PAL(p), q));
}
const MUDAS = ['pista', 'pistas', 'karaoke', 'instrumental', 'playback'], JUNTAS = ['coleccion', 'collection', 'antologia', 'hits', 'best', 'greatest', 'essential', 'esencial', 'exitos', 'various', 'varios', 'vol', 'volumen', 'aniversario'];
const tieneDe = (t, l) => { const s = TOD(t); return l.some(x => s.has(x)); };
function limpiaC(t) {
  const s = (' ' + nP(t) + ' ').replace(/ (con |y )?(letras?|lyrics?|video clip|videoclip|video|oficial|official|audio|hd|hq|4k|\d{3,4}p|h 264|aac)(?= )/g, ' ').replace(/ en vivo(?= )/g, ' ').replace(/\s+/g, ' ').trim();
  return PAL(s).size ? s : t;
}
let appleHasta = 0;
// {cantante, canción}: si no se sabe quién canta, los dos lados del guion
function paresDe(titulo, art, canal) {
  const t = titulo.replace(/[(\[][^)\]]*(video|oficial|official|letra|lyric|audio|en vivo|live|hd|4k|remaster)[^)\]]*[)\]]/ig, ' ').replace(/\s[|•].*$/, ' ').trim(), g = t.indexOf(' - '), solo = (canal || '').replace(/\s*-\s*(topic|tema)\s*$/i, '');
  let pares;
  if (g > 0) { const a = t.slice(0, g), b = t.slice(g + 3); pares = !art ? [[a, b], [b, a]] : [[art, [...PAL(a)].some(x => PAL(art).has(x)) ? b : a]]; }
  else if (art) { const n = PAL(art), s = nP(t).split(' ').filter(x => !n.has(x)).join(' '); pares = [[art, PAL(s).size ? s : t]]; }
  else pares = [[solo !== canal || PAL(solo).size > 1 ? solo : '', t]];
  return pares.map(p => [p[0], limpiaC(p[1])]).filter(p => PAL(p[0]).size && PAL(p[1]).size);
}
/** Cover Art Archive (3.5): {u: la del disco, f: no contestó}. Las mismas reglas de Archivo.java. */
async function buscaArchivo(titulo, art, canal, segs) {
  const pista = tieneDe(titulo, MUDAS), lim = s => s.replace(/["\\]/g, ' ').trim(), cab = {'Accept': 'application/json', 'User-Agent': 'HosannaMusic/3.5'};
  const pide = async u => { const r = await http('GET', u, cab); if (r.cod === 404 || r.cod === 400) return null; if (r.cod !== 200) throw new Error('archivo ' + r.cod); return JSON.parse(r.txt); };
  try {
    for (const p of paresDe(titulo, art, canal)) {
      const quiero = PAL(p[1]), discos = [];
      for (const o of ((await pide('https://musicbrainz.org/ws/2/recording?fmt=json&limit=15&query=' + encodeURIComponent('recording:"' + lim(p[1]) + '" AND artist:"' + lim(p[0]) + '"'))) || {}).recordings || []) {
        const n = o.title || '', a = (o['artist-credit'] || []).map(x => x.name).join(', ');
        if (!mismoCanta(p[0], a) || !cabe(quiero, PAL(n))) continue;
        const mas = [...PAL(n.replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/\b(feat|ft)\b.*$| - .*$/i, ' '))].filter(x => !quiero.has(x)).length; if (mas > quiero.size) continue;
        const s = (o.length || 0) / 1000, lejos = s > 0 && segs > 0 && Math.abs(s - segs) > 25 ? 5 : 0;
        for (const r of o.releases || []) {
          const g = r['release-group']; if (!g) continue; const d = g.title || ''; if (!pista && tieneDe(n + ' ' + d, MUDAS)) continue;
          discos.push([g.id, (esMix(d) || tieneDe(d, JUNTAS) || (g['secondary-types'] || []).includes('Compilation') ? 50 : mas) + lejos]);      // las recopilaciones, de último
        }
      }
      for (const g of [...new Set(discos.sort((a, b) => a[1] - b[1]).map(d => d[0]))].slice(0, 4))
        for (const x of ((await pide('https://coverartarchive.org/release-group/' + g)) || {}).images || []) {
          const u = (x.thumbnails || {})['500'] || (x.thumbnails || {}).large || ''; if (x.front && /coverartarchive\.org/.test(u)) return {u: u.replace('http://', 'https://')};
        }
      await espera(1200);
    }
    return {u: ''};
  } catch (e) { return {u: '', f: true}; }
}
async function buscaDisco(titulo, art, canal) {
  const pares = paresDe(titulo, art, canal);
  const pista = tieneDe(titulo, MUDAS), h = {u: '', r: '', f: false};
  const mirar = (lista, quien, canc, de) => {
    let mejor = 1e9, u = ''; const quiero = PAL(canc);
    for (const o of lista) {
      const [n, a, d, c] = de(o); if (!/^https:/.test(c || '') || c.includes('/cover//')) continue;
      if (!pista && tieneDe(n + ' ' + d, MUDAS) || !mismoCanta(quien, a) || !cabe(quiero, PAL(n))) continue;
      const mas = [...PAL(n.replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/\b(feat|ft)\b.*$| - .*$/i, ' '))].filter(x => !quiero.has(x)).length;
      if (mas > quiero.size) continue;
      if (esMix(d) || tieneDe(d, JUNTAS)) { if (!h.r) h.r = c; continue; }
      if (mas < mejor) { mejor = mas; u = c; }
    }
    return u;
  };
  const dz = async p => { try { return mirar((await deezer('search/track?limit=8&q=' + encodeURIComponent(p[0] + ' ' + p[1]))).data || [], p[0], p[1], o => [o.title || '', (o.artist || {}).name || '', (o.album || {}).title || '', (o.album || {}).cover_xl]); } catch (e) { h.f = true; return ''; } };
  const ap = async p => {
    if (Date.now() < appleHasta) { h.f = true; return ''; }
    try { return mirar((await json('https://itunes.apple.com/search?media=music&entity=song&country=CO&limit=8&term=' + encodeURIComponent(p[0] + ' ' + p[1]))).results || [], p[0], p[1], o => [o.trackName || '', o.artistName || '', o.collectionName || '', /mzstatic\.com/.test(o.artworkUrl100 || '') ? o.artworkUrl100.replace(/\/\d+x\d+(bb)?\./, '/800x800bb.') : '']); }
    catch (e) { h.f = true; appleHasta = Date.now() + MIN; return ''; }
  };
  const una = f => Promise.all(pares.map(f)).then(l => l.find(Boolean) || '');
  if (!pares.length) return h;
  // Apple deja pocas preguntas por minuto: entra solo si Deezer no la tiene o se demora más de 0,7 s
  const d = una(dz); let a = null; const deApple = () => a || (a = una(ap));
  const primero = await Promise.race([d, espera(700).then(() => null)]);
  h.u = primero || (primero === null ? await Promise.race([d.then(x => x || deApple()), deApple().then(x => x || d)]) : await deApple());
  return h;
}
const dichas = new Map();      // carátulas que ya encontró la página, para la pantalla bloqueada
const RUTAS = {
  '/api/nuevos': async a => { try { return await nuevos(JSON.parse(a.a), new Set((a.hay || '').split(',')), a.desde, a.hasta, (a.ninos || '').split('|')); } catch (e) { return {error: 'sin red'}; } },
  '/api/buscar': a => a.solo == 1 ? conCaja('s|' + a.q, HORA, async () => ({canciones: salida(await search((a.q || '').trim(), false))})) : (() => { const p = a.pred == 1, q = (a.q || '').trim() || (p ? 'prédica cristiana' : 'alabanza adoración'); return conCaja('b|' + p + q, HORA, n => buscarTodo(q, p, n)); })(),
  '/api/albumes': a => { const q = (a.q || '').trim(); return !q ? {albumes: [], listas: []} : conCaja('a|' + q, 6 * HORA, async n => {
    const serm = norm(q).includes('predica'); const p0 = f => f.catch(() => { n.incompleto = true; return []; });      // si algo falló no se guarda por horas
    let [al, li, ca] = await Promise.all([p0(searchLists(q, serm, true)), p0(searchLists(q, serm, false)), p0(searchChannels(q))]);
    const of = await albumesDelArtista(q, ca, n); if (of.length) { al = juntarAlbumes(of, al, q); li = sinCopias(li, al, q); }
    if (solo(q)) { if (of.length) al = of; li = []; }      // de estos dos, solo sus discos oficiales: las listas eran de «Inspiración Cristiana» y otros
    return {albumes: salida(al), listas: salida(li), todos: !!(of[0] || {}).de}; }); },
  '/api/lista': a => a.mix == 1 && a.p != 1 && /[?&]list=RD/.test(a.u) ? masMusica(a.u, '').then(salida) : conCaja('l|' + a.mix + a.u, 6 * HORA, async () => { const mix = a.mix == 1; let l = await playlist(a.u, mix); if (mix) l = await seguir(a.u, l.filter(i => !sinVoz(i))); return salida(l); }),
  '/api/canal': a => conCaja('c|' + (a.sigue || '') + a.u, 6 * HORA, async n => { const r = await channel(a.u, a.sigue == 1); if (r.incompleto) n.incompleto = true; return {listas: salida(r.listas), videos: salida(r.videos)}; }),
  '/api/oficiales': a => { const m = a.meta == 20 ? MIXN : META; return conCaja('of|' + m + a.a, 6 * HORA, async n => { const l = await oficiales(a.a, m, a.fondo == 1); if (l.length < 12) n.incompleto = true; return salida(l); }); },
  '/api/prisa': async a => { prisa(a.a || ''); return {ok: true}; },
  '/api/calma': async () => ({calma: calma || frenado()}),
  '/api/seguir': async a => salida(await masMusica(a.u, a.a || '')),
  '/api/sonaron': async a => { for (const i of JSON.parse(a.l || '[]')) marcar(i); if (a.g) gustan = JSON.parse(a.g); return {ok: true}; },
  '/api/parecidas': a => conCaja('pa|' + a.u, 6 * HORA, async n => { const l = (await parecidas(a.u, a.a)).filter(i => !sinVoz(i)); if (!l.length) n.incompleto = true; return salida(l); }),
  // 3.5: canciones del catálogo, para saber quién canta de verdad (cantante.js): [[título, cantante, segundos]]
  '/api/temas': async a => {
    const q = encodeURIComponent(a.q || '');
    if (a.f !== 'a') return {l: ((await deezer('search/track?limit=15&q=' + q)).data || []).filter(o => o.artist).map(o => [o.title || '', o.artist.name || '', o.duration || 0])};
    if (Date.now() < appleHasta) throw new Error('Apple en pausa');
    try { return {l: ((await json('https://itunes.apple.com/search?media=music&entity=song&country=CO&limit=15&term=' + q)).results || []).map(o => [o.trackName || '', o.artistName || '', Math.floor((o.trackTimeMillis || 0) / 1000)])}; }
    catch (e) { appleHasta = Date.now() + MIN; throw e; }
  },
  '/api/archivo': a => buscaArchivo(a.t || '', a.a || '', a.c || '', +a.s || 0),
  '/api/discos': a => buscaDisco(a.t || '', a.a || '', a.c || ''),
  '/api/caratulas': async a => { for (const o of JSON.parse(a.l || '[]')) { dichas.delete(o.k); dichas.set(o.k, Object.assign(o, {hasta: o.busca ? Date.now() + 6000 : 0})); } while (dichas.size > 600) dichas.delete(dichas.keys().next().value); return {ok: true}; },
  '/api/portada': async a => { const k = (a.t || '') + '|' + (a.c || ''); let d = dichas.get(k);
    while (d && !d.u && Date.now() < d.hasta) { await espera(250); d = dichas.get(k); }      // la página la está buscando: se usa la misma
    if (d && d.u) return {u: d.u};
    if (d) a = {t: d.x, c: d.a};
    if (frenado()) return {u: null, luego: 1}; try { return {u: await portada(a.t, a.c)}; } catch (e) { frenar(e); return {u: null, luego: 1}; } },
  '/api/top': a => conCaja('top|' + a.n, HORA, async () => salida(await top(Math.max(1, Math.min(100, +a.n || 100))))),
  '/api/pais': async a => /^[a-z]{2}$/.test(a.cc || '') ? pais(a.cc) : [],
  '/api/rangos': a => rangos(a.ids || ''),
  '/api/orden': async a => /^[a-z]{2}$/.test(a.cc || '') ? ((await apple(a.cc + '/rss/toppodcasts/limit=100/genre=1439/json', a.luego)).feed.entry || []).map(x => x.id.attributes['im:id']) : [],
  '/api/voz': a => voz(a.id, +a.n, a.luego),
  '/api/enlace': async a => { try { return await enlace(a.u); } catch (e) { if (e.alServidor) throw e; return {error: /^(Es|Sp|Ap|El)/.test(e.message) ? e.message : 'No se pudo leer esa lista. Revisa que sea pública.'}; } },
  '/api/enlace1': a => conCaja('e1|' + [a.a, a.t, a.fe], 6 * HORA, async n => { const r = await encontrar([a.a || '', a.t || '', a.s, a.th || ''], a.fe == 1); if (r.no === 'nada') n.incompleto = true; return r.it ? {it: salida([r.it])[0]} : r; }),
  '/api/album': a => conCaja('al|' + [a.lista, a.u, a.t], 6 * HORA, n => album(a.u, a.t || '', a.c || '', a.lista == 1, n)),
  '/api/disco': a => conCaja('di|' + [a.t, a.a, a.n], 6 * HORA, async () => ({x: await disco(a.t, a.a, /^\d{1,4}$/.test(a.n) ? +a.n : 0)})),
  '/api/nivel': a => conCaja('n|' + a.u, 6 * HORA, () => nivel(a.u)),
  '/api/prep': async a => { deA((a.us || '').split('\n').filter(x => x && !/[?&]v=~/.test(x)).slice(0, 3), 2, u => calma || frenado() ? null : audio(u.trim())); return {ok: true}; },
  '/api/deverdad': async a => ({u: a.u}),
  '/api/pre': async a => { if (a.u) audio(a.u).catch(() => {}); return {ok: true}; },
  '/audio': a => audio(a.u, a.fresco == 1).catch(e => { throw e.noSale || e.no ? new Error('NO: ' + e.message) : e; })
};
return {
  sabe: r => r in RUTAS,
  pedir: async (r, a) => { if (!(r in RUTAS)) throw new Error('no');
    if (a && /[?&]v=~/.test(a.u || '')) try { a = Object.assign({}, a, {u: await deVerdad(a.u)}); } catch (e) { throw e.noSale ? new Error('NO: ' + e.message) : e; }
    return RUTAS[r](a || {}); },
  prueba: {blocked, christian, claveT, seg, cuantos, abrirLista, search, playlist}
};
})();
