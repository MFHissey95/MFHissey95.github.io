# Enterprise AI sales
How to design a paid enterprise AI pilot
Before signing a paid AI pilot, agree on the decision the buyer will make, the comparison group, the work covered by the fee and the cost of continuing after the test.

I’d like to suggest a small amendment to the question, “Could we run a pilot for a month?”

Which month?

I spent a good deal of time at <a href="markopolo.html">Markopolo AI</a> thinking about how to sell marketing technology to US retailers. If you’re proposing a test of an AI marketing product, the difference between October and November is going to come up fairly quickly. I’d be very reluctant to take credit for the existence of Black Friday.

## What does the pilot fee cover?

Suppose a merchant wants to decide which customers should get a reminder to place a second order. The merchant already sends an email 30 days after the first purchase. We think we can do a better job choosing when to send it and whom to leave alone.

I’d price a specific piece of work. Connect one storefront, check that purchases and returns arrive correctly, set up the two versions of the campaign, monitor them and give the merchant a recommendation. I’d identify who approves the copy, who can stop the sends and who will supply the order costs we’ll need to calculate margin.

If we discover halfway through that purchases made in stores also need to be matched, I’d want to know whether the merchant expected that work to be included. Ideally, I’d like to know before I send the proposal.

## What would I put in the agreement?

Here’s an illustrative brief. The timing would depend on how frequently the merchant’s customers actually reorder.

> For four weeks, we’ll randomly assign eligible first-time buyers to the merchant’s existing reminder or the new timing model. Each customer stays in the same group throughout. Both groups get the same offer. We’ll measure contribution per customer over 60 days from their first order and track unsubscribes and complaints. The merchant can pause either campaign at any time.

Notice how long our one-month pilot has become. The last person to buy in week four gets the same 60 days as the person who bought on Monday morning in week one. If returns come in later, the finance team may need longer still.

Before we sign, I’d ask the analyst to work out how many buyers we need to detect an improvement large enough to justify the fee. If we’re unlikely to get that many, I’d narrow the question to whether we can run the campaign reliably. I’d be very explicit about the limits of what we could conclude about sales.

## How do you get from a pilot to an annual contract?

Send the annual price with the pilot proposal. Show the buyer what they’d pay in a quiet month and over the holidays, what happens to the pilot fee and how much it costs to add another storefront.

Then try the arithmetic in reverse. If the software costs an illustrative $24,000 a year and the merchant has 80,000 eligible customers annually, the campaign needs to generate an extra 30 cents per eligible customer just to cover the subscription. There’s still implementation and staff time to account for.

If the economics hold up, I’d expand in stages and keep a way to return to the original campaign. <a href="https://martinfowler.com/bliki/CanaryRelease.html">Canary Release</a> describes how software teams limit the impact of a change by introducing it to a small share of users first. I’d borrow that idea for the rollout and keep the randomized comparison for measuring the effect.

I want the person approving the budget to know when they’ll get an answer, what they’re buying in the meantime and what would persuade us both to stop. It makes for a much easier conversation when the invoice arrives.

# US market entry
How to choose a US market for a B2B software company
Choose a first US customer segment by testing the same use case with several buyers. Compare who can supply the data, authorize a test and put the product to work.

I’m American. I live in New York. I joined <a href="markopolo.html">Markopolo AI</a> to build the North American business. You’d have thought I’d have been able to manage a fairly straightforward question about which American retailers we ought to sell to.

I could have given you a very long list. In fact, with Clay, I could have given you an exceptionally long list.

The difficulty was that I could put two companies selling practically identical products next to one another in a spreadsheet and have very little idea whether I could sell to them in remotely the same way.

## What makes two retailers part of the same market?

At Markopolo, I developed separate plans for growing Shopify merchants and larger direct-to-consumer retailers. Here’s one way I’d explain why.

Say I’ve bought a bag of coffee from you. A month goes by and you’d quite like me to buy another. When should you get in touch?

If you’re selling almost exclusively through your website, we can pull up the order history together. Shopify’s <a href="https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports">customer cohort report</a> groups customers by when they first ordered and lets a merchant look at repeat purchasing over time. I’d ask you to show me what happened to the people who first bought coffee in September.

If you also have a shop around the corner from my apartment, there’s a distinct possibility I’ve been in twice since then. As far as your email platform is concerned, I appear to have gone off coffee altogether.

I’m now asking who can match a transaction in the shop to an online customer, how often that information gets updated and which system decides whether to send the email. My second meeting may well be with somebody in data engineering.

## How would you test a US market before hiring a sales team?

I’d give each group the same brief. Show me the last time you tried to get a customer to place a second order. Who chose the timing? How did you know they hadn’t bought again? Could we look at a few examples together?

At Markopolo, I used RB2B and Clay to research accounts, identify the relevant people and decide whom to contact first. I’d use Claude to challenge my reasoning for grouping accounts together and Codex to check a spreadsheet export for duplicate companies. Neither can tell me whether the person who answered my email can change the campaign. That goes in my notes after we’ve spoken.

For each conversation I’d record the first person I spoke to, who else had to get involved, what they were willing to show me and the earliest date we could test a change. I’d keep a separate column for introductions the founders made personally. I’m delighted to have them. I’d just like to know how many I can reasonably expect next month.

## Which segment deserves the next month of your time?

Suppose three smaller merchants can each show you their existing campaign, agree to hold back a comparison group and start next week. One large retailer is interested in a much bigger contract but needs a new integration. I’d ask how many other retailers could use that integration, what they’d pay and whether any of them have actually asked for it.

I might very well go with the larger retailer. If we need six months of engineering time to do it, though, I’d like that to be a decision the founders and I make together. I’d hate for them to find out by reading the notes on a calendar invitation entitled “Quick sync.”

# B2B product marketing
How to build a business case a buyer can share
A B2B business case should let a buyer explain what will change, replace your assumptions with their figures and show finance which expenses will actually fall.

One of the more awkward questions you can ask somebody who’s just presented you with an extremely impressive return on investment is which line of next year’s budget they’d like you to reduce.

I say this as somebody who’s built the calculator.

At <a href="brightmine.html">Brightmine</a>, I built an ROI model that international sales teams could use to put multiple HR products into a single proposal. I also trained the teams on how to use it. The arithmetic was fairly straightforward. Establishing how many times we’d counted the same hour of somebody’s working day took a little more thought.

## Where does double counting creep into an ROI calculation?

Imagine an employment policy changes. Somebody in HR researches it, drafts an amendment and sends it to counsel. The lawyer reviews the language, sends it back and HR updates the relevant handbooks.

Ask HR how long the update took and they may quite reasonably include the time they spent going back and forth with counsel. Ask about the legal review separately and you may get a very familiar account of Tuesday afternoon.

I’d have both people walk me through the same amendment. Two people on a half-hour call have spent an hour between them. One person describing the same half-hour call under two different headings has still only spent half an hour. It’s a remarkably easy distinction to lose once everybody’s gone back to their respective offices and you’re adding up the columns.

## How do you put a dollar value on time saved?

Here’s a deliberately simple example, using illustrative figures. An HR team handles 120 reviews a month. The buyer estimates that a new process could save 15 minutes per review.

> 120 reviews × 15 minutes ÷ 60 = 30 staff hours a month. At a fully loaded cost of $60 an hour, that’s $1,800 of staff time, or $21,600 a year.

I’d be perfectly happy putting that calculation in a proposal. I’d hesitate to put $21,600 under “annual budget savings” if everybody’s salary is going to remain exactly as it was.

The UK government’s <a href="https://www.gov.uk/government/publications/the-government-efficiency-framework/government-efficiency-framework-gef-summary-key-definitions-and-criteria-guide">Government Efficiency Framework</a> draws a useful distinction between benefits you can value in money and savings that actually release cash. In this example, I’d ask what HR could do with those 30 hours. Could they bring work back in-house that they currently pay an outside firm to do?

If the buyer can identify $12,000 in annual invoices they’d eliminate, and the software and implementation together cost $9,000 in year one, the first-year cash benefit is $3,000, assuming a full year of savings. If those same hours are going to be spent doing the work in-house, please don’t add the $21,600 back in.

## What should the buyer forward to finance?

I’d put the recommendation, the cost, when the savings begin and the source of each figure on one page. I’d attach the working spreadsheet and leave the assumptions editable. Then I’d ask the buyer to change the figure they have the least confidence in.

In our example, leaving just a quarter of those outside invoices in place wipes out the entire first-year cash benefit. I’d much rather know which invoices are going away than spend another afternoon fiddling with the hourly rate.

I learned a related lesson writing <a href="theguarantors.html">product materials for TheGuarantors</a>. A leasing team and a renter can be looking at exactly the same product and have very different questions about what happens next. Your contact in HR and the person approving the expenditure are entitled to the same consideration.

Give HR the time back. Give finance the invoices.

# Revenue operations
How to build a sales pipeline around buyer actions
I use lead scores to decide whom to call. I move a deal forward in the CRM when the buyer does something that brings a purchase closer, and I record what they did, who owns the next decision and when we’ll revisit it.

In October of 2025, I built what I rather grandly called an “Opportunity Thermometer” in Clay.

I could tell you whether a property management company was hiring leasing agents, whether it had recently acquired a building and whether a nearby university was having trouble housing its incoming class. I could tell you which person at the company I thought would be most receptive to hearing from me. I could even draft an email explaining why I was getting in touch.

What I couldn’t tell you, with any degree of certainty, was whether this person had the faintest idea who I was.

I’m quite proud of that workbook, incidentally. I’d take issue with the name I gave the column.

## What does a lead score actually tell you?

I’d done <a href="theguarantors.html">product marketing work for TheGuarantors</a> earlier that year. A few months later, for an independent Clay assignment, I used the company as the premise for a student housing exercise. I never sent it to TheGuarantors.

Suppose you’re trying to sell rent coverage to a landlord in a college town. You read that the local university has admitted its largest class in years. Wonderful. Then you read that the university has just opened two new dormitories.

I’d be considerably more interested in the second article if I’d already read the first.

I built tables for universities, real estate companies and the people who worked at them. I wanted a new residence hall to count against my hypothesis that more students would be looking for apartments off campus. Otherwise, I’d have built a fairly elaborate way of congratulating myself every time a university issued a press release.

I spent an inordinate amount of time trying to match cities and states across those tables to save a few Clay credits. I eventually used Clay’s location standardization. The more interesting problem surfaced when I tried to generate the emails.

Some of my hottest prospects had no relevant university news whatsoever. Hiring and company expansion had pushed them up the list. I’d asked the AI to write to them about local student housing demand. On what basis, exactly?

I filtered those rows out of that particular sequence. I still had a perfectly good reason to research the company. I’d lost the premise of my email.

## When does a lead become a sales opportunity?

A few weeks later, a canceled flight landed me at an e-commerce conference and, in a fairly roundabout way, in a new job. I wrote about that in <a href="https://www.linkedin.com/pulse/serendipity-why-i-joined-markopolo-ai-part-michael-hissey-nhide">On Serendipity</a>.

As the first North American GTM hire at <a href="markopolo.html">Markopolo AI</a>, I had to decide which inquiries warranted a call, who should make it and what on earth we were going to say to a retailer that already had a perfectly serviceable marketing automation platform.

I used Clay to combine website activity from RB2B with research on the company and the individual. I built separate scoring components for industry, company size, geography, the person’s role, indications of interest and the quality of the data. I wrote different email and LinkedIn sequences depending on the result.

That work helped me decide how to spend Tuesday morning. It would have been a stretch to use it to tell the founders how much business we’d close by the end of the quarter.

Consider two versions of the same retail opportunity. In the first, a director of retention visits our website, takes a demo and asks me to send a deck. In the second, she tells me her team is sending discounts to people who’ve already bought the item in a store. She asks the colleague responsible for point-of-sale data to join us on Thursday and bring a few examples.

I’d send the deck in either instance. I’d open an opportunity for the second one. We have a problem the buyer wants to solve, someone willing to do the work and a date on which we expect to learn something consequential.

There’s a wrinkle here. In <a href="https://6sense.com/science-of-b2b/2024-buyer-experience-report">6sense’s 2024 survey of 2,509 B2B buyers</a>, 81% said they’d chosen a preferred vendor before speaking with sales. The first retailer could be considerably further along than I realize. She could also be collecting the third quote she needs to buy from somebody else. My CRM should reflect how much I know about <em>our</em> chances of winning her business.

## Which buyer actions should move a deal forward?

Here’s how I’d set up a B2B sales pipeline in a CRM. I’d keep account research, outbound activity and unqualified meetings in a separate prospecting view. I want to be able to see that work, particularly when I’m doing it myself.

<table class="buyer-stages"><caption>Sales stages and the evidence I’d record</caption><thead><tr><th scope="col">Stage</th><th scope="col">What the buyer did</th><th scope="col">What I’d ask next</th></tr></thead><tbody><tr><th scope="row">Qualified</th><td>Described a specific problem and agreed to investigate it with us.</td><td>Who deals with it today, and what does it cost them?</td></tr><tr><th scope="row">Evaluation</th><td>Supplied examples, assigned a technical owner or agreed on a test.</td><td>What result would justify changing the current process?</td></tr><tr><th scope="row">Commercial review</th><td>Reviewed the results and asked for terms covering a defined rollout.</td><td>Who can approve that spend?</td></tr><tr><th scope="row">Approval</th><td>Started the required budget, procurement or legal review.</td><td>What’s outstanding, and who can resolve it?</td></tr><tr><th scope="row">Closed won</th><td>Signed a binding order or agreement.</td><td>What did they actually buy, and who owns implementation?</td></tr></tbody></table>

A buyer can skip a stage. A buyer can also go backwards. If the person sponsoring a project leaves, I’d like to know who inherited the budget before I leave the deal in the forecast.

In particular, I’d retire “Proposal sent” as a sales stage. I can send you a proposal this afternoon. I doubt you’d appreciate appearing in my forecast tomorrow morning.

## What happens when the person with the problem can’t fix it?

At Markopolo, I worked on proposals for payment partners. A payment provider could tell us that a shopper had abandoned a transaction. That still left a rather important question. Who could actually get in touch with the shopper?

Imagine a merchant has already scheduled a follow-up email. If the provider and the merchant each send one, we’ve managed to turn a single abandoned checkout into two reminders for the same pair of trousers.

I’d ask the person running the partnership to bring the merchant’s retention lead into the conversation. If the two teams could walk me through who would send the message and how they’d suppress the duplicate, I’d have something worth adding to the opportunity record.

<a href="https://www.gong.io/resources/guides/the-data-backed-guide-to-multi-threading-and-team-selling">Gong’s analysis of sales interactions</a> found 67% more contacts in won deals than in lost ones. I wouldn’t infer from that finding that copying three more people on an email improves my odds. I would, however, make room in the CRM for the name of the person who can authorize a change to the product.

## Where do Clay, Claude and Codex fit into sales?

When I worked at <a href="ovationcxm.html">Boomtown, now OvationCXM</a>, I was already comparing LinkedIn activity, Google Analytics traffic and opportunities in Salesforce. At <a href="brightmine.html">Brightmine</a>, I built an ROI calculator and trained sales teams to walk through the assumptions with a buyer. I’d also studied data analytics at UC Berkeley Extension.

I mention this because I’ve spent a fair amount of time since then deliberately learning Clay, Claude and Codex. Frankly, I think hands-on experience with these tools is a prerequisite for leading a go-to-market team today. I wanted to be able to build the thing I was asking somebody else to use.

I use Clay for account research and scoring. I’ve used Claude to work through how to structure an outreach program and document the decisions behind it. I’m using Codex to build this very website. One of the more useful things I’ve asked it to do is go back through my old work and check what I actually did against what I’d written about it.

That last exercise is remarkably similar to a pipeline review.

In a <a href="https://www.hbs.edu/ris/download.aspx?name=24-013.pdf">field experiment involving 758 consultants</a>, researchers found that people using GPT-4 completed certain tasks about 25% faster. On a task deliberately chosen to fall outside the model’s capabilities, they were 19 percentage points less likely to get the answer right. It was a consulting experiment, so I wouldn’t borrow either number for a sales productivity forecast. I’d borrow the experimental design.

Take ten deals you know well. Give an approved AI tool suitably anonymized notes. Ask it to identify the last thing the buyer did, quote the evidence and flag any missing owner or date. Compare its answers with yours. Include a deal where you promised to follow up on Friday and the buyer promised absolutely nothing. See who the model thinks has an appointment.

## What should you write in the CRM after a sales call?

For the retailer I mentioned earlier, this is the note I’d want a colleague to find if I were out sick on Thursday.

> Example CRM note
> The retention director brought in the point-of-sale analyst to check whether store purchases reach the campaign system before discounts go out. The analyst will bring three examples on Thursday. If the purchases already arrive in time, we need to find out why the campaign ignores them before we propose an integration.

If Thursday comes and goes, I record what happened. If the project is on hold until a software release, I record who owns the release and when to check back. If nobody on the buyer’s side is still pursuing it, I take it out of the active forecast.

And if I’m tempted to leave it there, I try a little editing exercise. I go through the update and cross out every sentence in which I’m the subject.

Occasionally, to my considerable annoyance, I’m left with a blank page.
