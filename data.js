// NBA CBA 101: Front Office Mastery — Curriculum & Reference Data
// Grounded in Bobby Marks' Sports Business Classroom CBA 101 Cheat Sheet (2023 CBA / 2024-25 Projections)

const RANKS = [
  { minXp: 0, title: "Video Intern" },
  { minXp: 250, title: "Cap Analyst" },
  { minXp: 600, title: "Front Office Associate" },
  { minXp: 1050, title: "Assistant GM" },
  { minXp: 1550, title: "General Manager" },
  { minXp: 2050, title: "President of Basketball Ops" }
];

const TIERS = [
  {
    id: 1,
    badge: "Tier 1 • Foundations",
    title: "Rookie Orientation",
    description: "Start from square one: how NBA revenue splits, the soft Salary Cap, roster spots, Two-Ways, and basic Free Agency work."
  },
  {
    id: 2,
    badge: "Tier 2 • Core Mechanics",
    title: "Front Office Associate",
    description: "Learn how teams actually build rosters over the cap: Bird Rights, Cap Holds, Mid-Level Exceptions, Luxury Tax, and Waive-and-Stretch."
  },
  {
    id: 3,
    badge: "Tier 3 • Strategy & Transactions",
    title: "Assistant GM",
    description: "Navigate the First & Second Aprons, Trade Machine TPE brackets, Poison Pills, Base Year Compensation, Extensions, and the Stepien Rule."
  },
  {
    id: 4,
    badge: "Tier 4 • Capologist Mastery",
    title: "Master Capologist",
    description: "Solve advanced GM Desk dilemmas: Arenas Provision offer sheets, Jalen Smith rule, Supermax, Over-38, 65-Game award grievances, and conduct rules."
  }
];

const MODULES = [
  // =========================================================================
  // TIER 1: ROOKIE ORIENTATION
  // =========================================================================
  {
    id: "m1_1",
    tierId: 1,
    code: "Module 1.1",
    title: "The Cap, BRI & Escrow",
    summary: "Understand what Basketball Related Income (BRI) is, how players and owners split it 50/50, and how the Salary Cap & 90% Floor work.",
    briefing: [
      {
        title: "What is the CBA & BRI?",
        body: "The 2023 NBA Collective Bargaining Agreement runs 7 years (2023-24 through 2029-30, with a mutual opt-out after 2028-29). Everything starts with <strong>Basketball Related Income (BRI)</strong>—operating revenue like ticket gates, broadcast rights, and (new in 2023) league/team licensing deals."
      },
      {
        title: "51% Share & 10% Escrow",
        body: "Players are guaranteed a band of <strong>49%–51% of BRI</strong> (projected at 51%). To ensure players don't accidentally keep more than 51%, <strong>10% of every player's salary</strong> is withheld in an escrow account during the season and reconciled on June 30."
      },
      {
        title: "Soft Cap & 2024-25 Thresholds",
        body: "The NBA uses a <strong>Soft Cap</strong>: teams can exceed the Salary Cap (projected <strong>$141,000,000</strong> in 2024-25) using CBA Exceptions. Cap and Tax levels cannot drop year-over-year and cannot rise more than 10% per year."
      },
      {
        title: "The 90% Salary Floor",
        body: "Teams must spend at least <strong>90% of the Salary Cap</strong> ($126.9M in 2024-25) by Day 1 of the Regular Season. Falling short now carries steep penalties, including losing non-taxpayer luxury tax distributions and having the shortfall added to team salary."
      }
    ],
    questions: [
      {
        id: "q1_1_1",
        type: "concept",
        ref: "CBA 101 • p. 7–8 (BRI & Designated Share)",
        prompt: "Under the 2023 CBA, within what percentage band of Basketball Related Income (BRI) is the players' Designated Share guaranteed to remain?",
        options: [
          {
            label: "Between 40% and 45% of BRI",
            isCorrect: false,
            feedback: "Incorrect. 44.74% is the share of Projected BRI (minus benefits) used in the formula to calculate the Salary Cap itself—not the players' total Designated Share of BRI, which is higher and sits right around an even split."
          },
          {
            label: "Between 49% and 51% of BRI",
            isCorrect: true,
            feedback: "Correct! Players and teams essentially split BRI 50/50: the CBA guarantees the players' Designated Share will never be less than 49% or greater than 51% of BRI (currently projected at 51%)."
          },
          {
            label: "Exactly 55% of BRI with no upper cap",
            isCorrect: false,
            feedback: "Incorrect. The NBA and NBPA negotiate a tight collar around 50/50—neither side has an uncapped share, and 55% is above the CBA maximum."
          },
          {
            label: "Between 60% and 65% of BRI",
            isCorrect: false,
            feedback: "Incorrect. You may be thinking of the 60.5% adjustment rate applied to the difference between actual BRI and Forecasted BRI—but the overall Designated Share itself is strictly capped inside a much tighter ~50/50 band."
          }
        ],
        takeaway: "Players receive 49%–51% of BRI (currently 51%), with team & league licensing newly added to BRI in the 2023 CBA."
      },
      {
        id: "q1_1_2",
        type: "concept",
        ref: "CBA 101 • p. 9–12 (Escrow)",
        prompt: "Why does the NBA withhold 10% of every player's paycheck in an escrow account during the season?",
        options: [
          {
            label: "To fund the NBA G League and Draft Combine travel budgets",
            isCorrect: false,
            feedback: "Incorrect. Escrow is not a league operating fee; it's a reconciliation mechanism tied directly to the 49%–51% BRI split announced on June 30."
          },
          {
            label: "To automatically pay off any luxury tax bills owed by that player's team",
            isCorrect: false,
            feedback: "Incorrect. Luxury tax penalties are paid by over-the-tax teams to the NBA—players do not pay their team's luxury tax."
          },
          {
            label: "As a safety net to return money to teams if total player salaries exceed the 51% BRI cap",
            isCorrect: true,
            feedback: "Correct! If a player makes $10M, $1M (10%) goes into escrow. On June 30, if players collectively received more than 51% of BRI, a portion of escrow returns to the 30 teams. If there was a shortfall, players get 100% of escrow back plus a shortfall check from the NBA."
          },
          {
            label: "As a mandatory retirement pension that cannot be touched until age 45",
            isCorrect: false,
            feedback: "Incorrect. Escrow isn't a long-term pension—it settles at the end of every single league year on June 30."
          }
        ],
        takeaway: "10% escrow reconciles actual season salaries against the 49%–51% BRI band every June 30."
      },
      {
        id: "q1_1_3",
        type: "concept",
        ref: "CBA 101 • p. 12–13 (The Salary Cap)",
        prompt: "What does it mean that the NBA operates under a 'Soft' Salary Cap (projected at $141.0M in 2024-25)?",
        options: [
          {
            label: "Teams can never spend above $141.0M under any circumstances",
            isCorrect: false,
            feedback: "Incorrect. Never being allowed to exceed the cap describes a 'Hard Cap' (like the NFL). The NBA's main Salary Cap is 'Soft,' meaning teams routinely spend above it."
          },
          {
            label: "Teams can exceed the $141.0M cap by using specific CBA Exceptions (like Bird Rights or Mid-Level Exceptions)",
            isCorrect: true,
            feedback: "Correct! A Soft Cap allows teams to go over the $141M Salary Cap using approved CBA Exceptions—such as Bird Rights to re-sign their own players, Mid-Level Exceptions, or Veteran Minimums—whereas teams below the cap can sign anyone using their Cap Room."
          },
          {
            label: "The Salary Cap is only a suggestion and carries no rules or restrictions",
            isCorrect: false,
            feedback: "Incorrect. Even though it's a Soft Cap, you CANNOT sign outside free agents to big contracts without Cap Room or an Exception, and going far above the cap triggers the Luxury Tax and First/Second Aprons."
          },
          {
            label: "The Salary Cap shrinks by 15% whenever BRI drops",
            isCorrect: false,
            feedback: "Incorrect. Under the 2023 CBA's smoothing rules, the Salary Cap and Tax Level are not permitted to decrease in any year and cannot grow by more than 10% in any year."
          }
        ],
        takeaway: "Soft Cap = you need Cap Space OR a CBA Exception to add salary; you can exceed the cap using Exceptions."
      },
      {
        id: "q1_1_4",
        type: "scenario",
        ref: "CBA 101 • p. 33–34 (Minimum Team Salary Floor)",
        scenario: "It's Day 1 of the 2024-25 Regular Season. The Salary Cap is $141M (making the 90% Minimum Salary Floor $126.9M). Your rebuilding team has $111.9M in Team Salary ($15M below the floor) and thinks it still has $29.1M in Cap Space to absorb a bad contract mid-season.",
        prompt: "Under the 2023 CBA rules, what happens to your team for being $15M below the 90% Salary Floor on Day 1?",
        options: [
          {
            label: "Nothing happens until the final day of the regular season, so you keep all $29.1M in cap space",
            isCorrect: false,
            feedback: "Incorrect. Under the new CBA, the Minimum Team Salary Floor is enforced on the FIRST day of the Regular Season—not at the end of the season like under older rules."
          },
          {
            label: "You must pay $15M to the NBA, forfeit your share of luxury tax distributions, AND $15M is added to your Team Salary—cutting your usable cap space to $14.1M",
            isCorrect: true,
            feedback: "Correct! Bobby Marks uses this exact Spurs example: being $15M below the 90% floor on Day 1 forces you to pay the $15M shortfall (distributed to players), lose your non-taxpayer luxury tax distribution, and have the $15M added to your Team Salary—leaving only $14.1M of cap room instead of $29.1M."
          },
          {
            label: "The NBA freezes your first-round draft pick 7 years in the future",
            isCorrect: false,
            feedback: "Incorrect. The 7-year frozen first-round pick penalty applies to teams that exceed the SECOND APRON (overspending), not teams below the Salary Floor."
          },
          {
            label: "You only lose your luxury tax payout, and your cap space stays at $29.1M",
            isCorrect: false,
            feedback: "Incorrect. Losing the tax payout is one penalty, AND paying the $15M difference is another—crucially, the CBA ALSO adds the shortfall amount to your Team Salary (excluding cap holds), wiping out that $15M of cap room."
          }
        ],
        takeaway: "Reach the 90% Salary Floor by Day 1 of the regular season—otherwise you pay the shortfall, lose tax revenue sharing, and lose that cap space."
      }
    ]
  },
  {
    id: "m1_2",
    tierId: 1,
    code: "Module 1.2",
    title: "Roster Spots, Two-Ways & Minimums",
    summary: "Learn how NBA rosters are structured, how Two-Way contracts work, how 1-year minimum deals get discounted on the cap, and playoff eligibility.",
    briefing: [
      {
        title: "Roster Size Limits",
        body: "Teams can carry up to <strong>21 players</strong> in the off-season/training camp, then must trim by opening night to at most <strong>15 Standard NBA Contracts</strong> plus <strong>3 Two-Way Contracts</strong> (18 total). All 15 standard players can dress on the Active List for games."
      },
      {
        title: "Two-Way Contracts",
        body: "Under the 2023 CBA, teams get <strong>3 Two-Way spots</strong>. A Two-Way player earns <strong>50% of the 0-YOS Minimum Salary</strong>, can have at most <strong>3 Years of Service</strong> (4 if an injury cost a full season), can appear on the NBA Active List for up to <strong>50 Regular Season games</strong>, and is <strong>ineligible for the Playoffs</strong>."
      },
      {
        title: "Veteran Minimum Reimbursement",
        body: "Minimum salaries scale by Years of Service (0 to 10+). To prevent teams from avoiding older vets, the NBA reimburses the extra cost on <strong>1-year minimum contracts</strong> for players with 3+ YOS so they only hit the cap at the <strong>2-Year of Service minimum</strong>! (2-year minimum deals do NOT get this discount.)"
      },
      {
        title: "March 1 Playoff Deadline",
        body: "To be eligible for the Play-In or Playoffs with a new team, a waived player must have their waiver request submitted by <strong>March 1 at 11:59 PM ET</strong>."
      }
    ],
    questions: [
      {
        id: "q1_2_1",
        type: "concept",
        ref: "CBA 101 • p. 34, 81–84 (Roster & Two-Way Rules)",
        prompt: "During the Regular Season, what is the maximum number of Standard contracts and Two-Way contracts an NBA team can carry, and how many regular-season games can a Two-Way player be active?",
        options: [
          {
            label: "15 Standard + 2 Two-Way contracts; 45 active games",
            isCorrect: false,
            feedback: "Incorrect. That reflects older rules—the 2023 CBA expanded Two-Way slots from 2 to 3, and the active game limit for Two-Way players is 50."
          },
          {
            label: "15 Standard + 3 Two-Way contracts; 50 active games (and ineligible for playoffs)",
            isCorrect: true,
            feedback: "Correct! Teams may carry up to 15 Standard NBA Contracts and 3 Two-Way Contracts (after trimming from 21 in training camp). Each Two-Way player can be on the NBA Active List for up to 50 Regular Season games and must be converted to a Standard deal to play in the playoffs."
          },
          {
            label: "17 Standard + 3 Two-Way contracts; unlimited active games",
            isCorrect: false,
            feedback: "Incorrect. 15 is the max for Standard contracts (except during an approved Roster Hardship exception), and Two-Way players are strictly capped at 50 active regular-season games."
          },
          {
            label: "14 Standard + 4 Two-Way contracts; 50 active games",
            isCorrect: false,
            feedback: "Incorrect. 14 is the *minimum* standard roster size (teams can dip below 14 for at most 28 total days / 14 consecutive days), while 15 is the maximum standard roster size and 3 is the max Two-Way count."
          }
        ],
        takeaway: "15 Standard + 3 Two-Way spots; Two-Way players earn 50% of the rookie minimum, cap at 50 active games, and can't play in the playoffs."
      },
      {
        id: "q1_2_2",
        type: "concept",
        ref: "CBA 101 • p. 52–54, 181 (Veteran Minimum Exception)",
        prompt: "Why does a 10-year veteran signing a 1-year Veteran Minimum contract ($3.2M in 2023-24) only count for roughly $2.02M (the 2-YOS minimum) against the team's Salary Cap?",
        options: [
          {
            label: "Because veteran players with 10+ years of service are exempt from the Salary Cap",
            isCorrect: false,
            feedback: "Incorrect. No NBA player's salary is completely exempt from the Salary Cap—even minimum contracts count on the cap sheet."
          },
          {
            label: "Because the NBA reimburses the difference above the 2-Year-of-Service minimum out of a league-wide benefits fund on 1-year minimum deals",
            isCorrect: true,
            feedback: "Correct! On 1-year, 10-Day, and Rest-of-Season minimum deals, the league reimburses the difference above the 2-YOS minimum so teams aren't financially discouraged from signing older vets. Note: this reimbursement does NOT apply to 2-year minimum contracts!"
          },
          {
            label: "Because the first $1.2M of every veteran contract is treated as an unlikely bonus",
            isCorrect: false,
            feedback: "Incorrect. Minimum Salary Exception contracts cannot contain any bonuses of any kind—the cap reduction comes strictly from league reimbursement."
          },
          {
            label: "Because the team automatically stretches the extra $1.2M over three years",
            isCorrect: false,
            feedback: "Incorrect. The stretch provision only applies when a team *waives* a player with guaranteed money remaining."
          }
        ],
        takeaway: "1-year veteran minimums (3+ YOS) get league-reimbursed down to the 2-YOS cap hit; 2-year minimums carry the full cap hit."
      },
      {
        id: "q1_2_3",
        type: "scenario",
        ref: "CBA 101 • p. 37, 250 (Playoff Eligibility Deadline)",
        scenario: "A veteran point guard is waived by a lottery team on March 4 at 3:00 PM ET. He clears waivers 48 hours later and wants to sign with a contender for their playoff push.",
        prompt: "Can this veteran play in the upcoming Play-In Tournament or NBA Playoffs for the contender?",
        options: [
          {
            label: "Yes, as long as he signs before the final day of the regular season (April 13)",
            isCorrect: false,
            feedback: "Incorrect. April 13 is the last day to sign a player for the *regular season* or convert a Two-Way player, NOT the waiver cutoff for playoff eligibility."
          },
          {
            label: "No—because his waiver request was made after March 1 at 11:59 PM ET, he is ineligible for the Play-In and Playoffs",
            isCorrect: true,
            feedback: "Correct! Any player (including Two-Way players) whose waiver request is submitted after 11:59 PM ET on March 1 is ineligible to participate in Play-In or Playoff games that season (unless signed by a team whose active list drops to 8 due to injury/illness)."
          },
          {
            label: "Yes, as long as the contender signs him to a 10-Day contract first",
            isCorrect: false,
            feedback: "Incorrect. The contract type (10-Day vs Rest-of-Season) does not bypass the March 1 waiver cutoff."
          },
          {
            label: "Only if he was traded before the February 6 deadline first",
            isCorrect: false,
            feedback: "Incorrect. Being traded earlier doesn't change the March 1 waiver deadline rule—if a player is waived after March 1, he cannot play in the playoffs."
          }
        ],
        takeaway: "Players waived after March 1 (11:59 PM ET) cannot play in the Play-In or Playoffs for another team."
      },
      {
        id: "q1_2_4",
        type: "concept",
        ref: "CBA 101 • p. 36, 92–93 (Hardship & 10-Day Contracts)",
        prompt: "Normally, when can NBA teams begin signing players to regular 10-Day contracts, and what is the maximum number of non-hardship 10-Day deals a player can sign with the same team?",
        options: [
          {
            label: "Opening Night; unlimited 10-Day contracts",
            isCorrect: false,
            feedback: "Incorrect. Teams cannot sign standard 10-Day contracts on Opening Night—only Hardship 10-Day contracts are allowed before January—and a player cannot be kept on endless 10-Days."
          },
          {
            label: "January 5; maximum of two non-hardship 10-Day contracts with the same team",
            isCorrect: true,
            feedback: "Correct! Standard 10-Day contracts open on January 5 (lasting the longer of 10 days or 3 games) and a player can sign at most two with the same team before the team must sign him for the rest of the season or let him go. Prior to Jan 5, 10-Days are only permitted via a Roster Hardship exception (4 injured players)."
          },
          {
            label: "December 15; maximum of three 10-Day contracts with the same team",
            isCorrect: false,
            feedback: "Incorrect. December 15 is when summer free-agent signings become trade-eligible, not when 10-Day contracts open."
          },
          {
            label: "March 3; maximum of one 10-Day contract with the same team",
            isCorrect: false,
            feedback: "Incorrect. March 3 is the deadline to sign Two-Way contracts—by March, 10-Day season has already been open for nearly two months."
          }
        ],
        takeaway: "10-Day contracts begin Jan 5 (max 2 per team unless hardship); each covers the longer of 10 days or 3 games."
      }
    ]
  },
  {
    id: "m1_3",
    tierId: 1,
    code: "Module 1.3",
    title: "Free Agency Basics & Contract Options",
    summary: "Learn the free agency calendar (Moratorium), Unrestricted vs. Restricted Free Agency (Qualifying Offers), and Player/Team Options.",
    briefing: [
      {
        title: "Free Agency Timeline & Moratorium",
        body: "Teams can negotiate with their <strong>own free agents</strong> starting the day after the NBA Finals end. Talks with <strong>other teams' free agents</strong> open <strong>June 30 at 6:00 PM ET</strong>. During the <strong>Moratorium (July 1 – July 6 at 12:01 PM ET)</strong>, major deals can be agreed to (though not publicly announced by players/agents under new 2024 rules!) but aren't official until July 6."
      },
      {
        title: "UFA vs. RFA & Qualifying Offers",
        body: "An <strong>Unrestricted Free Agent (UFA)</strong> can sign anywhere. A <strong>Restricted Free Agent (RFA)</strong>—typically a 1st-round pick finishing Year 4 or a player with <=3 YOS who receives a <strong>Qualifying Offer (QO)</strong> by June 29—can sign an Offer Sheet elsewhere, but his prior team has the <strong>Right of First Refusal</strong> to match."
      },
      {
        title: "Player, Team & Early Termination Options",
        body: "A contract can contain at most one option year (exercised by <strong>June 29 at 5:00 PM ET</strong>, or before <strong>June 25</strong> if declining would make a player an RFA). An <strong>Early Termination Option (ETO)</strong> lets a player opt out early after at least 4 seasons."
      },
      {
        title: "1st-Round Rookie Scale (2 + 2)",
        body: "First-round picks sign <strong>4-year Rookie Scale contracts</strong>: Years 1 & 2 are guaranteed, while Years 3 & 4 are <strong>Team Options</strong> exercised by <strong>October 31</strong> of the prior season."
      }
    ],
    questions: [
      {
        id: "q1_3_1",
        type: "concept",
        ref: "CBA 101 • p. 66–68, 247 (Negotiating & Moratorium)",
        prompt: "Under the 2023 CBA (and 2024 updates), when may a team begin negotiating with its OWN impending free agents versus ANOTHER team's free agents, and when do contracts officially start getting signed?",
        options: [
          {
            label: "Own FAs: July 1; Other FAs: July 6; Signing begins: July 10",
            isCorrect: false,
            feedback: "Incorrect. Free agency negotiations start before July 1, and contracts become official on July 6 at 12:01 PM ET."
          },
          {
            label: "Own FAs: Day after NBA Finals; Other FAs: June 30 (6 PM ET); Moratorium lifts for official signings: July 6 (12:01 PM ET)",
            isCorrect: true,
            feedback: "Correct! Teams can talk to their own roster players the day after the Finals conclude. Outside free agent talks open June 30 at 6:00 PM ET, and after the July 1–6 Moratorium (when only rookie scale, minimums, two-ways, and offer sheets can be signed), standard contracts & trades become official on July 6 at 12:01 PM ET."
          },
          {
            label: "Own FAs & Other FAs: Both June 25; Moratorium lifts: July 1",
            isCorrect: false,
            feedback: "Incorrect. June 25 is the deadline for certain player options tied to RFA status, not when free agency negotiations open."
          },
          {
            label: "Own FAs: Day after Draft; Other FAs: July 1 at noon; Signing begins: August 1",
            isCorrect: false,
            feedback: "Incorrect. Free agency moves much earlier—talks with outside FAs begin June 30 at 6:00 PM ET and signings become official July 6."
          }
        ],
        takeaway: "Own FAs: day after Finals | Outside FAs: June 30, 6 PM ET | Moratorium ends: July 6, 12:01 PM ET."
      },
      {
        id: "q1_3_2",
        type: "concept",
        ref: "CBA 101 • p. 74–75 (Restricted Free Agency & QO)",
        prompt: "How does a player finishing his 4-year First-Round Rookie Scale contract become a Restricted Free Agent (RFA)?",
        options: [
          {
            label: "Every NBA free agent with fewer than 5 years of service is automatically an RFA",
            isCorrect: false,
            feedback: "Incorrect. RFA status isn't automatic—a team must actively tender a one-year Qualifying Offer by June 29 (and if a team declined a 1st-round pick's 3rd or 4th year option, he becomes a UFA instead!)."
          },
          {
            label: "His team must tender him a one-year Qualifying Offer between the day after the Finals and June 29",
            isCorrect: true,
            feedback: "Correct! Tendering the Qualifying Offer (whose dollar value was bumped +10 percentage points for 1st-round picks under the 2023 CBA) makes him an RFA, giving the team the Right of First Refusal to match any outside Offer Sheet."
          },
          {
            label: "He must sign an Exhibit 10 contract prior to July 1",
            isCorrect: false,
            feedback: "Incorrect. Exhibit 10 contracts are non-guaranteed training camp deals with G League bonuses, completely unrelated to RFA Qualifying Offers."
          },
          {
            label: "He becomes an RFA only if his team is below the Salary Cap",
            isCorrect: false,
            feedback: "Incorrect. Teams over the Salary Cap (and even over the aprons) can still tender a Qualifying Offer and retain RFA matching rights."
          }
        ],
        takeaway: "To make an eligible player an RFA, his team must extend a Qualifying Offer by June 29."
      },
      {
        id: "q1_3_3",
        type: "concept",
        ref: "CBA 101 • p. 90–92 (Player/Team Options)",
        prompt: "Which of the following is TRUE about a Player Option or Team Option year in a standard NBA contract?",
        options: [
          {
            label: "An option year can cut the player's salary by up to 50% compared to the final guaranteed year",
            isCorrect: false,
            feedback: "Incorrect. CBA option rules mandate that the salary, likely bonuses, and unlikely bonuses in an Option Year must be at least 100% of the final year of the stated term (no pay cuts!)."
          },
          {
            label: "A veteran contract can include up to three consecutive Team Options",
            isCorrect: false,
            feedback: "Incorrect. Outside of 1st-Round Rookie Scale contracts (which have 2+2 team options), a Player or Team Option can only extend the contract by ONE year and is exercisable only once."
          },
          {
            label: "It extends the contract by at most 1 year, pays at least 100% of the prior year's salary, and must generally be decided by June 29 at 5:00 PM ET",
            isCorrect: true,
            feedback: "Correct! Veteran options cover 1 year, cannot decrease salary below 100% of the prior year, and have a June 29 (5 PM ET) deadline—except if declining makes a player an RFA, in which case the deadline moves up to prior to June 25."
          },
          {
            label: "A Team Option can be added onto an existing contract mid-season by mutual consent",
            isCorrect: false,
            feedback: "Incorrect. Options (and ETOs) must be part of the contract when signed—you can't tack an ETO onto an existing veteran deal mid-stream."
          }
        ],
        takeaway: "Veteran Options: max 1 option year, >=100% of prior year's salary, decided by June 29 (or before June 25 if RFA)."
      },
      {
        id: "q1_3_4",
        type: "scenario",
        ref: "CBA 101 • p. 47–49, 249 (First-Round Rookie Scale Options)",
        scenario: "Your team drafted a wing #12 overall in 2022. He is entering his 3rd NBA season (2024-25). You need to decide whether to pick up his 4th-year Team Option for 2025-26.",
        prompt: "By what deadline must you exercise his 4th-year Rookie Scale Team Option, and what happens if you decline it?",
        options: [
          {
            label: "Deadline: June 29; if declined, he becomes a Restricted Free Agent",
            isCorrect: false,
            feedback: "Incorrect on both counts! Rookie Scale Team Options are exercised during the season (not June 29), and declining a 1st-round rookie option makes the player an *Unrestricted* Free Agent—not Restricted."
          },
          {
            label: "Deadline: October 31; if declined, he becomes an Unrestricted Free Agent after Year 3 (and your team faces a cap limit on what it can re-sign him for)",
            isCorrect: true,
            feedback: "Correct! Rookie Scale 3rd- and 4th-year Team Options must be exercised by October 31. Declining the option voids RFA eligibility (he becomes a UFA after Year 3) and caps the declining team's re-signing offer at the declined option salary!"
          },
          {
            label: "Deadline: December 15; if declined, he automatically converts to a Two-Way contract",
            isCorrect: false,
            feedback: "Incorrect. December 15 is a trade-restriction date for free agents, and declining a Rookie Scale option never converts a player to a Two-Way deal."
          },
          {
            label: "Deadline: October 31; if declined, he enters the NBA Draft again",
            isCorrect: false,
            feedback: "Incorrect. Once a player signs an NBA Rookie Scale contract, he never re-enters the NBA Draft—he becomes an Unrestricted Free Agent."
          }
        ],
        takeaway: "1st-round Rookie Scale 3rd/4th year Team Options are due Oct 31; declining makes the player a UFA."
      }
    ]
  },

  // =========================================================================
  // TIER 2: FRONT OFFICE ASSOCIATE
  // =========================================================================
  {
    id: "m2_1",
    tierId: 2,
    code: "Module 2.1",
    title: "Bird Rights & Cap Holds",
    summary: "Master how teams keep their own free agents over the cap via Bird/Early Bird/Non-Bird rights, and why Cap Holds prevent 'double-dipping' cap space.",
    briefing: [
      {
        title: "The Three Free-Agent Rights Tiers",
        body: "<ul><li><strong>Full Bird (3 yrs):</strong> Up to the player's Max (25/30/35%), up to <strong>5 years</strong>, <strong>8%</strong> annual raises. Transfers in trades!</li><li><strong>Early Bird (2 yrs):</strong> Greater of <strong>175%</strong> of prior salary or <strong>105%</strong> of prior Average Player Salary; <strong>2–4 years</strong> (min 2 yrs excl. options), <strong>8%</strong> raises.</li><li><strong>Non-Bird (1 yr):</strong> Greater of <strong>120%</strong> of prior salary or 120% of min; 1–4 yrs, <strong>5%</strong> raises.</li></ul>"
      },
      {
        title: "Why Cap Holds Exist",
        body: "Without Cap Holds, a team could spend all its Cap Space on outside free agents first, then use Bird Rights to re-sign its own stars way over the cap. To stop this loophole, unsigned free agents stay on your cap sheet at a <strong>Free Agent Cap Hold</strong> until they sign or you <strong>renounce</strong> them."
      },
      {
        title: "Cap Hold Multipliers",
        body: "<ul><li><strong>Bird (at/above avg salary):</strong> 150% of prior salary</li><li><strong>Bird (below avg salary):</strong> 190% of prior salary</li><li><strong>Bird after 4th-yr Rookie Scale:</strong> 250% (at/above avg) or 300% (below avg)</li><li><strong>Early Bird:</strong> 130% | <strong>Non-Bird:</strong> 120% | <strong>1st-Rd Pick:</strong> 120% of scale</li><li><strong>Incomplete Roster Hold:</strong> If <12 players on cap sheet, add <code>(12 - count) × 0-YOS Min</code>.</li></ul>"
      }
    ],
    questions: [
      {
        id: "q2_1_1",
        type: "concept",
        ref: "CBA 101 • p. 38–43 (Bird, Early Bird, Non-Bird)",
        prompt: "Your team is over the Salary Cap and wants to re-sign a rotation forward who has played for you for the past 2 consecutive seasons (making $2.0M last year). Which exception applies and what are its limits?",
        options: [
          {
            label: "Full Bird Exception: up to 5 years and his full Max Salary",
            isCorrect: false,
            feedback: "Incorrect. Full Bird Rights require 3 consecutive seasons under contract without leaving as a free agent (or changing teams via waiver claim). Two seasons only qualifies for Early Bird Rights."
          },
          {
            label: "Early Bird Exception: 2 to 4 years (8% raises), starting up to the greater of 175% of his prior salary or 105% of the prior year's Average Player Salary",
            isCorrect: true,
            feedback: "Correct! After 2 seasons (like Austin Reaves with the Lakers), a team holds Early Bird Rights: contract must be at least 2 guaranteed seasons (no option counted toward the 2-year minimum), max 4 years, 8% raises, starting up to 175% of prior salary or 105% of the Average Player Salary (~$12M)."
          },
          {
            label: "Non-Bird Exception: 1 to 4 years starting at 120% of his prior salary ($2.4M)",
            isCorrect: false,
            feedback: "Incorrect. Non-Bird (120% of prior salary, 5% raises) is for players with only 1 season on the team. After 2 seasons, you unlock the much stronger Early Bird Exception."
          },
          {
            label: "He must sign a 1-year Veteran Minimum because you are over the cap",
            isCorrect: false,
            feedback: "Incorrect. Because you are over the cap, you can still use Early Bird Rights to pay him far above the minimum—just like the Lakers did for Austin Reaves."
          }
        ],
        takeaway: "2 years = Early Bird (min 2 yrs, max 4 yrs, 8% raises, up to 175% prior or 105% Avg Player Salary)."
      },
      {
        id: "q2_1_2",
        type: "concept",
        ref: "CBA 101 • p. 68–72 (Free Agent & Incomplete Roster Holds)",
        prompt: "Your team has only 9 players (including cap holds and unsigned 1st-round picks) counted in Team Salary on July 1. What additional charge automatically appears on your cap sheet?",
        options: [
          {
            label: "No charge—teams only need 9 players in July",
            isCorrect: false,
            feedback: "Incorrect. From July 1 until the day before the Regular Season, the CBA adds an 'Incomplete Roster Hold' whenever a team has fewer than 12 players counted in Team Salary."
          },
          {
            label: "An Incomplete Roster Hold equal to 3 × the 0-Year-of-Service Minimum Salary (bringing the count to 12)",
            isCorrect: true,
            feedback: "Correct! Whenever you have fewer than 12 players counted in Team Salary during the offseason, the CBA adds (12 - players) × the Rookie (0-YOS) Minimum Salary so you can't pretend you have extra cap space for an empty roster."
          },
          {
            label: "A penalty equal to 3 × the 10-Year Veteran Minimum Salary",
            isCorrect: false,
            feedback: "Incorrect. Incomplete Roster Holds are priced at the 0-Year-of-Service (rookie) minimum, not the 10-year veteran minimum."
          },
          {
            label: "Your team is immediately hard-capped at the First Apron",
            isCorrect: false,
            feedback: "Incorrect. Having fewer than 12 players in July is completely normal and never triggers a hard cap—it just places minimum-salary placeholders on your cap sheet."
          }
        ],
        takeaway: "Offseason cap sheets always reserve space for at least 12 spots via Incomplete Roster Holds (0-YOS min per missing spot)."
      },
      {
        id: "q2_1_3",
        type: "concept",
        ref: "CBA 101 • p. 68–71 (Cap Hold Multipliers)",
        prompt: "A starter finishes his 4-year Rookie Scale contract earning $5.9M (below the league's Estimated Average Player Salary). What is his Free Agent Cap Hold before he re-signs or is renounced?",
        options: [
          {
            label: "120% of his prior salary ($7.08M)",
            isCorrect: false,
            feedback: "Incorrect. 120% is the Non-Bird cap hold multiplier. A 4th-year Rookie Scale player has Full Bird Rights and a much steeper cap hold."
          },
          {
            label: "190% of his prior salary ($11.21M)",
            isCorrect: false,
            feedback: "Incorrect. 190% is the standard Bird cap hold for veterans below the average salary—for players finishing Year 4 of a Rookie Scale contract, the multiplier jumps higher."
          },
          {
            label: "300% of his prior salary ($17.7M), capped at his Maximum Salary",
            isCorrect: true,
            feedback: "Correct! Bobby Marks cites Cam Johnson's $5.9M prior salary turning into a ~300% hold ($17.6M). Players coming off Year 4 of a Rookie Scale deal carry a 250% hold if at/above average salary, or 300% if below average salary (never exceeding their Max)."
          },
          {
            label: "$0—rookie contracts don't have cap holds",
            isCorrect: false,
            feedback: "Incorrect. Unsigned 1st-round picks carry a 120% Rookie Scale hold, and players finishing a Rookie Scale deal carry massive 250%/300% Bird holds (or their Qualifying Offer if higher)."
          }
        ],
        takeaway: "4th-year Rookie Scale Bird holds are 250% (at/above avg salary) or 300% (below avg salary), capped at the player's Max."
      },
      {
        id: "q2_1_4",
        type: "scenario",
        ref: "CBA 101 • p. 14, 85–86 (Renouncing Cap Holds)",
        scenario: "Entering free agency, your team has $105M in committed salaries plus a $30M Bird Cap Hold for your veteran All-Star (who wants to test the market). The Salary Cap is $141M, so right now you only have $6M of Cap Space ($141M - $135M). You want to sign an outside star for $35M using Cap Space.",
        prompt: "What must you do to unlock $36M in Cap Space, and what is the permanent consequence of doing so?",
        options: [
          {
            label: "Renounce the veteran All-Star's rights—unlocking $36M in Cap Space, but losing his Bird Rights so you can only re-sign him later with remaining Cap Space or a Minimum",
            isCorrect: true,
            feedback: "Correct! Renouncing a UFA removes his $30M cap hold immediately, opening $36M in Cap Room ($141M - $105M). However, you permanently forfeit his Bird Rights—meaning you cannot exceed the cap to re-sign him afterward (unless you only renounced him for an Offer Sheet that gets matched, in which case you have 2 business days to un-renounce under specific cap rules)."
          },
          {
            label: "Keep his $30M cap hold, spend $35M in cap space anyway, and then re-sign him with Bird Rights",
            isCorrect: false,
            feedback: "Incorrect. That's the exact 'double-dipping' cap holds exist to stop! Because his $30M cap hold counts against the $141M cap, you only have $6M in usable space until you renounce him."
          },
          {
            label: "Renounce him, sign the outside star, and then automatically regain your veteran's Bird Rights on July 10",
            isCorrect: false,
            feedback: "Incorrect. Once renounced, Bird/Early Bird/Non-Bird rights are gone unless you renounced strictly to create room for an Offer Sheet that the other team matched (and even then you can't exceed your prior over-cap position)."
          },
          {
            label: "Convert his $30M cap hold into a Bi-Annual Exception temporarily",
            isCorrect: false,
            feedback: "Incorrect. Cap holds cannot be converted into Mid-Level or Bi-Annual Exceptions."
          }
        ],
        takeaway: "Renouncing removes a Free Agent's Cap Hold to open Cap Space, at the cost of losing their Bird Rights."
      }
    ]
  },
  {
    id: "m2_2",
    tierId: 2,
    code: "Module 2.2",
    title: "The Exceptions Toolkit",
    summary: "Compare the three Mid-Level Exceptions (Non-Tax, Tax, Room), the Bi-Annual Exception, and the new Second-Round Pick Exception.",
    briefing: [
      {
        title: "Which Mid-Level Exception Do You Get? (2024-25 Proj.)",
        body: "<ul><li><strong>Room MLE ($8.006M):</strong> For teams <em>under the cap</em> once they spend their cap room. Max <strong>3 years</strong>, 5% raises.</li><li><strong>Non-Taxpayer MLE ($12.859M):</strong> For teams <em>over the cap, below the 1st Apron</em>. Max <strong>4 years</strong>, 5% raises. Using >$5.183M or >2 yrs hard-caps you at the <strong>1st Apron</strong>!</li><li><strong>Taxpayer MLE ($5.183M):</strong> For teams <em>between the 1st and 2nd Apron</em>. Max <strong>2 years</strong>, 5% raises. Using it hard-caps you at the <strong>2nd Apron</strong>!</li></ul>"
      },
      {
        title: "Bi-Annual Exception (BAE)",
        body: "Available only to teams <strong>below the 1st Apron</strong> (and not under the cap). Projected at <strong>$4.681M</strong> in 2024-25, max <strong>2 years</strong>, 5% raises. Cannot be used in <strong>back-to-back seasons</strong>, and triggers the <strong>1st Apron hard cap</strong>."
      },
      {
        title: "Second-Round Pick Exception (New in 2023 CBA)",
        body: "Previously, signing a 2nd-round pick for 3+ years ate into Cap Space or the MLE. Now teams get a dedicated exception for <strong>3-year</strong> (Team Option Yr 3, Yr 1 up to 1-YOS min) or <strong>4-year</strong> (Team Option Yr 4, Yrs 1–2 up to 2-YOS min) deals!"
      }
    ],
    questions: [
      {
        id: "q2_2_1",
        type: "concept",
        ref: "CBA 101 • p. 38–39, 44–47 (Mid-Level Exceptions)",
        prompt: "Which Mid-Level Exception is available to a team that used Cap Space below the Salary Cap during the offseason, and what is its maximum contract length under the 2023 CBA?",
        options: [
          {
            label: "Non-Taxpayer MLE ($12.86M); up to 4 years",
            isCorrect: false,
            feedback: "Incorrect. A team that operates under the Salary Cap forfeits access to the Non-Taxpayer MLE and Bi-Annual Exception—it gets the Room MLE instead."
          },
          {
            label: "Room MLE (projected $8.01M in 2024-25); increased from 2 to 3 years",
            isCorrect: true,
            feedback: "Correct! Teams that drop below the Salary Cap lose the Non-Tax MLE and BAE, gaining the Room MLE instead. The 2023 CBA boosted it by 30% (5.678% of the cap, ~$8.0M in 2024-25) and expanded its max term from 2 to 3 years (5% raises)."
          },
          {
            label: "Taxpayer MLE ($5.18M); up to 2 years",
            isCorrect: false,
            feedback: "Incorrect. The Taxpayer MLE is for teams over the First Apron (and below the Second Apron)—not teams that operated with Cap Space."
          },
          {
            label: "Room MLE ($8.01M); up to 5 years",
            isCorrect: false,
            feedback: "Incorrect. Only Full Bird Rights and Rookie Scale Extensions go up to 5 years; the Room MLE maxes out at 3 seasons."
          }
        ],
        takeaway: "Cap-space teams get the Room MLE (~$8.0M in 2024-25, up to 3 years), and starting 2024 can also use MLEs/BAE in trades."
      },
      {
        id: "q2_2_2",
        type: "concept",
        ref: "CBA 101 • p. 45 (Bi-Annual Exception)",
        prompt: "In 2023, the Lakers used their Bi-Annual Exception (BAE) to sign Taurean Prince. Which statement is TRUE about the Lakers' use of the BAE?",
        options: [
          {
            label: "They can use the BAE again in 2024 as long as they stay below the Second Apron",
            isCorrect: false,
            feedback: "Incorrect for two reasons! 'Bi-Annual' means every other year (cannot be used in consecutive seasons), AND the BAE is only available below the *First* Apron."
          },
          {
            label: "They cannot use the BAE in 2024 (consecutive seasons), and using it hard-capped them at the First Apron",
            isCorrect: true,
            feedback: "Correct! The Bi-Annual Exception (~$4.68M in 2024-25, max 2 years, 5% raises) cannot be used in back-to-back seasons and automatically triggers a First Apron hard cap for that season."
          },
          {
            label: "The BAE allows contracts up to 4 years with 8% annual raises",
            isCorrect: false,
            feedback: "Incorrect. The BAE maxes out at 2 seasons with 5% annual raises (only Bird/Early Bird contracts get 8% raises)."
          },
          {
            label: "The BAE can be combined with the Non-Tax MLE to sign a single $17.5M player",
            isCorrect: false,
            feedback: "Incorrect. Exceptions cannot be aggregated together to sign a single free agent (or acquire a single player in a trade)."
          }
        ],
        takeaway: "Bi-Annual Exception: max 2 yrs, 5% raises, triggers 1st Apron hard cap, and cannot be used in consecutive years."
      },
      {
        id: "q2_2_3",
        type: "concept",
        ref: "CBA 101 • p. 50–51 (Second-Round Pick Exception)",
        prompt: "How did the 2023 CBA's new Second-Round Pick Exception fix the 'Jalen Brunson / Talen Horton-Tucker problem' for teams over the cap?",
        options: [
          {
            label: "It made all second-round picks sign 5-year fully guaranteed Rookie Scale deals",
            isCorrect: false,
            feedback: "Incorrect. Only first-round picks follow the 4-year Rookie Scale; second-rounders don't have a 5-year scale."
          },
          {
            label: "It lets teams sign 2nd-rounders to 3- or 4-year deals (with a final-year Team Option) without using Cap Space or the MLE",
            isCorrect: true,
            feedback: "Correct! Teams can now sign 2nd-rounders to a 3-year deal (Yr 3 Team Option, Yr 1 up to 1-YOS min) or 4-year deal (Yr 4 Team Option, Yrs 1–2 up to 2-YOS min) without burning their MLE—and declining that final-year Team Option makes the player a Restricted Free Agent (avoiding losing a Brunson as a UFA)!"
          },
          {
            label: "It exempts second-round picks from counting against the Luxury Tax forever",
            isCorrect: false,
            feedback: "Incorrect. Salaries signed under the Second-Round Pick Exception before July 31 are excluded from Team Salary only until July 31 (and still count for Apron compliance)—they do count toward the cap and tax during the season."
          },
          {
            label: "It gives second-round picks automatic No-Trade Clauses for 4 years",
            isCorrect: false,
            feedback: "Incorrect. Only players with 8+ YOS in the NBA and 4+ YOS with their team can receive a No-Trade Clause."
          }
        ],
        takeaway: "Second-Round Exception: 3-yr or 4-yr deals with a final-year Team Option without touching Cap Space or MLE."
      },
      {
        id: "q2_2_4",
        type: "scenario",
        ref: "CBA 101 • p. 25, 38, 44–46 (Selecting an Exception & Hard Caps)",
        scenario: "In 2024-25, the First Apron is $178.655M and the Second Apron is $189.468M. Your contender has $174.5M in Apron Team Salary ($4.155M below the First Apron) and wants to sign an impact veteran free agent.",
        prompt: "If you use $6.0M of your Non-Taxpayer MLE to sign him, what happens—and what is your alternative if you also want to re-sign another player later to push payroll to $185M?",
        options: [
          {
            label: "You can sign him for $6.0M with the Non-Tax MLE and still reach $185M later with Bird Rights",
            isCorrect: false,
            feedback: "Incorrect! Using more than the Taxpayer MLE amount ($5.183M) of your Non-Tax MLE immediately hard-caps your team at the First Apron ($178.655M)—you would be legally barred from ever crossing $178.655M all year."
          },
          {
            label: "You can't use $6.0M of the Non-Tax MLE without hitting the $178.655M First Apron hard cap ($4.155M space left); instead, use the $5.183M Taxpayer MLE (2 yrs max), which sets your hard cap at the $189.468M Second Apron",
            isCorrect: true,
            feedback: "Correct! Since you only have $4.155M of room below the First Apron, spending $6.0M of the Non-Tax MLE is impossible without shedding salary first (it hard-caps you at $178.655M). By using the Taxpayer MLE (up to $5.183M, max 2 years)—just like Denver did for Reggie Jackson—you trigger only the Second Apron hard cap ($189.468M), leaving room up to $185M!"
          },
          {
            label: "Use the Room MLE ($8.006M), which carries no hard cap at all",
            isCorrect: false,
            feedback: "Incorrect. You are $33.5M ABOVE the $141M Salary Cap—teams over the cap do not have access to the Room MLE."
          },
          {
            label: "Use the Bi-Annual Exception ($4.681M) to avoid any Apron hard cap",
            isCorrect: false,
            feedback: "Incorrect. Using the Bi-Annual Exception ALSO hard-caps you at the First Apron ($178.655M)—so you still couldn't cross $178.655M later!"
          }
        ],
        takeaway: "Non-Tax MLE (>Tax MLE or >2 yrs) & BAE hard-cap you at the 1st Apron; Tax MLE hard-caps you at the 2nd Apron."
      }
    ]
  },
  {
    id: "m2_3",
    tierId: 2,
    code: "Module 2.3",
    title: "Luxury Tax, Stretching & Set-Off",
    summary: "Calculate Luxury Tax & Repeater penalties, Tax Variance credits, the Waive & Stretch formula, and the Right of Set-Off after a waiver.",
    briefing: [
      {
        title: "Luxury Tax & Repeater Tax",
        body: "The <strong>Luxury Tax</strong> is 121.5% of the Cap (<strong>$171.345M</strong> in 2024-25). Penalties are progressive by ~$5M brackets and paid 50% to non-tax teams / 50% to revenue sharing. Being in the tax in <strong>4 consecutive seasons or 4 of 5 seasons</strong> triggers the harsher <strong>Repeater Tax</strong> (which spikes sharply in 2025-26+!)."
      },
      {
        title: "Tax Variance Adjustments",
        body: "Team salary for Luxury Tax is measured at the start of the last Regular Season game, adjusted for: (1) <strong>50% credit</strong> for money lost to an <em>NBA</em> suspension, (2) <strong>2-YOS minimum</strong> applied for 0/1-YOS standard contracts, (3) <strong>Unlikely bonuses earned</strong> added / <strong>Likely bonuses missed</strong> credited."
      },
      {
        title: "Waive & Stretch Provision",
        body: "Waiving a guaranteed contract between <strong>July 1 and August 31</strong> lets a team stretch the cap hit over <code>(Years left × 2) + 1</code> seasons (e.g., 1 yr -> 3 yrs; 2 yrs -> 5 yrs). After Sept 1, the current year stays full and remaining years stretch. (New 2023 CBA: teams can also wait until a later Aug 31 to stretch remaining years!)"
      },
      {
        title: "Right of Set-Off",
        body: "When a waived player with guaranteed money signs with a new pro team, his old team gets a salary/cap reduction equal to <code>50% × (New Salary − 1-YOS Minimum)</code> (unless waived via buyout agreement eliminating set-off)."
      }
    ],
    questions: [
      {
        id: "q2_3_1",
        type: "concept",
        ref: "CBA 101 • p. 21–24 (Luxury Tax & Repeater Tax)",
        prompt: "When does a team become a 'Repeater Tax' payer—facing significantly higher tax rates—and where do Luxury Tax penalties go?",
        options: [
          {
            label: "2 consecutive years in the tax; 100% goes directly to the NBPA player pension fund",
            isCorrect: false,
            feedback: "Incorrect. Two seasons is not enough to trigger the Repeater Tax, and luxury tax money is not paid into the pension fund."
          },
          {
            label: "4 consecutive seasons (or 4 out of 5 seasons) in the tax; 50% goes to non-taxpaying teams and 50% goes to league revenue sharing",
            isCorrect: true,
            feedback: "Correct! Being a taxpayer in 4 of 5 seasons (including 4 straight, like the Clippers) triggers the Repeater Tax. Half of all tax penalties collected go to teams below the tax line (unless they missed the 90% floor!), and half go to revenue sharing."
          },
          {
            label: "3 out of 6 seasons in the tax; 100% is split evenly among all 30 teams",
            isCorrect: false,
            feedback: "Incorrect. Taxpaying teams do not receive a share of the luxury tax pool—half goes strictly to non-taxpaying teams and half to revenue sharing."
          },
          {
            label: "Any single season above the Second Apron; 100% goes to draft-lottery teams",
            isCorrect: false,
            feedback: "Incorrect. Exceeding the Second Apron triggers roster/trade/draft-pick penalties, whereas Repeater Tax is strictly based on paying the luxury tax in 4 out of 5 seasons."
          }
        ],
        takeaway: "Repeater Tax = in the Luxury Tax 4 of 5 seasons; tax payments split 50% to non-tax teams, 50% to revenue sharing."
      },
      {
        id: "q2_3_2",
        type: "concept",
        ref: "CBA 101 • p. 19–21 (Tax Variance)",
        prompt: "During the season, an NBA-imposed 5-game suspension costs a star player $769,704 in salary, and another player fails to earn a $1,222,826 'Likely Bonus'. How do these affect the team's Luxury Tax bill?",
        options: [
          {
            label: "Neither affects the luxury tax bill; only base contract numbers at Opening Night matter",
            isCorrect: false,
            feedback: "Incorrect. 'Tax Team Salary' is reconciled at the end of the regular season using Tax Variance adjustments specifically for NBA suspensions and bonus outcomes."
          },
          {
            label: "The team receives a 50% tax variance credit ($384,852) for the NBA suspension AND a full credit ($1,222,826) for the unearned Likely Bonus",
            isCorrect: true,
            feedback: "Correct! Bobby Marks uses these exact Draymond Green ($384,852 credit) and Cameron Johnson ($1,222,826 credit) examples! NBA suspensions (not team suspensions) yield a 50% tax variance credit, missed Likely Bonuses are subtracted, and earned Unlikely Bonuses are added."
          },
          {
            label: "The team gets a 100% credit for the suspension, but must still pay tax on the unearned Likely Bonus",
            isCorrect: false,
            feedback: "Incorrect. NBA suspensions give a 50% tax variance credit (not 100%), while unearned Likely Bonuses ARE fully credited back at season's end."
          },
          {
            label: "The team is penalized an extra 50% on top of the player's salary for the suspension",
            isCorrect: false,
            feedback: "Incorrect. Teams actually receive tax relief (a 50% credit) when the NBA suspends one of their players."
          }
        ],
        takeaway: "Tax Variance: -50% of NBA suspension salary loss, -unearned Likely Bonuses, +earned Unlikely Bonuses."
      },
      {
        id: "q2_3_3",
        type: "concept",
        ref: "CBA 101 • p. 17–18 (Stretch Provision)",
        prompt: "On August 15, a team waives a player who has 2 years and $25M fully guaranteed left on his contract ($12.5M per year) and elects to use the Stretch Provision. How is his cap hit spread?",
        options: [
          {
            label: "Over 2 years at $12.5M per year",
            isCorrect: false,
            feedback: "Incorrect. Keeping $12.5M over 2 years is just a standard waiver without stretching."
          },
          {
            label: "Over 4 years at $6.25M per year",
            isCorrect: false,
            feedback: "Incorrect. You forgot the '+ 1' in the stretch formula! It's twice the remaining seasons PLUS one."
          },
          {
            label: "Over 5 years at $5.0M per year — using the (2 × Years Left) + 1 formula",
            isCorrect: true,
            feedback: "Correct! Between July 1 and August 31, the entire remaining guaranteed salary is stretched over (2 × 2) + 1 = 5 salary cap years ($25M ÷ 5 = $5.0M per year). Note: under the 2023 CBA, a team could alternatively pay Year 1 in full ($12.5M) and wait until next Aug 31 to stretch the final $12.5M over 3 years!"
          },
          {
            label: "Over 7 years at $3.57M per year",
            isCorrect: false,
            feedback: "Incorrect. 7 years is for a contract with 3 seasons remaining: (3 × 2) + 1 = 7."
          }
        ],
        takeaway: "Stretch formula (July 1–Aug 31): Remaining guaranteed money ÷ [(Years Left × 2) + 1]."
      },
      {
        id: "q2_3_4",
        type: "scenario",
        ref: "CBA 101 • p. 131–132 (Right of Set-Off)",
        scenario: "You waive a veteran who still has $16,000,000 guaranteed remaining on his contract (no buyout agreement waiving set-off). After clearing waivers, he signs a 1-year, $9,801,769 deal with a rival team. Assume the 1-YOS Minimum Salary is $1,801,769.",
        prompt: "Under the CBA's Right of Set-Off, how much relief does your team receive against what you owe him (and your Salary Cap)?",
        options: [
          {
            label: "$9,801,769 — his new salary offsets dollar-for-dollar",
            isCorrect: false,
            feedback: "Incorrect. Set-off is never dollar-for-dollar from zero—the CBA protects a 1-YOS minimum threshold and only splits the excess 50/50."
          },
          {
            label: "$4,000,000 — equal to 50% of ($9,801,769 minus the $1,801,769 1-YOS minimum)",
            isCorrect: true,
            feedback: "Correct! Right of Set-Off = 50% × (New Salary − lesser of player's min or 1-YOS min). Here: ($9,801,769 − $1,801,769) = $8,000,000 × 50% = $4,000,000 saved (applied to Team Salary at season's end, unless requested earlier once earned)."
          },
          {
            label: "$4,900,884.50 — simply 50% of his entire new contract",
            isCorrect: false,
            feedback: "Incorrect. Before taking 50%, you must first subtract the 1-YOS minimum salary ($1,801,769) from the player's new earnings."
          },
          {
            label: "$0 — once you waive a guaranteed contract, you can never get cap relief if he signs elsewhere",
            isCorrect: false,
            feedback: "Incorrect. Unless the player and team explicitly eliminate set-off as part of a negotiated buyout (like Blake Griffin with Detroit), the Right of Set-Off automatically applies!"
          }
        ],
        takeaway: "Right of Set-Off = 50% × (New Salary − 1-YOS Minimum), reducing cash owed and Team Salary."
      }
    ]
  },

  // =========================================================================
  // TIER 3: ASSISTANT GM
  // =========================================================================
  {
    id: "m3_1",
    tierId: 3,
    code: "Module 3.1",
    title: "Navigating the First & Second Aprons",
    summary: "Understand the 2023 CBA's signature teeth: First Apron buyout/TPE/S&T bans, Second Apron aggregation/cash/Tax-MLE bans, and the 7-year Frozen Pick penalty.",
    briefing: [
      {
        title: "First Apron Rules ($178.655M proj. 2024-25)",
        body: "Teams over the First Apron CANNOT: <ul><li>Acquire a player via <strong>Sign-and-Trade</strong></li><li>Use the <strong>Non-Tax MLE</strong> or <strong>Bi-Annual Exception</strong></li><li>Sign a regular-season <strong>buyout player</strong> whose pre-waiver salary exceeded the full Non-Tax MLE (~$12.9M)</li><li>Take back <strong>>100%</strong> of outgoing salary in a trade (no $250K cushion)</li><li>Use <strong>pre-existing TPEs</strong> from a prior year (frozen!)</li></ul>"
      },
      {
        title: "Second Apron Rules ($189.468M proj. 2024-25)",
        body: "Everything in the First Apron PLUS teams over the Second Apron CANNOT: <ul><li>Use the <strong>Taxpayer MLE</strong> (only Minimums & own FAs)</li><li><strong>Aggregate</strong> outgoing player salaries in a trade</li><li>Send <strong>cash</strong> out in a trade (e.g., buying 2nd-round picks)</li><li>Generate a TPE from an outgoing <strong>Sign-and-Trade</strong></li></ul>"
      },
      {
        title: "The Second Apron Draft Pick Penalty",
        body: "Starting 2024-25, finishing above the Second Apron <strong>freezes</strong> your 1st-round pick <strong>7 drafts later</strong> (e.g., 2024-25 freezes your <strong>2032 1st</strong>). Exceed it in <strong>2 of the next 4 years</strong>, and that frozen pick drops to the <strong>very end of the 1st round</strong> (#30)! To unfreeze it, stay at or below the 2nd Apron in <strong>3 of the next 4 years</strong>."
      }
    ],
    questions: [
      {
        id: "q3_1_1",
        type: "concept",
        ref: "CBA 101 • p. 26–28, 32–33 (First Apron Rules)",
        prompt: "Which transaction is STILL PERMITTED for a team above the First Apron (but below the Second Apron)?",
        options: [
          {
            label: "Acquiring a free agent via Sign-and-Trade",
            isCorrect: false,
            feedback: "Incorrect. Acquiring a player via Sign-and-Trade hard-caps a team at the First Apron—teams over the First Apron cannot receive a S&T player."
          },
          {
            label: "Using a $5.18M Taxpayer MLE to sign a free agent for up to 2 years (without crossing the Second Apron)",
            isCorrect: true,
            feedback: "Correct! Teams between the 1st and 2nd Aprons still have access to the Taxpayer MLE (up to 2 seasons, hard-capping them at the 2nd Apron)—and can also use a brand-new TPE generated in the current year at up to 100% outgoing salary."
          },
          {
            label: "Taking back 125% of outgoing salary in a trade",
            isCorrect: false,
            feedback: "Incorrect. Starting after the 2023-24 regular season, First Apron teams are restricted to 100% outgoing salary (no extra buffer)."
          },
          {
            label: "Using a $6.5M Traded Player Exception created at last year's trade deadline",
            isCorrect: false,
            feedback: "Incorrect. Pre-existing TPEs generated in a prior year are frozen and unavailable for teams over the First or Second Apron."
          }
        ],
        takeaway: "Between 1st & 2nd Apron: no S&T, no prior-year TPEs, max 100% trade matching, no big buyouts—but you DO keep the Taxpayer MLE."
      },
      {
        id: "q3_1_2",
        type: "concept",
        ref: "CBA 101 • p. 28–29, 32 (Second Apron Rules)",
        prompt: "If a team's salary exceeds the Second Apron ($189.47M proj.), which roster-building tools remain available to add outside players?",
        options: [
          {
            label: "Taxpayer MLE, Aggregated Trades, and Veteran Minimums",
            isCorrect: false,
            feedback: "Incorrect. Second Apron teams lose BOTH the Taxpayer MLE and the ability to aggregate multiple outgoing contracts in a trade!"
          },
          {
            label: "Veteran Minimum contracts and 1-for-1 (non-aggregated) trades taking back <=100% of outgoing salary (with no cash sent out)",
            isCorrect: true,
            feedback: "Correct! Over the Second Apron, you lose the Taxpayer MLE, salary aggregation, sending cash, and S&T TPE creation. Your only free-agent tool outside your own Bird/RFA guys is the Veteran Minimum (and non-aggregated trades taking back <=100% salary)."
          },
          {
            label: "Bi-Annual Exception and cash-for-picks trades",
            isCorrect: false,
            feedback: "Incorrect. The Bi-Annual Exception vanishes above the 1st Apron, and sending cash out in a trade is banned above the 2nd Apron."
          },
          {
            label: "Room MLE and Sign-and-Trade acquisitions",
            isCorrect: false,
            feedback: "Incorrect. Room MLE is only for teams *below* the Salary Cap, and Sign-and-Trade acquisitions are banned above the 1st Apron."
          }
        ],
        takeaway: "Second Apron teams lose Tax MLE, salary aggregation, cash in trades, and S&T TPEs—leaving mostly Vet Mins & <=100% single-contract trades."
      },
      {
        id: "q3_1_3",
        type: "concept",
        ref: "CBA 101 • p. 30 (Draft Pick Penalty)",
        prompt: "Suppose Phoenix finishes the 2024-25 season above the Second Apron, freezing their 2032 1st-round pick. What happens if they also exceed the Second Apron in 2025-26 and 2026-27?",
        options: [
          {
            label: "The 2032 1st-round pick is permanently forfeited to the NBA",
            isCorrect: false,
            feedback: "Incorrect. The NBA does not strip/forfeit the pick entirely—it degrades the pick's draft slot."
          },
          {
            label: "The 2032 1st-round pick stays frozen (untradable) AND drops to the very end of the 1st round (e.g., #30) regardless of their record",
            isCorrect: true,
            feedback: "Correct! Exceeding the 2nd Apron in 2 of the 4 seasons following the initial freeze moves that Frozen Pick to the end of the 1st round (even if the team finishes in the lottery!) and keeps it untradable. Staying below the 2nd Apron in 3 of the 4 years unfreezes it."
          },
          {
            label: "The 2032 1st-round pick becomes a second-round pick instead",
            isCorrect: false,
            feedback: "Incorrect. It remains a 1st-round pick—just pushed to the end of the 1st round (#30, or inverse order if multiple teams trigger it)."
          },
          {
            label: "Their 2025 1st-round pick immediately drops to #30",
            isCorrect: false,
            feedback: "Incorrect. The penalty targets the Frozen Pick 7 drafts out (2032), not the immediate upcoming draft."
          }
        ],
        takeaway: "2nd Apron freezes 1st-round pick 7 years out; repeat 2 of next 4 yrs drops it to the end of the 1st round; stay under 3 of next 4 to unfreeze."
      },
      {
        id: "q3_1_4",
        type: "scenario",
        ref: "CBA 101 • p. 27–29, 31 (Apron & Offseason Scenarios)",
        scenario: "It's February 2025. Your team is $3M over the Second Apron. A former All-Star making $16.5M on a rebuilding team receives a buyout and clears waivers. Meanwhile, you also want to trade a $12M player and an $8M player together to acquire a $19M wing.",
        prompt: "Can your Second Apron team sign the bought-out $16.5M player OR execute the 2-for-1 $19M trade?",
        options: [
          {
            label: "You can sign the buyout player (using a Vet Min), but cannot make the 2-for-1 trade",
            isCorrect: false,
            feedback: "Incorrect! Even on a Veteran Minimum, both First and Second Apron teams are barred from signing a regular-season buyout player whose pre-waiver salary exceeded the full Non-Tax MLE (~$12.9M)."
          },
          {
            label: "You can make the 2-for-1 trade (since $20M outgoing > $19M incoming), but cannot sign the buyout player",
            isCorrect: false,
            feedback: "Incorrect! Even though $20M > $19M, a Second Apron team CANNOT aggregate two players' salaries ($12M + $8M) in a trade!"
          },
          {
            label: "Neither move is legal: the buyout player's $16.5M pre-waiver salary exceeds the ~$12.9M Non-Tax MLE limit, AND Second Apron teams cannot aggregate $12M + $8M in a trade",
            isCorrect: true,
            feedback: "Correct! Both moves violate the 2023 CBA aprons: (1) Apron teams cannot sign regular-season waived players whose pre-waiver salary topped the Non-Tax MLE (~$12.9M), and (2) Second Apron teams cannot aggregate multiple outgoing contracts in a trade."
          },
          {
            label: "Both moves are legal as long as you send $1M cash to sweeten the trade",
            isCorrect: false,
            feedback: "Incorrect. Sending cash in a trade is ALSO illegal for a Second Apron team!"
          }
        ],
        takeaway: "Over 2nd Apron: no regular-season buyouts > Non-Tax MLE, no aggregating contracts, and no sending cash."
      }
    ]
  },
  {
    id: "m3_2",
    tierId: 3,
    code: "Module 3.2",
    title: "Trade Machine & TPE Rules",
    summary: "Master the 2023 CBA TPE salary-matching brackets, Base Year Compensation, Poison Pill math, trade waiting periods, and Unbalanced Trades.",
    briefing: [
      {
        title: "Expanded TPE Brackets (Non-Apron Teams)",
        body: "For teams below the First Apron taking back simultaneous salary: <ul><li><strong>$0 – $7.518M</strong> (24-25): <code>200% + $250K</code></li><li><strong>$7.518M – $30.073M</strong>: <code>Outgoing + $7.5M</code></li><li><strong>$30.073M+</strong>: <code>125% + $250K</code></li></ul>Remember: First & Second Apron teams drop to <strong>100% (+ $0)</strong>!"
      },
      {
        title: "BYC & Poison Pill",
        body: "<ul><li><strong>Base Year Compensation (BYC):</strong> In a Sign-and-Trade (Bird/Early Bird >20% raise above cap), the outgoing team counts the player at the greater of prior salary or <strong>50% of new Yr 1 salary</strong>, while the incoming team takes 100%!</li><li><strong>Poison Pill:</strong> Trading a rookie-scale extension before July 1 counts outgoing as his 4th-year salary, but incoming as the <strong>average</strong> of Year 4 + all extension years!</li></ul>"
      },
      {
        title: "Trade Waiting Periods & Unbalanced Trades",
        body: "<ul><li>Draft Rookie: <strong>30 days</strong> after signing</li><li>Free Agent: Later of <strong>3 months or Dec 15</strong> (or <strong>Jan 15</strong> if Bird/Early Bird >120% raise over cap)</li><li>TPE Aggregation: Wait <strong>2 months</strong> after acquiring via TPE (exception: acquired on/before Dec 16 can aggregate at Trade Deadline)</li><li><strong>Unbalanced Trades (New):</strong> Outside Dec 15–Trade Deadline, if aggregating more contracts out than players coming in, max <strong>1 Minimum Contract</strong> allowed (unless ONLY 2 minimums).</li></ul>"
      }
    ],
    questions: [
      {
        id: "q3_2_1",
        type: "concept",
        ref: "CBA 101 • p. 115–117 (Expanded TPE Brackets)",
        prompt: "A non-apron team (below the First Apron in 2024-25) trades away a single player earning $20,000,000. What is the maximum incoming salary it can take back using the Expanded Traded Player Exception?",
        options: [
          {
            label: "$25,250,000 (125% + $250K)",
            isCorrect: false,
            feedback: "Incorrect. 125% + $250K only applies once outgoing salary exceeds ~$30.07M (or $29M in 2023-24). In the middle bracket ($7.52M–$30.07M), the flat +$7.5M rule is actually MORE generous!"
          },
          {
            label: "$27,500,000 (Outgoing salary + $7.5M)",
            isCorrect: true,
            feedback: "Correct! In the middle bracket ($7.518M to $30.073M in 2024-25), the 2023 CBA bumped the flat allowance from $5M to $7.5M (indexed to cap growth; ~$7.5M–$7.78M, Bobby Marks lists Outgoing + $7.5M). So $20M outgoing allows ~$27.5M incoming!"
          },
          {
            label: "$40,250,000 (200% + $250K)",
            isCorrect: false,
            feedback: "Incorrect. 200% + $250K applies only to the lowest bracket ($0 to $7.518M in 2024-25)."
          },
          {
            label: "$20,000,000 (100% exact match)",
            isCorrect: false,
            feedback: "Incorrect. The 100% cap only applies to First and Second Apron teams—this team is below the First Apron."
          }
        ],
        takeaway: "Non-apron TPE brackets (24-25): <=$7.52M -> 200%+$250K | $7.52M–$30.07M -> +$7.5M | $30.07M+ -> 125%+$250K."
      },
      {
        id: "q3_2_2",
        type: "concept",
        ref: "CBA 101 • p. 124 (Base Year Compensation)",
        prompt: "Team A (over the cap) signs-and-trades a Bird Rights free agent who earned $6M last year to a new contract starting at $20M in Year 1. Under Base Year Compensation (BYC), how much does the player count as OUTGOING salary for Team A vs. INCOMING salary for Team B?",
        options: [
          {
            label: "Outgoing: $20M | Incoming: $20M",
            isCorrect: false,
            feedback: "Incorrect. When an over-cap team gives a >20% raise via Bird/Early Bird in a Sign-and-Trade, Base Year Compensation shrinks the player's outgoing trade value."
          },
          {
            label: "Outgoing: $10M (50% of new salary) | Incoming: $20M (100% of new salary)",
            isCorrect: true,
            feedback: "Correct! Under BYC, Team A's outgoing salary is the greater of his prior salary ($6M) or 50% of his new Year 1 salary ($10M), while Team B absorbs the full $20M! That's why Sign-and-Trades often require a 3rd team or extra filler to bridge the BYC gap."
          },
          {
            label: "Outgoing: $20M | Incoming: $10M",
            isCorrect: false,
            feedback: "Incorrect. That's flipped—BYC penalizes the *sending* team's outgoing matching value (50%), while the acquiring team must still match 100% ($20M) on its cap."
          },
          {
            label: "Outgoing: $6M | Incoming: $6M",
            isCorrect: false,
            feedback: "Incorrect. Outgoing is the *greater* of prior salary ($6M) or 50% of new salary ($10M), and incoming is the full $20M contract."
          }
        ],
        takeaway: "BYC in S&T (>20% raise over cap): Outgoing = max(Prior Salary, 50% of New Yr 1); Incoming = 100% of New Yr 1."
      },
      {
        id: "q3_2_3",
        type: "concept",
        ref: "CBA 101 • p. 121–122 (Poison Pill Provision)",
        prompt: "A young guard earning $4M in Year 4 of his Rookie Scale contract signs a 5-year, $196M Rookie Scale Extension in October. If his team tries to trade him in January (before July 1), how does the Poison Pill rule complicate the math?",
        options: [
          {
            label: "He is completely untradeable for 12 months after any rookie extension",
            isCorrect: false,
            feedback: "Incorrect. A 1-year trade ban applies to Designated Veteran (Supermax) Extensions, NOT standard Rookie Scale Extensions—he CAN be traded, just with Poison Pill salary math."
          },
          {
            label: "His outgoing salary counts as $4M, but his incoming salary for the acquiring team counts as $33.3M (the average of Year 4 + the 5 extension years)",
            isCorrect: true,
            feedback: "Correct! Bobby Marks uses Desmond Bane ($3.8M outgoing vs. $33.5M incoming) as the textbook Poison Pill! ($4M + $196M) ÷ 6 years = $33.33M incoming—making mid-season Poison Pill trades nearly impossible unless the new team has massive cap space or sends out ~$26M+."
          },
          {
            label: "His outgoing salary jumps to $33.3M so his current team gets a massive TPE",
            isCorrect: false,
            feedback: "Incorrect. Poison Pill works *against* the trade: the sending team only gets credit for $4M outgoing, while the receiving team must absorb the $33.3M average!"
          },
          {
            label: "The extension is voided automatically if he is traded before July 1",
            isCorrect: false,
            feedback: "Incorrect. Extensions remain valid when traded; the Poison Pill simply creates an asymmetric cap-matching hurdle until July 1."
          }
        ],
        takeaway: "Poison Pill (before July 1): Outgoing = 4th-yr salary; Incoming = average of 4th-yr + all extension years."
      },
      {
        id: "q3_2_4",
        type: "scenario",
        ref: "CBA 101 • p. 119–120, 122, 125 (Trade Restrictions & Unbalanced Trades)",
        scenario: "It's January 10. Team X (over the cap) re-signed its own Early Bird player on July 7 to a deal with a 150% raise. Team X also traded for a rotation wing via a TPE on November 20, and wants to package both players plus two minimum contracts for one star player before February 6.",
        prompt: "Which statement accurately describes the trade restrictions blocking Team X on January 10?",
        options: [
          {
            label: "Only the Early Bird player is blocked (until Jan 15); the rest of the package is completely legal on January 10",
            isCorrect: false,
            feedback: "Incorrect. While the Early Bird player IS blocked until January 15 (over cap + >120% raise), the Nov 20 TPE acquisition ALSO has a 2-month aggregation waiting period (until Jan 20)!"
          },
          {
            label: "The Early Bird player can't be traded until January 15, AND the Nov 20 wing can't be aggregated until January 20 (2 months)—though the Unbalanced Trade minimum limit is waived between Dec 15 and the Trade Deadline",
            isCorrect: true,
            feedback: "Correct! Three sharp CBA rules in one scenario: (1) Bird/Early Bird re-signed over cap with >20% raise = trade-restricted until Jan 15; (2) Player acquired via TPE on Nov 20 cannot be aggregated for 2 months (Jan 20); (3) Outside Dec 15–Trade Deadline you can't aggregate 2+ minimums in an unbalanced trade, though during Dec 15–Deadline that specific minimum restriction is lifted!"
          },
          {
            label: "Free agents signed in July can always be traded starting December 15, and Unbalanced Trades are banned year-round",
            isCorrect: false,
            feedback: "Incorrect on both: Bird/Early Bird players over the cap getting >120% are pushed from Dec 15 to January 15, and the Unbalanced Trade rule (max 1 min when sending more players than receiving) explicitly pauses from Dec 15 through the Trade Deadline."
          },
          {
            label: "A player acquired via TPE can never be aggregated with another player for an entire calendar year",
            isCorrect: false,
            feedback: "Incorrect. The TPE aggregation restriction lasts 2 months (and is even waived at the trade deadline if the player was acquired on or before December 16)."
          }
        ],
        takeaway: "Dec 15 (standard FA) | Jan 15 (Bird/Early Bird >120% over cap) | 2-mo TPE aggregation hold | Unbalanced min rule pauses Dec 15–Deadline."
      }
    ]
  },
  {
    id: "m3_3",
    tierId: 3,
    code: "Module 3.3",
    title: "Extensions & Draft Pick Strategy",
    summary: "Learn Veteran & Rookie Scale extension rules (the 140% bump, 30% Higher Max Criteria) plus the Stepien Rule and 7-Year Draft Pick Rule.",
    briefing: [
      {
        title: "Veteran Extensions (2023 CBA Upgrade)",
        body: "3–4 year contracts become extendable on their <strong>2nd anniversary</strong>; 5-year contracts on their <strong>3rd anniversary</strong>. Total length can reach <strong>5 years</strong> (incl. remaining). New in 2023: Year 1 of the extension jumped from 120% to <strong>140%</strong> of the greater of prior salary or Estimated Average Player Salary (8% annual raises), and declined options no longer force a minimum Year 1 floor!"
      },
      {
        title: "Rookie Scale Extensions (5 Years & 30% Max)",
        body: "Any 1st-round rookie (not just max players anymore!) can extend up to <strong>5 new years</strong> (6 total) between July and the day before Opening Night. Players can negotiate tiered triggers up to <strong>30% of the cap</strong> by meeting the <strong>Higher Max Criteria</strong> (All-NBA 1st/2nd/3rd or DPOY in Year 4 or 2 of last 3 yrs; or MVP in last 3 yrs)."
      },
      {
        title: "Extend-and-Trade (2024-25 Update)",
        body: "Starting in 2024-25, Extend-and-Trade deals increased from 3 to <strong>4 total years</strong> and Year 1 bumped from 105% to <strong>120%</strong> of prior salary (or Estimated Average Salary)."
      },
      {
        title: "7-Year Rule & Stepien Rule",
        body: "<ul><li><strong>7-Year Rule:</strong> You cannot trade picks more than 7 drafts in the future (nor protect a pick indefinitely).</li><li><strong>Stepien Rule:</strong> You cannot leave yourself without a 1st-round pick in <strong>any two consecutive future drafts</strong>.</li></ul>"
      }
    ],
    questions: [
      {
        id: "q3_3_1",
        type: "concept",
        ref: "CBA 101 • p. 94–96, 100 (Veteran Extensions)",
        prompt: "A veteran on a 4-year deal earning $17.7M in his final year signs a Veteran Extension (non-Designated). Under the 2023 CBA, what is the maximum starting salary in Year 1 of the extended term and max annual raise?",
        options: [
          {
            label: "105% of prior salary ($18.59M) with 5% annual raises",
            isCorrect: false,
            feedback: "Incorrect. 105% with 5% raises was closer to old extend-and-trade / non-Bird rules—standard Veteran Extensions allow much bigger raises."
          },
          {
            label: "120% of prior salary ($21.24M) with 8% annual raises",
            isCorrect: false,
            feedback: "Incorrect. 120% was the cap under the *previous* CBA (and is now the 2024-25 Extend-and-Trade limit). Standard Veteran Extensions got a major bump in 2023!"
          },
          {
            label: "140% of the greater of prior salary ($24.8M) or Estimated Average Player Salary, with 8% annual raises",
            isCorrect: true,
            feedback: "Correct! Bobby Marks illustrates this with Dejounte Murray ($17.71M -> $24.80M, 140%, with 8% raises). Increasing Veteran Extensions from 120% to 140% made it far easier for teams to retain undervalued veterans before free agency."
          },
          {
            label: "35% of the Salary Cap regardless of prior salary",
            isCorrect: false,
            feedback: "Incorrect. Jumping straight to 35% of the Cap is only possible via a Designated Veteran (Supermax) Extension—not a standard Veteran Extension."
          }
        ],
        takeaway: "Standard Veteran Extensions: max 140% of prior salary (or Avg Player Salary), 8% raises, up to 5 total years."
      },
      {
        id: "q3_3_2",
        type: "concept",
        ref: "CBA 101 • p. 62, 93–94 (Rookie Scale Extensions & Higher Max)",
        prompt: "How can a player signing a Rookie Scale Extension earn 30% of the Salary Cap in Year 1 instead of the standard 25% rookie max?",
        options: [
          {
            label: "Any player selected in the Top 3 of the NBA Draft automatically qualifies for 30%",
            isCorrect: false,
            feedback: "Incorrect. Draft slot only determines Rookie Scale salary (Years 1–4); unlocking the 30% '5th Year Eligible' max requires on-court awards."
          },
          {
            label: "By winning MVP (last 3 seasons) or making All-NBA (1st/2nd/3rd) or DPOY (immediately preceding season or 2 of last 3 seasons)",
            isCorrect: true,
            feedback: "Correct! Meeting the Higher Max Criteria (All-NBA 1st/2nd/3rd or DPOY in Year 4 or 2 of last 3 yrs, or MVP in last 3 yrs) unlocks 30%—and teams/players can even agree on tiered scales (e.g., 27.5% for 2nd-Team All-NBA, 30% for MVP)!"
          },
          {
            label: "Only by making the All-Star Game starter lineup twice",
            isCorrect: false,
            feedback: "Incorrect. All-Star appearances do NOT satisfy the Higher Max Criteria (though they often appear as Unlikely Bonuses in contracts!)."
          },
          {
            label: "By playing all 82 regular-season games in his 4th year",
            isCorrect: false,
            feedback: "Incorrect. Playing 65+ games is required to stay *eligible* for All-NBA/DPOY/MVP under the 65-game rule, but games played alone don't grant the 30% max."
          }
        ],
        takeaway: "30% Rookie Max Criteria: All-NBA (1st/2nd/3rd) or DPOY in Year 4 (or 2 of last 3), or MVP in last 3 seasons."
      },
      {
        id: "q3_3_3",
        type: "concept",
        ref: "CBA 101 • p. 125–129 (7-Year Rule & Stepien Rule)",
        prompt: "Which of the following describes a violation of the NBA's Stepien Rule?",
        options: [
          {
            label: "Trading away your own 2026 1st-round pick while still owning another team's unprotected 2026 1st-round pick",
            isCorrect: false,
            feedback: "Incorrect. The Stepien Rule only requires that you have *a* 1st-round pick—it doesn't have to be your own! Owning another team's unprotected 2026 1st satisfies the rule."
          },
          {
            label: "Trading away your 2025 1st-round pick AND your 2026 1st-round pick, leaving you with zero 1st-round picks in two consecutive future drafts",
            isCorrect: true,
            feedback: "Correct! Named after former Cavs owner Ted Stepien, the rule bars any trade that could leave a team without a 1st-round pick in two consecutive future drafts (which is why teams alternate years or use 'pick swaps' in between!)."
          },
          {
            label: "Trading a 2nd-round pick in consecutive years",
            isCorrect: false,
            feedback: "Incorrect. The Stepien Rule applies ONLY to First-Round draft picks—teams routinely trade multiple consecutive 2nd-round picks."
          },
          {
            label: "Protecting a traded 1st-round pick for the Top 14 (lottery) picks",
            isCorrect: false,
            feedback: "Incorrect. Top-14 lottery protection is legal (for up to 7 years), though it can freeze *subsequent* 1st-round picks from being traded until it conveys!"
          }
        ],
        takeaway: "Stepien Rule: You must hold at least one 1st-round pick in at least every other future draft (never 2 consecutive future years without one)."
      },
      {
        id: "q3_3_4",
        type: "scenario",
        ref: "CBA 101 • p. 128–129 (Stepien Rule on Draft Night & Protections)",
        scenario: "It is 2025. Your team owns all of its own 1st-round picks (2025 through 2032), EXCEPT your 2030 1st is owed to Washington if it falls 21–30 (top-20 protected; converts to a 2030 2nd if 1–20). The 2025 NBA Draft begins tonight (Draft Night).",
        prompt: "Starting on 2025 Draft Night, what is the maximum clean package of future 1st-round picks you can trade for a superstar without violating the Stepien or 7-Year Rules?",
        options: [
          {
            label: "You can trade 2025, 2026, 2027, and 2028 outright",
            isCorrect: false,
            feedback: "Incorrect. Trading consecutive future 1sts (2026 and 2027) violates the Stepien Rule!"
          },
          {
            label: "Up to two outright 1sts (e.g., 2025/2027 or 2026/2028) PLUS the protected portion (1–20) of your 2030 1st (and pick swaps in between)",
            isCorrect: true,
            feedback: "Correct! This matches Bobby Marks' exact Golden State Warriors example: on Draft Night, the 2025 pick can be traded once drafted (leaving 2026, 2028, etc.), so you can send two alternating outright 1sts (2025 & 2027, or 2026 & 2028), plus the 1–20 portion of 2030 (and 2029 can't be traded outright because 2030 might convey to Washington, nor 2031 because 2030 might go!)."
          },
          {
            label: "You can trade 2025, 2027, 2029, and 2031 outright",
            isCorrect: false,
            feedback: "Incorrect! Because your 2030 1st *might* be conveyed to Washington (if 21–30), trading 2029 OR 2031 outright risks leaving you without a 1st in two consecutive years (2029–2030 or 2030–2031)!"
          },
          {
            label: "Zero 1st-round picks—any conditional protection freezes all your picks",
            isCorrect: false,
            feedback: "Incorrect. A conditional 2030 pick only blocks 2029 and 2031; your earlier alternating picks (2025/2027 or 2026/2028) remain completely tradable!"
          }
        ],
        takeaway: "A conditional pick blocks trading the adjacent years' 1sts outright, while Draft Night unlocks trading that night's pick."
      }
    ]
  },

  // =========================================================================
  // TIER 4: MASTER CAPOLOGIST
  // =========================================================================
  {
    id: "m4_1",
    tierId: 4,
    code: "Module 4.1",
    title: "RFA Edge Cases, Over-38 & Renegotiations",
    summary: "Tackle elite capologist rules: the Gilbert Arenas Provision, the Jalen Smith (3rd/4th-Yr Declined Option) Restriction, Over-38 Zero Years, and Renegotiate-and-Extend.",
    briefing: [
      {
        title: "The Arenas Provision (Early Bird RFAs)",
        body: "Protects over-cap teams whose 2-YOS Early Bird RFA receives an Offer Sheet. Outside teams CANNOT offer more than the <strong>Non-Tax MLE</strong> (~$12.4M–$12.9M) in Year 1—though a cap-space team can backload huge raises in Years 3–4 (averaging the cap hit across all years for themselves, while the matching team must absorb the huge Year 3–4 cap spikes!)."
      },
      {
        title: "3rd/4th-Year Option Declined (Jalen Smith Rule)",
        body: "If a team declines the 3rd- or 4th-year Team Option on a 1st-round Rookie Scale pick, that team (and any team that trades for him) is capped at re-signing him for NO MORE than the <strong>salary of the declined option year</strong>. Other outside teams have NO limit!"
      },
      {
        title: "The Over-38 Rule",
        body: "Stops teams from hiding salary in fake extra years after a star retires. Any contract year in which a player is <strong>38 or older as of Oct 1</strong> (beyond allowed lengths: max 3 yrs at age 37+; 4 yrs with Full Bird at 34–36) becomes a <strong>'Zero Year'</strong> whose salary is deferred pro-rata onto earlier seasons."
      },
      {
        title: "Renegotiate-and-Extend (Myles Turner / Sabonis)",
        body: "ONLY teams <strong>under the Salary Cap</strong> (using Cap Space, on 4+ yr deals after Year 3, not March 1–June 30) can renegotiate a current salary UP. When paired with an extension, Year 1 of the extension may actually <strong>decrease by up to 40%</strong> from the renegotiated current year—with a new <strong>6-month trade ban</strong> after renegotiating."
      }
    ],
    questions: [
      {
        id: "q4_1_1",
        type: "scenario",
        ref: "CBA 101 • p. 41–43 (The Arenas Provision)",
        scenario: "Your team is over the Salary Cap and holds Early Bird Rights on a breakout 2-YOS guard who is a Restricted Free Agent. A rival team with $25M in Cap Space wants to steal him with a 4-year Offer Sheet.",
        prompt: "Under the Arenas Provision, how can the rival team structure that 4-year Offer Sheet to put maximum cap pain on you if you match?",
        options: [
          {
            label: "Offer $25M flat every year ($100M total)",
            isCorrect: false,
            feedback: "Incorrect! Under the Arenas Provision, an outside team CANNOT offer a Year 1 salary exceeding the Non-Taxpayer MLE (~$12.4M–$12.9M) to a 2-YOS Early Bird RFA, even if they have $25M in cap space."
          },
          {
            label: "Cap Years 1–2 around the Non-Tax MLE (~$12.9M / $13.5M) and balloon Years 3–4 to ~$27M each; the rival averages ~$20M/yr on its cap, while you must eat the $27M spikes if you match",
            isCorrect: true,
            feedback: "Correct! That's the 'poison pill' structure of an Arenas Offer Sheet (used on Tyler Johnson & Jeremy Lin, and feared for Austin Reaves): Year 1 is capped at the Non-Tax MLE, Years 3–4 skyrocket up to the max, the offering team averages the annual hit against its cap space, and the matching over-cap team absorbs the massive Year 3–4 jumps!"
          },
          {
            label: "Offer a 1-year fully guaranteed $25M contract",
            isCorrect: false,
            feedback: "Incorrect for two reasons: (1) Offer Sheets must be at least 2 seasons (excluding options), and (2) Year 1 cannot exceed the Non-Tax MLE."
          },
          {
            label: "Make Year 1 equal to $1M and Year 2 equal to $24M",
            isCorrect: false,
            feedback: "Incorrect. Massive jumps are only permitted starting in Year 3—Year 2 can only raise by the standard 5%/8% off Year 1."
          }
        ],
        takeaway: "Arenas Provision caps Yr 1 of an Early Bird RFA Offer Sheet at the Non-Tax MLE, but allows huge Yr 3–4 spikes (averaged for offer team, actual hit for matching team)."
      },
      {
        id: "q4_1_2",
        type: "scenario",
        ref: "CBA 101 • p. 80 (3rd & 4th Year Option Declined Restriction)",
        scenario: "Phoenix declined the 3rd-year ($4.7M) Team Option on former 1st-round pick Jalen Smith, then traded him mid-season to Indiana. That summer, Smith becomes an Unrestricted Free Agent and plays great.",
        prompt: "What is the maximum Year 1 salary Indiana (or Phoenix) can offer Jalen Smith to re-sign him—and does that limit apply to the other 28 NBA teams?",
        options: [
          {
            label: "Indiana can offer up to his 25% Max because they didn't decline the option; only Phoenix is limited",
            isCorrect: false,
            feedback: "Incorrect! The restriction travels with the player to the team he finishes the season with—Indiana inherited the exact same $4.7M ceiling Phoenix created!"
          },
          {
            label: "Indiana (and Phoenix) are capped at starting him at $4.7M (the declined option amount), whereas the other 28 teams have NO restriction",
            isCorrect: true,
            feedback: "Correct! Under the 3rd/4th-Year Restriction, the team that declined the rookie option—and the last team he played for after a trade—cannot re-sign him for more than the declined option year ($4.7M). Other teams can offer whatever cap space/exceptions they have!"
          },
          {
            label: "All 30 NBA teams are capped at $4.7M for him",
            isCorrect: false,
            feedback: "Incorrect. The rule only restricts the team(s) tied to the declined option—outside teams can sign him freely."
          },
          {
            label: "Indiana can use Early Bird Rights to start him at $12M (105% of Avg Salary)",
            isCorrect: false,
            feedback: "Incorrect. Even though his Bird/Early Bird rights technically exist, this specific CBA restriction overrides them and caps Indiana at the $4.7M declined option amount."
          }
        ],
        takeaway: "Decline a 1st-round rookie's 3rd/4th year option, and neither you nor an acquiring trade partner can re-sign him for more than that declined option salary."
      },
      {
        id: "q4_1_3",
        type: "concept",
        ref: "CBA 101 • p. 84–85 (Over-38 Rule)",
        prompt: "A star turns 37 before October 1 and signs a 4-year, $120M contract with his current team (with Full Bird Rights). How does the Over-38 Rule treat Year 4 of that deal?",
        options: [
          {
            label: "It voids the 4th year completely so the player only receives $90M over 3 years",
            isCorrect: false,
            feedback: "Incorrect. The player still gets paid the full $120M—the Over-38 rule changes *cap allocation*, not total compensation (unless the team lacks space/exception for the bumped early cap hits)."
          },
          {
            label: "Year 4 becomes a 'Zero Year' for cap purposes, and its $30M salary is deferred pro-rata onto Years 1–3 (making Years 1–3 count ~$40M/yr on the cap)",
            isCorrect: true,
            feedback: "Correct! For a 37-year-old (even with Full Bird Rights), only 1–3 year deals avoid the Over-38 Rule. Year 4 becomes a 'Zero Year' and its cap charge is redistributed pro-rata across Years 1–3—meaning the team needs cap room/max space for that higher Year 1 hit!"
          },
          {
            label: "Year 4 is treated as a mandatory Team Option instead of guaranteed money",
            isCorrect: false,
            feedback: "Incorrect. The Over-38 rule doesn't convert guaranteed years into Team Options; it accelerates the cap charge of 'Zero Years' onto the earlier years."
          },
          {
            label: "Full Bird Rights exempt a player from the Over-38 Rule at any age",
            isCorrect: false,
            feedback: "Incorrect. Full Bird Rights allow a 35–36 year old to sign a 4-year deal without triggering Over-38 (vs 3 yrs without Bird Rights), but at age 37+, a 4-year deal STILL triggers the Over-38 Rule!"
          }
        ],
        takeaway: "Over-38 Rule: Age 37+ on a 4-yr deal turns Yr 4 into a 'Zero Year', pushing its cap hit pro-rata onto Yrs 1–3."
      },
      {
        id: "q4_1_4",
        type: "scenario",
        ref: "CBA 101 • p. 97–99, 125 (Renegotiation & 6-Month Trade Ban)",
        scenario: "Indiana has $17M in Cap Space in July and wants to keep its starting center (entering Year 4 of a 4-year deal at $17.5M). Using Cap Space, they renegotiate his 2022-23 base salary UP to $34.6M and simultaneously tack on a 2-year extension starting at $21.0M.",
        prompt: "Why is this Renegotiate-and-Extend legal, and what new 2023 CBA restriction now prevents Indiana from flipping him immediately afterward?",
        options: [
          {
            label: "It's legal because teams under the cap can renegotiate 4+ yr deals after the 3rd anniversary (and drop extension Yr 1 by up to 40%); under the 2023 CBA, he CANNOT be traded for 6 months after renegotiating",
            isCorrect: true,
            feedback: "Correct! That's the exact Myles Turner structure! Teams *under the cap* can use Cap Space to bump a 4+ yr deal after its 3rd anniversary, then drop the extended Year 1 by up to 40% (so $34.6M -> $21.0M fits smoothly). To close the Turner loophole, the 2023 CBA added a strict 6-month waiting period before (and after) trading a renegotiated contract!"
          },
          {
            label: "It's illegal—extended Year 1 can never decrease by more than 8%",
            isCorrect: false,
            feedback: "Incorrect. While normal year-to-year raises/drops inside a contract are capped at 8%, a simultaneous Renegotiate-and-Extend specifically allows Year 1 of the extension to drop by up to 40% from the renegotiated season!"
          },
          {
            label: "Any over-the-cap team can do this using Bird Rights, and there is a 1-year trade ban",
            isCorrect: false,
            feedback: "Incorrect. Teams AT OR ABOVE the Salary Cap are strictly prohibited from renegotiating a contract upward—you MUST have Cap Space! And the trade waiting period is 6 months, not 1 year."
          },
          {
            label: "It's legal only between March 1 and June 30, with a 30-day trade restriction",
            isCorrect: false,
            feedback: "Incorrect. Renegotiations are explicitly BANNED from March 1 through June 30!"
          }
        ],
        takeaway: "Renegotiate-and-Extend: Under cap only, 4+ yr deal after Yr 3, not Mar 1–Jun 30, up to 40% Yr-1 drop, 6-month trade lock."
      }
    ]
  },
  {
    id: "m4_2",
    tierId: 4,
    code: "Module 4.2",
    title: "Supermax, DPE, Injuries & RFA Clocks",
    summary: "Master Designated Veteran Extensions, the Disabled Player Exception, Career-Ending Injury salary removal, and Offer Sheet matching clocks.",
    briefing: [
      {
        title: "Designated Veteran Extension ('Supermax')",
        body: "For players with <strong>7–8 YOS</strong> (1–2 yrs left) who <strong>never changed teams</strong> (except traded in first 4 seasons) and meet the <strong>Higher Max Criteria</strong> (All-NBA / DPOY / MVP). Extends to 6 total years starting at <strong>30%–35% of the Cap</strong>—and the player <strong>cannot be traded for 1 year</strong> from signing."
      },
      {
        title: "Disabled Player Exception (DPE)",
        body: "Apply <strong>July 1 – Jan 15</strong> if a player is likely out through <strong>June 15</strong>. Grants <strong>lesser of 50% of injured player's salary OR the Non-Tax MLE</strong> (~$12.86M) to sign a 1-yr FA or trade/claim a player in the final year of his deal (+$100K buffer). Expires <strong>March 10</strong>."
      },
      {
        title: "Career-Ending Injury Removal",
        body: "Team where the injury occurred can apply <strong>1 year after the player's last game</strong> (or 60 days if <10 games in final season & >=1 yr after prior season's last game). Joint physician / Fitness-to-Play Panel rules. Team can never re-acquire him—and if he later plays <strong>25 games</strong> for any team, the salary goes back on the cap!"
      },
      {
        title: "Offer Sheet Matching Clock (New 2023 CBA)",
        body: "Received <strong>before 12:00 PM ET</strong> -> match by 11:59 PM next day (<strong>~36 hours</strong>). Received <strong>at/after 12:00 PM ET</strong> -> match by 11:59 PM two days later (<strong>~60 hours</strong>). Matched player can't be traded for 1 yr without consent, and NEVER to the offer-sheet team for 1 yr."
      }
    ],
    questions: [
      {
        id: "q4_2_1",
        type: "concept",
        ref: "CBA 101 • p. 64–65 (Designated Veteran Extension)",
        prompt: "Which requirement MUST a star player satisfy to sign a 35% Designated Veteran ('Supermax') Extension with 7–8 Years of Service?",
        options: [
          {
            label: "He must have played at least 10 Years of Service in the NBA",
            isCorrect: false,
            feedback: "Incorrect. At 10+ YOS, ANY free agent automatically qualifies for the 35% max! The whole point of the Designated Veteran 'Supermax' is letting 7–9 YOS stars reach 35% early."
          },
          {
            label: "He must have never changed teams as a free agent (only via trade during his first 4 seasons) AND met All-NBA/DPOY/MVP performance criteria—plus he cannot be traded for 1 year after signing",
            isCorrect: true,
            feedback: "Correct! Like Jaylen Brown in Boston, a 7–8 YOS player who never left in free agency (trades in Years 1–4 don't disqualify him) and earned All-NBA/DPOY (last yr or 2 of last 3) or MVP (last 3 yrs) can extend for 35% of the cap—and carries a mandatory 1-year trade restriction."
          },
          {
            label: "He can have changed teams as a free agent as long as he holds Full Bird Rights with his current team",
            isCorrect: false,
            feedback: "Incorrect. If a player changed teams in free agency—or was traded *after* his first 4 seasons in the league—he is permanently ineligible for a Designated Veteran Extension/Contract."
          },
          {
            label: "He can sign it during the regular season right up until the February trade deadline",
            isCorrect: false,
            feedback: "Incorrect. Designated Veteran Extensions can ONLY be negotiated and signed during the offseason (July 1 through the day before Opening Night)."
          }
        ],
        takeaway: "Supermax (7–8 YOS extension): never left in FA (or traded after Yr 4), All-NBA/DPOY/MVP criteria, offseason-only, 1-yr trade ban."
      },
      {
        id: "q4_2_2",
        type: "scenario",
        ref: "CBA 101 • p. 51–52, 250–251 (Disabled Player Exception)",
        scenario: "Your starting point guard (earning $36M this season) tears his Achilles on November 10 and is ruled out for the rest of the season (past June 15). You apply for and receive a Disabled Player Exception.",
        prompt: "What is the dollar value of your Disabled Player Exception (in 2024-25), how can you use it, and when does it expire?",
        options: [
          {
            label: "$18.0M (50% of his $36M salary); can be used to sign a 3-year free agent; expires at the end of the regular season",
            isCorrect: false,
            feedback: "Incorrect on all three! DPEs are capped at the Non-Tax MLE (~$12.86M), only cover 1-year acquisitions, and expire in March."
          },
          {
            label: "~$12.86M (lesser of 50% of $36M or the Non-Tax MLE); can sign a 1-year FA or trade/claim a player in the final year of his deal; expires March 10",
            isCorrect: true,
            feedback: "Correct! Even though 50% of $36M is $18M, the DPE is capped at the Non-Taxpayer MLE (~$12.86M in 2024-25). You can only acquire ONE player on a 1-year deal (or final year in a trade/waiver claim, with a +$100K buffer), and unused DPEs expire on March 10."
          },
          {
            label: "$36.0M (100% of his salary) and it permanently removes his contract from your Luxury Tax bill",
            isCorrect: false,
            feedback: "Incorrect. A Disabled Player Exception adds an exception to acquire a replacement—it does NOT remove the injured player's salary from your cap or luxury tax!"
          },
          {
            label: "~$5.18M (Taxpayer MLE), and it must be split across two minimum players before February 6",
            isCorrect: false,
            feedback: "Incorrect. Unlike MLEs, a Disabled Player Exception CANNOT be split across multiple players—it can only be used on one single replacement player."
          }
        ],
        takeaway: "DPE = min(50% salary, Non-Tax MLE), for 1 player on 1 remaining year, apply by Jan 15, expires March 10."
      },
      {
        id: "q4_2_3",
        type: "concept",
        ref: "CBA 101 • p. 15–16 (Career-Ending Injury Removal)",
        prompt: "Under the Career-Ending Injury exclusion (e.g., Lonzo Ball's situation), which rule is TRUE when a team applies to remove a waived player's remaining salary from Team Salary?",
        options: [
          {
            label: "The team can trade the injured player to a cap-space team, and the NEW team can immediately apply to erase his salary",
            isCorrect: false,
            feedback: "Incorrect! Only the team the player was under contract with when the career-ending injury/illness became known (or reasonably should have become known) may apply—you can't dump him to another team to clear it."
          },
          {
            label: "The team waits 1 year from his last game (60 days if <10 games in last season & >=1 yr after prior season); if granted, the team can NEVER re-acquire him—and if he later plays 25 games for any NBA team, his salary snaps back onto the cap",
            isCorrect: true,
            feedback: "Correct! A joint NBA/NBPA physician or Fitness-to-Play Panel must certify the career-ending condition. The original team can never re-sign/re-acquire him, and a 25-game comeback elsewhere puts the salary right back onto that team's cap!"
          },
          {
            label: "The team's own team doctor unilaterally decides if the injury is career-ending",
            isCorrect: false,
            feedback: "Incorrect. An independent physician jointly selected by the NBA and NBPA (or a Fitness-to-Play Panel) makes the binding medical determination."
          },
          {
            label: "If the player plays even 1 G League game later, the salary goes back onto the NBA team's cap",
            isCorrect: false,
            feedback: "Incorrect. The clawback trigger is 25 NBA Regular Season, Play-In, or Playoff games in any season."
          }
        ],
        takeaway: "Career-ending salary exclusion: 1-year wait, joint physician ruling, original team only, never re-acquire, 25-game NBA comeback clawback."
      },
      {
        id: "q4_2_4",
        type: "scenario",
        ref: "CBA 101 • p. 78–79, 123 (Offer Sheet Matching Clock & Trade Ban)",
        scenario: "It's July 10. Your Restricted Free Agent signs an Offer Sheet with Dallas and delivers it to your front office at 10:30 AM ET on Thursday. You decide to match it.",
        prompt: "Under the 2023 CBA, what is your exact deadline to submit your matching First Refusal Exercise Notice—and what trade restriction applies after you match?",
        options: [
          {
            label: "Deadline: 11:59 PM ET Saturday (60 hours); you can trade him anywhere after December 15",
            isCorrect: false,
            feedback: "Incorrect on both! Receiving the Offer Sheet BEFORE 12:00 PM ET triggers the shorter 36-hour clock (not 60 hours), and matched RFAs face a strict 1-year trade restriction."
          },
          {
            label: "Deadline: 11:59 PM ET Friday (~37.5 hours, i.e. next day); for 1 year you cannot trade him without his consent, and he CANNOT be traded to Dallas even with his consent",
            isCorrect: true,
            feedback: "Correct! Under the 2023 CBA, Offer Sheets received BEFORE 12:00 PM ET must be matched by 11:59 PM ET the immediately following day (received at/after 12 PM ET gives two following days). Once matched, the player has a 1-year trade veto—and NO team can trade him to Dallas (the offer-sheet team) for 1 full year!"
          },
          {
            label: "Deadline: 11:59 PM ET Sunday (72 hours); you can trade him to Dallas on January 15",
            isCorrect: false,
            feedback: "Incorrect. Under the old CBA teams got 2 full days; the 2023 CBA shortened it to next day (before noon) or two days later (noon+), and banned trading him to the offer-sheet team for a full year."
          },
          {
            label: "Deadline: 11:59 PM ET Thursday (same night); no trade restrictions apply once matched",
            isCorrect: false,
            feedback: "Incorrect. Even when received before noon, you still get until 11:59 PM ET the *following* day—and matching always triggers the 1-year consent + no-trade-to-offer-team rule."
          }
        ],
        takeaway: "Offer Sheet received <12 PM ET -> due 11:59 PM next day (>=12 PM ET -> 2 days later). Matched = 1-yr veto + 1-yr ban to offer team."
      }
    ]
  },
  {
    id: "m4_3",
    tierId: 4,
    code: "Module 4.3",
    title: "Awards, Conduct, Circumvention & League Policy",
    summary: "Wrap up with the 65-game award rule, suspension salary docking rates, Tampering vs. Cap Circumvention, In-Season Tournament rules, and new Anti-Drug/Business rules.",
    briefing: [
      {
        title: "65-Game Award Eligibility & Positionless All-NBA",
        body: "To win <strong>MVP, DPOY, MIP, All-NBA (now positionless!), or All-Defensive</strong>, a player must play <strong>65 games</strong> (>=20 mins each; up to 2 games of 15–19 mins count), OR <strong>62 games</strong> + season-ending injury + 85% of team games prior. Players whose max/supermax money hinges on awards can file an <strong>Award Eligibility Grievance</strong> (proving willful team tanking/benching) or an <strong>Extraordinary Circumstances Challenge</strong>."
      },
      {
        title: "Suspension Salary Docking Rates",
        body: "<ul><li><strong>Refusal to render services ('Ben Simmons rule'):</strong> <code>1/91.6th</code> of base comp per missed game</li><li><strong>Proper-cause suspension (<20 games):</strong> <code>1/145th</code> per game</li><li><strong>Proper-cause suspension (20+ games):</strong> <code>1/110th</code> per game</li><li><strong>1-game on-court conduct suspension (New):</strong> <code>1 / days in Regular Season</code> (e.g. 1/174th!)</li></ul>"
      },
      {
        title: "Tampering vs. Cap Circumvention",
        body: "<ul><li><strong>Tampering (Art. 35A):</strong> Enticing another team's player/coach/GM or public recruiting/fit comments. Team fine up to <strong>$10,000,000</strong> (+ picks/suspensions); player fine up to <strong>$100,000</strong> (<strong>$150,000</strong> for public trade demands).</li><li><strong>Cap Circumvention (Art. XIII):</strong> Off-book deals, side businesses, or future contract promises. Team fine up to <strong>$6,000,000</strong>, voiding contracts, pick forfeiture.</li></ul>"
      },
      {
        title: "Anti-Drug, Business & NBA Cup (IST)",
        body: "<ul><li><strong>Anti-Drug:</strong> No marijuana testing; Dried Blood Spot for HGH (no needles); Benzodiazepines moved from dismissal to 25-game/55-game SPED track.</li><li><strong>Business:</strong> Players can endorse/invest in sports betting (not NBA), CBD, cannabis companies, and independent WNBA teams.</li><li><strong>In-Season Tournament:</strong> Group + QF/SF count as Regular Season; <strong>IST Finals Game does NOT</strong> count in standings/bonuses (but DOES count for 65-game award rule). $500K/player to winner!</li></ul>"
      }
    ],
    questions: [
      {
        id: "q4_3_1",
        type: "concept",
        ref: "CBA 101 • p. 132–134 (65-Game Award Eligibility Rule)",
        prompt: "Under the 2023 CBA's 65-Game Rule for MVP, DPOY, MIP, All-NBA, and All-Defensive honors, how many minutes must a player generally log for a game to count toward the 65-game threshold?",
        options: [
          {
            label: "Any appearance of at least 1 second counts",
            isCorrect: false,
            feedback: "Incorrect. The NBA specifically added a minutes floor so players can't check in for 30 seconds just to pad games played."
          },
          {
            label: "At least 20 minutes per game (with up to two games of 15–19 minutes allowed)",
            isCorrect: true,
            feedback: "Correct! Each counted game requires at least 20 minutes played, with a small 2-game grace allowance for 15–19 minute appearances (plus a 62-game exception if a player suffers a season-ending injury after appearing in >=85% of team games prior)."
          },
          {
            label: "At least 30 minutes per game with zero exceptions",
            isCorrect: false,
            feedback: "Incorrect. 30 minutes would disqualify stars in blowouts—the threshold is 20 minutes (with two 15–19 min exceptions)."
          },
          {
            label: "Only 58 games are required, and Rookie of the Year is also subject to the 65-game rule",
            isCorrect: false,
            feedback: "Incorrect. Rookie of the Year (and Sixth Man) are NOT part of the 65-game rule, and the standard requirement is 65 games (or 62 with season-ending injury)."
          }
        ],
        takeaway: "65-Game Rule: >=20 mins (max two 15–19 min games), or 62 games + season-ending injury + 85% prior attendance."
      },
      {
        id: "q4_3_2",
        type: "concept",
        ref: "CBA 101 • p. 225–227 (Player Conduct & Suspension Rates)",
        prompt: "Match the player infraction to the correct per-game salary reduction fraction under the 2023 CBA:",
        options: [
          {
            label: "1-game on-court suspension: 1/91.6th | 25-game suspension: 1/145th",
            isCorrect: false,
            feedback: "Incorrect. 1/91.6th is the harshest penalty (the 'Ben Simmons rule' for refusing to play), and suspensions of 20+ games carry a steeper rate (1/110th) than short suspensions (1/145th)."
          },
          {
            label: "Refusal to play: 1/91.6th | 5-game suspension: 1/145th | 25-game suspension: 1/110th | 1-game on-court suspension: 1/days in Regular Season (e.g., 1/174th)",
            isCorrect: true,
            feedback: "Correct! Every tier is exact: refusing to render services costs 1/91.6th per missed game; proper-cause suspensions <20 games cost 1/145th; >=20 games cost 1/110th; and the new CBA softens a 1-game on-court suspension to 1/174th (days in the regular season)!"
          },
          {
            label: "All suspensions regardless of length or cause are docked evenly at 1/82nd of annual salary",
            isCorrect: false,
            feedback: "Incorrect. None of the NBA's suspension tiers use 1/82nd—the denominator depends on refusal vs. proper cause, length (<20 vs 20+), and 1-game on-court conduct."
          },
          {
            label: "Public trade demands carry a maximum fine of $2,000,000",
            isCorrect: false,
            feedback: "Incorrect. A player's maximum fine for a public trade demand is $150,000 ($100,000 for tampering/conduct detrimental). $2M is the max team fine for free-agency timing violations."
          }
        ],
        takeaway: "Docking rates: Refusal 1/91.6 | 20+ gms 1/110 | 2–19 gms 1/145 | 1-gm on-court 1/174 (days in season)."
      },
      {
        id: "q4_3_3",
        type: "concept",
        ref: "CBA 101 • p. 213–221 (Circumvention vs. Tampering)",
        prompt: "Which of the following actions is a strict violation of the NBA's Salary Cap Circumvention rules (Article XIII), even if the team never intended to evade the cap?",
        options: [
          {
            label: "A GM tells a reporter before a game, 'Player X on the other team is a great player'",
            isCorrect: false,
            feedback: "Incorrect. Under the tampering rules, isolated praise of another team's player (without fit comments, stated interest, or repeated unprompted tweets) is permitted—and neither is it Cap Circumvention."
          },
          {
            label: "A team's affiliated arena rents retail space to a player's company, or a team recommends one of its players to a team sponsor for an endorsement deal",
            isCorrect: true,
            feedback: "Correct! Article XIII is extraordinarily strict: teams/affiliates cannot furnish business or investment opportunities to players (even recommending them to a sponsor—teams may only pass along contact info!), hire a recently retired player as a coach and later re-sign him as a player, or make off-book promises. Penalties reach $6M, contract voiding, and pick forfeiture."
          },
          {
            label: "A player invests in an independently owned WNBA team or a CBD company",
            isCorrect: false,
            feedback: "Incorrect. The 2023 CBA explicitly allows players to invest in CBD, cannabis companies, sports betting companies (without promoting NBA betting), and independently owned WNBA teams!"
          },
          {
            label: "Two teams' Designated Negotiators verify with each other whether a reported free-agent offer was actually made",
            isCorrect: false,
            feedback: "Incorrect. Under Anti-Collusion rules, each team's two Designated Negotiators ARE permitted to contact another team's Designated Negotiators solely to verify reported offers."
          }
        ],
        takeaway: "Cap Circumvention bans any off-UPC value, business/investment deals with team affiliates, or future contract promises—no intent required."
      },
      {
        id: "q4_3_4",
        type: "scenario",
        ref: "CBA 101 • p. 134, 139–141, 222 (In-Season Tournament & Anti-Drug)",
        scenario: "A star forward plays 36 minutes in the In-Season Tournament (NBA Cup) Championship Game, hitting a 30-point milestone that triggers a contract bonus for 'averaging 25 PPG during the Regular Season'—Wait: does that Finals game count toward his contract bonus, his team's 82-game standings, OR his 65-game All-NBA eligibility?",
        prompt: "How does the CBA classify the In-Season Tournament Finals Game across those three categories?",
        options: [
          {
            label: "It counts as a Regular Season game for standings, contract bonuses, AND 65-game award eligibility",
            isCorrect: false,
            feedback: "Incorrect. Group Stage, Quarterfinals, and Semifinals count as Regular Season games—but the IST Finals Game is an 83rd game with a special hybrid status!"
          },
          {
            label: "It does NOT count toward Regular Season standings or contract performance bonuses, but DOES count toward the 65-game award eligibility requirement",
            isCorrect: true,
            feedback: "Correct! Bobby Marks highlights this exact nuance: the IST Finals Game does NOT count toward Regular Season records or player contract bonuses/conditional protections—but it DOES count toward a player's 65-game threshold for MVP/All-NBA/DPOY (and winning players earn $500,000 each from the prize pool!)."
          },
          {
            label: "It counts toward standings and contract bonuses, but NOT toward 65-game award eligibility",
            isCorrect: false,
            feedback: "Incorrect. It's the exact opposite: it doesn't count for standings or contract bonuses, while it DOES help players reach 65 games for awards."
          },
          {
            label: "It is strictly an exhibition game that counts for nothing except the $500K prize pool",
            isCorrect: false,
            feedback: "Incorrect. It still counts for 65-game award eligibility (and certain regular-season conduct/suspension rules)."
          }
        ],
        takeaway: "IST Group/QF/SF = Regular Season games; IST Finals = doesn't count for standings or contract bonuses, DOES count for 65-game award eligibility."
      }
    ]
  }
];

const REFERENCE_TABS = {
  thresholds: `
    <div class="ref-grid">
      <div class="ref-stat-card">
        <div class="lbl">Salary Cap (2024-25 Proj.)</div>
        <div class="val">$141,000,000</div>
        <div class="sub">Soft Cap (+3.7% from 23-24); max ±0% to +10% YoY</div>
      </div>
      <div class="ref-stat-card">
        <div class="lbl">Minimum Salary Floor (90%)</div>
        <div class="val">$126,900,000</div>
        <div class="sub">Enforced Day 1 of Regular Season; shortfall reduces cap space</div>
      </div>
      <div class="ref-stat-card">
        <div class="lbl">Luxury Tax Level (121.5%)</div>
        <div class="val">$171,345,000</div>
        <div class="sub">2023-24 was $165.29M; Repeater = 4 of 5 seasons</div>
      </div>
      <div class="ref-stat-card">
        <div class="lbl">First Apron (2024-25 Proj.)</div>
        <div class="val">$178,655,000</div>
        <div class="sub">No S&amp;T in, no Non-Tax MLE/BAE, 100% TPE, no big buyouts</div>
      </div>
      <div class="ref-stat-card">
        <div class="lbl">Second Apron (2024-25 Proj.)</div>
        <div class="val">$189,468,000</div>
        <div class="sub">No Tax MLE, no aggregation, no cash out, 7-yr Frozen Pick</div>
      </div>
      <div class="ref-stat-card">
        <div class="lbl">BRI Split &amp; Escrow</div>
        <div class="val">49%–51% / 10%</div>
        <div class="sub">Players projected at 51% BRI; 10% paycheck escrow settled June 30</div>
      </div>
    </div>
    <h3 class="ref-section-title">Luxury Tax Brackets (Standard vs. Repeater)</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th>Overage Bracket (2024-25)</th>
          <th>2024-25 Standard</th>
          <th>2024-25 Repeater</th>
          <th>2025-26+ Standard</th>
          <th>2025-26+ Repeater</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Bracket 1 ($0 – $5.18M)</td><td class="mono">$1.50 / $1</td><td class="mono">$2.50 / $1</td><td class="mono">$1.00 / $1</td><td class="mono">$3.00 / $1</td></tr>
        <tr><td>Bracket 2 ($5.18M – $10.37M)</td><td class="mono">$1.75 / $1</td><td class="mono">$2.75 / $1</td><td class="mono">$1.25 / $1</td><td class="mono">$3.25 / $1</td></tr>
        <tr><td>Bracket 3 ($10.37M – $15.55M)</td><td class="mono">$2.50 / $1</td><td class="mono">$3.50 / $1</td><td class="mono">$3.50 / $1</td><td class="mono">$5.50 / $1</td></tr>
        <tr><td>Bracket 4 ($15.55M – $20.73M)</td><td class="mono">$3.25 / $1</td><td class="mono">$4.25 / $1</td><td class="mono">$4.75 / $1</td><td class="mono">$6.75 / $1</td></tr>
        <tr><td>Each additional ~$5.18M</td><td class="mono">+$0.50 / $1</td><td class="mono">+$0.50 / $1</td><td class="mono">+$0.50 / $1</td><td class="mono">+$0.50 / $1</td></tr>
      </tbody>
    </table>
  `,
  exceptions: `
    <h3 class="ref-section-title">CBA Exceptions Master Chart (2024-25 Projections)</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th>Exception</th>
          <th>Who Qualifies</th>
          <th>Years</th>
          <th>Raises</th>
          <th>Amount / Limit</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Bird (Veteran Qualifying)</strong></td><td>3 seasons on team (transfers in trade)</td><td class="mono">1–5</td><td class="mono">8%</td><td>Up to player's Max (25% / 30% / 35%)</td></tr>
        <tr><td><strong>Early Bird</strong></td><td>2 seasons on team (transfers in trade)</td><td class="mono">2–4</td><td class="mono">8%</td><td>Greater of 175% prior salary or 105% prior Avg Player Salary</td></tr>
        <tr><td><strong>Non-Bird</strong></td><td>1 season on team</td><td class="mono">1–4</td><td class="mono">5%</td><td>Greater of 120% prior salary or 120% min (or QO)</td></tr>
        <tr><td><strong>Non-Tax MLE</strong></td><td>Over cap, below 1st Apron</td><td class="mono">1–4</td><td class="mono">5%</td><td class="mono">$12,859,000 (triggers 1st Apron hard cap if &gt;Tax MLE or &gt;2 yrs)</td></tr>
        <tr><td><strong>Bi-Annual (BAE)</strong></td><td>Over cap, below 1st Apron (not 2 yrs straight)</td><td class="mono">1–2</td><td class="mono">5%</td><td class="mono">$4,681,000 (triggers 1st Apron hard cap)</td></tr>
        <tr><td><strong>Taxpayer MLE</strong></td><td>Below 2nd Apron</td><td class="mono">1–2</td><td class="mono">5%</td><td class="mono">$5,183,000 (triggers 2nd Apron hard cap)</td></tr>
        <tr><td><strong>Room MLE</strong></td><td>Under Salary Cap (after using room)</td><td class="mono">1–3</td><td class="mono">5%</td><td class="mono">$8,006,000 (can be split)</td></tr>
        <tr><td><strong>1st-Round Rookie</strong></td><td>1st-Round Draft Picks</td><td class="mono">2 + 2 TO</td><td class="mono">Scale</td><td>80%–120% of Rookie Scale</td></tr>
        <tr><td><strong>2nd-Round Exception</strong></td><td>2nd-Round Draft Picks</td><td class="mono">3 or 4 (TO last yr)</td><td class="mono">Min Scale</td><td>Yr 1 up to 1-YOS min (3-yr) or Yrs 1–2 up to 2-YOS min (4-yr)</td></tr>
        <tr><td><strong>Disabled Player (DPE)</strong></td><td>Injury likely out past June 15 (apply by Jan 15)</td><td class="mono">1</td><td class="mono">N/A</td><td>Lesser of 50% injured salary or Non-Tax MLE; expires Mar 10</td></tr>
        <tr><td><strong>Veteran Minimum</strong></td><td>Any player (no bonuses)</td><td class="mono">1–2</td><td class="mono">Min Scale</td><td>1-yr 3+ YOS deals cap-reimbursed down to 2-YOS min</td></tr>
      </tbody>
    </table>
  `,
  aprons: `
    <h3 class="ref-section-title">First Apron vs. Second Apron Restrictions</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th>Transaction / Tool</th>
          <th>First Apron ($178.66M)</th>
          <th>Second Apron ($189.47M)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Sign regular-season buyout player &gt; Non-Tax MLE (~$12.9M)</td><td><strong>Banned</strong></td><td><strong>Banned</strong></td></tr>
        <tr><td>Acquire player via Sign-and-Trade</td><td><strong>Banned</strong></td><td><strong>Banned</strong></td></tr>
        <tr><td>Use Non-Tax MLE or Bi-Annual Exception</td><td><strong>Banned</strong></td><td><strong>Banned</strong></td></tr>
        <tr><td>Use pre-existing TPE from prior year</td><td><strong>Banned (Frozen)</strong></td><td><strong>Banned (Frozen)</strong></td></tr>
        <tr><td>Take back &gt;100% outgoing salary in a trade</td><td><strong>Banned (100% max)</strong></td><td><strong>Banned (100% max)</strong></td></tr>
        <tr><td>Use Taxpayer MLE (~$5.18M)</td><td>Allowed (2 yrs max, hard-caps at 2nd Apron)</td><td><strong>Banned</strong></td></tr>
        <tr><td>Aggregate multiple outgoing contracts in a trade</td><td>Allowed</td><td><strong>Banned</strong></td></tr>
        <tr><td>Send cash out in a trade</td><td>Allowed</td><td><strong>Banned</strong></td></tr>
        <tr><td>Create a TPE from outgoing Sign-and-Trade</td><td>Allowed</td><td><strong>Banned</strong></td></tr>
        <tr><td>7-Years-Out 1st-Round Pick Frozen (drops to #30 if 2 of next 4 yrs)</td><td>No</td><td><strong>Yes (starts 2024-25)</strong></td></tr>
      </tbody>
    </table>
    <h3 class="ref-section-title">Expanded TPE Brackets (Teams Below 1st Apron, 2024-25)</h3>
    <table class="ref-table">
      <thead><tr><th>Outgoing Salary</th><th>Max Incoming Formula</th></tr></thead>
      <tbody>
        <tr><td class="mono">$0 – $7,518,250</td><td class="mono">200% + $250,000</td></tr>
        <tr><td class="mono">$7,518,251 – $30,073,000</td><td class="mono">Outgoing + $7,500,000</td></tr>
        <tr><td class="mono">$30,073,001+</td><td class="mono">125% + $250,000</td></tr>
      </tbody>
    </table>
  `,
  holds: `
    <h3 class="ref-section-title">Free Agent Cap Holds</h3>
    <table class="ref-table">
      <thead><tr><th>Free Agent Type</th><th>Prior Salary</th><th>Cap Hold Multiplier</th></tr></thead>
      <tbody>
        <tr><td>Full Bird</td><td>At or above Avg Salary</td><td class="mono">150% (never &gt; Max)</td></tr>
        <tr><td>Full Bird</td><td>Below Avg Salary</td><td class="mono">190%</td></tr>
        <tr><td>Full Bird (after 4th-yr Rookie Scale)</td><td>At or above Avg Salary</td><td class="mono">250%</td></tr>
        <tr><td>Full Bird (after 4th-yr Rookie Scale)</td><td>Below Avg Salary</td><td class="mono">300% (never &gt; Max)</td></tr>
        <tr><td>Declined 3rd/4th-yr Rookie Option</td><td>N/A</td><td>Declined option year's salary</td></tr>
        <tr><td>Early Bird</td><td>Any</td><td class="mono">130% (min: Vet Min; or QO if RFA)</td></tr>
        <tr><td>Non-Bird</td><td>Any</td><td class="mono">120% (min: Vet Min)</td></tr>
        <tr><td>Unsigned 1st-Round Pick</td><td>N/A</td><td class="mono">120% of Rookie Scale</td></tr>
        <tr><td>Incomplete Roster (&lt;12 players)</td><td>N/A</td><td class="mono">(12 − count) × 0-YOS Min</td></tr>
      </tbody>
    </table>
    <h3 class="ref-section-title">Maximum Salary Tiers</h3>
    <table class="ref-table">
      <thead><tr><th>Years of Service</th><th>Standard Max</th><th>Notes / Supermax</th></tr></thead>
      <tbody>
        <tr><td class="mono">0–6 YOS</td><td class="mono">25% of Cap (or 105% prior)</td><td>5th-Yr Eligible hits <strong>30%</strong> with All-NBA / DPOY / MVP</td></tr>
        <tr><td class="mono">7–9 YOS</td><td class="mono">30% of Cap (or 105% prior)</td><td>Designated Vet ('Supermax') hits <strong>35%</strong> w/ criteria &amp; loyalty</td></tr>
        <tr><td class="mono">10+ YOS</td><td class="mono">35% of Cap (or 105% prior)</td><td>No performance criteria required</td></tr>
      </tbody>
    </table>
  `,
  calendar: `
    <h3 class="ref-section-title">Key Annual CBA Calendar Dates</h3>
    <table class="ref-table">
      <thead><tr><th>Date</th><th>CBA Milestone</th></tr></thead>
      <tbody>
        <tr><td class="mono">Day after Finals</td><td>Teams may negotiate with their OWN free agents; QO window opens</td></tr>
        <tr><td class="mono">June 24 / 25</td><td>Deadline to exercise option if declining makes player an RFA</td></tr>
        <tr><td class="mono">June 29 (5 PM ET)</td><td>Team/Player Option deadline; last day to tender Qualifying Offer</td></tr>
        <tr><td class="mono">June 30 (6 PM ET)</td><td>Free agent negotiations open league-wide; BRI split announced</td></tr>
        <tr><td class="mono">July 1 – July 6</td><td>July Moratorium (official signings &amp; trades unlock July 6, 12:01 PM ET)</td></tr>
        <tr><td class="mono">July 13</td><td>Last day team can unilaterally pull a Qualifying Offer</td></tr>
        <tr><td class="mono">August 31</td><td>Last day to waive-and-stretch across full remaining term</td></tr>
        <tr><td class="mono">October 1</td><td>RFA Qualifying Offer expires (unless extended); Training Camp opens</td></tr>
        <tr><td class="mono">Day before Season</td><td>Rosters trimmed to 15+3 (5 PM ET); Rookie Scale / Vet extensions due</td></tr>
        <tr><td class="mono">October 31</td><td>3rd &amp; 4th-year Rookie Scale Team Options due</td></tr>
        <tr><td class="mono">December 15</td><td>Summer Free Agents become trade-eligible</td></tr>
        <tr><td class="mono">Jan 5 / Jan 7</td><td>Jan 5: 10-Day contracts open | Jan 7 (5 PM ET): Contracts guarantee</td></tr>
        <tr><td class="mono">January 15</td><td>Bird/Early Bird FAs (&gt;120% raise over cap) trade-eligible; DPE application deadline</td></tr>
        <tr><td class="mono">February 6 (typ.)</td><td>NBA Trade Deadline; Feb 7 exceptions begin prorating</td></tr>
        <tr><td class="mono">Feb 28 / Mar 1 / Mar 3 / Mar 10</td><td>Feb 28: Last renegotiation | Mar 1 (11:59 PM): Playoff waiver cutoff | Mar 3: Two-Way deadline | Mar 10: DPE expires</td></tr>
      </tbody>
    </table>
  `
};
