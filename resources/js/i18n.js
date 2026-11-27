import { computed, ref } from 'vue';

const storedLocale = typeof window === 'undefined' ? 'en' : window.localStorage.getItem('bbvve-locale');
const locale = ref(storedLocale === 'nl' ? 'nl' : 'en');

if (typeof document !== 'undefined') {
    document.documentElement.lang = locale.value;
}

const translations = {
    nl: {
        Home: 'Home', Services: 'Diensten', About: 'Over ons', FAQ: 'Veelgestelde vragen', Articles: 'Artikelen', Contact: 'Contact',
        'Get a FREE quote': 'Vraag een vrijblijvende offerte aan', 'Useful Links': 'Handige links', Legals: 'Juridisch', 'Get in Touch': 'Neem contact op',
        "Let's Start a Conversation.": 'Laten we kennismaken.', Phone: 'Telefoon', Email: 'E-mail',
        'Thank you for getting in touch. We will respond as soon as possible.': 'Bedankt voor uw bericht. We nemen zo snel mogelijk contact met u op.',
        'Does your HOA need professional management support? Are you looking for a new HOA management partner, or would you simply like to learn more about our services? We would be happy to discuss the possibilities with you.': 'Heeft uw VvE professionele ondersteuning nodig? Zoekt u een nieuwe beheerpartner of wilt u meer weten over onze diensten? We bespreken graag de mogelijkheden met u.',
        'Do you have a question or want to arrange an introductory meeting? Contact us by phone, email, or through our contact form.': 'Heeft u een vraag of wilt u een kennismakingsgesprek plannen? Neem telefonisch, per e-mail of via het contactformulier contact met ons op.',
        'Request a Free, No-Obligation Proposal.': 'Vraag vrijblijvend een offerte aan.',
        'Complete the form below with your details. We will get back to you as soon as possible.': 'Vul hieronder uw gegevens in. We nemen zo snel mogelijk contact met u op.',
        'Privacy Policy': 'Privacyverklaring', 'Terms and Conditions': 'Algemene voorwaarden', 'All rights reserved.': 'Alle rechten voorbehouden.',
        'Cookie information': 'Cookie-informatie',
        'This website uses necessary session cookies for core functionality and contact forms. We do not use analytics or advertising cookies. Read our': 'Deze website gebruikt noodzakelijke sessiecookies voor basisfuncties en contactformulieren. We gebruiken geen analyse- of advertentiecookies. Lees onze',
        'Got it': 'Begrepen', 'About Us': 'Over ons',
        'Contact Us': 'Contact', 'Contact Information': 'Contactgegevens', "We're Here to Help.": 'We staan voor u klaar.',
        'Phone Number': 'Telefoonnummer', 'Email Address': 'E-mailadres', Address: 'Adres', 'Opening Hours': 'Openingstijden',
        'Legals': 'Juridisch',
        'Contact Form': 'Contactformulier', 'Full Name': 'Volledige naam', 'HOA Name': 'Naam van de VvE',
        'Number of Apartments': 'Aantal appartementen', 'How Can We Help You?': 'Waarmee kunnen we u helpen?',
        'Your Message': 'Uw bericht', 'Select a service': 'Selecteer een dienst',
        'Administrative Management': 'Administratief beheer', 'Financial Management': 'Financieel beheer',
        'Technical Management': 'Technisch beheer', 'Complete HOA Management': 'Volledig VvE-beheer', Other: 'Anders',
        'Send Inquiry': 'Verstuur aanvraag', 'Sending…': 'Verzenden…', 'I agree to the': 'Ik ga akkoord met de',
        'Overview': 'Overzicht', 'Sign out': 'Uitloggen', 'Workspace': 'Werkruimte',
        'Select language': 'Selecteer taal',
        'Committed to Your Building. Dedicated to Your Association.': 'Betrokken bij uw gebouw. Toegewijd aan uw vereniging.',
        'We believe that effective HOA management starts with personal attention, clear communication, and a professional approach.': 'Wij geloven dat effectief VvE-beheer begint met persoonlijke aandacht, heldere communicatie en een professionele aanpak.',
        'About Beter VvE Beheer': 'Over Beter VvE Beheer',
        "Your Reliable Partner for Homeowners' Association Management.": 'Uw betrouwbare partner voor VvE-beheer.',
        'A well-managed HOA creates peace of mind, clarity, and a pleasant living environment.': 'Een goed beheerde VvE zorgt voor rust, duidelijkheid en een prettige leefomgeving.',
        "Beter VvE Beheer focuses on supporting and managing Homeowners' Associations. We understand that every association is different and that effective management requires a tailored approach.": 'Beter VvE Beheer richt zich op het ondersteunen en beheren van Verenigingen van Eigenaars. Wij begrijpen dat iedere vereniging anders is en dat effectief beheer om maatwerk vraagt.',
        'That is why we look beyond daily responsibilities and consider the interests and long-term plans of your association.': 'Daarom kijken we verder dan de dagelijkse taken en houden we rekening met de belangen en langetermijnplannen van uw vereniging.',
        'Our Mission': 'Onze missie',
        'Making HOA management straightforward.': 'VvE-beheer eenvoudig maken.',
        'To make HOA management accessible, organized, and straightforward by providing associations with reliable services, transparent communication, and a personalized approach.': 'Wij maken VvE-beheer toegankelijk, overzichtelijk en eenvoudig met betrouwbare dienstverlening, transparante communicatie en een persoonlijke aanpak.',
        'Our Vision': 'Onze visie',
        'Well-organized associations for the future.': 'Goed georganiseerde verenigingen, klaar voor de toekomst.',
        "We strive to create well-organized Homeowners' Associations where owners are properly informed, boards can operate effectively, and buildings are maintained responsibly and sustainably.": 'Wij streven naar goed georganiseerde VvE’s waar eigenaren goed geïnformeerd zijn, besturen effectief kunnen werken en gebouwen verantwoord en duurzaam worden onderhouden.',
        'Our Values': 'Onze waarden', 'What We Stand For': 'Waar wij voor staan',
        'Reliability': 'Betrouwbaarheid', "Keeping our commitments and handling your association's responsibilities with care and professionalism.": 'We komen onze afspraken na en voeren de taken van uw vereniging zorgvuldig en professioneel uit.',
        'Transparency': 'Transparantie', 'Providing clear communication and insight into management activities and financial matters.': 'We bieden heldere communicatie en inzicht in beheertaken en financiële zaken.',
        'Commitment': 'Betrokkenheid', 'Paying attention to the people, the building, and the interests of every association.': 'We hebben aandacht voor de mensen, het gebouw en de belangen van iedere vereniging.',
        'Professionalism': 'Professionaliteit', 'Maintaining an organized approach and focusing on quality across all aspects of HOA management.': 'We werken gestructureerd en richten ons op kwaliteit in alle onderdelen van het VvE-beheer.',
        'Our Approach': 'Onze aanpak', 'Personal Contact. Professional Support.': 'Persoonlijk contact. Professionele ondersteuning.',
        'We believe it is important that you know who your point of contact is and where to turn whenever you have questions.': 'Wij vinden het belangrijk dat u weet wie uw contactpersoon is en bij wie u terechtkunt met vragen.',
        "Through direct communication and clear agreements, we work together towards a well-organized Homeowners' Association.": 'Met direct contact en duidelijke afspraken werken we samen aan een goed georganiseerde VvE.',
        'Explore our management services': 'Bekijk onze beheerdiensten',
        "Let's Work Together Towards Better HOA Management.": 'Samen werken aan beter VvE-beheer.',
        'Discover how Beter VvE Beheer can support your association.': 'Ontdek hoe Beter VvE Beheer uw vereniging kan ondersteunen.',
        'Schedule an Introduction': 'Plan een kennismaking',
        'Our Services': 'Onze diensten',
        'Open menu': 'Menu openen', 'Close menu': 'Menu sluiten',
        'Professional HOA Management, Tailored to Your Association.': 'Professioneel VvE-beheer op maat voor uw vereniging.',
        "From financial administration to technical maintenance and board support, we help your Homeowners' Association stay organized.": 'Van financiële administratie tot technisch onderhoud en bestuursondersteuning: wij helpen uw VvE overzichtelijk te beheren.',
        'Discuss Your HOA With Us': 'Bespreek uw VvE met ons',
        'One Management Partner for Your HOA.': 'Eén beheerpartner voor uw VvE.',
        "A Homeowners' Association has various responsibilities. Administrative, financial, and technical matters must work together to ensure effective management.": 'Een Vereniging van Eigenaars heeft uiteenlopende verantwoordelijkheden. Administratieve, financiële en technische zaken moeten goed samenwerken voor effectief beheer.',
        'Beter VvE Beheer provides support across different areas, helping your board maintain better oversight and ensuring owners know what to expect.': 'Beter VvE Beheer ondersteunt op verschillende gebieden, zodat uw bestuur overzicht houdt en eigenaren weten wat zij kunnen verwachten.',
        'Management services': 'Beheerdiensten',
        'Organized Administration as a Strong Foundation.': 'Een georganiseerde administratie als sterke basis.',
        'Proper administration ensures that important information, agreements, and decisions remain accessible and organized.': 'Een goede administratie zorgt ervoor dat belangrijke informatie, afspraken en besluiten toegankelijk en overzichtelijk blijven.',
        'Our administrative services include:': 'Onze administratieve diensten omvatten:',
        'Maintaining membership and property owner records.': 'Bijhouden van leden- en eigenaarsgegevens.',
        'Managing and archiving HOA documents.': 'Beheren en archiveren van VvE-documenten.',
        'Preparing and organizing General Meetings.': 'Voorbereiden en organiseren van algemene ledenvergaderingen.',
        'Preparing and distributing meeting documents.': 'Voorbereiden en verspreiden van vergaderstukken.',
        'Preparing and recording meeting minutes.': 'Voorbereiden en vastleggen van notulen.',
        'Monitoring decisions and action points.': 'Bewaken van besluiten en actiepunten.',
        'Financial Clarity and Control.': 'Financieel inzicht en controle.',
        'A healthy financial position is essential for every HOA. We help your association manage income, expenses, and reserves in an organized and transparent way.': 'Een gezonde financiële positie is essentieel voor iedere VvE. Wij helpen uw vereniging inkomsten, uitgaven en reserves overzichtelijk en transparant te beheren.',
        'Our financial services include:': 'Onze financiële diensten omvatten:',
        'Preparing annual budgets.': 'Opstellen van jaarbegrotingen.',
        'Managing service charges and HOA contributions.': 'Beheren van servicekosten en VvE-bijdragen.',
        'Processing incoming and outgoing invoices.': 'Verwerken van inkomende en uitgaande facturen.',
        'Monitoring outstanding payments.': 'Bewaken van openstaande betalingen.',
        'Preparing financial reports and statements.': 'Opstellen van financiële rapportages en overzichten.',
        'Supporting annual financial reporting.': 'Ondersteunen bij de jaarlijkse financiële verantwoording.',
        'Proper Maintenance Starts With a Clear Plan.': 'Goed onderhoud begint met een helder plan.',
        'Your building is an important shared investment. Proper technical management helps preserve its quality and value over the long term.': 'Uw gebouw is een belangrijke gezamenlijke investering. Goed technisch beheer helpt de kwaliteit en waarde op lange termijn te behouden.',
        'Our technical services include:': 'Onze technische diensten omvatten:',
        'Coordinating routine maintenance.': 'Coördineren van regulier onderhoud.',
        'Managing repairs and technical issues.': 'Beheren van reparaties en technische problemen.',
        'Requesting and comparing contractor quotations.': 'Opvragen en vergelijken van offertes van aannemers.',
        'Communicating with contractors and suppliers.': 'Contact onderhouden met aannemers en leveranciers.',
        'Monitoring completed maintenance work.': 'Controleren van uitgevoerd onderhoud.',
        'Supporting long-term maintenance plans.': 'Ondersteunen bij meerjarenonderhoudsplannen.',
        'Board Support': 'Bestuursondersteuning',
        'A Dedicated Partner for Your HOA Board.': 'Een betrokken partner voor uw VvE-bestuur.',
        "Managing a Homeowners' Association requires time, knowledge, and organization. We support your board in carrying out its daily responsibilities.": 'Het beheren van een VvE vraagt tijd, kennis en organisatie. Wij ondersteunen uw bestuur bij de dagelijkse taken.',
        'Our board support services include:': 'Onze bestuursondersteuning omvat:',
        'Advising and assisting the HOA board.': 'Adviseren en ondersteunen van het VvE-bestuur.',
        'Preparing and supporting meetings.': 'Voorbereiden en begeleiden van vergaderingen.',
        'Monitoring agreements and decisions.': 'Bewaken van afspraken en besluiten.',
        'Assisting with decision-making processes.': 'Ondersteunen bij besluitvorming.',
        'Communicating with apartment owners.': 'Communiceren met appartementseigenaren.',
        'Coordinating activities and suppliers.': 'Coördineren van werkzaamheden en leveranciers.',
        'Looking for Professional Support for Your HOA?': 'Op zoek naar professionele ondersteuning voor uw VvE?',
        'Every association has different requirements. We would be happy to discuss which management services are most suitable for your HOA.': 'Iedere vereniging heeft andere behoeften. We bespreken graag welke beheerdiensten het beste bij uw VvE passen.',
        'Request a Free Proposal': 'Vraag vrijblijvend een offerte aan',
        'Professional HOA Management': 'Professioneel VvE-beheer',
        'Hassle-Free HOA Management, With Personal Attention to Your Community.': 'Zorgeloos VvE-beheer met persoonlijke aandacht voor uw gemeenschap.',
        "A well-managed homeowners' association requires clear management, sound financial administration, and timely maintenance. Beter VvE Beheer supports your homeowners' association with professional and personalized management services. Together, we ensure your association is well-organized and your residential environment remains pleasant.": 'Een goed beheerde VvE vraagt om helder beheer, een gezonde financiële administratie en tijdig onderhoud. Beter VvE Beheer ondersteunt uw vereniging met professionele en persoonlijke beheerdiensten. Samen zorgen we voor een goed georganiseerde vereniging en een prettige woonomgeving.',
        'Explore Our Services': 'Bekijk onze diensten',
        'Welcome to Beter VvE Beheer': 'Welkom bij Beter VvE Beheer',
        "Your Homeowners' Association in Good Hands.": 'Uw VvE in goede handen.',
        "Managing a Homeowners' Association (VvE) involves various responsibilities, from financial": 'Het beheren van een Vereniging van Eigenaars (VvE) brengt verschillende taken met zich mee, van financiële',
        'administration and meetings to building maintenance and communication with property owners.': 'administratie en vergaderingen tot gebouwonderhoud en communicatie met eigenaren.',
        'Beter VvE Beheer helps your association organize these responsibilities clearly and efficiently.': 'Beter VvE Beheer helpt uw vereniging deze taken helder en efficiënt te organiseren.',
        'With personal attention, transparent communication, and a practical approach, we are here to support your VvE.': 'Met persoonlijke aandacht, transparante communicatie en een praktische aanpak staan we klaar om uw VvE te ondersteunen.',
        'Learn More About Us': 'Meer over ons', 'What We Do': 'Wat we doen',
        'Everything Your HOA Needs for Professional Management.': 'Alles wat uw VvE nodig heeft voor professioneel beheer.',
        "We support your Homeowners' Association with its daily operations, administration, and building maintenance.": 'Wij ondersteunen uw VvE bij de dagelijkse werkzaamheden, administratie en het onderhoud van het gebouw.',
        'View All Our Services': 'Bekijk al onze diensten', 'Why Beter VvE Beheer?': 'Waarom Beter VvE Beheer?',
        'Dedicated Management. Clear Agreements. A Well-Managed HOA.': 'Betrokken beheer. Heldere afspraken. Een goed beheerde VvE.',
        'A good HOA manager does more than handle administration. It is about commitment, accessibility, and creating clarity for everyone within the association.': 'Een goede VvE-beheerder doet meer dan administratie verzorgen. Het draait om betrokkenheid, bereikbaarheid en duidelijkheid voor iedereen binnen de vereniging.',
        "At Beter VvE Beheer, your association's interests come first.": 'Bij Beter VvE Beheer staan de belangen van uw vereniging voorop.',
        'Working Together Towards a Well-Managed HOA.': 'Samen werken aan een goed beheerde VvE.',
        'Looking for an HOA Management Partner?': 'Op zoek naar een VvE-beheerpartner?',
        'Your HOA Deserves Professional Management.': 'Uw VvE verdient professioneel beheer.',
        "Are you looking for a reliable partner to manage your Homeowners' Association? We would be happy to discuss how Beter VvE Beheer can support your community.": 'Zoekt u een betrouwbare partner voor het beheer van uw VvE? We bespreken graag hoe Beter VvE Beheer uw gemeenschap kan ondersteunen.',
        'Frequently Asked Questions': 'Veelgestelde vragen', 'See more': 'Bekijk meer', 'Featured Articles': 'Uitgelichte artikelen',
        "Insights and practical guidance for a well-managed Homeowners' Association.": 'Inzichten en praktische tips voor een goed beheerde VvE.',
        'View all articles': 'Bekijk alle artikelen', 'Read article': 'Lees artikel', 'New articles are coming soon.': 'Binnenkort verschijnen hier nieuwe artikelen.',
        '1. Administrative Management': '1. Administratief beheer',
        'A well-organized and reliable administration is the foundation of a properly functioning association.': 'Een overzichtelijke en betrouwbare administratie vormt de basis van een goed functionerende vereniging.',
        'Maintaining membership and property owner records.': 'Leden- en eigenaarsgegevens bijhouden.', 'Organizing General Meetings.': 'Algemene ledenvergaderingen organiseren.', 'Preparing and documenting meeting minutes.': 'Notulen voorbereiden en vastleggen.', 'Managing HOA documentation.': 'VvE-documentatie beheren.', 'Monitoring decisions and action points.': 'Besluiten en actiepunten bewaken.',
        '2. Financial Management': '2. Financieel beheer', 'Financial transparency is essential for maintaining a healthy association.': 'Financiële transparantie is essentieel voor een gezonde vereniging.', 'Preparing annual budgets.': 'Jaarbegrotingen opstellen.', 'Managing financial administration.': 'Financiële administratie beheren.', 'Processing service charges and HOA contributions.': 'Servicekosten en VvE-bijdragen verwerken.', 'Monitoring payments and outstanding balances.': 'Betalingen en openstaande bedragen bewaken.', 'Preparing financial reports.': 'Financiële rapportages opstellen.', 'Supporting annual financial statements.': 'Ondersteunen bij de jaarrekening.',
        '3. Technical Management': '3. Technisch beheer', 'Proper maintenance helps preserve the quality, safety, and value of your building.': 'Goed onderhoud helpt de kwaliteit, veiligheid en waarde van uw gebouw te behouden.', 'Coordinating repairs and maintenance.': 'Reparaties en onderhoud coördineren.', 'Requesting and comparing contractor quotations.': 'Offertes van aannemers opvragen en vergelijken.', 'Communicating with maintenance companies and suppliers.': 'Contact onderhouden met onderhoudsbedrijven en leveranciers.', 'Monitoring maintenance activities.': 'Onderhoudswerkzaamheden bewaken.', 'Supporting long-term maintenance planning.': 'Ondersteunen bij meerjarenonderhoudsplanning.',
        '4. Board Support': '4. Bestuursondersteuning', 'We assist HOA boards in organizing and carrying out their responsibilities.': 'Wij helpen VvE-besturen hun taken te organiseren en uit te voeren.', 'Supporting board activities.': 'Bestuursactiviteiten ondersteunen.', 'Advising on HOA-related matters.': 'Adviseren over VvE-zaken.', 'Assisting with meetings.': 'Vergaderingen ondersteunen.', 'Following up on agreements and decisions.': 'Afspraken en besluiten opvolgen.', 'Acting as a point of contact for owners and suppliers.': 'Aanspreekpunt zijn voor eigenaren en leveranciers.',
        'Personal Attention': 'Persoonlijke aandacht', 'Your HOA receives support tailored to its needs and circumstances.': 'Uw VvE krijgt ondersteuning die aansluit bij de behoeften en situatie.', 'Transparent Communication': 'Transparante communicatie', 'Clear information and straightforward agreements are the foundation of our collaboration.': 'Heldere informatie en duidelijke afspraken vormen de basis van onze samenwerking.', 'Financial Transparency': 'Financiële transparantie', 'Organized financial administration and easy-to-understand reports.': 'Een overzichtelijke financiële administratie en begrijpelijke rapportages.', 'Proactive Maintenance': 'Proactief onderhoud', 'Attention to timely maintenance and the long-term preservation of your building.': 'Aandacht voor tijdig onderhoud en het behoud van uw gebouw op lange termijn.', 'Reliable Support': 'Betrouwbare ondersteuning', 'A dedicated partner for HOA boards and apartment owners.': 'Een betrokken partner voor VvE-besturen en appartementseigenaren.',
        'Initial Consultation': 'Eerste kennismaking', "We discuss your current situation, your association's needs, and the challenges your HOA may be facing.": 'We bespreken uw huidige situatie, de behoeften van uw vereniging en eventuele uitdagingen.', 'Assessment': 'Inventarisatie', "We review your HOA's administrative, financial, and technical situation.": 'We brengen de administratieve, financiële en technische situatie van uw VvE in kaart.', 'Tailored Management': 'Beheer op maat', 'We establish clear agreements and develop an approach that suits your association.': 'We maken duidelijke afspraken en ontwikkelen een aanpak die bij uw vereniging past.', 'Ongoing Support': 'Doorlopende ondersteuning', "We manage the agreed responsibilities and remain involved in your HOA's day-to-day operations.": 'We voeren de afgesproken taken uit en blijven betrokken bij de dagelijkse gang van zaken binnen uw VvE.',
        'What does an HOA manager do?': 'Wat doet een VvE-beheerder?', "An HOA manager supports a Homeowners' Association with administrative, financial, and technical responsibilities. This helps the board organize the association effectively and represent the interests of its owners.": 'Een VvE-beheerder ondersteunt een Vereniging van Eigenaars bij administratieve, financiële en technische taken. Zo kan het bestuur de vereniging effectief organiseren en de belangen van eigenaren behartigen.',
        'When does an HOA need an external management company?': 'Wanneer heeft een VvE een externe beheerder nodig?', 'An external manager can be helpful when the board needs professional support, better organization, or assistance with its daily responsibilities.': 'Een externe beheerder kan uitkomst bieden wanneer het bestuur professionele ondersteuning, meer structuur of hulp bij dagelijkse taken nodig heeft.',
        'Can Beter VvE Beheer take over from our current management company?': 'Kan Beter VvE Beheer onze huidige beheerder vervangen?', 'Yes. Depending on the agreements and circumstances, we can discuss taking over the management of your existing HOA.': 'Ja. Afhankelijk van de afspraken en omstandigheden bespreken we graag de overname van het beheer van uw VvE.',
        'What types of HOAs does Beter VvE Beheer manage?': 'Welke VvE’s beheert Beter VvE Beheer?', 'Contact us to discuss which management services are suitable for your association, taking into account its size, structure, and specific requirements.': 'Neem contact met ons op om te bespreken welke beheerdiensten passen bij de omvang, structuur en specifieke behoeften van uw vereniging.',
        'How can I request a proposal?': 'Hoe kan ik een offerte aanvragen?', 'You can submit your details and requirements through our contact form. We will then get in touch to discuss the possibilities.': 'U kunt uw gegevens en wensen via het contactformulier doorgeven. Daarna nemen we contact met u op om de mogelijkheden te bespreken.',
        'General Questions': 'Algemene vragen',
        "What is a Homeowners' Association (VvE)?": 'Wat is een Vereniging van Eigenaars (VvE)?',
        "A Homeowners' Association is an organization in which apartment owners share responsibility for managing and maintaining the common areas and shared facilities of a residential building.": 'Een Vereniging van Eigenaars is een organisatie waarin appartementseigenaren samen verantwoordelijk zijn voor het beheer en onderhoud van de gemeenschappelijke ruimten en voorzieningen van een woongebouw.',
        'What does an HOA management company do?': 'Wat doet een VvE-beheerder?',
        'An HOA management company supports the association with administrative, financial, and technical responsibilities. The exact services depend on the agreed management package.': 'Een VvE-beheerder ondersteunt de vereniging bij administratieve, financiële en technische taken. De precieze diensten zijn afhankelijk van het afgesproken beheerpakket.',
        'Is hiring an external HOA manager mandatory?': 'Is het verplicht om een externe VvE-beheerder in te schakelen?',
        'No. An HOA can manage its own affairs. However, an external management company can provide professional support, expertise, and assistance with daily operations.': 'Nee. Een VvE kan het beheer zelf uitvoeren. Een externe beheerder kan wel professionele ondersteuning, expertise en hulp bij dagelijkse werkzaamheden bieden.',
        'Does Beter VvE Beheer assist with General Meetings?': 'Helpt Beter VvE Beheer bij algemene ledenvergaderingen?',
        'Depending on the agreed services, we can assist with preparing, organizing, documenting, and following up on General Meetings (ALV).': 'Afhankelijk van de afgesproken diensten helpen we bij het voorbereiden, organiseren, vastleggen en opvolgen van algemene ledenvergaderingen (ALV).',
        'Are important HOA documents managed and maintained?': 'Worden belangrijke VvE-documenten beheerd en bijgehouden?',
        'Yes. Document management can be part of our administrative services. This may include meeting minutes, correspondence, meeting documents, and relevant HOA records.': 'Ja. Documentbeheer kan onderdeel zijn van onze administratieve diensten. Dit kan onder meer notulen, correspondentie, vergaderstukken en relevante VvE-documenten omvatten.',
        'What is included in financial HOA management?': 'Wat valt onder financieel VvE-beheer?',
        'This may include annual budgets, service charge administration, invoice processing, payment monitoring, and financial reporting.': 'Dit kan jaarbegrotingen, administratie van servicekosten, factuurverwerking, betalingsbewaking en financiële rapportages omvatten.',
        'What are HOA contributions?': 'Wat zijn VvE-bijdragen?',
        'HOA contributions are recurring payments made by apartment owners to cover shared expenses, such as maintenance, insurance, and reserve funds.': 'VvE-bijdragen zijn periodieke betalingen van appartementseigenaren voor gezamenlijke kosten, zoals onderhoud, verzekeringen en reserveringen.',
        'What is an MJOP?': 'Wat is een MJOP?',
        "A Multi-Year Maintenance Plan (Meerjarenonderhoudsplan or MJOP) provides an overview of a building's expected maintenance requirements over an extended period, including estimated costs and planning.": 'Een Meerjarenonderhoudsplan (MJOP) geeft een overzicht van het verwachte onderhoud aan een gebouw over een langere periode, inclusief kostenramingen en planning.',
        'Who is responsible for maintaining common areas?': 'Wie is verantwoordelijk voor het onderhoud van gemeenschappelijke ruimten?',
        "The HOA is generally responsible for maintaining common areas and shared facilities. Specific responsibilities are determined by the property's deed of division, applicable regulations, and relevant legislation.": 'De VvE is doorgaans verantwoordelijk voor het onderhoud van gemeenschappelijke ruimten en voorzieningen. De specifieke verantwoordelijkheden staan in de splitsingsakte en volgen uit toepasselijke regels en wetgeving.',
        'Can an HOA manager coordinate repairs?': 'Kan een VvE-beheerder reparaties coördineren?',
        'Yes. When included in the agreed services, an HOA manager can coordinate repairs and communicate with contractors, maintenance companies, and suppliers.': 'Ja. Als dit onderdeel is van de afgesproken diensten, kan een beheerder reparaties coördineren en contact onderhouden met aannemers, onderhoudsbedrijven en leveranciers.',
        'Working Together': 'Samenwerking',
        'Can Beter VvE Beheer replace our current management company?': 'Kan Beter VvE Beheer onze huidige beheerder vervangen?',
        'It may be possible to transfer management to another company. We would be happy to review your current situation and discuss the available options and conditions.': 'Het kan mogelijk zijn het beheer over te dragen aan een andere partij. We bekijken graag uw huidige situatie en bespreken de mogelijkheden en voorwaarden.',
        'How are HOA management fees determined?': 'Hoe worden de kosten voor VvE-beheer bepaald?',
        'Fees depend on several factors, including the number of apartments, the scope of services, and the specific requirements of the association.': 'De kosten zijn afhankelijk van verschillende factoren, waaronder het aantal appartementen, de omvang van de diensten en de specifieke behoeften van de vereniging.',
        'How can our HOA request a proposal?': 'Hoe kan onze VvE een offerte aanvragen?',
        "You can contact us through our contact form. Ideally, include your HOA's name, the number of apartments, and the type of management support you require.": 'U kunt contact met ons opnemen via het contactformulier. Vermeld bij voorkeur de naam van uw VvE, het aantal appartementen en de gewenste ondersteuning.',
        'Everything You Need to Know About HOA Management.': 'Alles wat u moet weten over VvE-beheer.',
        "Do you have questions about managing your Homeowners' Association? Find answers to some of the most frequently asked questions below.": 'Heeft u vragen over het beheer van uw Vereniging van Eigenaars? Hieronder vindt u antwoorden op veelgestelde vragen.',
        "Can't Find the Answer You're Looking For?": 'Staat uw vraag er niet bij?',
        'We are happy to help. Get in touch with us and we will gladly answer your questions.': 'We helpen u graag. Neem contact met ons op; we beantwoorden uw vragen met plezier.',
        'Ask Us a Question': 'Stel ons uw vraag',
        'Main navigation': 'Hoofdnavigatie', 'Footer navigation': 'Voettekstnavigatie',
        '123 Example Street': 'Voorbeeldstraat 123', 'Amsterdam, Netherlands': 'Amsterdam, Nederland',
        'Who is responsible for your information?': 'Wie is verantwoordelijk voor uw gegevens?',
        'Beter VvE Beheer is responsible for the personal information described in this policy. For privacy questions or requests, please contact us through our': 'Beter VvE Beheer is verantwoordelijk voor de persoonsgegevens die in dit beleid worden beschreven. Neem voor privacyvragen of verzoeken contact met ons op via onze',
        'contact page': 'contactpagina', 'Information we collect': 'Welke gegevens verzamelen wij?',
        'When you send an inquiry using our contact form, we collect the information you provide: your name and email address, and optionally your phone number, HOA name, apartment count, the type of management support you need, and your message. We also record that you accepted the Privacy Policy.': 'Wanneer u via ons contactformulier een aanvraag verstuurt, verzamelen wij de gegevens die u invult: uw naam en e-mailadres en eventueel uw telefoonnummer, VvE-naam, aantal appartementen, gewenste beheerdiensten en bericht. We registreren ook dat u akkoord bent gegaan met de privacyverklaring.',
        "The website uses a session cookie to support basic site functions, including form security and responses. When you dismiss the cookie information notice, we remember that choice in your browser's session storage for the current session. The site also loads the Rubik font from Google Fonts; your browser connects to Google's font service to retrieve it.": 'De website gebruikt een sessiecookie voor basisfuncties, waaronder de beveiliging en afhandeling van formulieren. Wanneer u de cookiemelding sluit, onthouden we die keuze tijdens de huidige browsersessie. De website laadt ook het lettertype Rubik via Google Fonts; uw browser maakt daarvoor verbinding met de lettertypedienst van Google.',
        'How we use your information': 'Hoe gebruiken wij uw gegevens?',
        "We use inquiry information to respond to you, understand your association's needs, and discuss or prepare a management proposal. We use session information to operate and protect the website.": 'Wij gebruiken aanvraaggegevens om u te antwoorden, de behoeften van uw vereniging te begrijpen en een beheervoorstel te bespreken of voor te bereiden. Sessiegegevens gebruiken we om de website te laten werken en te beveiligen.',
        'Legal basis': 'Rechtsgrond',
        'We process information in your inquiry to take steps at your request before entering into a possible agreement. We process technical session information where it is necessary to provide and secure the website.': 'Wij verwerken gegevens uit uw aanvraag om op uw verzoek stappen te zetten voordat eventueel een overeenkomst wordt gesloten. Technische sessiegegevens verwerken we wanneer dat nodig is om de website aan te bieden en te beveiligen.',
        'Who can receive your information?': 'Wie kan uw gegevens ontvangen?',
        "Your inquiry is stored in our website database and may be accessed by authorized personnel who handle inquiries. Technical providers may process information when needed to host, secure, or operate the website. The site requests the Rubik font from Google Fonts, which may receive technical connection information such as your IP address. Please refer to": 'Uw aanvraag wordt opgeslagen in de websiteomgeving en kan worden ingezien door bevoegde medewerkers die aanvragen behandelen. Technische dienstverleners kunnen gegevens verwerken wanneer dat nodig is voor de hosting, beveiliging of werking van de website. De website vraagt het lettertype Rubik op bij Google Fonts. Google kan daarbij technische verbindingsgegevens ontvangen, zoals uw IP-adres. Raadpleeg',
        "Google's Privacy Policy": 'het privacybeleid van Google', "for details about Google's processing.": 'voor meer informatie over de gegevensverwerking door Google.',
        'How long we keep information': 'Hoe lang bewaren wij gegevens?',
        'We keep inquiry information only for as long as needed to respond, follow up on the request, and meet applicable legal requirements. Session information is kept for the period needed to operate the session. The exact retention period for inquiries depends on the circumstances and any legal obligations.': 'Wij bewaren aanvraaggegevens alleen zolang dat nodig is om te reageren, de aanvraag op te volgen en aan wettelijke verplichtingen te voldoen. Sessiegegevens bewaren we zolang dat nodig is voor de sessie. De precieze bewaartermijn van aanvragen hangt af van de omstandigheden en eventuele wettelijke verplichtingen.',
        'Your privacy rights': 'Uw privacyrechten',
        'Depending on the circumstances, you may have the right to request access to, correction of, or deletion of your personal information, to restrict or object to its processing, or to request a copy in a portable format. To make a request, contact us through our': 'Afhankelijk van de situatie kunt u verzoeken om inzage, correctie of verwijdering van uw persoonsgegevens, de verwerking ervan beperken of hiertegen bezwaar maken, of een kopie in een overdraagbaar formaat opvragen. Neem voor een verzoek contact met ons op via onze',
        'You may also lodge a complaint with the': 'U kunt ook een klacht indienen bij de',
        'Dutch Data Protection Authority (Autoriteit Persoonsgegevens)': 'Autoriteit Persoonsgegevens',
        'Changes to this policy': 'Wijzigingen in deze verklaring',
        'We may update this policy when our website or information practices change. The latest revision date is shown at the top of this page.': 'We kunnen deze verklaring aanpassen wanneer onze website of werkwijze verandert. De datum van de laatste wijziging staat bovenaan deze pagina.',
        'This policy explains how Beter VvE Beheer handles personal information when you use this website or contact us. Last updated: 25 November 2026.': 'In deze verklaring leest u hoe Beter VvE Beheer persoonsgegevens verwerkt wanneer u deze website gebruikt of contact met ons opneemt. Laatst bijgewerkt: 25 november 2026.',
        'Using this website': 'Gebruik van deze website',
        'You may use this website to learn about Beter VvE Beheer and its services, read published articles, and contact us. By using the website, you agree to use it lawfully and not to interfere with its operation or attempt to gain unauthorized access to it or its systems.': 'U mag deze website gebruiken om meer te weten te komen over Beter VvE Beheer en onze diensten, artikelen te lezen en contact met ons op te nemen. U gebruikt de website op een rechtmatige manier en verstoort de werking ervan niet. U probeert ook geen onbevoegde toegang te krijgen tot de website of bijbehorende systemen.',
        'Website information': 'Informatie op de website',
        'We aim to keep the information on this website clear and up to date. The content is general information about our services and is not a service offer or a substitute for advice about your specific association. If you are considering our services, please contact us to discuss your requirements.': 'We proberen de informatie op deze website duidelijk en actueel te houden. De inhoud geeft algemene informatie over onze diensten en is geen aanbod of vervanging van advies over uw specifieke vereniging. Overweegt u onze diensten, neem dan contact met ons op om uw wensen te bespreken.',
        'Service agreements': 'Dienstverleningsovereenkomsten',
        'Submitting a contact form or requesting a proposal does not by itself create a management agreement. If you engage Beter VvE Beheer, the specific scope of work, fees, duration, and other agreed terms will be set out separately in a written agreement between the parties.': 'Het versturen van een contactformulier of aanvragen van een voorstel leidt op zichzelf niet tot een beheerovereenkomst. Als u Beter VvE Beheer inschakelt, leggen we de werkzaamheden, tarieven, looptijd en overige afspraken vast in een afzonderlijke schriftelijke overeenkomst.',
        'Website content': 'Inhoud van de website',
        'The text, design, logo, and other materials on this website are provided by Beter VvE Beheer or their respective rights holders. You may view and use them for personal, informational purposes. Please do not copy, republish, or commercially use website materials without permission from the relevant rights holder, unless applicable law allows it.': 'De teksten, het ontwerp, het logo en andere materialen op deze website zijn eigendom van Beter VvE Beheer of de betreffende rechthebbenden. U mag deze bekijken en gebruiken voor persoonlijke, informatieve doeleinden. Kopieer, publiceer of gebruik materialen van de website niet commercieel zonder toestemming van de rechthebbende, tenzij de wet dit toestaat.',
        'Links to other websites': 'Links naar andere websites',
        'This website may link to external websites for convenience or additional information. Those websites are managed by others, and their content and privacy practices are governed by their own terms and policies.': 'Deze website kan voor uw gemak of aanvullende informatie links bevatten naar externe websites. Deze websites worden door anderen beheerd; hun inhoud en privacypraktijken vallen onder hun eigen voorwaarden en beleid.',
        'Availability and changes': 'Beschikbaarheid en wijzigingen',
        'We may update, change, suspend, or remove website content or features as the website develops. We aim to keep the website available, but cannot guarantee uninterrupted access at all times.': 'Naarmate de website zich ontwikkelt, kunnen we inhoud of functies bijwerken, wijzigen, onderbreken of verwijderen. We streven naar beschikbaarheid, maar kunnen niet garanderen dat de website altijd ononderbroken toegankelijk is.',
        'Questions': 'Vragen',
        'If you have a question about these terms or our services, please contact us through our': 'Heeft u een vraag over deze voorwaarden of onze diensten? Neem dan contact met ons op via onze',
        'These terms apply to your use of the Beter VvE Beheer website. Last updated: 25 November 2026.': 'Deze voorwaarden zijn van toepassing op uw gebruik van de website van Beter VvE Beheer. Laatst bijgewerkt: 25 november 2026.',
        'Article pages': 'Artikelenpagina’s', Previous: 'Vorige', Next: 'Volgende',
        'Better Beheer home': 'Better Beheer startpagina', 'Beter VvE Beheer home': 'Beter VvE Beheer startpagina',
        '[Phone Number]': '[Telefoonnummer]', '[Email Address]': '[E-mailadres]', '[Business Address]': '[Bedrijfsadres]', '[Business Hours]': '[Openingstijden]',
        'Digital VvE Meetings from 1 January 2027: What Will Change and How Can Your VvE Prepare?': 'Digitale VvE-vergaderingen vanaf 1 januari 2027: wat verandert er en hoe bereidt uw VvE zich voor?',
        'Digital VvE Meetings: A New Possibility from 2027 From 1 January 2027,': 'Digitale VvE-vergaderingen: een nieuwe mogelijkheid vanaf 2027 Vanaf 1 januari 2027',
        "Homeowners' Associations (VvEs) will have more options for organising their general meetings digitally. Thanks to the new Digital General Meetings Act for Private Legal Entities, it will be possible to hold meetings entirely online or in a hybrid format.": 'Verenigingen van Eigenaars krijgen meer mogelijkheden om hun algemene ledenvergaderingen digitaal te organiseren. Dankzij de nieuwe Wet digitale algemene vergaderingen privaatrechtelijke rechtspersonen kunnen vergaderingen volledig online of in hybride vorm plaatsvinden.',
        'This creates new opportunities for VvE boards and apartment owners. Meetings can become more accessible, owners can participate more easily, and organising meetings can become more flexible.': 'Dit biedt nieuwe mogelijkheden voor VvE-besturen en appartementseigenaren. Vergaderingen kunnen toegankelijker worden, eigenaren kunnen makkelijker deelnemen en de organisatie kan flexibeler worden.',
        'But what exactly will change? What requirements apply to an online VvE meeting, and how can your association prepare?': 'Maar wat verandert er precies? Aan welke eisen moet een online VvE-vergadering voldoen en hoe kan uw vereniging zich voorbereiden?',
        'In this article, we explain everything step by step.': 'In dit artikel leggen we het stap voor stap uit.',
        '1. What Will Change from 1 January 2027?': '1. Wat verandert er vanaf 1 januari 2027?',
        'Until the end of 2026, there are restrictions on holding fully digital general meetings (AGMs) for a VvE. Hybrid meetings, where some owners attend in person while others participate online, are already possible under certain conditions.': 'Tot eind 2026 gelden er beperkingen voor volledig digitale algemene ledenvergaderingen van een VvE. Hybride vergaderingen, waarbij sommige eigenaren fysiek aanwezig zijn en anderen online deelnemen, zijn onder bepaalde voorwaarden al mogelijk.',
        'The new law will also make it possible to organise a fully digital general meeting without requiring a physical meeting venue.': 'De nieuwe wet maakt het ook mogelijk om een volledig digitale algemene ledenvergadering te organiseren zonder fysieke vergaderlocatie.',
        'The law was published in the Dutch Government Gazette on 30 June 2026 (Stb. 2026, 161). The commencement decree (Stb. 2026, 259) establishes that the new rules will take effect on 1 January 2027.': 'De wet is op 30 juni 2026 gepubliceerd in het Staatsblad (Stb. 2026, 161). Het inwerkingtredingsbesluit (Stb. 2026, 259) bepaalt dat de nieuwe regels op 1 januari 2027 ingaan.',
        'An important benefit for VvEs is that the person authorised to convene the meeting can decide to make it accessible digitally or in a hybrid format. Separate approval from the general meeting is not required beforehand, unless the deed of division or the applicable regulations provide otherwise.': 'Een belangrijk voordeel voor VvE’s is dat degene die bevoegd is de vergadering bijeen te roepen, kan besluiten deze digitaal of hybride toegankelijk te maken. Vooraf is geen afzonderlijke goedkeuring van de algemene ledenvergadering nodig, tenzij de splitsingsakte of toepasselijke regels anders bepalen.',
        'What does this mean in practice?': 'Wat betekent dit in de praktijk?',
        'An AGM can take place entirely online.': 'Een algemene ledenvergadering kan volledig online plaatsvinden.',
        'An AGM can be accessible both physically and digitally.': 'Een algemene ledenvergadering kan fysiek en digitaal toegankelijk zijn.',
        'Owners can participate in meetings remotely.': 'Eigenaren kunnen op afstand aan vergaderingen deelnemen.',
        'Owners must be able to speak and vote directly during the meeting.': 'Eigenaren moeten tijdens de vergadering rechtstreeks kunnen spreken en stemmen.',
        'Legal requirements apply to the technical setup and accessibility of the meeting.': 'Er gelden wettelijke eisen voor de technische inrichting en toegankelijkheid van de vergadering.',
        'Digital meetings will not be mandatory. A VvE can continue to organise traditional in-person meetings.': 'Digitale vergaderingen worden niet verplicht. Een VvE kan traditionele fysieke vergaderingen blijven organiseren.',
        '2. How Do You Organise an Online or Hybrid VvE Meeting?': '2. Hoe organiseert u een online of hybride VvE-vergadering?',
        'A successful online VvE meeting requires more than just a video call. Participants must be able to actively take part in the meeting and exercise their rights as apartment owners. The new law therefore establishes several requirements for the digital meeting environment': 'Voor een geslaagde online VvE-vergadering is meer nodig dan alleen een videogesprek. Deelnemers moeten actief aan de vergadering kunnen deelnemen en hun rechten als appartementseigenaar kunnen uitoefenen. Daarom stelt de nieuwe wet verschillende eisen aan de digitale vergaderomgeving.',
        'Insights and Guidance': 'Inzichten en advies',
        "Practical insights and guidance for Homeowners' Associations and apartment owners.": 'Praktische inzichten en advies voor Verenigingen van Eigenaars en appartementseigenaren.',
        'Updated': 'Bijgewerkt op', 'No articles yet': 'Er zijn nog geen artikelen',
        'New articles and practical guidance are coming soon.': 'Binnenkort verschijnen hier nieuwe artikelen en praktische tips.',
        '← Back to all articles': '← Terug naar alle artikelen',
        'Together, We Can Make HOA Management Better.': 'Samen maken we VvE-beheer beter.',
        "A well-organized Homeowners' Association starts with a good conversation. We would love to hear what your association needs.": 'Een goed georganiseerde VvE begint met een goed gesprek. We horen graag wat uw vereniging nodig heeft.',
    },
};

export function translate(value) {
    return locale.value === 'nl' ? (translations.nl[value] ?? value) : value;
}

export function translateHtml(value) {
    if (locale.value !== 'nl' || typeof DOMParser === 'undefined') {
        return value;
    }

    const parsedDocument = new DOMParser().parseFromString(`<div>${value}</div>`, 'text/html');
    const container = parsedDocument.body.firstElementChild;
    const textNodes = parsedDocument.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    let textNode = textNodes.nextNode();

    while (textNode) {
        const normalizedText = textNode.textContent.replace(/\s+/g, ' ').trim();
        const bulletPrefix = normalizedText.match(/^(?:â|â€¢|•)\s*/)?.[0] ?? '';
        const translationKey = bulletPrefix ? normalizedText.slice(bulletPrefix.length) : normalizedText;
        const translatedText = translations.nl[normalizedText] ?? translations.nl[translationKey];

        if (translatedText) {
            const leadingWhitespace = textNode.textContent.match(/^\s*/)?.[0] ?? '';
            const trailingWhitespace = textNode.textContent.match(/\s*$/)?.[0] ?? '';
            textNode.textContent = `${leadingWhitespace}${bulletPrefix}${translatedText}${trailingWhitespace}`;
        }

        textNode = textNodes.nextNode();
    }

    return container.innerHTML;
}

export function useLocale() {
    const currentLocale = computed(() => locale.value);

    function setLocale(nextLocale) {
        locale.value = nextLocale === 'nl' ? 'nl' : 'en';

        if (typeof window !== 'undefined') {
            window.localStorage.setItem('bbvve-locale', locale.value);
            document.documentElement.lang = locale.value;
        }
    }

    return { currentLocale, setLocale, t: translate };
}
