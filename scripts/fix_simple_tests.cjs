const fs = require('fs');
const path = require('path');

const testDir = path.join(__dirname, '../tests/e2e/generators');
const files = fs.readdirSync(testDir).filter(f => f.endsWith('_simple.test.js'));

files.forEach(file => {
    const filePath = path.join(testDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Dynamic sampling logic replacement for _simple tests
    // Pattern: testCases.forEach((tc, index) => {
    // Replacement: const sampleCount = process.env.FULL_TEST ? testCases.length : (parseInt(process.env.SAMPLE_SIZE) || 1);
    //              testCases.slice(0, sampleCount).forEach((tc, index) => {
    
    // Determine generator name from file name
    const baseName = file.replace('_simple.test.js', '');
    const genId = `gen_${baseName}`;

    if (content.includes('test.beforeAll')) {
        // Update existing beforeAll block with dynamic sampling
        const oldLoop = 'testCases.forEach((tc, index) => {';
        const newLoop = 'const sampleCount = process.env.FULL_TEST ? testCases.length : (parseInt(process.env.SAMPLE_SIZE) || 1);\n  testCases.slice(0, sampleCount).forEach((tc, index) => {';
        
        if (content.includes(oldLoop)) {
            content = content.replace(oldLoop, newLoop);
            fs.writeFileSync(filePath, content);
            console.log(`Updated dynamic pruning for ${file}`);
        }
    } else {
        console.warn(`Skipping ${file} - needs initial refactor first`);
    }
});
