import type { Right, RightsCategory, Position } from "@/types";

export const electoralPositions: Position[] = [
  {
    title: "President",
    jurisdiction: "National — Republic of Kenya",
    term: "5 years, maximum of two terms",
    requirements:
      "Must be a Kenyan citizen by birth; qualified to stand for election as a Member of Parliament; nominated by a political party or is an independent candidate; nominated by not fewer than 2,000 voters from each of a majority of the counties; must not owe allegiance to a foreign state; must be a registered voter; must not be a State officer or public officer at the time of nomination; must be of sound mind; must not have been convicted of an offence and sentenced to imprisonment for at least six months; must not have been found to have abused or misused State or public office; must not be an undischarged bankrupt.",
    roles:
      "Head of State and Government; Commander-in-Chief of the Kenya Defence Forces; Chairperson of the National Security Council; appoints and dismisses Cabinet Secretaries, the Attorney-General, and other senior State officers with Parliamentary approval; assents to Bills passed by Parliament; presides over national holidays and State functions; represents Kenya internationally; confers honours; may address the National Assembly; chairs Cabinet meetings; exercises the executive authority of the Republic.",
    salary:
      "KES 1,443,750 monthly basic salary plus allowances (est. KES 34.6 million annually total remuneration as per Salaries and Remuneration Commission)",
    howElected:
      "Direct universal adult suffrage; must receive more than half of all valid votes cast nationally AND at least 25% of votes in each of more than half of the counties (24+ counties); if no candidate achieves this, a runoff is held between the top two candidates within 30 days.",
  },
  {
    title: "Governor",
    jurisdiction: "County level — elected per county",
    term: "5 years, maximum of two terms",
    requirements:
      "Must be a Kenyan citizen; must be a registered voter; must be eligible for election as a Member of the County Assembly; must be nominated by a political party or be an independent candidate with at least 500 supporters registered in the county; must not be a State officer; must be of sound mind; must not be an undischarged bankrupt; must not have been convicted of an election offence within the preceding five years; must satisfy ethical and moral requirements under Chapter Six of the Constitution.",
    roles:
      "Chief Executive of the county government; appoints the County Executive Committee with County Assembly approval; oversees county departments; signs county legislation into law; prepares and submits the county budget to the County Assembly; implements county and national legislation within the county; represents the county in intergovernmental relations; delivers an annual State of the County address; coordinates development planning; can be summoned by the Senate.",
    salary:
      "KES 924,000 monthly basic salary (as per SRC guidelines for county governors)",
    howElected:
      "Direct universal adult suffrage by registered voters of the county; the candidate who receives the greatest number of valid votes cast in the election is declared the winner (first-past-the-post).",
  },
  {
    title: "Senator",
    jurisdiction: "County level — represents the county in the Senate",
    term: "5 years, maximum of two terms",
    requirements:
      "Must be a Kenyan citizen; must be a registered voter; must be nominated by a political party or be an independent candidate; must satisfy the same educational, moral, and ethical requirements as a Member of the National Assembly; must not be a State officer or member of a county assembly; must not hold dual citizenship; must be of sound mind; must not be an undischarged bankrupt; must not have been convicted of an election offence within the preceding five years.",
    roles:
      "Represents the county in the Senate; participates in law-making at the national level; protects the interests of counties; determines the allocation of national revenue among counties; considers and determines any resolution to impeach the President, Deputy President, or Governor; exercises oversight over national revenue allocated to counties; participates in oversight of State officers; represents minority and marginalised interests within the county; attends Senate committee sessions.",
    salary:
      "KES 710,000 monthly basic salary plus committee sitting and travel allowances (approx. KES 1.1 million total monthly compensation per SRC)",
    howElected:
      "Direct universal adult suffrage by registered voters of the county; the candidate who receives the greatest number of valid votes cast is declared the winner (first-past-the-post).",
  },
  {
    title: "Women Representative",
    jurisdiction: "County level — represents the county in the National Assembly",
    term: "5 years, maximum of two terms",
    requirements:
      "Must be a Kenyan citizen; must be a registered voter; must be nominated by a political party or be an independent candidate; must not hold dual citizenship (for contesting the position); must be of sound mind; must not be an undischarged bankrupt; must not have been convicted of an election offence within the preceding five years; must satisfy the leadership and integrity provisions of Chapter Six of the Constitution; must be a woman (the seat is reserved under Article 97(1)(b)).",
    roles:
      "Represents the county in the National Assembly; legislates on national matters; participates in budget-making; represents the interests of women and marginalised groups in Parliament; oversees the National Government Constituencies Development Fund and the Affirmative Action Social Development Fund at county level; chairs or serves on parliamentary committees; advocates for gender equality legislation and policy; deliberates on and resolves issues of concern to the people of the county.",
    salary:
      "KES 710,000 monthly basic salary plus committee and travel allowances (same pay scale as Members of the National Assembly per SRC)",
    howElected:
      "Direct universal adult suffrage by all registered voters of the county; the candidate (must be a woman) who receives the greatest number of valid votes cast is declared the winner (first-past-the-post).",
  },
  {
    title: "Member of Parliament (MP)",
    jurisdiction:
      "Constituency level — represents the constituency in the National Assembly",
    term: "5 years, maximum of two terms",
    requirements:
      "Must be a Kenyan citizen; must be a registered voter; must be nominated by a political party or be an independent candidate; must not hold dual citizenship (for contesting the position); must be of sound mind; must not be an undischarged bankrupt; must not have been convicted of an election offence within the preceding five years; must satisfy the leadership and integrity provisions of Chapter Six of the Constitution; must not be a State officer or member of a county assembly.",
    roles:
      "Represents the constituency in the National Assembly; enacts legislation; determines the allocation of national revenue between the levels of government; appropriates funds for expenditure by the national government; exercises oversight over national revenue and expenditure; reviews the conduct of the President, Deputy President, and other State officers; approves declarations of war and extensions of states of emergency; manages the National Government Constituencies Development Fund (NG-CDF) within the constituency; sits on parliamentary select committees.",
    salary:
      "KES 710,000 monthly basic salary plus committee sitting and travel allowances (approx. KES 1.1 million total monthly compensation per SRC)",
    howElected:
      "Direct universal adult suffrage by registered voters of the constituency; the candidate who receives the greatest number of valid votes cast is declared the winner (first-past-the-post).",
  },
  {
    title: "Member of County Assembly (MCA)",
    jurisdiction: "Ward level — represents the ward in the County Assembly",
    term: "5 years, maximum of two terms",
    requirements:
      "Must be a Kenyan citizen; must be a registered voter; must be nominated by a political party or be an independent candidate with at least 100 registered voters from the ward as supporters; must satisfy the same educational, moral, and ethical requirements as prescribed by Parliament; must not be a State officer; must be of sound mind; must not be an undischarged bankrupt; must not have been convicted of an election offence within the preceding five years.",
    roles:
      "Represents the ward in the County Assembly; makes county legislation; approves the county budget; vets and approves County Executive Committee nominees; approves county development plans; exercises oversight over the county executive; represents the electorate of the ward on all matters of county governance; participates in the management of the County Ward Development Fund; holds the Governor and County Executive to account; attends plenary and committee sessions of the County Assembly.",
    salary:
      "KES 164,588 monthly basic salary plus allowances (approx. KES 200,000-250,000 total monthly compensation per SRC)",
    howElected:
      "Direct universal adult suffrage by registered voters of the ward; the candidate who receives the greatest number of valid votes cast is declared the winner (first-past-the-post).",
  },
];

export const pollingStationGuide = {
  beforeElectionDay: {
    title: "Before Election Day",
    icon: "📋",
    items: [
      {
        title: "Verify Your Voter Registration",
        description:
          "Confirm your registration status by sending your ID number to 70000 via SMS, visiting the IEBC online voter verification portal at verify.iebc.or.ke, or checking with your local IEBC constituency office. You must be registered in the correct polling station. If you have changed your residence, ensure you apply for transfer of registration during the designated voter registration window.",
        important: true,
      },
      {
        title: "Locate Your Polling Station",
        description:
          "Use the IEBC polling station locator tool or send an SMS with your ID number to 70000 to find your designated polling station. Your voter's card also lists your polling station name and code. Visit the station before election day to familiarise yourself with the route, distance, and accessibility. Polling stations are usually at schools, churches, community halls, or public grounds.",
        important: true,
      },
      {
        title: "Research the Candidates and Issues",
        description:
          "Study the candidates contesting each of the six elective positions: President, Governor, Senator, Women Representative, Member of Parliament, and Member of County Assembly. Review their manifestos, track records, and policy positions. Attend public debates and local barazas. Understand the roles and responsibilities of each position so you can make an informed choice on the ballot.",
      },
      {
        title: "Confirm Your Identification Documents",
        description:
          "You require a valid original National Identity Card (ID) or a valid Kenyan Passport to vote. Ensure your document is not damaged, expired, or defaced. The IEBC may also accept a Smart ID issued after 2018. If you lose your ID before election day, apply for a replacement at the National Registration Bureau immediately. Photocopies or digital images of IDs are NOT accepted at the polling station.",
        important: true,
      },
      {
        title: "Understand the Ballot Paper and Voting Procedure",
        description:
          "Kenya uses six separate ballot papers, each a distinct colour for the six elective positions. Study a sample ballot paper and understand how to mark your choice correctly. You must mark ONLY ONE candidate per ballot — your mark must be in the box next to the candidate's name and symbol. Any other mark, multiple marks, or writing outside the box will render your vote invalid (spoilt). If you make a mistake, request a replacement ballot from the Presiding Officer.",
      },
      {
        title: "Plan Your Travel and Schedule for Election Day",
        description:
          "Polling stations open at 6:00 AM and close at 5:00 PM. Anyone in the queue at 5:00 PM will still be allowed to vote. Plan to arrive early to avoid long queues. Arrange transportation in advance. If you have work obligations, note that election day is a public holiday. Avoid carrying weapons, large bags, political party merchandise, or campaign materials to the station — these are prohibited. Carry water and snacks. Do not wear political party clothing or colours.",
        important: true,
      },
    ],
  },
  onElectionDay: {
    title: "On Election Day",
    icon: "🗳️",
    items: [
      {
        title: "Arrive Early at Your Polling Station",
        description:
          "Polling stations open at 6:00 AM. Arrive as early as possible to avoid long queues. Verify that you are at the correct polling station by checking the signage. You should be directed to the correct stream (queue) based on your surname. IEBC clerks will be available to direct you. Remember that campaigning, political discussions, or displaying party symbols within 400 metres of the polling station is prohibited.",
        important: true,
      },
      {
        title: "Present Your Identification Document",
        description:
          "At the identification table, present your original National ID card or valid Kenyan Passport to the IEBC clerk. The clerk will verify your details against the printed Biometric Voter Register (BVR) or — where BVR kits are in use — will check your fingerprints electronically. If the BVR kit cannot authenticate your fingerprints, the clerk will use the manual register (alphanumeric identification). Once identified, your name will be read aloud and crossed off the register.",
        important: true,
      },
      {
        title: "Receive Your Ballot Papers",
        description:
          "You will be issued six ballot papers, one for each elective position. Each ballot is uniquely colour-coded — typically: Presidential (white/cream), Governor (blue), Senator (yellow), Women Representative (green), MP (beige/buff), MCA (pink). Check that each ballot paper is intact, not pre-marked, and bears the official IEBC stamp and security features on the reverse. If any ballot is damaged, torn, or pre-marked, request a replacement immediately before leaving the issuance desk.",
        important: true,
      },
      {
        title: "Proceed to the Voting Booth",
        description:
          "Enter the private voting booth. You may enter alone; only voters requiring assistance (due to disability or illiteracy) may be accompanied by a trusted individual of their choice, who must not be a candidate or agent. Remove any campaign leaflets, phones displaying political content, or any material that might compromise the secrecy of the ballot. The booth is designed to ensure your vote remains confidential.",
      },
      {
        title: "Mark Your Ballot Correctly",
        description:
          "Using the pen or stamp provided (usually a black marker or a rubber stamp), place a single clear mark in the box next to your chosen candidate's name and party symbol on each ballot paper. Do NOT tick, circle, underline, or write the candidate's name. Do not make any other marks or comments on the ballot. Do not place your thumbprint on the ballot box area. If you accidentally spoil a ballot, fold it and return it to the Presiding Officer to request ONE replacement — this is recorded as a spoilt ballot.",
        important: true,
      },
      {
        title: "Fold and Cast Your Ballots",
        description:
          "Fold each marked ballot paper along the original crease so that your vote cannot be seen. Proceed to the ballot box corresponding to each position — the boxes are clearly colour-coded and labelled. Deposit each ballot into the correct box. Do NOT place a ballot into the wrong box. An IEBC official will observe but not handle your folded ballot. Once all six ballots are deposited, your left little finger will be marked with indelible ink to indicate you have voted.",
        important: true,
      },
      {
        title: "Exit the Polling Station Promptly",
        description:
          "After casting your vote, leave the polling station and its immediate vicinity. Loitering within 400 metres of a polling station may be construed as an electoral offence. Do not congregate or engage in political discussions near the station. You may proceed to a designated waiting area (if allowed) to observe the counting process from a designated distance. If you witness any irregularity, report it to the Presiding Officer or a party agent discreetly.",
      },
    ],
  },
  afterVoting: {
    title: "After Voting",
    icon: "✅",
    items: [
      {
        title: "Observe the Counting Process (Optional)",
        description:
          "If you wish, you may remain at the designated observer area to watch the counting of votes. Counting begins immediately after polling closes at 5:00 PM. The Presiding Officer opens each ballot box in the presence of party agents and accredited observers. Ballots are sorted by candidate, counted aloud, and tallied on Form 34A (Presidential), 35A (Governor), 36A (Senator), 37A (Women Rep), 38A (MP), or 39A (MCA). You may take notes but must not interfere.",
      },
      {
        title: "Follow the Results Announcement",
        description:
          "Preliminary results are announced at the polling station and posted on the station's door. Constituency-level results are announced by the Constituency Returning Officer. County-level results are announced by the County Returning Officer (for Governor, Senator, Women Rep). The Presidential result is announced by the Chairperson of the IEBC at the National Tallying Centre at Bomas of Kenya. Follow official IEBC channels, accredited media, and avoid unverified social media reports.",
      },
      {
        title: "Stay Peaceful and Law-Abiding",
        description:
          "Accept the outcome of the election with dignity regardless of whether your preferred candidate wins or loses. Do not engage in acts of violence, incitement, hate speech, or destruction of property. If you dispute the result, Kenya has established legal mechanisms for redress. The Constitution provides for election petitions to be filed in court. Political disagreements must be resolved through courts, not through violence. Respect the rule of law and the democratic process.",
        important: true,
      },
      {
        title: "Hold Your Elected Leaders Accountable",
        description:
          "Democracy does not end on election day. Monitor the performance of your elected leaders. Attend public participation forums organised by the county government. Participate in constituency development fund projects. Write to your MP, Senator, MCA, or Governor to express your views on legislation and policy. Join community-based organisations that promote civic education and accountability. Remember that you have the constitutional right to recall your MP under Article 104 if they fail to perform.",
      },
      {
        title: "Report Electoral Malpractices",
        description:
          "If you witnessed or experienced electoral malpractice — such as bribery, voter intimidation, ballot stuffing, impersonation, or violence — report it promptly. You can lodge a complaint with the IEBC's Complaints and Investigations Division, the Office of the Director of Public Prosecutions (ODPP), the Independent Policing Oversight Authority (IPOA), the Kenya National Commission on Human Rights (KNCHR), or civil society organisations such as the Election Observation Group (ELOG), Katiba Institute, or Kura Yangu Sauti Yangu.",
      },
    ],
  },
};

export const politicalParticipationRights: Right[] = [
  {
    id: "right-to-vote",
    title: "Right to Vote",
    article: "Article 38(3) — Constitution of Kenya, 2010",
    category: "political-participation",
    summary:
      "Every adult citizen has the right to vote in elections and referenda, and to do so in secret, free from intimidation, coercion, or undue influence.",
    fullText:
      "Every citizen has the right to free, fair, and regular elections based on universal suffrage and the free expression of the will of the electors for any elective public body or office established under this Constitution. Every adult citizen has the right, without unreasonable restrictions, to be registered as a voter and to vote by secret ballot in any election or referendum. Every adult citizen has the right to vote, and to do so freely and secretly without fear of reprisal, intimidation, or victimisation. The State is obligated under Article 21 to take legislative, policy, and other measures to ensure the progressive realisation of this right. The IEBC is mandated under Article 88 to conduct and supervise elections and referenda and to register citizens as voters. Under the Elections Act, 2011, no person may be denied the right to vote on grounds of ethnicity, gender, religion, disability, or any other discriminatory basis. The right to vote is not merely a privilege — it is a fundamental constitutional entitlement that underpins Kenya's sovereignty and democracy. By voting, citizens exercise their sovereign power directly as provided in Article 1(1) of the Constitution, which declares that all sovereign power belongs to the people of Kenya.",
    keyPoints: [
      "Enshrined in Article 38(3) of the Constitution and operationalised by the Elections Act, 2011",
      "Every Kenyan citizen aged 18 years and above who is registered as a voter has the right to vote",
      "Voting must be by secret ballot to ensure the voter is free from coercion, intimidation, or fear of reprisal",
      "The State must take all reasonable measures to ensure every eligible citizen can exercise this right",
      "Persons in custody (remandees) who have not been convicted of an election offence may vote under the Election Laws (Amendment) Act, 2017",
      "The IEBC must ensure voting materials and polling stations are accessible to persons with disabilities",
      "Voters have the right to assistance at the polling station if they cannot read, write, or mark the ballot due to disability or illiteracy",
      "Employers are required by law to allow employees reasonable time to travel and vote on election day without deduction of pay",
    ],
    practicalExample:
      "On election day, Jane, a 27-year-old teacher in Kitui County, wakes up at 5:00 AM, walks to her designated polling station at Kitui Primary School, presents her National ID card to the IEBC clerk, has her name verified against the Biometric Voter Register, receives her six colour-coded ballot papers, enters the private voting booth, marks each ballot with a single clear mark for her chosen candidates, folds the ballots, deposits them into the corresponding six ballot boxes, has her left little finger marked with indelible ink, and leaves the station — all in complete secrecy and without anyone seeing or influencing her choices. No person may ask Jane whom she voted for; that is her secret protected by the Constitution.",
  },
  {
    id: "right-to-stand",
    title: "Right to Stand for Election",
    article: "Article 38(3)(c) — Constitution of Kenya, 2010",
    category: "political-participation",
    summary:
      "Every adult citizen has the right to stand and offer themselves as a candidate for election to any elective public body or office, either as an independent candidate or through a political party.",
    fullText:
      "Every adult citizen has the right to be a candidate for public office, or office within a political party of which the citizen is a member, and, if elected, to hold office. This right is qualified by reasonable restrictions provided by law, including educational, ethical, and integrity requirements. The Elections Act, 2011, and the Election Laws (Amendment) Act, 2017, prescribe the procedure for nomination, including the payment of nomination fees, collection of signatures from registered voters, and compliance with Chapter Six of the Constitution on leadership and integrity. Independent candidates must be supported by at least 2,000 registered voters for Presidential candidates (from a majority of counties), 500 for county-level positions, and 100 for ward-level positions. Political party candidates must go through the party nomination process, which must be free, fair, and democratic as required by Article 91. The IEBC has the power to vet and disqualify candidates who do not meet the constitutional and statutory requirements. The right to stand for election is fundamental to democratic representation and ensures that every qualified citizen has the opportunity to participate in governance by offering themselves for elective office.",
    keyPoints: [
      "Every adult citizen may offer themselves as a candidate for any elective position established under the Constitution",
      "Candidates may vie as independent candidates or through a registered political party (Article 38(3)(c))",
      "All candidates must satisfy the leadership and integrity requirements under Chapter Six of the Constitution",
      "Independent candidates must present signatures of registered voters in support of their candidacy",
      "Political party primaries must be free, fair, transparent, and democratic in accordance with Article 91",
      "The IEBC has the mandate to verify all candidate qualifications and reject those who fail to meet requirements",
      "Persons convicted of election offences are disqualified from standing for election for at least five years",
      "Public officers must resign at least six months before the election if they wish to contest (for certain offices)",
    ],
    practicalExample:
      "Peter, a 35-year-old community organiser in Migori, decides to run for the position of Member of County Assembly in his ward. Since he does not belong to any political party, he chooses the independent route. He collects the required signatures from 100 registered voters in his ward using the prescribed IEBC form, presents his academic certificates and tax compliance certificate, undergoes vetting by the IEBC, pays the nomination fee, submits his signed nomination papers during the official IEBC nomination period, and his name appears on the ballot paper with the 'Independent' symbol (a gazelle). On election day he competes against party-nominated candidates and wins with the most votes cast.",
  },
  {
    id: "political-party-rights",
    title: "Rights of Political Party Membership and Participation",
    article: "Article 38(1) — Constitution of Kenya, 2010",
    category: "political-participation",
    summary:
      "Every citizen has the right to form, join, participate in the activities of, and recruit members for a political party of their choice, as well as to campaign for a political party or cause.",
    fullText:
      "Every citizen is free to make political choices, which includes the right to form or participate in forming a political party, to participate in the activities of or recruit members for a political party, and to campaign for a political party or cause. This right is further protected by Article 91, which requires that every political party must have a national character as prescribed by an Act of Parliament, must have a democratically elected governing body, must promote and uphold national unity, must abide by the democratic principles of good governance, must promote and practise democracy through regular, fair, and free elections within the party, and must respect the right of all persons to participate in the political process. The Political Parties Act, 2011, establishes the Office of the Registrar of Political Parties and the Political Parties Disputes Tribunal to regulate and adjudicate party matters. Political parties play an indispensable role in Kenya's democracy — they are the primary vehicles through which citizens aggregate and articulate political interests, recruit and nominate candidates for public office, develop and promote policy platforms, and provide a mechanism for citizen participation in governance beyond elections. The Constitution protects citizens against being compelled to join or remain in a political party against their will.",
    keyPoints: [
      "Every citizen has the unconditional right to form, join, and participate in a political party of their choice",
      "Citizens have the right to campaign for a political party or cause without fear of victimisation",
      "Political parties must be democratic in their internal governance, including candidate nominations",
      "No citizen may be compelled to join, remain in, or be expelled arbitrarily from any political party",
      "Party-hopping (changing parties after election) triggers the vacation of the seat under Article 103 (except in a coalition merger)",
      "Registered political parties are entitled to public funding based on their electoral performance under the Political Parties Act",
      "Political parties must promote gender equity, regional balance, and representation of marginalised groups",
      "The Political Parties Disputes Tribunal provides a mechanism for resolving intra-party and inter-party conflicts",
    ],
    practicalExample:
      "A group of young professionals in Nakuru, dissatisfied with the existing political parties, decide to form a new political party called 'Vijana Na Kazi Party'. They draft a constitution, develop a policy platform focused on youth employment and digital economy, elect an interim governing council democratically, and submit an application for provisional registration to the Registrar of Political Parties. After provisional registration, they open offices in at least 24 counties, recruit a diverse membership base reflecting Kenya's regional and ethnic diversity, conduct free and fair internal elections, and achieve full registration. In the subsequent general election, they field candidates across multiple elective positions, and some of their members contest and win seats.",
  },
];

export const fundamentalFreedomsRights: Right[] = [
  {
    id: "freedom-of-expression",
    title: "Freedom of Expression",
    article: "Article 33 — Constitution of Kenya, 2010",
    category: "fundamental-freedoms",
    summary:
      "Every person has the right to freedom of expression, which includes the freedom to seek, receive, or impart information and ideas, artistic creativity, and academic freedom.",
    fullText:
      "Every person has the right to freedom of expression, which includes freedom to seek, receive, or impart information or ideas; freedom of artistic creativity; and academic freedom and freedom of scientific research. This right is not absolute — Article 33(2) expressly excludes propaganda for war, incitement to violence, hate speech, and advocacy of hatred that constitutes ethnic incitement, vilification of others, or incitement to cause harm. The right extends to all media and forms of communication, including print, broadcast, digital and online platforms, public addresses, peaceful protests, and artistic expression. The Media Council Act, 2013, and the Kenya Information and Communications Act provide the regulatory framework. In electoral contexts, freedom of expression includes the right to discuss candidates' qualifications, policies, and records; to express political opinions publicly and privately; to disseminate voter education materials; to engage in political debate; and to criticise the government and its policies. This right is essential for a functioning democracy as it enables the free exchange of political ideas, holds leaders accountable, and allows citizens to make informed electoral choices.",
    keyPoints: [
      "Includes the right to seek, receive, and impart information and ideas through any media",
      "Protects artistic creativity, academic freedom, and freedom of scientific research",
      "Excludes propaganda for war, incitement to violence, hate speech, and advocacy of ethnic hatred",
      "The right extends to political speech, including criticism of the government and public officials",
      "Journalists and media houses are protected in their role of informing the public on electoral matters",
      "The right is exercised subject to the duty to respect the rights and reputation of others",
      "During elections, citizens may freely discuss candidates, policies, and express political opinions",
      "Restrictions on this right during election periods must be demonstrably justifiable in a free and democratic society",
    ],
    practicalExample:
      "During the election campaign period, Aisha, a university student in Nairobi, writes and publishes a blog post on Medium comparing the policy platforms, track records, and integrity of two leading presidential candidates. She includes verified facts, links to official sources, and her reasoned opinion. Her blog is shared widely on social media. A supporter of one candidate attempts to have the blog taken down, claiming it is 'defamatory'. However, Aisha's blog is protected under Article 33 as legitimate political expression — she is imparting information and ideas to help voters make an informed choice. She has not incited violence, engaged in hate speech, or published false information. Her right to free expression is constitutionally protected.",
  },
  {
    id: "freedom-of-assembly",
    title: "Freedom of Assembly, Demonstration, Picketing, and Petition",
    article: "Article 37 — Constitution of Kenya, 2010",
    category: "fundamental-freedoms",
    summary:
      "Every person has the right to peaceably assemble, demonstrate, picket, and present petitions to public authorities, unarmed and subject only to reasonable restrictions imposed by law.",
    fullText:
      "Every person has the right, peaceably and unarmed, to assemble, to demonstrate, to picket, and to present petitions to public authorities. This right is a cornerstone of democratic participation and active citizenship. Assemblies include political rallies, town hall meetings, voter education forums, public debates, and community barazas. The Public Order Act, Cap 56, requires organisers to notify the regulating officer (usually the Officer Commanding Police Division) of any intended public meeting or procession at least three days but not more than fourteen days before the meeting. Under the Public Order (Amendment) Act, 2019, the role of the police is not to grant or deny permission but to facilitate peaceful assemblies by providing security and traffic management. The right extends to protests against election results, demonstrations against electoral malpractices, and picketing at IEBC offices or government buildings — provided the assembly remains peaceful and unarmed. The use of excessive force by police to disperse peaceful assemblies is unconstitutional under Article 37 and police officers may be held individually liable for such violations under the National Police Service Act.",
    keyPoints: [
      "Every person has the right to assemble, demonstrate, picket, and petition, without arms",
      "Organisers must notify the police in advance — police must facilitate, not suppress, peaceful assemblies",
      "The right extends to political rallies, campaign events, peaceful protests, and voter education forums",
      "Police may only restrict the right if there is a clear, present, and imminent danger of violence",
      "The use of excessive force, including live ammunition, against peaceful demonstrators is unconstitutional",
      "During elections, this right protects peaceful protests against electoral malpractices and disputed results",
      "Picketing at IEBC offices, government buildings, or public spaces is protected if peaceful and unarmed",
      "The right includes the presentation of petitions to Parliament, County Assemblies, and IEBC",
    ],
    practicalExample:
      "A civil society organisation called 'Sauti Yetu Initiative' organises a peaceful march from Uhuru Park to Harambee Avenue in Nairobi to present a petition to the IEBC Chairperson demanding electoral reforms before the upcoming general election. They notify the Officer Commanding Central Police Division as required by law, specifying the route, time, and expected number of participants. They coordinate with traffic police for road closures. The march proceeds peacefully, with participants carrying placards and chanting slogans but remaining unarmed and orderly. At the IEBC offices at Anniversary Towers, their leaders present the petition, which is received and acknowledged by an IEBC commissioner. Later that day, no arrests are made, no violence occurs, and the media widely reports the petition — all protected by Article 37.",
  },
  {
    id: "freedom-of-association",
    title: "Freedom of Association",
    article: "Article 36 — Constitution of Kenya, 2010",
    category: "fundamental-freedoms",
    summary:
      "Every person has the right to freedom of association, which includes the right to form, join, or participate in the activities of an association of any kind, including political parties, trade unions, and civil society organisations.",
    fullText:
      "Every person has the right to freedom of association, which includes the right to form, join, or participate in the activities of an association of any kind. An 'association' includes political parties, trade unions, employers' organisations, professional bodies, societies, community-based organisations, non-governmental organisations, and any other voluntary association. The right is subject to reasonable restrictions imposed by law for purposes of public order, national security, or the protection of the rights and freedoms of others. In the electoral context, freedom of association protects the right of citizens to come together to form political parties, campaign groups, voter education networks, election observation missions, and civil society coalitions. It also protects a person's right NOT to be compelled to join an association, including a political party. The Societies Act and the NGO Coordination Act provide the framework for registration of associations. During elections, this right enables the formation of ad hoc coalitions such as the National Elections Coalition, civil society parallel vote tabulation groups, and candidate support committees.",
    keyPoints: [
      "Every person has the right to form and join associations of any kind, including political parties",
      "The right includes participation in civil society, trade unions, professional bodies, and community groups",
      "No one may be compelled to join or remain in an association against their will",
      "Associations may advocate for political causes, candidates, or issues during elections",
      "Election observation groups and voter education initiatives are protected under this right",
      "The State may not unreasonably withhold registration of an association formed for lawful purposes",
      "Reasonable restrictions may be imposed for public order, national security, or protection of others' rights",
      "Associations have the right to participate in legislative processes, including making submissions to Parliament and County Assemblies",
    ],
    practicalExample:
      "A group of women traders in Gikomba Market, Nairobi, decide to form an association called 'Gikomba Women Traders for Civic Education'. They register as a community-based organisation (CBO) with the Ministry of Labour and Social Protection. Their objective is to educate fellow traders about their voting rights, the six elective positions, and how to evaluate candidates. They hold weekly evening sessions after the market closes, invite candidates to address them, and help members check their voter registration status. Their activities are protected by Article 36 — they have the right to associate for a common political and civic purpose.",
  },
  {
    id: "access-to-information",
    title: "Access to Information",
    article: "Article 35 — Constitution of Kenya, 2010",
    category: "fundamental-freedoms",
    summary:
      "Every citizen has the right of access to information held by the State and information held by another person that is required for the exercise or protection of any right or fundamental freedom.",
    fullText:
      "Every citizen has the right of access to information held by the State; and information held by another person and required for the exercise or protection of any right or fundamental freedom. The Access to Information Act, 2016, gives effect to this right by establishing procedures for requesting information from public entities, setting timelines for responses (maximum 21 days), and providing for appeal to the Commission on Administrative Justice (Office of the Ombudsman) where access is denied. In the electoral context, this right is critical. Citizens have the right to access: the voter register (to verify registration); IEBC election regulations and procedures; candidate nomination records; political party membership lists; campaign financing reports; procurement records for election materials; results transmission protocols; polling station-level results (Forms 34A to 39A); boundary delimitation reports; and records of electoral disputes and their resolution. Civil society organisations and journalists frequently rely on this right to conduct civic education, fact-check candidates' claims, and hold the IEBC and political actors accountable.",
    keyPoints: [
      "Every citizen has the right to access information held by the State, including IEBC records",
      "The Access to Information Act, 2016, operationalises this right with a 21-day response timeline",
      "Citizens can access the voter register, candidate nomination papers, and results declaration forms",
      "Information held by private persons may be accessed if needed to exercise another constitutional right",
      "Denial of access may be appealed to the Commission on Administrative Justice (Ombudsman)",
      "Election observers, journalists, and civil society rely on this right for transparency and accountability",
      "IEBC must proactively publish key election information including polling station locations and results",
      "The right is essential for combating misinformation and disinformation during elections",
    ],
    practicalExample:
      "Samuel, a researcher with a civic tech organisation in Kisumu, wants to analyse voter registration patterns in Kisumu County. He submits a formal information request under the Access to Information Act, 2016, to the IEBC County Elections Manager, requesting anonymised voter registration data by ward and gender, the number of registered voters per polling station, and the number of BVR kits deployed. Within 21 days, the IEBC responds with the requested data. Samuel uses this data to build an interactive online map showing polling station locations and voter distribution, helping citizens in Kisumu easily locate their polling stations. If the IEBC had denied his request without valid grounds, Samuel could appeal to the Commission on Administrative Justice.",
  },
];

export const electoralRightsList: Right[] = [
  {
    id: "free-fair-elections",
    title: "Right to Free, Fair, and Regular Elections",
    article: "Article 81 — Constitution of Kenya, 2010",
    category: "electoral-rights",
    summary:
      "The electoral system must comply with the principles of freedom, fairness, transparency, and regularity, ensuring that elections are free from violence, intimidation, improper influence, and corruption.",
    fullText:
      "The electoral system shall comply with the following principles: freedom of citizens to exercise their political rights under Article 38; not more than two-thirds of the members of elective public bodies shall be of the same gender; fair representation of persons with disabilities; universal suffrage based on the aspiration for fair representation and equality of vote; free and fair elections, which are by secret ballot, free from violence, intimidation, improper influence, or corruption, conducted by an independent body, transparent, and administered in an impartial, neutral, efficient, accurate, and accountable manner. This constitutional provision also requires that elections be held on the second Tuesday of August in every fifth year, ensuring regularity and predictability of the electoral calendar. The IEBC is mandated under Article 82 to deliver elections that comply with these principles. Any election that is not conducted in accordance with these constitutional principles is liable to be nullified by the courts, as held in the landmark Supreme Court decision in Raila Odinga & Another v IEBC & Others (2017), where the presidential election was annulled for failing to meet constitutional standards of transparency and verifiability.",
    keyPoints: [
      "Elections must be free from violence, intimidation, improper influence, and corruption",
      "All elections must be conducted by secret ballot, transparently and accountably",
      "The IEBC must administer elections in an impartial, neutral, efficient, and accurate manner",
      "Not more than two-thirds of elective body members shall be of the same gender",
      "Elections must be held on the second Tuesday of August in every fifth year",
      "Any election not conducted in accordance with constitutional principles may be nullified",
      "Voters have the right to a transparent counting, tallying, and results transmission process",
      "The use of technology in elections must be reliable, verifiable, and backed by a complementary manual mechanism",
    ],
    practicalExample:
      "On August 10, 2027, Kenya holds its general election. The IEBC has deployed BVR kits in all polling stations, trained presiding officers, printed security-featured ballot papers, accredited party agents and independent observers, set up the Results Transmission System (RTS), and is using the Kiems kit for voter identification and results transmission. At a polling station in Mathare, agents from all major political parties are present, observing each step. When counting begins at 5:00 PM, each ballot is shown to agents and observers, sorted by candidate, counted aloud, and the results recorded on Form 34A, which is signed by agents and posted on the polling station door. The result is simultaneously transmitted electronically. This entire process is designed to meet the Article 81 standard of a free, fair, and transparent election.",
  },
  {
    id: "iebc-independence",
    title: "Independence of the IEBC and Electoral Administration",
    article: "Article 88 — Constitution of Kenya, 2010",
    category: "electoral-rights",
    summary:
      "The Independent Electoral and Boundaries Commission (IEBC) is an independent constitutional commission responsible for conducting and supervising elections and referenda, with security of tenure and financial independence.",
    fullText:
      "There is established the Independent Electoral and Boundaries Commission (IEBC). The Commission is responsible for conducting or supervising referenda and elections to any elective body or office established by this Constitution, and any other elections as prescribed by an Act of Parliament. In particular, the IEBC is responsible for: the continuous registration of citizens as voters; the regular revision of the voters' roll; the delimitation of constituencies and wards; the regulation of the process by which parties nominate candidates for elections; the settlement of electoral disputes, including disputes relating to or arising from nominations but excluding election petitions and disputes subsequent to the declaration of election results; the registration of candidates for election; voter education; the facilitation of the observation, monitoring, and evaluation of elections; the regulation of the amount of money that may be spent by or on behalf of a candidate or party in respect of any election; the development of a code of conduct for candidates and parties contesting elections; and the monitoring of compliance with legislation relating to nomination of candidates by parties. The IEBC Commission consists of a Chairperson and six Commissioners, appointed through a transparent and competitive process involving Parliament. The Commission enjoys financial independence — its budget is a charge on the Consolidated Fund. Commissioners are appointed for a single six-year non-renewable term and may only be removed through the same rigorous procedure as a judge of the Superior Courts.",
    keyPoints: [
      "The IEBC is an independent constitutional commission established under Article 88",
      "It has exclusive mandate over voter registration, constituency delimitation, and conduct of elections",
      "The IEBC is responsible for voter education and facilitating election observation and monitoring",
      "Commissioners serve a single six-year non-renewable term with removal only through a judicial tribunal",
      "The Commission enjoys financial independence — its budget is charged on the Consolidated Fund",
      "IEBC staff are prohibited from being members of any political party",
      "The Commission must ensure technology used in elections is simple, accurate, verifiable, and auditable",
      "Decisions of the Commission are made by majority vote and are binding",
    ],
    practicalExample:
      "In preparation for the 2027 election, the IEBC Chairperson and Commissioners, having been vetted and approved by Parliament, oversee the procurement of ballot papers and BVR kits through open international tender. The Commission awards the tender to a firm after a public evaluation process observed by civil society and media. The Commission publishes the procurement details on its website, including the contract sum, technical specifications, and delivery timelines. Parliament allocates KES 40 billion for the election through the Supplementary Budget, and the funds are disbursed to IEBC directly. A CSO applies under the Access to Information Act for details of the procurement and receives the full bid evaluation report, confirming the integrity of the process. This exemplifies IEBC independence — it makes operational decisions without interference from any person or authority, as mandated by Article 249.",
  },
  {
    id: "election-petition",
    title: "Right to Challenge Election Results",
    article: "Article 87 — Constitution of Kenya, 2010",
    category: "electoral-rights",
    summary:
      "Any person may challenge the validity of an election outcome through an election petition filed in the appropriate court, ensuring that electoral justice is accessible and timely.",
    fullText:
      "Parliament shall enact legislation to establish mechanisms for the timely settling of electoral disputes. Under the Elections Act, 2011, election petitions challenging the validity of the election of the President must be filed in the Supreme Court within seven days of the declaration of results, and the Supreme Court must hear and determine the petition within fourteen days of filing. For Members of Parliament (Senators, Women Representatives, and MPs), petitions are filed in the High Court and must be determined within six months. For County Governors and Members of County Assembly, petitions are also filed in the High Court (designated as an Election Court). An election petition may be filed on grounds including: the person declared elected was not validly elected; the election was not conducted in accordance with the Constitution and relevant laws; the election was marred by substantial irregularities or illegalities that affected the result; or the declared winner committed election offences. The petitioner bears the burden of proving the allegations to the required standard — which, for election petitions, is higher than the ordinary civil standard of balance of probabilities but not as high as the criminal standard of beyond reasonable doubt. An election court may declare an election valid, nullify the result and order a fresh election, or declare another person duly elected. The right to petition is a critical safeguard for electoral integrity and accountability.",
    keyPoints: [
      "Any registered voter or candidate may challenge an election result through a formal petition",
      "Presidential election petitions must be filed in the Supreme Court within 7 days of results declaration",
      "The Supreme Court must hear and determine a presidential petition within 14 days of filing",
      "Parliamentary and county election petitions are filed in the High Court within 28 days of results",
      "Grounds for petition include: improper conduct of election, irregularities affecting the result, or candidate not validly elected",
      "The court may uphold the election, nullify it and order a fresh election, or declare a different winner",
      "The standard of proof in election petitions is higher than balance of probabilities but lower than beyond reasonable doubt",
      "An appeal from the High Court on an election petition lies to the Court of Appeal on matters of law only",
    ],
    practicalExample:
      "After the 2027 general election, the gubernatorial candidate who came second in Bungoma County believes the election was marred by irregularities — specifically, the results from three polling stations were not included in the final tally, the returning officer refused to sign Form 35A, and there were discrepancies between the electronically transmitted and the physical results. Within 28 days, his legal team files an election petition in the High Court at Bungoma, with detailed affidavits, documentary evidence (including copies of Forms 35A, photographs, and witness statements), and an application for scrutiny and recount of the ballots from the disputed stations. The High Court, sitting as an Election Court, hears the petition within six months, orders a recount which reveals discrepancies, and nullifies the election, ordering a fresh gubernatorial election in the county. This demonstrates the right guaranteed under Article 87 read with the Elections Act.",
  },
];

export const equalityInclusionRights: Right[] = [
  {
    id: "non-discrimination",
    title: "Right to Equality and Freedom from Discrimination",
    article: "Article 27 — Constitution of Kenya, 2010",
    category: "equality-inclusion",
    summary:
      "Every person is equal before the law and has the right to equal protection and equal benefit of the law, including the right not to be discriminated against on any ground in electoral and political processes.",
    fullText:
      "Every person is equal before the law and has the right to equal protection and equal benefit of the law. Equality includes the full and equal enjoyment of all rights and fundamental freedoms. Women and men have the right to equal treatment, including the right to equal opportunities in political, economic, cultural, and social spheres. The State shall not discriminate directly or indirectly against any person on any ground, including race, sex, pregnancy, marital status, health status, ethnic or social origin, colour, age, disability, religion, conscience, belief, culture, dress, language, or birth. A person shall not discriminate directly or indirectly against another person on any of the specified grounds. To give full effect to the realisation of the right to equality, the State shall take legislative and other measures, including affirmative action programmes and policies designed to redress any disadvantage suffered by individuals or groups because of past discrimination. In the electoral context, this right means that every citizen — regardless of gender, ethnicity, disability, religion, or social status — has an equal right to register as a voter, to vote, to stand for office, and to participate fully in all aspects of the electoral process without facing discrimination or barriers. The IEBC and all electoral stakeholders are obligated to ensure equal access and treatment.",
    keyPoints: [
      "Every person is equal before the law and has equal protection and benefit of the law",
      "The State and individuals shall not discriminate on any ground including race, gender, ethnicity, disability, or religion",
      "Women and men have the right to equal treatment and equal opportunities in political participation",
      "The State must take affirmative action measures to redress historical disadvantage and discrimination",
      "All electoral processes — registration, voting, nomination, tallying — must be non-discriminatory",
      "Persons with disabilities must have equal and facilitated access to all electoral processes",
      "The right extends to minority and marginalised communities as defined in Article 260",
      "Discriminatory laws, policies, and practices in the electoral system are unconstitutional and void",
    ],
    practicalExample:
      "A pastoralist community in Marsabit County with low literacy levels faces barriers to voter registration because registration centres are far from their grazing areas and the registration process is conducted in English and Kiswahili only. A local NGO, relying on Article 27's equality provisions, petitions the IEBC to establish mobile voter registration units in the grazing areas, provide registration materials in the local Rendille and Borana languages, and deploy clerks who speak these languages. The IEBC, complying with its equality obligations, deploys mobile registration kits (BVRs on trucks) to the areas, recruits local language-speaking registration assistants, and registers over 3,000 new voters from the pastoralist community. This is equality in action — ensuring that no group is excluded from the electoral roll due to their circumstances.",
  },
  {
    id: "youth-rights",
    title: "Youth Rights and Participation in Governance",
    article: "Article 55 — Constitution of Kenya, 2010",
    category: "equality-inclusion",
    summary:
      "The State shall take measures, including affirmative action programmes, to ensure that the youth have opportunities to associate, be represented, and participate in political, social, economic, and other spheres of national life.",
    fullText:
      "The State shall take measures, including affirmative action programmes, to ensure that the youth — defined as individuals who have attained the age of eighteen years but have not attained the age of thirty-five years — access relevant education and training; have opportunities to associate, be represented, and participate in political, social, economic, and other spheres of life; access employment; and are protected from harmful cultural practices and exploitation. The youth constitute a significant demographic — those aged 18 to 35 make up approximately 75% of Kenya's population and about 55% of registered voters. Their participation in elections is therefore critical. The IEBC and political parties are urged to facilitate youth voter registration and turnout, encourage youth candidacy for elective positions, and ensure that young people are represented in party structures and decision-making. The National Youth Council, established under the National Youth Council Act, 2009, advocates for youth participation in governance. Political parties are required by the Political Parties Act to include youth representation in their governing bodies. Despite these provisions, youth candidate participation faces challenges including high nomination fees (which the IEBC has reduced for special interest groups), lack of political mentorship, and voter apathy — efforts to address these are ongoing.",
    keyPoints: [
      "The State must take affirmative action to ensure youth participate in political and governance processes",
      "Youth are persons aged 18 to 35 years and constitute approximately 55% of registered voters",
      "The IEBC and political parties must facilitate youth registration, voting, and candidacy",
      "Political parties are required by law to include youth representatives in their governing bodies",
      "The National Youth Council advocates for youth participation in governance at all levels",
      "Affirmative action includes reduced nomination fees for youth and special interest group candidates",
      "Youth voter education must be tailored to reach young people through digital and social media platforms",
      "Youth are entitled to representation in Parliament and County Assemblies through nominated seats (youth quota)",
    ],
    practicalExample:
      "The IEBC, in partnership with the National Youth Council and civil society organisations, launches a 'Youth Vote Mtaani' campaign targeting young voters aged 18-35. The campaign uses TikTok, Instagram, and WhatsApp to disseminate voter education content in Sheng and vernacular languages. It features young influencers and musicians who encourage voter registration and turnout. The IEBC also sets up voter registration centres at universities, technical colleges, and youth polytechnics during the registration window. Political parties are encouraged to offer nomination fee waivers for youth candidates (under 35 years). In the 2027 election, youth voter turnout increases from 48% (in 2022) to 62%, and the number of youth elected as MCAs, MPs, and Senators increases, demonstrating the impact of targeted interventions under Article 55.",
  },
  {
    id: "disability-rights",
    title: "Rights of Persons with Disabilities in Electoral Processes",
    article: "Article 54 — Constitution of Kenya, 2010",
    category: "equality-inclusion",
    summary:
      "Persons with disabilities are entitled to be treated with dignity and respect, to access all places and services, and to use materials and devices that assist them in overcoming their disabilities, including in electoral participation.",
    fullText:
      "A person with any disability is entitled to be treated with dignity and respect and to be addressed and referred to in a manner that is not demeaning; to access educational institutions and facilities for persons with disabilities that are integrated into society to the extent compatible with the interests of the person; to reasonable access to all places, public transport, and information; to use Sign language, Braille, or other appropriate means of communication; and to access materials and devices to overcome constraints arising from the person's disability. The State shall ensure the progressive implementation of the principle that at least five per cent of the members of the public in elective and appointive bodies are persons with disabilities. In elections, this means that the IEBC and all electoral actors must ensure polling stations are physically accessible (ramps, level ground, wide doors, adequate lighting, lowered voting booths); voting materials include tactile ballot folders and Braille ballot papers for visually impaired voters; polling officials are trained in Sign Language and disability-friendly service; voters with disabilities may be assisted by a person of their choice; and BVR kits accommodate persons with dexterity impairments. Under the Elections Act, the IEBC is specifically required to put in place measures for the inclusion of PWDs at all stages of the electoral cycle. Political parties are also required to ensure PWDs are represented in their candidate lists. The Persons with Disabilities Act, 2003, further elaborates on these provisions.",
    keyPoints: [
      "Persons with disabilities are entitled to equal participation in all electoral processes",
      "Polling stations must be physically accessible — with ramps, level surfaces, wide doors, and adequate lighting",
      "Voting materials must include Braille ballot papers and tactile ballot folders for visually impaired voters",
      "IEBC staff must be trained in disability-friendly service and basic Kenyan Sign Language",
      "A voter with a disability may be assisted by a person of their own choice when voting",
      "At least 5% of members of elective and appointive bodies should be persons with disabilities",
      "BVR kits and Kiems kits must accommodate persons with physical and sensory impairments",
      "Political parties must ensure the inclusion of PWDs in their candidate nomination lists",
    ],
    practicalExample:
      "Mary, a visually impaired voter in Kakamega, arrives at her polling station with her white cane and assistive glasses. The IEBC has provided a tactile ballot folder — a device with numbered flaps that correspond to the positions on the ballot — and a Braille ballot paper template for each elective position. A trained IEBC clerk offers assistance by explaining the layout of the candidate names in the order they appear. Mary elects to have her sister assist her into the voting booth (as permitted by law). Using the tactile folder and Braille guide, Mary identifies her chosen candidates, marks each ballot independently, folds the ballots, and deposits them into the correct colour-coded boxes. The polling station has a ramp for wheelchair users, adequate lighting, and Sign Language interpreters on standby. Mary's experience is dignified and fully participatory — exactly as Article 54 requires.",
  },
  {
    id: "gender-representation",
    title: "Gender Representation and the Two-Thirds Gender Rule",
    article: "Article 81(b) — Constitution of Kenya, 2010",
    category: "equality-inclusion",
    summary:
      "Not more than two-thirds of the members of elective public bodies shall be of the same gender, ensuring balanced representation of women and men in Parliament, County Assemblies, and all elective bodies.",
    fullText:
      "The electoral system shall comply with the principle that not more than two-thirds of the members of elective public bodies shall be of the same gender. This is known as the 'two-thirds gender rule' and is a mandatory constitutional requirement that applies to the National Assembly, the Senate, County Assemblies, and any other elective or appointive public body. Article 27(8) further requires the State to take legislative and other measures to implement the principle that not more than two-thirds of the members of elective or appointive bodies shall be of the same gender. Implementation has faced significant challenges — the mechanism for achieving the gender balance in the National Assembly (through special seats or 'top-up' seats for women) has been a subject of protracted legislative and judicial debate. The Court of Appeal in Katiba Institute & Others v Attorney General & Others (2017) held that Parliament had failed in its duty to enact the required legislation. The IEBC, in its delimitation and nomination processes, is bound to consider gender balance. Political parties are required by the Political Parties Act to ensure gender balance in their nomination lists. Despite these provisions, women's representation remains below the constitutional threshold in the National Assembly and Senate, leading to ongoing advocacy for legislative action to fully implement the two-thirds gender rule. Nonetheless, Article 81(b) provides a clear constitutional mandate for gender-balanced representation in Kenya's democratic institutions.",
    keyPoints: [
      "Not more than two-thirds of any elective body's members shall be of the same gender",
      "This applies to the National Assembly, Senate, County Assemblies, and all appointive bodies (Article 27(8))",
      "The Constitution mandates affirmative action to achieve gender balance where it has not been attained",
      "Political parties must ensure gender balance in candidate nomination lists",
      "The National Assembly has 47 elected Women Representatives plus 12 nominated members — a constitutionally mandated floor",
      "County Assemblies have special seats (top-up) to ensure gender balance where party lists are deficient",
      "The two-thirds gender rule has been the subject of significant litigation and advocacy for full implementation",
      "Women's political participation must be supported through civic education, mentorship, and campaign financing",
    ],
    practicalExample:
      "In the 2027 election, the IEBC, in compliance with Article 81(b), requires each political party submitting a list of nominees for the 47 county Women Representative positions and the 12 nominated National Assembly seats to ensure their list complies with the two-thirds gender rule. A political party that wins 10 constituency seats in a county but has only 2 women among them must nominate additional women from its party list to meet the gender threshold in the County Assembly. Similarly, when the President appoints the Cabinet, Article 27(8) requires that not more than two-thirds of Cabinet Secretaries be of the same gender — a requirement that has been complied with since the 2010 Constitution came into force, demonstrating that the gender rule can be implemented when there is political will.",
  },
];

export const devolutionGovernanceRights: Right[] = [
  {
    id: "devolution-rights",
    title: "Right to Devolution and Decentralised Governance",
    article: "Article 174 — Constitution of Kenya, 2010",
    category: "devolution-governance",
    summary:
      "The objects of devolution include the promotion of democratic and accountable exercise of power, the fostering of national unity, the protection and promotion of the interests and rights of minorities and marginalised communities, and the equitable sharing of resources.",
    fullText:
      "The objects of the devolution of government are to: promote democratic and accountable exercise of power; foster national unity by recognising diversity; give powers of self-governance to the people and enhance the participation of the people in the exercise of the powers of the State and in making decisions affecting them; recognise the right of communities to manage their own affairs and to further their development; protect and promote the interests and rights of minorities and marginalised communities; promote social and economic development and the provision of proximate, easily accessible services throughout Kenya; ensure equitable sharing of national and local resources throughout Kenya; facilitate the decentralisation of State organs, their functions, and services from the capital of Kenya; and enhance checks and balances and the separation of powers. Devolution established two levels of government — the national government and forty-seven county governments — each with distinct functions as set out in the Fourth Schedule to the Constitution. County governments have executive and legislative authority over matters including: agriculture, county health services, county transport, trade development, county planning and development, pre-primary education and village polytechnics, and implementation of national government policies. Citizens in every county have the right to participate in county governance, access county services, attend county budget-making forums, and hold county governments accountable through the Senate and through direct engagement. Article 174 is the foundational provision that makes devolution a citizen's right — not merely an administrative arrangement.",
    keyPoints: [
      "Devolution promotes democratic and accountable exercise of power at the county level",
      "Gives powers of self-governance to the people and enhances public participation in decision-making",
      "Recognises the right of communities to manage their own affairs and pursue their development",
      "Protects and promotes the interests and rights of minorities and marginalised communities",
      "Ensures equitable sharing of national and local resources across all 47 counties",
      "County governments have distinct executive and legislative authority under the Fourth Schedule",
      "Every citizen has the right to participate in county governance and attend public participation forums",
      "The Senate represents counties and protects their interests, including through the Division of Revenue Bill",
    ],
    practicalExample:
      "A farmer in Turkana County wants the county government to establish a livestock market in his ward to reduce the distance herders travel. He attends a public participation forum organised by the County Executive Committee Member for Trade, where the County Integrated Development Plan is being discussed. He presents his proposal, supported by data on livestock numbers in the ward and signatures from other herders. The County Assembly's Trade Committee considers the proposal, includes it in the budget estimates, and the County Assembly appropriates KES 15 million for the livestock market. This is devolution in action — the farmer has exercised his right under Article 174 to participate in decisions affecting his community, and resources have been allocated from the county's equitable share of national revenue to meet a locally identified need. Without devolution, this decision would have been made in Nairobi, far removed from the realities of Turkana pastoralists.",
  },
  {
    id: "public-participation",
    title: "Right to Public Participation in Governance",
    article: "Articles 10 & 196 — Constitution of Kenya, 2010",
    category: "devolution-governance",
    summary:
      "Public participation is a national value and principle of governance, and the public must be involved in law-making, policy formulation, budget-making, and all other governance processes at both national and county levels.",
    fullText:
      "Article 10(2) lists public participation as one of the national values and principles of governance, binding all State organs, State officers, public officers, and all persons whenever any of them applies or interprets the Constitution, enacts, applies, or interprets any law, or makes or implements public policy decisions. Article 196 requires that a County Assembly shall facilitate public participation and involvement in the legislative and other business of the Assembly and its committees; and shall conduct its business in an open manner and hold its sittings and those of its committees in public. The County Governments Act, 2012, further operationalises public participation by requiring: the establishment of modalities and platforms for citizen participation, including town hall meetings, sectoral forums, and notice boards; the publication and dissemination of information on matters affecting citizens; the establishment of a Civic Education Unit; and the facilitation of public participation through electronic and digital platforms. In practice, public participation means that before a county government passes a finance bill, a development plan, or any policy, it must publish the proposal, invite public comments, hold public hearings, consider the input received, and provide feedback on how the input was incorporated. Failure to conduct meaningful public participation can render legislation or administrative action unconstitutional and void. The courts have consistently held that public participation must be real, not illusory — it must provide genuine opportunity for public input and influence. This right is critical in elections as it empowers citizens to shape the programmes and priorities that candidates present in their manifestos.",
    keyPoints: [
      "Public participation is a national value and principle of governance binding all State organs (Article 10)",
      "County Assemblies must facilitate public participation in their legislative and other business (Article 196)",
      "Citizens must be given adequate notice and access to information to participate meaningfully",
      "County governments must establish modalities for citizen participation including town halls and digital platforms",
      "Meaningful public participation requires considering input received and providing feedback",
      "Failure to conduct genuine public participation renders legislation and administrative actions unconstitutional",
      "Public participation extends to budget-making, development planning, and policy formulation",
      "Citizens have the right to be heard before decisions affecting them are made — this is a fundamental principle of natural justice",
    ],
    practicalExample:
      "The Kiambu County Assembly proposes to pass a County Finance Bill that will increase the single business permit fee by 30%. Before passing the Bill, the County Assembly publishes the Bill on its website and in local newspapers, invites public comments within 14 days, and schedules public hearings in each of the twelve sub-counties. Jane, a small-scale trader in Ruiru, attends the Ruiru sub-county hearing, argues that a 30% increase will cripple small businesses, and proposes a differentiated rate structure where small businesses pay a lower increase than medium and large businesses. The County Assembly's Finance Committee considers her submission and others, incorporates the differentiated rate structure into the Bill, and publishes a report explaining how public input was incorporated. The Bill passes with the amended provisions. Jane's participation directly influenced county legislation — a practical example of the right guaranteed under Articles 10 and 196.",
  },
];

export const accountabilityRights: Right[] = [
  {
    id: "recall-right",
    title: "Right of Recall of Members of Parliament",
    article: "Article 104 — Constitution of Kenya, 2010",
    category: "accountability",
    summary:
      "The electorate has the right to recall a Member of Parliament before the end of their term on grounds of gross violation of the Constitution or gross misconduct.",
    fullText:
      "The electorate in a constituency or county may recall their Member of Parliament before the end of the term of the relevant House of Parliament. Parliament shall enact legislation to provide for the grounds on which a member may be recalled and the procedure to be followed. The Elections Act, 2011, provides that a Member of Parliament (MP or Senator) may be recalled on grounds of: gross violation of the Constitution or any other law, including a violation of Chapter Six (leadership and integrity); mismanagement of public resources; or conviction of an offence under the Elections Act. However, a recall may not be initiated within the first twenty-four months after the election of the member or within the last twelve months before the next general election. The recall process is initiated by a petition signed by at least 30% of the registered voters in the constituency (for MP) or county (for Senator) and approved by at least 15% of registered voters. The petition is submitted to the IEBC, which verifies the signatures, publishes the petition, and conducts a recall election. If more than 50% of the registered voters in the constituency or county vote in favour of the recall, the seat is declared vacant and a by-election is held. The right of recall is a powerful accountability mechanism that reinforces the principle that elected representatives serve at the pleasure of the people and must uphold their oath of office. While no MP has yet been successfully recalled in Kenya, the existence of this constitutional right serves as a deterrent against misconduct.",
    keyPoints: [
      "The electorate may recall their MP or Senator before the end of their term",
      "Grounds for recall: gross violation of the Constitution, mismanagement of public resources, or conviction of election offences",
      "Recall cannot be initiated in the first 24 months or last 12 months of a member's term",
      "The recall petition must be signed by at least 30% of registered voters and approved by 15%",
      "The IEBC verifies the petition and conducts a recall election if threshold signatures are met",
      "Recall is successful if more than 50% of registered voters in the constituency/county vote in favour",
      "A successful recall triggers a by-election for the vacated seat",
      "The right of recall reinforces the sovereignty of the people over their elected representatives",
    ],
    practicalExample:
      "Residents of a constituency are dissatisfied with their MP, who has missed over 60% of parliamentary sessions, has been cited by the Ethics and Anti-Corruption Commission for misappropriating NG-CDF funds, and has ignored constituent requests for meetings and development projects for two years. A group of community leaders drafts a recall petition detailing the MP's gross misconduct and violation of Chapter Six of the Constitution. They collect signatures from 30% of the registered voters in the constituency (as verified by the IEBC against the voter register). The IEBC, upon verification, publishes the petition in the Kenya Gazette and conducts a recall election. On the election day, 65% of registered voters cast their ballots, and 72% vote in favour of the recall. The seat is declared vacant, the MP loses their position, and IEBC schedules a by-election within 90 days. This is the constitutional right of recall in action — the ultimate tool of democratic accountability.",
  },
  {
    id: "leadership-integrity",
    title: "Leadership and Integrity of State and Public Officers",
    article: "Chapter Six — Constitution of Kenya, 2010",
    category: "accountability",
    summary:
      "All State officers and public officers must demonstrate leadership and integrity, including respect for the rule of law, objectivity, impartiality, honesty, and accountability in the conduct of public affairs.",
    fullText:
      "Chapter Six of the Constitution establishes the foundational principles of leadership and integrity applicable to all State officers and public officers, including elected leaders. Article 73 provides that authority assigned to a State officer is a public trust to be exercised in a manner that demonstrates respect for the people, brings honour to the nation and dignity to the office, and promotes public confidence in the integrity of the office. The guiding principles include: selection on the basis of personal integrity, competence, and suitability, or election in free and fair elections; objectivity and impartiality in decision-making; selfless service based solely on the public interest; and accountability to the public for decisions and actions. Article 75 provides that a State officer shall behave, whether in public and official life, in private life, or in association with other persons, in a manner that avoids any conflict between personal interests and public or official duties; demeaning the office the officer holds; or compromising the integrity of the office. Article 79 establishes the Ethics and Anti-Corruption Commission (EACC) to ensure compliance with and enforcement of Chapter Six. The Leadership and Integrity Act, 2012, further codifies the specific ethical standards, including a code of conduct, asset declaration requirements, gift disclosure rules, and conflict-of-interest provisions. For candidates contesting elections, the IEBC requires a certificate of clearance from the EACC confirming compliance with Chapter Six as a precondition for nomination. Candidates must declare their wealth, disclose any pending criminal or civil cases, and affirm their adherence to the leadership and integrity code. The Constitution provides that a person who has been convicted of an offence and sentenced to imprisonment for at least six months, or found to have misused or abused a State office, is disqualified from holding any elective office.",
    keyPoints: [
      "All State officers, including elected leaders, must demonstrate leadership and integrity (Article 73)",
      "The guiding principles include selfless service, objectivity, impartiality, honesty, and accountability",
      "State officers must avoid conflicts between personal interests and official duties",
      "Candidates for elective office must obtain clearance from the EACC certifying compliance with Chapter Six",
      "Persons convicted and sentenced to imprisonment for at least six months are disqualified from elective office",
      "State officers must declare their assets and liabilities upon appointment and periodically thereafter",
      "The EACC is mandated to monitor and enforce compliance with Chapter Six of the Constitution",
      "The Leadership and Integrity Act, 2012, codifies specific ethical standards for public officers",
    ],
    practicalExample:
      "Dr. Otieno, a respected surgeon in Kisumu, decides to run for the position of Governor in his county. Before submitting his nomination papers to the IEBC, he must obtain a certificate of compliance with Chapter Six from the EACC. He submits his self-declaration form, detailing his assets (land, vehicles, bank accounts, investments), liabilities (loans, mortgages), sources of income, and potential conflicts of interest (his wife owns a pharmaceutical supply company that contracts with the county government). The EACC reviews his declaration, interviews him, checks public records, and issues a certificate confirming he meets the Chapter Six requirements. During the campaign, his opponents attempt to use his wife's company as a smear, but Dr. Otieno has already publicly disclosed the relationship and committed to recusing himself from county procurement decisions involving pharmaceutical supplies, demonstrating integrity. This process illustrates how Chapter Six promotes transparent, accountable, and ethical leadership in Kenya's electoral landscape.",
  },
  {
    id: "petition-right",
    title: "Right to Petition Parliament and County Assemblies",
    article: "Article 119 — Constitution of Kenya, 2010",
    category: "accountability",
    summary:
      "Every person has the right to petition Parliament to consider any matter within its authority, including enacting, amending, or repealing legislation, and Parliament must respond to petitions.",
    fullText:
      "Every person has a right to petition Parliament to consider any matter within its authority, including enacting, amending, or repealing any legislation. Parliament must consider petitions and respond to them within a reasonable time. The procedure for petitions is set out in the National Assembly Standing Orders and the Senate Standing Orders. A petition may be submitted by an individual citizen, a group of citizens, or an organisation and must be in writing (hard copy or electronic), signed by the petitioner(s), addressed to the Speaker, and must clearly state the matter of concern, the action requested, and any supporting facts. Once received, the petition is committed to the relevant departmental committee, which must consider it and report to the House within 60 days. The committee may invite the petitioner to appear and present their case, may conduct public hearings, may consult with relevant government ministries and agencies, and must make recommendations. The House then debates the committee report and adopts it with or without amendments. Article 119 is not merely a procedural right — it is a mechanism for direct citizen engagement with the legislative arm of government, allowing ordinary Kenyans to influence law-making and policy without having to go through an MP. It complements the right to vote by providing a channel for continuous accountability between elections. Petitions have been used successfully to address issues including electoral law reform, police brutality, environmental conservation, and allocation of NG-CDF funds.",
    keyPoints: [
      "Every person has the right to petition Parliament to consider any matter within its authority (Article 119)",
      "Petitions may seek the enactment, amendment, or repeal of legislation",
      "Parliament is obligated to consider and respond to petitions within a reasonable time (typically 60 days)",
      "Petitions are referred to relevant departmental committees for inquiry and recommendations",
      "Petitioners may be invited to appear before the committee to present their case",
      "The right extends to County Assemblies — citizens may petition their County Assembly on county matters",
      "Petitions provide a mechanism for direct citizen engagement in law-making without going through an MP",
      "Successful petitions have influenced electoral law reform, police accountability, and public resource management",
    ],
    practicalExample:
      "A coalition of youth-led civil society organisations is concerned that Kenya's electoral laws do not adequately provide for postal voting for Kenyans living and working abroad (the diaspora). They draft a petition to the National Assembly, citing Article 119, requesting Parliament to amend the Elections Act, 2011, to: (a) expand diaspora voting beyond East African Community countries to all countries where Kenyans live; (b) mandate IEBC to register diaspora voters and facilitate their voting; and (c) provide for electronic transmission of results from diaspora polling stations. The petition is submitted to the Clerk of the National Assembly, signed by ten petitioners, and includes supporting data on the estimated 3 to 4 million Kenyans living abroad and comparative best practices from other countries. The Justice and Legal Affairs Committee invites the petitioners to present their case, conducts public hearings, consults the IEBC and the Ministry of Foreign Affairs, and within 60 days tables a report recommending amendments to the Elections Act. The National Assembly adopts the report, and the Elections (Amendment) Bill, 2027, is drafted to include expanded diaspora voting. This demonstrates the power of Article 119 — citizens directly influencing legislation without being elected officials.",
  },
];

export const rightsCategories: RightsCategory[] = [
  {
    id: "political-participation",
    name: "Political Participation Rights",
    icon: "🗳️",
    description:
      "Know your rights to vote, stand for office, and participate in political party activities. These rights are the foundation of Kenya's democratic system as enshrined in Article 38 of the Constitution.",
    color: "#D62828",
    rights: politicalParticipationRights,
  },
  {
    id: "fundamental-freedoms",
    name: "Fundamental Freedoms",
    icon: "🕊️",
    description:
      "Understand your freedoms of expression, assembly, association, and access to information — essential for making informed electoral choices and holding leaders accountable.",
    color: "#006400",
    rights: fundamentalFreedomsRights,
  },
  {
    id: "electoral-rights",
    name: "Electoral Process Rights",
    icon: "⚖️",
    description:
      "Learn about your right to free and fair elections, the independence of the IEBC, and how to challenge electoral outcomes through the courts.",
    color: "#1D3557",
    rights: electoralRightsList,
  },
  {
    id: "equality-inclusion",
    name: "Equality and Inclusion",
    icon: "🤝",
    description:
      "Explore how the Constitution protects the rights of women, youth, persons with disabilities, and marginalised communities to ensure equal and inclusive electoral participation.",
    color: "#E76F51",
    rights: equalityInclusionRights,
  },
  {
    id: "devolution-governance",
    name: "Devolution and Governance",
    icon: "🏛️",
    description:
      "Discover your rights to devolved governance and public participation in county decision-making, budget allocation, and legislative processes at the grassroots level.",
    color: "#7B2D8E",
    rights: devolutionGovernanceRights,
  },
  {
    id: "accountability",
    name: "Accountability Mechanisms",
    icon: "🔍",
    description:
      "Learn how to hold your elected leaders accountable through the right of recall, leadership and integrity standards, and the right to petition Parliament and County Assemblies.",
    color: "#2A9D8F",
    rights: accountabilityRights,
  },
];
