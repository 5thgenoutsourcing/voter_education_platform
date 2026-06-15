import type { ElectionEventData } from "@/types";

export const timeline: ElectionEventData[] = [
  {
    id: "event-001",
    title: "Start of Continuous Voter Registration (Phase One)",
    description:
      "The IEBC opens the first phase of continuous voter registration across all 47 counties. Eligible citizens who have attained 18 years of age or who wish to transfer their registration may visit designated registration centres to be registered in the Biometric Voter Register. Mobile registration kits are deployed to remote and hard-to-reach areas including pastoralist regions and informal settlements.",
    date: "2026-01-12T08:00:00.000Z",
    type: "registration",
    location: "Nationwide — all 47 counties",
  },
  {
    id: "event-002",
    title: "Voter Registration Drive (Phase Two) — Diaspora Registration",
    description:
      "The IEBC conducts a targeted voter registration drive focusing on youth, first-time voters, and Kenyans in the diaspora (East African Community countries and designated embassies abroad). Universities, technical colleges, and youth centres serve as registration points. Diaspora registration is conducted at Kenyan embassies in Tanzania, Uganda, Rwanda, Burundi, South Sudan, the UK, USA, Canada, and the UAE.",
    date: "2026-03-01T08:00:00.000Z",
    type: "registration",
    location: "Nationwide and diaspora missions",
  },
  {
    id: "event-003",
    title: "INEC Voter Registration Phase Three — Mop-Up Exercise",
    description:
      "The IEBC undertakes a final mass voter registration mop-up exercise targeting eligible citizens who missed the earlier phases. Registration centres are opened in every ward including marketplaces, health centres, and administrative offices. The Commission deploys additional Biometric Voter Registration kits to high-demand areas.",
    date: "2026-05-04T08:00:00.000Z",
    type: "registration",
    location: "Nationwide — ward-level registration centres",
  },
  {
    id: "event-004",
    title: "Deadline for Voter Registration and Closure of Register",
    description:
      "Final day for voter registration and transfer of registration before the 2027 general election. The IEBC closes the voter register and begins the process of verification, deduplication, and certification. After this date, no new registrations or transfers are permitted. The preliminary certified voter register is published.",
    date: "2026-06-30T17:00:00.000Z",
    type: "registration",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-005",
    title: "Publication and Inspection of the Provisional Voter Register",
    description:
      "The IEBC publishes the provisional register of voters at all registration centres and on its website. Registered voters are encouraged to inspect the register to confirm their details including name spelling, ID number, polling station, and ward/constituency. Claims and objections to the register may be filed within a prescribed period. This is the opportunity to rectify errors or report deceased voters.",
    date: "2026-07-15T08:00:00.000Z",
    type: "registration",
    location: "All registration centres and IEBC online portal",
  },
  {
    id: "event-006",
    title: "Deadline for Claims and Objections to the Voter Register",
    description:
      "Final day for submitting claims (corrections, omissions) and objections (deceased persons, non-citizens, underage registrants) to the provisional voter register. After this date, the IEBC resolves all disputes, updates the register, and prepares the certified final register that will be used on election day.",
    date: "2026-08-14T17:00:00.000Z",
    type: "registration",
    location: "IEBC constituency offices — nationwide",
  },
  {
    id: "event-007",
    title: "Certification and Publication of the Final Voter Register",
    description:
      "The IEBC certifies the final register of voters that will be used for the 2027 general election. The certified register is published in the Kenya Gazette, posted at constituency and ward offices, and made available online. This register lists all eligible voters by polling station and is the definitive record for the election.",
    date: "2026-09-01T08:00:00.000Z",
    type: "registration",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-008",
    title: "IEBC Publishes Election Timetable and Regulations",
    description:
      "The IEBC publishes the detailed election operations plan and timetable specifying key dates: issuance of nomination papers, nomination days, campaign period opening and closing, election day, and results announcement timelines. The Commission also publishes election regulations governing candidate conduct, campaign financing, media coverage, and election observation.",
    date: "2027-01-15T08:00:00.000Z",
    type: "nomination",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-009",
    title: "Political Party Primaries Begin",
    description:
      "Registered political parties commence their internal party nominations (primaries) to select candidates for all six elective positions. Parties must conduct primaries that are free, fair, transparent, and democratic as required by Article 91 of the Constitution. Party membership registers must be used. Party dispute resolution mechanisms are activated. The IEBC and the Registrar of Political Parties monitor primaries for compliance.",
    date: "2027-02-01T08:00:00.000Z",
    type: "nomination",
    location: "Nationwide — county and constituency level",
  },
  {
    id: "event-010",
    title: "Deadline for Political Party Primaries and Dispute Resolution",
    description:
      "All political party primaries must be concluded by this date. Parties must submit their final list of nominated candidates to the IEBC. Any intra-party disputes arising from primaries must be resolved through the Political Parties Disputes Tribunal or party internal mechanisms. This ensures candidates have adequate time to prepare for the IEBC nomination process.",
    date: "2027-03-31T17:00:00.000Z",
    type: "nomination",
    location: "Nationwide",
  },
  {
    id: "event-011",
    title: "IEBC Issues Nomination Papers to Candidates",
    description:
      "The IEBC begins issuing official nomination papers to aspiring candidates for all six elective positions (President, Governor, Senator, Women Representative, MP, MCA). Candidates must collect the nomination forms, pay the prescribed nomination fees, and prepare all supporting documentation including degree certificates, tax compliance certificates, EACC Chapter Six clearance, and supporters' signatures for independent candidates.",
    date: "2027-04-01T08:00:00.000Z",
    type: "nomination",
    location: "IEBC constituency and county offices nationwide",
  },
  {
    id: "event-012",
    title: "IEBC Nomination of Presidential Candidates",
    description:
      "Aspiring presidential candidates submit their nomination papers to the IEBC Chairperson at the Bomas of Kenya. Each candidate must present: a nomination certificate from a registered political party or evidence of independent candidacy (2,000+ registered voters from each of at least 24 counties); certified copies of academic qualifications; Chapter Six clearance from the EACC; tax compliance certificate from KRA; and the prescribed nomination fee (KES 200,000 for party candidates). The IEBC vets all submissions.",
    date: "2027-05-03T08:00:00.000Z",
    type: "nomination",
    location: "Bomas of Kenya — Nairobi",
  },
  {
    id: "event-013",
    title: "IEBC Nomination of Gubernatorial Candidates",
    description:
      "Gubernatorial candidates submit their nomination papers to the respective County Returning Officers. Each candidate presents: party nomination certificate or independent candidacy signatures (500+ registered voters in the county); academic qualifications; Chapter Six clearance; and the prescribed fee. The IEBC verifies the eligibility of each candidate according to Article 180 of the Constitution and the Elections Act.",
    date: "2027-05-10T08:00:00.000Z",
    type: "nomination",
    location: "County IEBC offices — all 47 counties",
  },
  {
    id: "event-014",
    title: "IEBC Nomination of Parliamentary and County Candidates",
    description:
      "Candidates for Senator, Women Representative, Member of Parliament, and Member of County Assembly submit their nomination papers across all 290 constituencies and 1,450 wards. MPs and Senators present party nomination certificates or independent signatures (1,000 for MP constituency, 500 for county-level positions, 100 for MCA). Academic and integrity documentation verified on-site.",
    date: "2027-05-17T08:00:00.000Z",
    type: "nomination",
    location: "All 290 constituencies and 1,450 wards nationwide",
  },
  {
    id: "event-015",
    title: "Deadline for Submission of Nomination Papers to IEBC",
    description:
      "Final day for aspiring candidates to submit completed nomination papers to the IEBC. No late submissions are accepted. The IEBC begins the verification process and publishes a list of provisionally nominated candidates. Complaints regarding candidate eligibility may be lodged with the IEBC Disputes Resolution Committee.",
    date: "2027-05-24T17:00:00.000Z",
    type: "nomination",
    location: "IEBC offices nationwide",
  },
  {
    id: "event-016",
    title: "Resolution of Nomination Disputes by IEBC Disputes Committee",
    description:
      "The IEBC Disputes Resolution Committee hears and determines all complaints relating to candidate nominations. Grounds for dispute include: forged academic certificates, failure to meet Chapter Six integrity requirements, invalid supporters' signatures, dual citizenship, conviction of election offences, or non-compliance with party nomination rules. Decisions must be rendered promptly to allow ballot paper printing to proceed.",
    date: "2027-06-07T08:00:00.000Z",
    type: "nomination",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-017",
    title: "IEBC Publishes Final List of Nominated Candidates",
    description:
      "The IEBC publishes in the Kenya Gazette and on its website the final list of all duly nominated candidates for President, Governor, Senator, Women Representative, Member of Parliament, and Member of County Assembly. The list includes the candidate's name, political party (or independent status), and running mate (for President and Governor). Ballot paper printing commences based on this official list.",
    date: "2027-06-14T08:00:00.000Z",
    type: "nomination",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-018",
    title: "Official Campaign Period Begins",
    description:
      "The official campaign period for all elective positions begins. Candidates and political parties are permitted to hold public rallies, distribute campaign materials, conduct door-to-door campaigns, advertise in media, and engage with voters. All campaign activities must comply with the Electoral Code of Conduct, the Elections Act, and the Public Order Act. Campaign financing limits apply — Presidential candidates may spend up to KES 5.2 billion, Gubernatorial candidates up to KES 433 million.",
    date: "2027-06-21T00:00:00.000Z",
    type: "campaign",
    location: "Nationwide",
  },
  {
    id: "event-019",
    title: "IEBC Conducts Pre-Election Testing of Technology",
    description:
      "The IEBC conducts comprehensive end-to-end testing of the Kenya Integrated Elections Management System (KIEMS), the Results Transmission System (RTS), the Biometric Voter Registration system and the Candidate Registration System. Simulation exercises are carried out in select constituencies. The technology audit report is published. This ensures all systems are functional, secure, and ready for election day.",
    date: "2027-07-05T08:00:00.000Z",
    type: "election",
    location: "IEBC select testing centres and Bomas of Kenya",
  },
  {
    id: "event-020",
    title: "IEBC Accreditation of Election Observers and Media",
    description:
      "The IEBC begins accreditation of domestic and international election observers, media personnel, and party agents. Observers must apply through the prescribed process and agree to abide by the Code of Conduct for Election Observers. Accredited bodies include: the African Union, the European Union, the Carter Center, the Commonwealth, ELOG, the Kenya National Commission on Human Rights, and accredited civil society organisations.",
    date: "2027-07-12T08:00:00.000Z",
    type: "election",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-021",
    title: "Final Day of Official Campaign Period",
    description:
      "The official campaign period ends 48 hours before election day as prescribed by the Elections Act. All public rallies, media advertising, billboard displays, and door-to-door campaigning must cease. No candidate or political party may publish any new campaign material after this deadline. Social media campaigning guidelines also tighten. This 'cooling-off' period allows voters to reflect before casting their ballots.",
    date: "2027-08-08T00:00:00.000Z",
    type: "campaign",
    location: "Nationwide",
  },
  {
    id: "event-022",
    title: "Election Day — Kenya 2027 General Election",
    description:
      "All registered voters go to their designated polling stations to cast their ballots for President, Governor, Senator, Women Representative, Member of Parliament, and Member of County Assembly. Polling stations open at 6:00 AM and close at 5:00 PM. Anyone in the queue at 5:00 PM is permitted to vote. Voters are identified using the KIEMS kit, receive six colour-coded ballot papers, mark their choices in the secrecy of the voting booth, and deposit ballots in the corresponding ballot boxes. After voting, the left little finger is marked with indelible ink. Counting begins immediately after polling stations close.",
    date: "2027-08-10T06:00:00.000Z",
    type: "election",
    location: "Nationwide — all 290 constituencies and 1,450 wards",
  },
  {
    id: "event-023",
    title: "Counting of Votes and Announcement of Polling Station Results",
    description:
      "Counting of ballots begins immediately after polling stations close at 5:00 PM. The Presiding Officer opens each ballot box in the presence of party agents and accredited observers. Ballots are sorted by candidate, counted aloud, and tallied. Results for each elective position are recorded on the prescribed statutory forms: Form 34A (Presidential), 35A (Governor), 36A (Senator), 37A (Women Rep), 38A (MP), 39A (MCA). Copies are given to agents, posted at the polling station, and transmitted electronically via the KIEMS kit.",
    date: "2027-08-10T17:00:00.000Z",
    type: "results",
    location: "All polling stations nationwide",
  },
  {
    id: "event-024",
    title: "Constituency-Level Tallying of Parliamentary and MCA Results",
    description:
      "Constituency Returning Officers receive and collate results from all polling stations in the constituency. The results for Member of Parliament and Member of County Assembly are tallied using Form 38B (MP) and 39B (MCA). After verification, the Constituency Returning Officer declares the winners for MP and MCAs. County-level tallying also begins for Governor, Senator, and Women Representative using Forms 35B, 36B, and 37B.",
    date: "2027-08-11T08:00:00.000Z",
    type: "results",
    location: "All 290 constituency tallying centres",
  },
  {
    id: "event-025",
    title: "County-Level Tallying and Declaration of Governor, Senator, Women Rep",
    description:
      "County Returning Officers receive and collate all constituency-level results, verify against polling station returns, and tally the county-wide results. The candidates with the highest number of valid votes are declared elected as Governor, Senator, and Women Representative of the county. Results are announced publicly and signed by the County Returning Officer with party agents in attendance. Completed Form 35C (Governor), 36C (Senator), and 37C (Women Rep) are issued.",
    date: "2027-08-12T08:00:00.000Z",
    type: "results",
    location: "All 47 county tallying centres",
  },
  {
    id: "event-026",
    title: "National Tallying of Presidential Results at Bomas of Kenya",
    description:
      "The IEBC Chairperson, as the National Returning Officer for the Presidential election, presides over the national tallying of presidential results at the National Tallying Centre — Bomas of Kenya, Nairobi. Forms 34A from all 46,000+ polling stations are verified and collated. Forms 34B from all 290 constituencies are verified. The cumulative totals are displayed in real-time on large screens. Candidates, their chief agents, accredited observers, media, and the public may attend. The IEBC Chairperson verifies each Form 34B, confirms the total, and ensures the constitutional threshold is met.",
    date: "2027-08-13T08:00:00.000Z",
    type: "results",
    location: "Bomas of Kenya — Nairobi",
  },
  {
    id: "event-027",
    title: "Declaration of Presidential Election Results",
    description:
      "The IEBC Chairperson declares the winner of the presidential election upon verification that all Forms 34B from all 290 constituencies have been properly tallied and that the winning candidate has attained: (a) more than 50% of all valid votes cast nationally, AND (b) at least 25% of valid votes cast in at least 24 counties. The declaration is made at Bomas of Kenya and broadcast live. The winner is issued with a Certificate of Election as President-Elect under Form 34C. If no candidate meets the threshold, a runoff election between the top two candidates is scheduled within 30 days.",
    date: "2027-08-16T12:00:00.000Z",
    type: "results",
    location: "Bomas of Kenya — Nairobi",
  },
  {
    id: "event-028",
    title: "Deadline for Filing Presidential Election Petition (if applicable)",
    description:
      "Any person challenging the validity of the presidential election must file a petition in the Supreme Court of Kenya within 7 days of the declaration of results. The petition must be accompanied by: a detailed statement of alleged irregularities or illegalities, supporting affidavits and documentary evidence, a list of witnesses, and payment of the prescribed court fees. Once filed, the Supreme Court must hear and determine the petition within 14 days.",
    date: "2027-08-23T17:00:00.000Z",
    type: "results",
    location: "Supreme Court of Kenya — Nairobi",
  },
  {
    id: "event-029",
    title: "Deadline for Determination of Presidential Election Petition",
    description:
      "The Supreme Court must deliver its judgment on the presidential election petition within 14 days of its filing. The Court may: (a) uphold the election and declare the President-Elect validly elected, (b) nullify the election and order a fresh presidential election within 60 days, or (c) make any other orders as justice may require. The decision is final and binding. This deadline ensures electoral justice is timely and certain.",
    date: "2027-09-06T17:00:00.000Z",
    type: "results",
    location: "Supreme Court of Kenya — Nairobi",
  },
  {
    id: "event-030",
    title: "Deadline for Filing Parliamentary and County Election Petitions",
    description:
      "Any person challenging the election of a Senator, Women Representative, Member of Parliament, Governor, or MCA must file an election petition in the High Court within 28 days of the declaration of results. The High Court, sitting as an Election Court, must hear and determine the petition within six months. These petitions address issues including electoral malpractice, irregularities, and candidate ineligibility.",
    date: "2027-09-14T17:00:00.000Z",
    type: "results",
    location: "High Court of Kenya — designated election courts nationwide",
  },
  {
    id: "event-031",
    title: "Gazettement of Elected Members by the IEBC",
    description:
      "Following the resolution of any election petitions (or upon expiry of the petition deadline where no petitions are filed), the IEBC publishes in the Kenya Gazette the final list of all duly elected Members of the National Assembly, Senators, Governors, and Members of County Assembly. This gazettement confirms the official composition of Parliament and the County Assemblies.",
    date: "2027-09-28T08:00:00.000Z",
    type: "results",
    location: "IEBC Headquarters — Nairobi",
  },
  {
    id: "event-032",
    title: "Swearing-In of the President-Elect",
    description:
      "The President-Elect takes the Oath of Office and the Oath of Allegiance before the Chief Justice of Kenya (or, in the absence of the Chief Justice, the Deputy Chief Justice) at a public ceremony at Moi International Sports Centre, Kasarani, Nairobi. The President subscribes to the oaths in the presence of the public, members of the diplomatic corps, heads of state and government, and the people of Kenya. The President is formally invested with the executive authority of the Republic and officially assumes office.",
    date: "2027-09-30T10:00:00.000Z",
    type: "inauguration",
    location: "Moi International Sports Centre — Kasarani, Nairobi",
  },
  {
    id: "event-033",
    title: "First Sitting of the 14th Parliament — Swearing-In of MPs and Senators",
    description:
      "Members of the National Assembly and Senators are sworn in and the 14th Parliament officially convenes. The Houses elect their Speakers and Deputy Speakers, adopt Standing Orders, and appoint House committees. The President addresses a joint sitting of Parliament outlining the government's legislative agenda. The Senate elects its Speaker and leadership, with the first business including consideration of the Division of Revenue Bill.",
    date: "2027-10-05T10:00:00.000Z",
    type: "inauguration",
    location: "Parliament Buildings — Nairobi",
  },
  {
    id: "event-034",
    title: "Swearing-In of County Governors and First Sitting of County Assemblies",
    description:
      "All 47 Governors are sworn in at simultaneous ceremonies in their respective county headquarters. Each Governor subscribes to the Oath of Office administered by a High Court Judge. County Assemblies hold their first sittings at which MCAs are sworn in, Speakers and Deputy Speakers are elected, County Assembly Service Boards are constituted, and Committees are appointed. Governors deliver their first State of the County address.",
    date: "2027-10-07T10:00:00.000Z",
    type: "inauguration",
    location: "All 47 county headquarters — nationwide",
  },
  {
    id: "event-035",
    title: "Deadline for Appointment of Cabinet Secretaries and Principal Secretaries",
    description:
      "The President nominates Cabinet Secretaries, the Attorney-General, and the Secretary to the Cabinet for vetting by the National Assembly. Under Article 152, the Cabinet consist of the President, Deputy President, Attorney-General, and not fewer than 14 and not more than 22 Cabinet Secretaries. The National Assembly Committee on Appointments conducts public confirmation hearings and tables a report within 28 days.",
    date: "2027-10-14T17:00:00.000Z",
    type: "inauguration",
    location: "State House — Nairobi",
  },
  {
    id: "event-036",
    title: "Formation of County Executive Committees",
    description:
      "Governors nominate County Executive Committee Members (CECMs) who are vetted and approved by the respective County Assemblies. CECMs head county departments in agriculture, health, education, infrastructure, finance, trade, and other devolved sectors. County Chief Officers and other county public service appointments are made. This completes the formation of the county government for the 2027-2032 term.",
    date: "2027-11-01T08:00:00.000Z",
    type: "inauguration",
    location: "All 47 counties — nationwide",
  },
];
