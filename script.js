// --- HAMBURGER MENU LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    document.querySelectorAll('.read-more-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            if (!content) return;
            const expanded = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', String(!expanded));
            button.innerText = expanded ? 'Read more' : 'Read less';
            content.hidden = expanded;
        });
    });

    if(document.getElementById('quiz-container')) { initQuiz('easy'); }
});

// --- COPY TO CLIPBOARD ---
function copyCode(buttonElement) {
    const codeWindow = buttonElement.closest('.code-window');
    const codeBlock = codeWindow.querySelector('code');
    navigator.clipboard.writeText(codeBlock.innerText).then(() => {
        const originalHTML = buttonElement.innerHTML;
        buttonElement.innerHTML = '<svg viewBox="0 0 24 24" style="fill:#22c55e;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Copied!';
        buttonElement.style.color = "#22c55e"; buttonElement.style.borderColor = "#22c55e";
        setTimeout(() => { buttonElement.innerHTML = originalHTML; buttonElement.style.color = ""; buttonElement.style.borderColor = ""; }, 2000);
    });
}

// --- GOOGLE SHEETS FORM ---
const scriptURL = 'https://script.google.com/macros/s/AKfycbye84NcR5EF3WkI1F8rDnZh8IDOZPVaBpLhNix3kLTwbU2y_76sSXtYDpdhlRTdlrRa/exec'; 
function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.innerText = 'Sending...'; submitBtn.disabled = true;
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
        .then(() => { document.getElementById('successModal').classList.add('active'); form.reset(); submitBtn.innerText = 'Send Requirement'; submitBtn.disabled = false; })
        .catch(() => { document.getElementById('successModal').classList.add('active'); form.reset(); submitBtn.innerText = 'Send Requirement'; submitBtn.disabled = false; });
}
function closeModal() { document.getElementById('successModal').classList.remove('active'); }

// --- 100 QUESTION QUIZ ENGINE ---
const quizData = {
    easy: [
        { q: "What does OMM stand for in Marketing Cloud?", options: ["Outbound Marketing Manager", "Omni-channel Messaging Module", "Outbound Mail Manager", "Optimized Mail Metric"], ans: 2, exp: "The Outbound Mail Manager (OMM) is the core engine that processes AMPScript and sends emails." },
        { q: "Which tool is best for sending 5 million identical emails immediately?", options: ["Journey Builder", "Triggered Sends", "Automation Studio", "Email Studio User-Initiated Send"], ans: 3, exp: "For instantaneous batch and blast without journey logic, User-Initiated Sends are the most performant." },
        { q: "What is the primary key equivalent in Marketing Cloud?", options: ["Contact ID", "SubscriberKey", "Email Address", "Member ID"], ans: 1, exp: "SubscriberKey is the definitive unique identifier for a contact." },
        { q: "Which Data View stores email bounce data?", options: ["_Bounce", "_Subscribers", "_Sent", "_Job"], ans: 0, exp: "The _Bounce data view records all hard and soft bounces." },
        { q: "What is the core function of Automation Studio?", options: ["Designing Email Templates", "Running multi-step ETL processes and data segmentation", "Sending 1-to-1 SMS", "Building web pages"], ans: 1, exp: "Automation Studio is the ETL workhorse of Marketing Cloud used for heavy data processing." },
        { q: "What is the primary difference between All Subscribers and Publication Lists?", options: ["All Subscribers is for SMS", "All Subscribers is the master opt-in list; Publication Lists manage specific categories", "There is no difference", "Publication Lists hold suppression data"], ans: 1, exp: "Publication Lists allow subscribers to opt-out of specific newsletters without globally unsubscribing." },
        { q: "What is a Send Classification?", options: ["A list of subscribers", "A combination of a Sender Profile, Delivery Profile, and CAN-SPAM classification", "An IP address", "A tracking report"], ans: 1, exp: "Send Classifications dictate who the email is from and how it complies with CAN-SPAM (Commercial vs Transactional)." },
        { q: "Which AMPScript function executes a triggered send?", options: ["TriggerSend()", "InvokeCreate()", "ExecuteTrigger()", "Run()"], ans: 1, exp: "InvokeCreate() is used alongside the TriggeredSend object to fire an email programmatically." },
        { q: "What defines a Commercial email under CAN-SPAM?", options: ["It contains an attachment", "It promotes a product or service", "It is sent to an internal team", "It confirms a purchase"], ans: 1, exp: "Commercial emails require an unsubscribe link; Transactional emails (like purchase receipts) do not." },
        { q: "Where do you configure IP Warming?", options: ["Journey Builder", "Setup > IP Addresses", "It is a strategic process, not a toggle setting", "Contact Builder"], ans: 2, exp: "IP warming is the strategy of slowly increasing send volume over weeks to build sender reputation." },
        { q: "What is the maximum file size for a CSV import via FTP?", options: ["20MB", "200MB", "No strict limit, though files over 2GB may require special handling", "1GB"], ans: 2, exp: "SFMC can handle massive files via FTP, unlike the UI which has a 20MB upload limit." },
        { q: "What is a Profile Attribute?", options: ["A hidden tracking pixel", "Data stored on the All Subscribers list (e.g., First Name)", "An API key", "A Journey activity"], ans: 1, exp: "Profile Attributes are legacy fields stored directly on the subscriber record." },
        { q: "What is the purpose of Content Builder?", options: ["To write SQL", "To create, manage, and share images, blocks, and templates", "To manage user roles", "To send SMS"], ans: 1, exp: "Content Builder is the centralized CMS for all Marketing Cloud assets." },
        { q: "Which feature allows you to test an email before sending?", options: ["Journey Builder", "Preview and Test", "Data Designer", "Automation Studio"], ans: 1, exp: "Preview and Test allows you to render the email against a specific subscriber record to check AMPScript." },
        { q: "What is an A/B Test?", options: ["Testing APIs", "Sending two variations of an email to a subset to see which performs better", "Testing SQL queries", "Testing SMS limits"], ans: 1, exp: "A/B testing optimizes open and click rates before sending to the remainder of an audience." },
        { q: "What does 'Is Sendable' mean for a Data Extension?", options: ["It can receive API calls", "It contains a field mapping to SubscriberKey allowing emails to be sent to it", "It is public", "It tracks opens"], ans: 1, exp: "Only Sendable DEs can be selected as an audience for an email send." },
        { q: "What is the difference between a Hard and Soft bounce?", options: ["Hard is temporary, Soft is permanent", "Hard is a permanent failure (invalid email); Soft is temporary (mailbox full)", "They are the same", "Soft bounces are for SMS"], ans: 1, exp: "SFMC will stop sending to a Hard Bounced address immediately, but will retry Soft Bounces." },
        { q: "What is the role of an FTP in SFMC?", options: ["To send emails", "To securely transfer large data files into the system for Automation Studio to process", "To host images", "To write code"], ans: 1, exp: "The Enhanced FTP is used to drop large CSVs for automated data imports." },
        { q: "What does CCPA stand for?", options: ["California Consumer Privacy Act", "Consumer Cloud Privacy Agreement", "Contact Cloud Protection Act", "Cloud Computing Privacy Agency"], ans: 0, exp: "CCPA is a major data privacy law requiring strict data deletion processes (Contact Delete)." },
        { q: "Which activity is used to extract tracking data from SFMC?", options: ["SQL Query", "Data Extract Activity", "Filter Activity", "Import Activity"], ans: 1, exp: "The Data Extract activity pulls data (like bounces or opens) into a zip file on the FTP." },
        { q: "What is an Email Studio Measure?", options: ["A ruler tool", "A legacy way to create behavioral criteria (e.g., total clicks in 30 days) without SQL", "A dashboard", "An API endpoint"], ans: 1, exp: "Measures allow declarative segmentation based on tracking data without writing queries." },
        { q: "Can a Journey be paused?", options: ["Yes", "No", "Only for 24 hours", "Only for SMS"], ans: 0, exp: "Journeys can be paused up to 14 days, queuing contacts at their current activity." },
        { q: "What is an Entry Source?", options: ["An email template", "The mechanism (e.g., DE, API, Salesforce Data) that injects contacts into a Journey", "A landing page", "A tracking pixel"], ans: 1, exp: "The Entry Source defines who enters the journey and what data comes with them." },
        { q: "What is the purpose of the 'Wait' activity?", options: ["To stop the journey", "To hold a contact for a specified duration or until a specific date before moving to the next step", "To delete data", "To write SQL"], ans: 1, exp: "Wait steps control the cadence and timing of communications." },
        { q: "Where are CloudPages hosted?", options: ["On your company website", "On external servers", "Natively within Marketing Cloud via Web Studio", "In AWS"], ans: 2, exp: "CloudPages are SFMC's native landing page builder." }
    ],
    medium: [
        { q: "Lookup() vs LookupRows(): When should you use LookupRows?", options: ["To find a single value", "When expecting multiple records to be returned", "To update a record", "For rendering speed"], ans: 1, exp: "LookupRows returns a rowset (multiple records), whereas Lookup only returns the first match." },
        { q: "In Journey Builder, what is the purpose of a High-Water Mark?", options: ["To prevent re-entry of the same record", "To limit sending volume", "To measure open rates", "To prioritize SMS"], ans: 0, exp: "Stamping a 'processed' date prevents the exact same record from being injected multiple times." },
        { q: "What is the maximum data retention period for standard Data Views?", options: ["30 Days", "6 Months", "1 Year", "Infinite"], ans: 1, exp: "Standard data views like _Open, _Click, and _Sent only retain data for exactly 6 months." },
        { q: "What is the primary difference between SSJS and AMPScript?", options: ["AMPScript is for landing pages", "SSJS processes on the client", "SSJS handles arrays/JSON better, AMPScript is faster for email personalization", "There is no difference"], ans: 2, exp: "AMPScript is optimized for OMM email rendering, while SSJS handles complex payloads." },
        { q: "What happens if a SubscriberKey changes?", options: ["The record automatically updates", "It creates a completely new, duplicate contact with no historical tracking data", "The email bounces", "Journey Builder fails"], ans: 1, exp: "SubscriberKey is immutable. Changing it creates a brand new contact." },
        { q: "Difference between Contact Delete and Subscriber Delete?", options: ["They are the same", "Subscriber Delete removes them from Email Studio; Contact Delete purges them from the entire enterprise", "Contact Delete only removes SMS", "Subscriber Delete is faster"], ans: 1, exp: "Contact Deletion wipes the record across all SFMC channels for GDPR compliance." },
        { q: "What causes duplicate contacts in Contact Builder?", options: ["Using LeadID for some imports and ContactID for others", "Email Studio glitches", "Journey Builder updates", "Syncing Sales Cloud"], ans: 0, exp: "Inconsistent Primary Keys across channels creates orphaned/duplicate records." },
        { q: "Which AMPScript function is best to display dynamic content blocks?", options: ["v()", "Output()", "ContentBlockByKey()", "BuildRowset()"], ans: 2, exp: "ContentBlockByKey() pulls in external content blocks dynamically." },
        { q: "How do you migrate journeys between BUs?", options: ["Copy and Paste", "Package Manager", "Data Extensions", "SQL"], ans: 1, exp: "Package Manager allows you to bundle Journeys and Assets to deploy across BUs seamlessly." },
        { q: "Difference between exclusion script and suppression list?", options: ["Exclusion scripts evaluate dynamic AMPScript logic at send time; Suppression lists check against a static list", "They are identical", "Suppression lists are for SMS", "Exclusion scripts are only in Automation Studio"], ans: 0, exp: "Exclusion scripts offer dynamic, row-level logic." },
        { q: "How to prevent data overwrite in SQL query activity?", options: ["Use Append or Update data action", "Use a Primary Key", "Use SELECT DISTINCT", "Query activities always overwrite"], ans: 0, exp: "Selecting Append or Update prevents a total wipe of the target DE." },
        { q: "What is the best practice for send logging?", options: ["Log everything to one DE", "Ensure the Send Log DE has a CustomObjectKey field to prevent duplicate tracking", "Send logs are automatic", "Delete them daily"], ans: 1, exp: "CustomObjectKey handles composite keys needed for high-volume deployments." },
        { q: "Difference between engagement split and decision split?", options: ["Engagement splits evaluate email opens/clicks; Decision splits evaluate DE data attributes", "They are the same", "Decision splits are for SMS", "Engagement splits require SQL"], ans: 0, exp: "Decision splits look at the data payload; Engagement splits look at behavioral tracking." },
        { q: "What is the purpose of Data Designer?", options: ["To write SQL", "To link Data Extensions together to form Attribute Groups for Journey Builder routing", "To design emails", "To build landing pages"], ans: 1, exp: "Data Designer builds the relational data model used by Contact Builder." },
        { q: "What SQL statement is required to ensure data is not duplicated when using 'Append'?", options: ["SELECT DISTINCT", "SELECT TOP 1", "JOIN", "UNION"], ans: 0, exp: "SELECT DISTINCT ensures you aren't pulling duplicate rows into the target DE." },
        { q: "How does the 'Update' data action work in SQL?", options: ["It deletes everything and rewrites", "It updates existing records based on Primary Key and inserts new ones", "It only inserts new records", "It fails if data exists"], ans: 1, exp: "Update acts as an 'Upsert' mechanism based on the target DE's primary keys." },
        { q: "What is a Synchronized Data Extension?", options: ["An API payload", "A DE that mirrors objects from Sales/Service Cloud in near real-time via MC Connect", "A standard DE", "An FTP import"], ans: 1, exp: "Sync DEs bring core Salesforce CRM data into Marketing Cloud automatically." },
        { q: "Why should you never send directly from a Synchronized DE?", options: ["It is not allowed by the UI", "Sync DEs lack a sendable relationship and can lock up the sync process if heavily queried during sends", "It costs money", "It deletes data"], ans: 1, exp: "Always query Sync DE data into a separate, isolated Sendable DE first." },
        { q: "What is a Triggered Send Definition?", options: ["A SQL query", "The configuration that maps an API call to a specific email template and sender profile", "A Journey activity", "An Automation step"], ans: 1, exp: "It defines what email is sent when the REST/SOAP API hits the endpoint." },
        { q: "How do you handle abandoned cart emails?", options: ["Wait 3 days", "Inject via API immediately upon abandonment, wait 1 hour, check purchase status via Decision Split, then send", "Send immediately", "Use a query"], ans: 1, exp: "Real-time API injection combined with Journey Builder wait and decision logic is the standard approach." },
        { q: "What is an Interaction in SFMC?", options: ["A click", "The legacy name for a Journey", "An API call", "A landing page visit"], ans: 1, exp: "Journeys were previously referred to as Interactions." },
        { q: "What is the purpose of the _Subscribers data view?", options: ["To see opens", "To see global subscriber status (Active, Unsubscribed, Bounced) and SubscriberID", "To see clicks", "To store passwords"], ans: 1, exp: "It is the master system table mapping SubscriberKey to system status." },
        { q: "How do you test a Journey without sending real emails?", options: ["You can't", "Use Journey Builder Test Mode with a test Data Extension", "Send it anyway", "Use Automation Studio"], ans: 1, exp: "Test Mode routes test contacts through the UI to verify decision split logic." },
        { q: "What does the 'Evaluate all records' option do in Journey Builder?", options: ["It breaks the journey", "It allows contacts meeting entry criteria multiple times to re-enter, provided re-entry settings allow it", "It deletes records", "It stops the journey"], ans: 1, exp: "It dictates how the schedule evaluates the source DE." },
        { q: "What is a Domain Verification?", options: ["A password check", "Proving you own a domain so SFMC can send emails 'From' it without failing DMARC", "A billing process", "A Journey setting"], ans: 1, exp: "It authenticates your sending domains to prevent spoofing." }
    ],
    hard: [
        { q: "Why would you use DataExtensionRowCount()?", options: ["To iterate through rows", "To validate a DE exists", "For fast performance when checking if a DE is empty before a heavy LookupRows", "To delete rows"], ans: 2, exp: "It is extremely lightweight and prevents heavy Lookups from crashing the page if the DE is empty." },
        { q: "How do you prevent a timeout error when querying a 50-million row DE in Automation?", options: ["Use an Update", "Break the query using the _CustomObjectKey or Modulo functions into smaller chunks", "Change the target DE", "Use SSJS"], ans: 1, exp: "Queries time out after 30 mins. Chunking via Modulo prevents this." },
        { q: "In the REST API, what is the lifespan of an access token?", options: ["10 minutes", "20 minutes", "1 hour", "24 hours"], ans: 1, exp: "SFMC REST API access tokens expire strictly after 20 minutes." },
        { q: "What happens if an AMPScript RaiseError() function is triggered inside an email send?", options: ["The entire job stops", "The email fails for that subscriber and moves to the next", "It sends an alert", "It falls back to a default"], ans: 1, exp: "By default, RaiseError() skips the current subscriber and continues the batch." },
        { q: "How do you pass a variable from AMPScript to SSJS?", options: ["Variable.GetValue('@varName')", "Platform.Function.Get('@varName')", "SSJS cannot read AMPScript", "GetAMPScript('@varName')"], ans: 0, exp: "Variable.GetValue() in SSJS retrieves the value of a declared AMPScript variable." },
        { q: "What is the Query Studio limitation?", options: ["It can't run queries", "It is limited to retrieving 1000 rows and is for testing only, not production automations", "It costs money", "It only runs at night"], ans: 1, exp: "Query Studio is a testing tool; production queries belong in Automation Studio." },
        { q: "How do you format a date to ISO 8601 in AMPScript for API payloads?", options: ["Format()", "FormatDate(@date, 's')", "ISO()", "You can't"], ans: 1, exp: "The 's' format string perfectly outputs the ISO 8601 standard required by most APIs." },
        { q: "What is the primary risk of using Update Contact activities in Journey Builder?", options: ["It deletes contacts", "It operates asynchronously and can suffer delays during high platform load, causing race conditions", "It requires SQL", "It costs extra"], ans: 1, exp: "Because it's asynchronous, relying on an Update Contact step immediately before a Decision Split evaluating that same data can fail under load." },
        { q: "How do you handle a scenario where multiple BUs need to share a suppression list?", options: ["Duplicate it", "Store it in the Shared Data Extension folder and query it from child BUs using the ENT. prefix", "Use APIs", "It is impossible"], ans: 1, exp: "The ENT. prefix allows child BUs to access data models residing in the Enterprise parent." },
        { q: "What is the difference between _ListSubscribers and _Subscribers?", options: ["They are the same", "_Subscribers is global; _ListSubscribers shows status at the specific List/Publication List level", "_ListSubscribers is for SMS", "_Subscribers is faster"], ans: 1, exp: "If a user opts out of a newsletter but not globally, that status is recorded in _ListSubscribers." },
        { q: "How do you optimize a SQL query utilizing multiple JOINs?", options: ["Use SELECT *", "Filter data early in CTEs or subqueries before executing the main JOINs, and ensure JOIN fields are indexed", "Remove JOINs", "Use AMPScript"], ans: 1, exp: "Reducing the dataset size before joining (via subqueries) prevents massive Cartesian products and timeouts." },
        { q: "What is the purpose of the 'TreatAsContent' function?", options: ["To hide content", "To force AMPScript stored as text in a Data Extension to be evaluated and rendered at send time", "To encrypt data", "To format HTML"], ans: 1, exp: "If you pull a string like `%%=v(@name)=%%` from a DE, TreatAsContent ensures it renders as the variable, not as raw text." },
        { q: "How do you implement a 'Send Throttling' strategy?", options: ["Use Journey Builder", "Configure the Delivery Profile or User-Initiated Send to limit sends per hour (e.g., 10,000/hr) to avoid ISP blacklisting", "Write a query", "Delete subscribers"], ans: 1, exp: "Send Throttling paces outbound volume to protect IP reputation." },
        { q: "What is a composite primary key?", options: ["A single ID", "Using two or more fields (e.g., SubscriberKey + OrderID) together to ensure a row is uniquely identified", "A foreign key", "An encrypted key"], ans: 1, exp: "Composite keys are required for 1-to-Many tables where SubscriberKey alone is not unique." },
        { q: "How do you securely handle API credentials in a CloudPage?", options: ["Hardcode them", "Store them in a non-sendable DE and use AMPScript Lookup, or use Key Management", "Put them in HTML", "Send them in URL"], ans: 1, exp: "Hardcoding secrets is a massive security flaw. Keep them abstracted in secure DEs or Key Management." },
        { q: "What is the limitation of the _Click data view?", options: ["It only shows email addresses", "It does not store the actual URL clicked, only the LinkName and LinkContent", "It deletes after 1 day", "It doesn't track mobile"], ans: 1, exp: "You must alias your links (`alias='MyLink'`) in the email HTML to easily query click data." },
        { q: "How do you deduplicate an audience based on Email Address in SQL while keeping the newest record?", options: ["Use SELECT DISTINCT", "Use ROW_NUMBER() OVER(PARTITION BY EmailAddress ORDER BY DateAdded DESC) and filter where rn=1", "Use GROUP BY", "Use LookupRows"], ans: 1, exp: "The Row_Number partition window function is the enterprise standard for SQL deduplication." },
        { q: "What is the purpose of the WSProxy object in SSJS?", options: ["To build websites", "To bypass the limitations and slowness of standard Core SSJS functions for massive data retrieval/inserts", "To write SQL", "To send SMS"], ans: 1, exp: "WSProxy translates SSJS directly into SOAP envelopes, making it exponentially faster for batch operations." },
        { q: "Can you trigger an Automation from a Journey?", options: ["No", "Yes, using the Object Activity or a custom SSJS activity hitting the REST API", "Only in MC Growth", "Only via Email Studio"], ans: 1, exp: "While not native, you can trigger Automations via the API using an SSJS script inside a journey." },
        { q: "What happens if a Journey Entry DE is deleted?", options: ["The journey continues", "The journey errors and stops accepting new entrants", "The journey deletes itself", "It recreates the DE"], ans: 1, exp: "The journey loses its data source binding and will fail execution." },
        { q: "How do you bypass the 2000 row limit in a REST API payload?", options: ["You can't", "Batch the payload and iterate through it using a loop to send multiple requests", "Use AMPScript", "Use FTP"], ans: 1, exp: "Large datasets must be chunked and iterated when utilizing the REST/SOAP APIs." },
        { q: "What is the main cause of an 'ExactTarget.OMM.InvalidScriptException'?", options: ["Network error", "A syntax error in your AMPScript (e.g., unclosed IF statement or undeclared variable) failing the send", "Database full", "Billing issue"], ans: 1, exp: "This is the standard OMM error indicating your email code is broken." },
        { q: "How do you dynamically change the Sender Profile per subscriber?", options: ["Build 50 different emails", "Use Dynamic Sender Profiles with AMPScript Lookups in the Sender Profile configuration based on a DE attribute", "Use Journey Builder", "It's impossible"], ans: 1, exp: "Dynamic Sender Profiles allow one email to be sent 'from' hundreds of different Account Managers." },
        { q: "What is the purpose of the 'ClaimRow' function?", options: ["To query data", "To distribute unique coupon codes to subscribers without assigning the same code twice", "To delete rows", "To write APIs"], ans: 1, exp: "ClaimRow locks a record in a DE to the current subscriber during send time." },
        { q: "How do you implement custom error logging in an Automation?", options: ["It's automatic", "Wrap SSJS script activities in Try/Catch blocks and write the exception message to an Error Log DE", "Use AMPScript", "Use Contact Builder"], ans: 1, exp: "Try/Catch blocks in SSJS are the only way to programmatically catch and log automation failures." }
    ],
    expert: [
        { q: "In Data Cloud, what is Identity Resolution?", options: ["Verifying a password", "Merging multiple data sources into a single Unified Individual profile using match rules", "Scrubbing PII", "A Journey activity"], ans: 1, exp: "Identity Resolution consolidates fragmented customer records into a Unified Profile." },
        { q: "What replaces the traditional 'Data Extension' in Marketing Cloud Growth Edition?", options: ["Lists", "Data Model Objects (DMOs)", "Synchronized Objects", "All Subscribers"], ans: 1, exp: "MC Growth is built on Data Cloud, relying on DMOs mapped to standard schemas." },
        { q: "When building a Custom Journey Builder Activity, what is the purpose of the execute endpoint?", options: ["To save the UI", "To authenticate", "It is the webhook SFMC calls when a contact reaches that step, passing the payload", "To publish"], ans: 2, exp: "The execute endpoint receives the POST payload from SFMC." },
        { q: "How can you securely parse a deeply nested JSON payload coming from an external API in a CloudPage?", options: ["Regex", "Platform.Function.ParseJSON() in SSJS", "BuildRowsetFromXML()", "AMPScript"], ans: 1, exp: "SSJS Platform.Function.ParseJSON() securely converts the string payload into a JavaScript object." },
        { q: "In an enterprise architecture, why isolate PII into a separate Data Extension from behavioral data?", options: ["It looks cleaner", "To reduce row width, drastically speeding up SQL joins and Journey evaluations", "Contact Builder requires it", "To save space"], ans: 1, exp: "Narrow DEs perform exponentially faster. Store PII once and link via SubscriberKey." },
        { q: "How do you handle real-time POS receipts if Journey Builder API events are experiencing a 5-minute queue delay?", options: ["Wait", "Use Triggered Send APIs directly to the OMM, bypassing the Journey Builder orchestration engine entirely", "Use Automation Studio", "Use SSJS"], ans: 1, exp: "Triggered Sends process instantly on the OMM, making them necessary for sub-second transactional receipts." },
        { q: "What is a Data Cloud Data Stream?", options: ["A river", "The ingestion pipeline that connects an external source (like S3 or CRM) to Data Cloud Data Lake Objects", "An email send", "An SQL query"], ans: 1, exp: "Data Streams are the connectors that continuously ingest raw data into Data Cloud." },
        { q: "What is the purpose of an Interaction Studio (Personalization) Sitemap?", options: ["To map SFMC folders", "To inject JavaScript into a website to track user behavior and render real-time personalization campaigns", "To build landing pages", "To route journeys"], ans: 1, exp: "The Sitemap is the core code deployed to the client website for behavioral tracking." },
        { q: "How do you prevent a Cartesian Product in an SFMC SQL query?", options: ["Use SELECT *", "Ensure your JOIN conditions map exactly 1-to-1 on unique Primary Keys, or use aggregate subqueries before joining", "Use AMPScript", "Use UNION"], ans: 1, exp: "Improper joins cause rows to multiply exponentially (Cartesian product), timing out the automation." },
        { q: "What is the architectural benefit of using 'Update Contact' in a Journey to log milestones?", options: ["It sends emails", "It writes data back to a tracking DE without requiring heavy SQL automations to scan the _Journey data views", "It deletes data", "It creates contacts"], ans: 1, exp: "It allows for real-time tracking of a user's progress through a journey." },
        { q: "How do you securely authenticate a server-to-server API integration with SFMC?", options: ["Basic Auth", "OAuth 2.0 Client Credentials Grant to obtain a short-lived bearer token", "Send passwords in URL", "No auth needed"], ans: 1, exp: "OAuth 2.0 is the required standard for secure SFMC API integrations." },
        { q: "What is a Calculated Insight in Data Cloud?", options: ["A dashboard", "A metric (like Lifetime Value or Most Frequent Category) computed continuously across billions of records for segmentation", "A SQL query", "An AMPScript variable"], ans: 1, exp: "Calculated Insights process massive data into usable metrics for activation." },
        { q: "How do you handle a scenario where an API payload exceeds the 4000 character limit of a DE text field?", options: ["Truncate it", "Change the DE field type from Text to entirely unbound string (leave length blank/max) or map to a JSON structure", "Use SSJS", "Delete it"], ans: 1, exp: "Setting the length to blank creates a MAX varchar field capable of holding massive JSON strings." },
        { q: "What is the impact of utilizing overly complex regex in AMPScript RegExMatch()?", options: ["It looks cool", "It causes massive OMM CPU spiking, drastically slowing down email send speeds", "It secures data", "It deletes records"], ans: 1, exp: "Heavy regex execution per-subscriber at send time bottlenecks the rendering engine." },
        { q: "Why use 'RaiseError(var, true)' instead of false?", options: ["To send an alert", "Passing 'true' cancels the ENTIRE send job, acting as a failsafe if a critical architectural variable is missing", "To skip the user", "To test"], ans: 1, exp: "Passing true is a safety mechanism to halt a campaign if data is corrupted." },
        { q: "What is a Data Cloud Activation Target?", options: ["A button", "The destination (like SFMC or Google Ads) where a unified segment is pushed for marketing execution", "A Data Extension", "An API"], ans: 1, exp: "Activation Targets receive the final, segmented data from Data Cloud." },
        { q: "How do you architect a multi-language email without building 10 different templates?", options: ["Use Journey Builder splits", "Use dynamic ContentBlockByKey() mapped to a Language Code attribute in the sendable DE", "Write 10 emails", "Use SQL"], ans: 1, exp: "Dynamic content blocks allow a single template to render in infinite languages based on data." },
        { q: "What is the primary risk of using 'Overwrite' on a master customer Data Extension?", options: ["It's too fast", "If the source query or import fails or returns 0 rows, the master DE is wiped completely clean", "It duplicates data", "It requires SSJS"], ans: 1, exp: "Overwrites destroy the existing dataset. If the pipeline fails, you lose all data." },
        { q: "How do you implement a global frequency capping strategy across multiple BUs?", options: ["Use Journey Builder", "Centralize sending data into an Enterprise Send Log, and use Exclusion Scripts in child BUs to check send counts", "Tell marketers to send less", "Use Automation Studio"], ans: 1, exp: "Enterprise Send Logs allow cross-BU visibility for frequency capping." },
        { q: "What is the purpose of the 'Execute' method in the SOAP API?", options: ["To delete data", "To trigger complex platform processes like starting an Automation or performing a heavy Data Extract", "To write HTML", "To log in"], ans: 1, exp: "The Execute method handles operational commands rather than standard CRUD data actions." },
        { q: "In an abandoned cart scenario, how do you prevent an email from sending if the user buys the item while in the 1-hour wait step?", options: ["Delete them", "Use a Decision Split immediately after the wait step to check a near-real-time purchase DE via Contact Builder", "Wait 3 days instead", "Use AMPScript"], ans: 1, exp: "The decision split evaluates the most current Contact Data to ensure the item hasn't been bought." },
        { q: "What is the benefit of a Hub-and-Spoke data model in SFMC?", options: ["It looks nice", "It centralizes PII (Hub) and links behavioral data (Spokes), reducing redundancy and optimizing query speed", "It is required", "It encrypts data"], ans: 1, exp: "Hub-and-Spoke is the gold standard for enterprise relational data architecture." },
        { q: "How do you handle API rate limiting from external systems in a CloudPage?", options: ["Ignore it", "Implement a retry mechanism with exponential backoff in SSJS, wrapping the HttpRequest in a Try/Catch", "Send emails", "Delete the page"], ans: 1, exp: "Robust architectures require SSJS retry logic to handle external server throttling gracefully." },
        { q: "What is the purpose of the 'Data Stream Control' in Data Cloud?", options: ["To send emails", "To pause or refresh the ingestion of data from source systems without deleting the configuration", "To write SQL", "To manage APIs"], ans: 1, exp: "It provides operational control over live data pipelines." },
        { q: "Why would an architect recommend against using 'All Subscribers' as the primary audience source for massive campaigns?", options: ["It's illegal", "It lacks custom attributes for segmentation; always query into a dedicated Sendable DE tailored for the campaign", "It deletes data", "It's too fast"], ans: 1, exp: "All Subscribers is for global status, not complex segmentation. Querying against it directly is inefficient." }
    ]
};

let currentDifficulty = 'easy';
let currentQuestionIndex = 0;
let score = 0;

function initQuiz(difficulty) {
    document.querySelectorAll('.quiz-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`tab-${difficulty}`).classList.add('active');
    currentDifficulty = difficulty; currentQuestionIndex = 0; score = 0;
    loadQuestion();
}

function loadQuestion() {
    const qData = quizData[currentDifficulty][currentQuestionIndex];
    const totalQs = quizData[currentDifficulty].length;
    document.getElementById('quiz-progress').innerText = `Question ${currentQuestionIndex + 1} of ${totalQs}`;
    document.getElementById('quiz-score').innerText = `Score: ${score}`;
    document.getElementById('question-text').innerText = qData.q;
    
    const optionsGrid = document.getElementById('options-grid');
    optionsGrid.innerHTML = '';
    
    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsGrid.appendChild(btn);
    });

    document.getElementById('explanation-box').classList.remove('active');
    document.getElementById('next-btn').classList.remove('active');
}

function checkAnswer(selectedIndex, btnElement) {
    const qData = quizData[currentDifficulty][currentQuestionIndex];
    const allBtns = document.querySelectorAll('.quiz-btn');
    allBtns.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === qData.ans) {
        btnElement.classList.add('correct');
        score++;
        document.getElementById('quiz-score').innerText = `Score: ${score}`;
    } else {
        btnElement.classList.add('wrong');
        allBtns[qData.ans].classList.add('correct'); 
    }

    const expBox = document.getElementById('explanation-box');
    expBox.innerHTML = `<strong>Architect's Note:</strong> ${qData.exp}`;
    expBox.classList.add('active');
    
    const nextBtn = document.getElementById('next-btn');
    if (currentQuestionIndex < quizData[currentDifficulty].length - 1) {
        nextBtn.innerText = "Next Question →";
        nextBtn.onclick = () => { currentQuestionIndex++; loadQuestion(); };
    } else {
        nextBtn.innerText = "Finish Scenario";
        nextBtn.onclick = () => {
            document.getElementById('question-text').innerText = `Simulation Complete! You scored ${score} out of ${quizData[currentDifficulty].length}.`;
            document.getElementById('options-grid').innerHTML = '';
            expBox.classList.remove('active');
            nextBtn.classList.remove('active');
        };
    }
    nextBtn.classList.add('active');
}
