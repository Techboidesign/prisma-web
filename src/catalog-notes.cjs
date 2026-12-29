// Component name | use it for ; … | avoid when ; … | related names. Shown on every component page of the design system
module.exports=Object.fromEntries(`
Button|The one step most people should take;A second, quieter step next to it;Links that read as an action, such as Get started|Links inside a sentence. Use Link;Two primary buttons in one block;An action that is only an icon. Use Icon button|Icon button,Link,Button group
Icon button|Toolbars and table rows where space is short;Actions everyone knows by picture: copy, edit, close|The main action of a page;Icons that need explaining. Add a Tooltip or use words|Button,Tooltip,Copy button
Button group|Two to four actions on the same object;Ways to look at the same data|Actions that have nothing in common;A choice that must stay visible. Use Switch|Icon button,Switch
Link|Going to another page from running text;A quiet next step under a card|Actions that change data. Use Button;More than one link per card|Button,Breadcrumb
Copy button|Commands, keys and connection strings;Prompts people take to another tool|Text nobody needs to paste;Secrets that should stay hidden|Code block,Prompt box
Tag|The category of an article or feature;One highlight, such as the popular plan|The state of something running. Use Badge;Anything people can click|Badge,Post card,Pricing card
Badge|The health of a service or database;A state in a table row|Categories. Use Tag;Colour as the only signal. Always write the word|Tag,Table,Alert
Icon tile|The start of a card or a menu item;An empty list|Rows of tiles without text;More than one next to a heading|Card,Empty state
Avatar|People in lists and quotes;A small stack with a count|Company logos. Use Logo tile;Decoration without a person behind it|Person,Testimonial
Person|The author of a quote or an article;Team lists|Only a name. Plain text is enough|Avatar,Testimonial
Site header|The top of every page of the website|App screens and this design system, which have their own bar;A second header on one page|Full-screen menu,Banner,Breadcrumb
Full-screen menu|All links on phones and tablets|Desktop, where the header has room;More than two levels|Site header,Drawer
Breadcrumb|Pages three or more levels deep;Letting people go one level up|The homepage and top pages;Steps in a task. Use Steps|Steps,On this page
Tabs|Up to six views of one subject;The same step in different tools|Content people compare. Show it side by side;Steps in order. Use Steps or Timeline|Feature tabs,Switch,Accordion
Switch|Monthly or yearly, light or dark;Two or three short options|More than three options. Use Select;Turning one thing on. Use Toggle|Toggle,Tabs,Radio
Dropdown|Three to seven actions on one object;Actions used now and then|Picking a value in a form. Use Select;The most important action|Button,Select
Pagination|Lists longer than one screen;When people need to come back to a page|Short lists;Moving through steps|Table,Steps
Steps|Tasks with a known number of steps;Showing what is already done|Telling a story. Use Timeline;Pages without an order. Use Breadcrumb|Timeline,Progress
On this page|Long pages with several headings|Pages with fewer than three headings;Marketing pages|Breadcrumb,Accordion
Field|Every input in every form;Help or an error that belongs to one input|Using the placeholder as the label;More than one line of help|Textarea,Select,Combobox
Textarea|Answers longer than a sentence|Names, emails and other short values. Use Field|Field,Prompt box
Select|Four to fifteen known options|Two or three options. Use Radio or Switch;Long lists. Use Combobox|Combobox,Radio
Combobox|Long lists people search by typing;Allowing a value that is not in the list|Fewer than ten options. Use Select|Select,Search
Date and file|Restore points and birthdays;Uploading one dump or image|A range of dates on a chart|Field
Checkbox|Picking any number from a list;Agreeing to one statement|Settings that apply at once. Use Toggle;One choice out of several. Use Radio|Radio,Toggle
Radio|One choice from two to five options;When people should see all of them|More than five options. Use Select;Choices people may leave empty|Checkbox,Select,Switch
Toggle|Settings that work the moment you click|Forms with a save button. Use Checkbox;A choice between two names. Use Switch|Checkbox,Switch
Slider|Trying out amounts, as in the pricing calculator|Exact numbers. Add a Field;Small steps people have to hit precisely|Field,Statistic
Search|Finding docs, articles or components|Filtering a list of ten items|Combobox,Empty state
Prompt box|A prompt people take to their own agent;The top of a page about agents|Terminal commands. Use Code block;Longer than five lines|Code block,Copy button
Newsletter|One email field in a footer or an article|Forms with more than one field. Use Field|Field,Button
Card|One idea with a heading and a short text;A grid of two to four equals|A card inside a card;Long text. Use a normal section|Feature tabs,Post card,Icon tile
Post card|Guides, news and customer stories|Product features. Use Card|Card,Carousel,Tag
Pricing card|Three or four plans side by side|One price without a choice;More than eight points in the list|Compare table,Switch
Testimonial|Words a real person wrote, with their name|Quotes without a source;Marketing copy in quote marks|Quote wall,Person
Callout|One pitch between two sections;Pointing to a page that fits what people just read|More than one per page half;Two buttons;The end of a page. Use Closing|Closing,Banner
Logo tile|Tools and databases Prisma works with|Customers. Use company names in a Logo roll|Logo roll,Tooltip
Accordion|Questions and answers;Details only some readers need|Information everyone needs;Fewer than three items|Tabs,Card
Table|Records with the same few properties;Numbers people compare|Two columns of text. Use a list;Plans. Use Compare table|Compare table,Pagination,Badge
Plan board|Three or four plans with their prices and limits;The full list of features, with board--full|One price without a choice;More than four plans|Compare table,Pricing card
Price range|What the same thing costs in different places|Exact prices. Write the number;Values without a source and a date|Bar chart,Compare table
Compare table|All features of all plans|Fewer than five features. Use Pricing card|Pricing card,Table
Statistic|One to four numbers that prove a point|Numbers without a date or source;Values that change every second|Bar chart,Card
Bar chart|Two series over a few examples|More than six groups;One single value. Use Statistic|Statistic,Table
Code block|Commands and short samples|More than thirty lines. Link to the file;Prompts in plain words. Use Prompt box|Copy button,Files,Prompt box
Frame|Showing what a product does in one look|Real controls people expect to click;Screenshots with tiny text|Split,Feature tabs
Files|Where a file lives in a project|Whole repositories|Code block
Tooltip|Naming an icon;A shortcut key|Anything people need to finish a task;Touch screens as the only way|Icon button,Logo tile
Alert|A result or problem on this page;Limits that are almost reached|News for everyone. Use Banner;A quick confirmation. Use Toast|Banner,Toast
Banner|A launch or planned maintenance|Problems with one database. Use Alert;Two at the same time|Alert,Site header
Toast|Copied, saved, restored|Errors. Use Alert;Anything with a decision in it. Use Dialog|Alert,Dialog
Dialog|Actions that can’t be undone;One short question|Long forms. Use a page or a Drawer;Marketing|Drawer,Toast
Drawer|Settings while the page stays visible;Filters on a phone|A yes or no question. Use Dialog|Dialog,Toggle
Empty state|A new project without data;A search without results|Errors. Use Alert;Pages that are still loading. Use Skeleton|Skeleton,Button
Spinner|A button or a panel that is busy|Waits under a second. Show nothing;A known length. Use Progress|Progress,Skeleton
Progress|Imports, uploads and migrations|Waits without a known end. Use Spinner|Spinner,Steps
Skeleton|Lists and cards that load in a second or two|Buttons and icons;Waits longer than ten seconds|Spinner,Empty state
Hero|The first thing on a page: one promise, one step|A second hero on the same page;More than two buttons|Moving backgrounds,Closing,Button
Split|One feature that needs a picture|Features without something to show. Use Card;Four in a row. Use Feature tabs|Frame,Feature tabs
Feature tabs|Three to six features of one product|One or two features. Use Split|Tabs,Split,Frame
Timeline|How something works, step by step|Steps without an order. Use Card;More than five steps|Steps,Split
Logo roll|Many logos in little space|Fewer than six logos. Show them in one row;Logos people have to find|Logo tile,Quote wall
Quote wall|Six or more quotes from users|One strong quote. Show it alone|Testimonial,Logo roll
Carousel|Posts or cards that don’t fit side by side|Important content, because few people scroll it|Post card,Pagination
Video|A talk or demo longer than ten seconds|Decoration. Use an illustration|Split,Frame
Product stack|Products that build on each other;Naming what two products share|Unrelated features. Use Card;More than four products|Split,Card
Two ways|The long way next to the short way;Real commands people can check|More than two options. Use Compare table|Compare table,Code block
Filtered list|Ten or more items of one kind;Lists people come back to|A handful of items. Use Card;Data in columns. Use Data sheet|Search,Pagination
Story card|Customer stories;A logo with one clear fact|Quotes. Use Testimonial|Card,Post card
Package card|Many small items with outside links|Our own products. Use Card|Card,Filtered list
Silent video|A short how-to next to its key points|Videos that need sound to make sense. Use Video;More than one on a page|Video,Split
Connection string|A database address or key in a picture or a card|Secrets of real people;Commands. Use Code block|Copy button,Code block
Data sheet|Showing real-looking rows from a database|Comparing plans. Use Compare table;Records in an app. Use Table|Table,Frame
Closing|The last block of every product page|The middle of a page. Use Callout|Callout,Hero
Database|Anything about storing or growing data|More than one lit database in a picture|Three databases,Moving backgrounds
Ways to start|Two first steps of equal weight|More than two choices. Use Cards|Prompt box,Button
Step scenes|Explaining how products work together|More than four objects in one scene|Database,Three databases
World map|People or places around the world|Server regions. Use the globe of the Compute page|Database,Day line
Day line|Three to five moments of a day|Steps that explain a process. Use Timeline|Timeline,World map
Three databases|Growth, plans and scaling|Small spaces. Use one Database|Database
Moving backgrounds|Heroes and closings, full width|Behind long text;Two on one screen|Hero,Closing,Prism
Prism|The homepage hero;The Partners header, with a beam of light|Any other page|Moving backgrounds,Hero
Docs callout|A tip next to the text it belongs to;A warning before a risky step|Marketing. Use Callout;Every paragraph|Alert,Banner
Type table|Props, options and API fields|Plain text. Use Accordion;Two short options|Accordion,Table
Numbered guide|Tasks people follow from top to bottom|Showing progress. Use Steps;Marketing. Use Timeline|Steps,Code block
Docs card|The next page to read;Guides on a start page|Features. Use Card|Card,Link
`.trim().split('\n').map(l=>{const[n,a,b,r]=l.split('|');const s=x=>x.split(';').map(t=>t.trim());return [n,{use:s(a),avoid:s(b),related:s(r.replace(/,/g,';'))}]}));
