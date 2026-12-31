// One tape a day, in this order. The first tape is for December 29, 2026; after the last one the list starts over.
// To add a tape: a unique id, the theme, then four [title, artist, year] tracks.
const TAPES=[
{id:'weather',theme:'Weather report',tracks:[['Purple Rain','Prince',1984],['Umbrella','Rihanna',2007],['Here Comes the Sun','The Beatles',1969],['Riders on the Storm','The Doors',1971]]},
{id:'names',theme:'First name basis',tracks:[['Hey Jude','The Beatles',1968],['Jolene','Dolly Parton',1973],['Roxanne','The Police',1978],['Stan','Eminem',2000]]},
{id:'midnight',theme:'Almost midnight',tracks:[['Midnight Train to Georgia','Gladys Knight & the Pips',1973],['Midnight City','M83',2011],['In the Midnight Hour','Wilson Pickett',1965],['After Midnight','Eric Clapton',1970]]},
{id:'fresh',theme:'Fresh start',tracks:[["New Year's Day",'U2',1983],['Unwritten','Natasha Bedingfield',2004],['Feeling Good','Nina Simone',1965],['Start Me Up','The Rolling Stones',1981]]},
{id:'drive',theme:'Songs for driving',tracks:[['Fast Car','Tracy Chapman',1988],['Highway to Hell','AC/DC',1979],['Drivers License','Olivia Rodrigo',2021],['On the Road Again','Willie Nelson',1980]]},
{id:'snack',theme:'Snack break',tracks:[['American Pie','Don McLean',1971],['Espresso','Sabrina Carpenter',2024],['Butter','BTS',2021],['Strawberry Fields Forever','The Beatles',1967]]},
{id:'fire',theme:'Fire hazard',tracks:[['Ring of Fire','Johnny Cash',1963],['Girl on Fire','Alicia Keys',2012],['Light My Fire','The Doors',1967],["We Didn't Start the Fire",'Billy Joel',1989]]},
{id:'colors',theme:'Coloring box',tracks:[['Yellow','Coldplay',2000],['Back to Black','Amy Winehouse',2006],['Brown Eyed Girl','Van Morrison',1967],['Green Light','Lorde',2017]]},
{id:'body',theme:'Head to toe',tracks:[["Hips Don't Lie",'Shakira',2006],['Bette Davis Eyes','Kim Carnes',1981],['I Want to Hold Your Hand','The Beatles',1963],['Put Your Head on My Shoulder','Paul Anka',1959]]},
{id:'animals',theme:'Animal house',tracks:[['Eye of the Tiger','Survivor',1982],['Hound Dog','Elvis Presley',1956],['Karma Chameleon','Culture Club',1983],['Hungry Like the Wolf','Duran Duran',1982]]},
{id:'dance',theme:'Get up and dance',tracks:[['Dancing Queen','ABBA',1976],['Just Dance','Lady Gaga',2008],['Dancing in the Dark','Bruce Springsteen',1984],['Dance the Night','Dua Lipa',2023]]},
{id:'numbers',theme:'By the numbers',tracks:[['Seven Nation Army','The White Stripes',2003],['Three Little Birds','Bob Marley & the Wailers',1977],['Eight Days a Week','The Beatles',1964],['Sixteen Tons','Tennessee Ernie Ford',1955]]},
{id:'closet',theme:'Closet raid',tracks:[['Raspberry Beret','Prince',1985],['Cardigan','Taylor Swift',2020],['Sharp Dressed Man','ZZ Top',1983],['Blue Suede Shoes','Carl Perkins',1956]]},
{id:'phone',theme:'Pick up the phone',tracks:[['Hello','Adele',2015],['Call Me Maybe','Carly Rae Jepsen',2011],['Hotline Bling','Drake',2015],['Payphone','Maroon 5',2012]]},
{id:'places',theme:'Pack your bags',tracks:[['Africa','Toto',1982],['Sweet Home Alabama','Lynyrd Skynyrd',1974],['London Calling','The Clash',1979],['Viva Las Vegas','Elvis Presley',1964]]},
{id:'heart',theme:'Heart trouble',tracks:[['Heartbreak Hotel','Elvis Presley',1956],['Total Eclipse of the Heart','Bonnie Tyler',1983],['Un-Break My Heart','Toni Braxton',1996],["Don't Go Breaking My Heart",'Elton John & Kiki Dee',1976]]},
{id:'week',theme:'Days of the week',tracks:[["Friday I'm in Love",'The Cure',1992],['Blue Monday','New Order',1983],['Sunday Bloody Sunday','U2',1983],['Ruby Tuesday','The Rolling Stones',1967]]},
{id:'royal',theme:'Royal family',tracks:[['Killer Queen','Queen',1974],['King of Pain','The Police',1983],['Caribbean Queen','Billy Ocean',1984],['Prince Charming','Adam and the Ants',1981]]},
{id:'questions',theme:'Any questions?',tracks:[['Who Let the Dogs Out','Baha Men',2000],['Where Is the Love','The Black Eyed Peas',2003],["What's Love Got to Do with It",'Tina Turner',1984],['Should I Stay or Should I Go','The Clash',1982]]},
{id:'space',theme:'Lost in space',tracks:[['Rocket Man','Elton John',1972],['Space Oddity','David Bowie',1969],['Black Hole Sun','Soundgarden',1994],['A Sky Full of Stars','Coldplay',2014]]},
{id:'change',theme:'Stand up, speak out',tracks:[['Respect','Aretha Franklin',1967],["What's Going On",'Marvin Gaye',1971],['A Change Is Gonna Come','Sam Cooke',1964],['Fight the Power','Public Enemy',1989]]},
{id:'walk',theme:'Get your steps in',tracks:[['Walk This Way','Aerosmith',1975],['Walk Like an Egyptian','The Bangles',1986],['I Walk the Line','Johnny Cash',1956],['Walk On By','Dionne Warwick',1964]]},
{id:'jewels',theme:'Jewelry box',tracks:[['Diamonds','Rihanna',2012],['Heart of Gold','Neil Young',1972],['Fields of Gold','Sting',1993],['Lucy in the Sky with Diamonds','The Beatles',1967]]},
{id:'water',theme:'Just add water ',tracks:[['Smoke on the Water','Deep Purple',1972],['Cry Me a River','Justin Timberlake',2002],['Take Me to the River','Al Green',1974],['Bridge over Troubled Water','Simon & Garfunkel',1970]]}
];
