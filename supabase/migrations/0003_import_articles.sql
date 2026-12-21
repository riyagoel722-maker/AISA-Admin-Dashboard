-- Migrate existing AISA articles into the CMS (safe to re-run)
insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values ('how-to-find-tasks-worth-automating','How to Find the Tasks in Your Business That Are Worth Automating','A simple way to list your repetitive work, score each task and pick a first automation that saves time without creating new risks.','<p>Most businesses don&#39;t struggle to find automation tools. They struggle to decide <strong>what to automate first</strong>. Picking the wrong task wastes setup time, and automating a broken process just produces mistakes faster.</p>
            <p>This guide gives you a simple, repeatable way to choose.</p>
            <h2 id="start-with-a-one-week-task-log">Start with a one-week task log</h2>
            <p>For one normal week, write down every task you or your team repeat. Keep it rough: a shared spreadsheet with four columns is enough.</p>
            <table>
            <thead>
            <tr>
            <th>Task</th>
            <th>How often</th>
            <th>Roughly how long</th>
            <th>Who does it</th>
            </tr>
            </thead>
            <tbody><tr>
            <td>Copy web enquiries into the CRM</td>
            <td>Daily</td>
            <td>10 minutes</td>
            <td>Sales</td>
            </tr>
            <tr>
            <td>Send invoice reminders</td>
            <td>Weekly</td>
            <td>30 minutes</td>
            <td>Finance</td>
            </tr>
            </tbody></table>
            <p>Don&#39;t judge the tasks yet. The goal is an honest list.</p>
            <h2 id="score-each-task-with-four-questions">Score each task with four questions</h2>
            <p>Give each task a score from 1 to 3 for each question:</p>
            <ol>
            <li><strong>Is it repetitive?</strong> Does it follow the same steps most of the time?</li>
            <li><strong>Is it rule-based?</strong> Could you write the steps down for a new colleague?</li>
            <li><strong>Is the input digital?</strong> Does the information already live in email, forms, spreadsheets or apps?</li>
            <li><strong>Is a mistake low-risk?</strong> If the automation gets it wrong once, is the damage small and easy to fix?</li>
            </ol>
            <p>Tasks with the highest total are usually your best first candidates.</p>
            <h2 id="where-ai-fits-and-where-it-doesnt">Where AI fits, and where it doesn&#39;t</h2>
            <p>Traditional automation follows fixed rules: <em>when a form is submitted, create a contact</em>. AI becomes useful when a step needs some interpretation, such as summarising an email, sorting enquiries by topic or drafting a first reply.</p>
            <p>A good rule of thumb: <strong>use fixed rules wherever you can, and AI only for the steps that need judgement.</strong> Keep a person in the loop for anything customer-facing or financial until you trust the results.</p>
            <h2 id="pick-one-small-win">Pick one small win</h2>
            <p>Choose one task that scores well and can be automated end to end in an afternoon. Write down how long it takes today, so you can compare it honestly afterwards.</p>
            <p>Small, visible wins build confidence and teach you how your tools behave before you automate anything important.</p>
            <h2 id="quick-checklist">Quick checklist</h2>
            <ul>
            <li>Log repetitive tasks for one week</li>
            <li>Score them on repetition, rules, digital input and risk</li>
            <li>Use rules first and AI only where judgement is needed</li>
            <li>Start with one low-risk task and measure before and after</li>
            </ul>','published',2,'2026-12-16')
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug='how-to-find-tasks-worth-automating' and c.slug='business-automation' on conflict do nothing;

insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values ('how-to-evaluate-an-ai-tool-before-paying','How to Evaluate an AI Tool Before You Pay for It','A practical checklist for judging any AI tool on your own tasks: purpose, output quality, limits, data handling and real value for money.','<p>New AI tools launch every week, and many look impressive in a demo. The only test that really matters is how a tool performs on <strong>your</strong> work. This checklist helps you find out before you commit to a subscription.</p>
            <h2 id="1-define-the-job-first">1. Define the job first</h2>
            <p>Write one sentence describing the task you want help with, such as <em>&quot;turn meeting notes into a client-ready summary&quot;</em>. If you can&#39;t describe the job, no tool will feel worth paying for.</p>
            <h2 id="2-test-with-your-own-material">2. Test with your own material</h2>
            <p>Use real examples from your work, with anything confidential removed. Run the same three to five examples through each tool you are comparing, so the results are fair.</p>
            <h2 id="3-judge-the-output-honestly">3. Judge the output honestly</h2>
            <p>For each result, ask:</p>
            <ul>
            <li>Is it <strong>accurate</strong>? Check any facts, figures and names.</li>
            <li>Is it <strong>usable</strong> as is, or does it need heavy editing?</li>
            <li>Is it <strong>consistent</strong> if you run the same request again?</li>
            </ul>
            <h2 id="4-check-the-limits-on-the-free-plan">4. Check the limits on the free plan</h2>
            <p>Free plans often limit usage, features or output quality. Read the pricing page and note exactly what changes when you upgrade, so you&#39;re comparing like with like.</p>
            <h2 id="5-read-the-data-and-privacy-terms">5. Read the data and privacy terms</h2>
            <p>Find out whether your inputs may be used to train models, where data is stored, and whether you can delete it. This matters most if you handle client or customer information.</p>
            <h2 id="6-work-out-the-real-value">6. Work out the real value</h2>
            <p>Compare the monthly cost with the time the tool actually saved during your test. If you can&#39;t point to a clear saving or a clear quality improvement, it&#39;s fine to wait.</p>
            <h2 id="a-simple-scoring-table">A simple scoring table</h2>
            <table>
            <thead>
            <tr>
            <th>Criterion</th>
            <th>Score (1–5)</th>
            <th>Notes</th>
            </tr>
            </thead>
            <tbody><tr>
            <td>Fits the job</td>
            <td></td>
            <td></td>
            </tr>
            <tr>
            <td>Output quality</td>
            <td></td>
            <td></td>
            </tr>
            <tr>
            <td>Ease of use</td>
            <td></td>
            <td></td>
            </tr>
            <tr>
            <td>Free plan limits</td>
            <td></td>
            <td></td>
            </tr>
            <tr>
            <td>Data handling</td>
            <td></td>
            <td></td>
            </tr>
            <tr>
            <td>Value for money</td>
            <td></td>
            <td></td>
            </tr>
            </tbody></table>
            <p>Keep your notes. They make the next decision much faster.</p>','published',2,'2026-12-15')
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug='how-to-evaluate-an-ai-tool-before-paying' and c.slug='ai-tools-reviews' on conflict do nothing;

insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values ('reading-ai-announcements-critically','How to Read AI Announcements Without Getting Caught by the Hype','Separate confirmed facts from marketing and rumours when a new AI model or feature is announced, with a short checklist you can reuse.','<p>AI news moves quickly, and the first wave of coverage often mixes official facts, marketing language and speculation. A few habits make it much easier to understand what has actually changed.</p>
            <h2 id="go-to-the-original-source">Go to the original source</h2>
            <p>Start with the company&#39;s own announcement, documentation or release notes, and a research paper if there is one. Social media posts and summaries are useful for discovery, but they are not the source.</p>
            <h2 id="separate-three-kinds-of-claims">Separate three kinds of claims</h2>
            <p>When you read an announcement, sort what you see into:</p>
            <ul>
            <li><strong>Confirmed and available:</strong> you, or anyone, can use it today.</li>
            <li><strong>Announced but not yet available:</strong> promised for a later date or limited to a waitlist.</li>
            <li><strong>Rumoured or predicted:</strong> reported by others, not confirmed by the company.</li>
            </ul>
            <p>Many headlines blur these together.</p>
            <h2 id="be-careful-with-benchmark-results">Be careful with benchmark results</h2>
            <p>Benchmarks can be helpful, but they measure specific tasks under specific conditions. Check who ran the test, what was compared, and whether the results have been reproduced independently. A higher score does not automatically mean a tool is better for your work.</p>
            <h2 id="check-the-practical-details">Check the practical details</h2>
            <p>The details that matter most to businesses are often lower on the page: availability by region, pricing, usage limits, data handling and which plans include the feature.</p>
            <h2 id="wait-for-hands-on-reports">Wait for hands-on reports</h2>
            <p>Early impressions are useful, but considered reviews from people who have used a feature on real tasks usually arrive a little later. It&#39;s worth waiting for them before changing how you work.</p>
            <h2 id="quick-checklist">Quick checklist</h2>
            <ul>
            <li>Read the official announcement or documentation</li>
            <li>Label each claim: available, announced or rumoured</li>
            <li>Treat benchmarks as one signal, not a verdict</li>
            <li>Check pricing, limits, regions and data terms</li>
            <li>Look for independent, hands-on reports</li>
            </ul>','published',1,'2026-12-14')
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug='reading-ai-announcements-critically' and c.slug='ai-news-trends' on conflict do nothing;

insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values ('writing-better-prompts-for-marketing','Writing Better AI Prompts for Marketing Work','A simple prompt structure marketers can use to get more useful first drafts from AI assistants, plus the checks every draft still needs.','<p>AI assistants can speed up marketing work, but vague requests produce generic results. The difference usually comes down to how much useful context you provide.</p>
            <h2 id="use-a-simple-structure">Use a simple structure</h2>
            <p>A dependable prompt includes five parts:</p>
            <ol>
            <li><strong>Role:</strong> who the assistant should act as, e.g. <em>an experienced B2B email copywriter</em>.</li>
            <li><strong>Audience:</strong> who will read the result and what they care about.</li>
            <li><strong>Goal:</strong> what the piece should achieve.</li>
            <li><strong>Inputs:</strong> the facts, product details and key messages to use.</li>
            <li><strong>Format:</strong> length, tone, structure and anything to avoid.</li>
            </ol>
            <h2 id="an-example">An example</h2>
            <blockquote>
            <p>You are an experienced B2B email copywriter. Write a short email to existing customers of an accounting software company announcing a new reporting feature. Readers are busy finance managers. The goal is to get them to try the feature. Use these facts: [paste your notes]. Keep it under 150 words, friendly and plain-English, with one clear call to action. Don&#39;t make claims that aren&#39;t in the facts I&#39;ve given you.</p>
            </blockquote>
            <p>The last sentence matters. It reduces the chance of invented details.</p>
            <h2 id="ask-for-options-then-refine">Ask for options, then refine</h2>
            <p>Ask for three different subject lines or openings, pick the strongest, and ask for revisions in plain language: <em>&quot;shorter&quot;</em>, <em>&quot;less formal&quot;</em>, <em>&quot;lead with the benefit&quot;</em>.</p>
            <h2 id="what-every-draft-still-needs">What every draft still needs</h2>
            <ul>
            <li><strong>Fact-check</strong> every claim, number and product detail.</li>
            <li><strong>Edit for your brand voice</strong> so it sounds like you.</li>
            <li><strong>Check rights and compliance</strong>, especially for regulated industries.</li>
            <li><strong>Add what AI can&#39;t know</strong>: your real results, customer stories and opinions.</li>
            </ul>
            <p>AI is a good starting point for a draft. Your expertise is what makes it worth reading.</p>','published',1,'2026-12-12')
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug='writing-better-prompts-for-marketing' and c.slug='ai-for-marketing' on conflict do nothing;

insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values ('weekly-review-workflow-with-ai','A Simple Weekly Review Workflow Using an AI Assistant','Use an AI assistant to turn scattered notes into a clear weekly review and plan, in about thirty minutes, without handing over your judgement.','<p>A weekly review is one of the most useful habits for staying on top of work. An AI assistant can make it faster by doing the sorting and summarising, while you make the decisions.</p>
            <h2 id="step-1-gather-your-raw-notes">Step 1: Gather your raw notes</h2>
            <p>Collect what happened this week: your task list, meeting notes, key emails and anything you jotted down. Remove confidential details before you paste anything into an AI tool, and check your organisation&#39;s policy on which tools you may use.</p>
            <h2 id="step-2-ask-for-a-structured-summary">Step 2: Ask for a structured summary</h2>
            <p>Paste your notes and ask:</p>
            <blockquote>
            <p>Organise these notes into: completed work, work in progress, blocked items, and follow-ups I owe other people. Use short bullet points and don&#39;t add anything that isn&#39;t in my notes.</p>
            </blockquote>
            <h2 id="step-3-review-and-correct">Step 3: Review and correct</h2>
            <p>Read the summary carefully. AI can misread shorthand or merge separate items. Correct anything that&#39;s wrong. This step is also where you&#39;ll spot what really mattered this week.</p>
            <h2 id="step-4-plan-next-week-yourself-with-help">Step 4: Plan next week yourself, with help</h2>
            <p>Decide your top three priorities for next week. Then ask the assistant to help break each one into concrete first steps, or to draft the follow-up messages you owe.</p>
            <h2 id="step-5-keep-a-running-log">Step 5: Keep a running log</h2>
            <p>Save each weekly review in one document. Over time it becomes a useful record for performance reviews, client updates and spotting patterns in where your time goes.</p>
            <h2 id="why-this-works">Why this works</h2>
            <p>The assistant handles the tedious part, sorting and rewording, while you keep control of priorities. That balance is a good model for using AI at work more generally.</p>','published',1,'2026-12-11')
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug='weekly-review-workflow-with-ai' and c.slug='productivity-workflows' on conflict do nothing;

insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values ('what-is-a-large-language-model','What Is a Large Language Model? A Plain-English Guide','What large language models are, how they generate text, what they''re good at, and the limitations to keep in mind when you use them at work.','<p>Large language models (LLMs) power most of today&#39;s AI chat assistants. You don&#39;t need a technical background to understand the basics, and knowing them will help you use these tools more effectively.</p>
            <h2 id="the-short-answer">The short answer</h2>
            <p>A large language model is an AI system trained on very large amounts of text so that it can predict which words are likely to come next. By repeating that prediction many times, it can write answers, summaries, emails and code.</p>
            <h2 id="how-it-learns">How it learns</h2>
            <p>During training, the model is shown huge collections of text and repeatedly adjusts its internal settings to get better at predicting the next piece of text. Many models are then refined further with human feedback so they follow instructions and respond more helpfully.</p>
            <h2 id="what-llms-are-good-at">What LLMs are good at</h2>
            <ul>
            <li>Drafting and rewriting text in different styles</li>
            <li>Summarising long documents</li>
            <li>Explaining concepts at different levels of detail</li>
            <li>Brainstorming ideas and outlines</li>
            <li>Helping with spreadsheet formulas and code</li>
            </ul>
            <h2 id="important-limitations">Important limitations</h2>
            <ul>
            <li><strong>They can be confidently wrong.</strong> LLMs can produce plausible-sounding statements that are false, sometimes called &quot;hallucinations&quot;. Always verify facts that matter.</li>
            <li><strong>Their knowledge has a cut-off.</strong> Unless a tool is connected to search or your documents, it may not know about recent events.</li>
            <li><strong>They don&#39;t understand your business by default.</strong> Better context in your request usually produces better results.</li>
            <li><strong>Privacy matters.</strong> Check how a tool handles the data you enter before using it with sensitive information.</li>
            </ul>
            <h2 id="how-to-get-better-results">How to get better results</h2>
            <p>Be specific about the task, the audience and the format you want. Give examples where you can, and ask the model to say when it&#39;s unsure. Treat the output as a draft that you review, not a final answer.</p>','published',1,'2026-12-10')
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug='what-is-a-large-language-model' and c.slug='ai-guides-tutorials' on conflict do nothing;

