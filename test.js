const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    
    const consoleMessages = [];
    const errors = [];
    
    // Capture console messages
    page.on('console', msg => {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });
    
    // Capture page errors
    page.on('pageerror', err => {
        errors.push(err.message);
    });
    
    try {
        // Navigate to the local HTML file
        await page.goto('file:///workspace/aslan-wong-swiss/index.html', { 
            waitUntil: 'networkidle',
            timeout: 30000 
        });
        
        console.log('Page loaded successfully');
        
        // Check if main elements exist
        const header = await page.$('.header');
        const hero = await page.$('.hero');
        const research = await page.$('.research');
        const projects = await page.$('.projects');
        const publications = await page.$('.publications');
        const awards = await page.$('.awards');
        const education = await page.$('.education');
        const contact = await page.$('.contact');
        const footer = await page.$('.footer');
        const swissGrid = await page.$('.swiss-grid');
        
        console.log('Swiss Grid exists:', !!swissGrid);
        console.log('Header exists:', !!header);
        console.log('Hero section exists:', !!hero);
        console.log('Research section exists:', !!research);
        console.log('Projects section exists:', !!projects);
        console.log('Publications section exists:', !!publications);
        console.log('Awards section exists:', !!awards);
        console.log('Education section exists:', !!education);
        console.log('Contact section exists:', !!contact);
        console.log('Footer exists:', !!footer);
        
        // Get page title
        const title = await page.title();
        console.log('Page title:', title);
        
        // Check for console errors
        if (errors.length > 0) {
            console.log('\nConsole errors found:');
            errors.forEach(err => console.log('  -', err));
        } else {
            console.log('\nNo console errors detected');
        }
        
        // Report all console messages
        if (consoleMessages.length > 0) {
            console.log('\nAll console messages:');
            consoleMessages.forEach(msg => console.log(`  [${msg.type}]`, msg.text));
        }
        
    } catch (error) {
        console.error('Test failed:', error.message);
    }
    
    await browser.close();
})();
