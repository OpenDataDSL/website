---
title: A Day in the Power Grid
description: An interactive ENTSO-E insight report built with Claude on the OpenDataDSL platform. See what it shows and how it was made.
hide_table_of_contents: true
---

import { Feature, NextButton } from '/src/components/Features.js'
import { InsightGallery } from '/src/components/InsightGallery.js'
import {Demo} from '/src/components/Forms.js';

export const IMG = '/img/insights/day-in-the-grid/';

export const shots = [
	{ src: IMG + '01-overview.jpg', tab: 'Overview', title: 'One delivery day, four questions', text: 'Pick a country and a day. The report answers how much power was needed, where it came from, what it cost and what happened when plans and reality differed.' },
	{ src: IMG + '02-six-chapters.jpg', tab: 'Overview', title: 'The day in six chapters', text: 'Demand, prices, battery value, neighbouring markets, forecast accuracy and grid stress, each summed up in one card with the day behind it.' },
	{ src: IMG + '03-generation-and-price.jpg', tab: 'Overview', title: 'Generation, demand and price', text: 'Every source stacked against the load, the share of each source, and the day-ahead price set against the renewable share.' },
	{ src: IMG + '04-who-powered-the-day.jpg', tab: 'Demand & Generation', title: 'Who powered the day?', text: 'Each source as a symbol that fills up with its share, with its output through the day and its strongest quarter hour.' },
	{ src: IMG + '05-demand-and-generation.jpg', tab: 'Demand & Generation', title: 'Load, residual load and storage', text: 'Actual load against forecast, demand not covered by wind and solar, and when pumped storage charged and released.' },
	{ src: IMG + '06-prices.jpg', tab: 'Prices', title: 'When was power cheap?', text: 'Six four-hour blocks of the day, base and peak prices and capture prices for solar and wind, against a 7, 30 or 90 day history.' },
	{ src: IMG + '07-battery.jpg', tab: 'Battery', title: 'What could a battery have earned?', text: 'Set the power, duration and efficiency. The report works out one charge and discharge cycle on day-ahead prices for six storage durations.' },
	{ src: IMG + '08-markets.jpg', tab: 'Markets & Flows', title: 'Neighbouring markets', text: 'The selected zone against its neighbours: who paid more, for how many hours, and the largest price gap of the day.' },
	{ src: IMG + '09-country-map.jpg', tab: 'Country picker', title: 'Europe at a glance', text: 'The average day-ahead price of every country on the map. Click one to load its day.' },
	{ src: IMG + '13-forecast-accuracy.jpg', tab: 'Forecasts', title: 'How close were the plans to reality?', text: 'Load, residual load, solar and wind forecasts scored against what actually happened, each with its gap through the day.' },
	{ src: IMG + '14-forecast-plan-and-reality.jpg', tab: 'Forecasts', title: 'Forecast against actual', text: 'Solar, onshore and offshore wind: the forecast as a dashed line, the actual as a solid one, with the hours above and below forecast shaded.' },
	{ src: IMG + '10-grid-and-reserves.jpg', tab: 'Grid & Reserves', title: 'How stable was the grid?', text: 'Imbalance prices against day-ahead, the gap between them, and imbalance volumes by direction.' },
	{ src: IMG + '11-compare.jpg', tab: 'Compare', title: 'Two countries side by side', text: 'Demand, renewable, wind and solar share for the selection and any other country on the same day.' },
	{ src: IMG + '12-trends.jpg', tab: 'Trends', title: 'How unusual was this day?', text: 'Where the day stands against the days before it, on average, highest and lowest price, price gap and evening price.' },
];

<Feature title="A Day in the Power Grid" slogan="An interactive ENTSO-E insight report, built with Claude on the OpenDataDSL platform" shot="/img/insights/day-in-the-grid/01-overview.jpg" />

<section className="section">
	<h1>Choose a country and a delivery day, and see the whole story of that day in the European power market: demand, generation, prices, flows, forecasts and grid stress, in plain language and live from ENTSO-E data.</h1>
</section>

<section className="section">
	<div className="container">
		<h2>What the Report Shows</h2>
		<p>Nine tabs, each built around one question. Click any screenshot to see it full size.</p>
		<InsightGallery items={shots} />
		<p className="feature-caption" style={{marginTop: "28px"}}>Screenshots show Germany and Luxembourg on 17 December 2026, and on 22 December 2026 for the Forecasts tab.</p>
	</div>
</section>

<section className="section section_alt">
	<div className="container">
		<h2>Built for People, Not Just Analysts</h2>
		<p>The ENTSO-E Transparency Platform publishes a huge amount of data. This report turns it into something anyone in an energy business can read in a few minutes.</p>
		<div className="orange_grid">
			<div className="orange_item">
				<h4>Plain Questions</h4>
				<h5>Every tab starts with a question.</h5>
				<p>How much power was needed? When was it cheap? How close were the plans to reality? The answer comes first, in a sentence, with the charts below to back it up.</p>
			</div>
			<div className="orange_item">
				<h4>How to Read Each Chart</h4>
				<h5>A short note beside every visual.</h5>
				<p>Each chart says what its colours and lines mean, and ends with a finding worked out from the data, such as the cheapest and most expensive quarter hour.</p>
			</div>
			<div className="orange_item">
				<h4>Any Country, Any Day</h4>
				<h5>Change the selection and it all updates.</h5>
				<p>Pick a country from the list or the map, step through delivery days, and compare it with a neighbour. The history window switches between 7, 30 and 90 days.</p>
			</div>
			<div className="orange_item">
				<h4>Live Data</h4>
				<h5>Read from the platform when you open it.</h5>
				<p>The report reads the ENTSO-E series stored in OpenDataDSL each time it runs, so the latest delivery day is always there without anyone rebuilding it.</p>
			</div>
			<div className="orange_item">
				<h4>Nothing Hidden</h4>
				<h5>Every figure traces back to its data.</h5>
				<p>Each section lists the ODSL input series behind it, so an analyst can open the exact data a chart was drawn from and check it.</p>
			</div>
			<div className="orange_item">
				<h4>What If, Built In</h4>
				<h5>A battery calculator on real prices.</h5>
				<p>Enter a battery's power, duration and round-trip efficiency, and see what it could have earned on the day and across the history window.</p>
			</div>
		</div>
	</div>
</section>

<section className="section">
	<div className="container">
		<h2 id="how-it-was-made">How It Was Made</h2>
		<div className="story_content">
			<div className="story_text">
				<h3>A Conversation, Not a Project</h3>
				<p>This report was built by Dr. Anja Vinzelberg using Claude connected to OpenDataDSL through our MCP server. There was no development project, no specification document and no handover to an IT team.</p>
				<p>Claude could see what the platform holds: the ENTSO-E series already loaded and kept up to date in OpenDataDSL, from load and generation to prices, cross-border flows, forecasts and imbalance. She described what she wanted to understand about a day in the grid, and Claude found the right data, worked out the calculations and wrote the report.</p>
				<p>Then came the part that made it good: many rounds of looking at the result and asking for more. Make the summary clearer. Add a battery. Show the neighbours. Explain how to read this chart. Each round took minutes, and each version could be opened in the portal straight away.</p>
			</div>
			<div className="story_text">
				<h3>What Sits Underneath</h3>
				<p><b>The data:</b> ENTSO-E Transparency Platform data, loaded and maintained by OpenDataDSL, alongside any other data in your account.</p>
				<p><b>The connection:</b> the OpenDataDSL MCP server gives Claude secure access to the platform with your own sign-in and permissions: finding data, reading it, and saving work back.</p>
				<p><b>The report:</b> a template stored on the platform, drawing its charts with live data each time it is opened, and published as an insight report in the portal for everyone with access.</p>
				<p><b>The result:</b> a report that lives with your data, is kept and secured like the rest of the platform, and can be changed the same way it was made, by asking.</p>
				<h4>From Question to Published Report, in Conversation</h4>
			</div>
		</div>
	</div>
</section>

<section className="section section_alt section_lfo">
	<div className="container">
		<h2>You Can Do the Same</h2>
		<p>The same approach works for any data you hold in OpenDataDSL.</p>
		<div className="blue_grid">
			<div className="blue_item">
				<h4>1. Connect Claude</h4>
				<p>Add the OpenDataDSL MCP server to Claude and sign in with your OpenDataDSL account. Claude can then see the data you are allowed to see, and nothing more.</p>
			</div>
			<div className="blue_item">
				<h4>2. Start With a Question</h4>
				<p>Describe what you want to understand, for your market and your data: weather against demand, a curve against its history, your own positions against the market.</p>
			</div>
			<div className="blue_item">
				<h4>3. Iterate Until It Is Right</h4>
				<p>Look at the result, say what to change, and repeat. When it reads right, it is saved as an insight report in the portal for your team.</p>
			</div>
		</div>
	</div>
</section>

<section className="section">
	<div className="container" style={{textAlign: "center"}}>
		<h2>Build Your Own Insight Report</h2>
		<p style={{fontSize: "1.2rem", marginBottom: "40px"}}>Book a demo and we will show you this report on live data, then start one on yours.</p>
		<a href="/contact" className="cta_button" style={{background: "#1f5fbf", color: "white"}}>Book a Demo</a>
		<NextButton link="/features/fusion" text="Fusion AI" />
	</div>
</section>

<section className="section">
	<div className="container">
		<h2>Data Source</h2>
		<p>Data source: <a href="https://transparency.entsoe.eu" target="_blank" rel="noopener">ENTSO-E Transparency Platform</a>. The data is loaded and maintained in OpenDataDSL and used in line with the ENTSO-E Transparency Platform terms and conditions. The calculations, findings and presentation in this report are by OpenDataDSL; ENTSO-E has not reviewed or endorsed them.</p>
	</div>
</section>

<Demo />
