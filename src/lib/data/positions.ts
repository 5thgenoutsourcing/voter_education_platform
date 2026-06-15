import type { Position } from "@/types";

export const positions: Position[] = [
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
