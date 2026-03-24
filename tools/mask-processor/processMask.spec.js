const { extractPixels } = require('./index.js');

describe('maskProcessor.extractPixels', () => {
    it('should throw an error on invalid image buffer', () => {
        const invalidBuffer = Buffer.from('Invalid Image Data');
        const palette = [null, '#FF0000'];
        expect(() => extractPixels(invalidBuffer, palette)).toThrow(/Failed to read image/);
    });

    it('should ignore fully transparent pixels', () => {
        // 1x1 Transparent PNG
        const transparentPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
        const palette = [null, '#000000', '#FFFFFF'];
        
        const layers = extractPixels(transparentPng, palette);
        // Should have 0 pixels extracted since it's fully transparent
        expect(layers.length).toBe(0);
    });

    it('should match closest palette color correctly using Euclidean distance', () => {
        // 1x1 Red PNG
        const redPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/iZk9HQAAAABJRU5ErkJggg==', 'base64');        
        // Palette:
        // Index 0: null (transparent)
        // Index 1: Black
        // Index 2: Slightly off red (#FF0010). Euclidean distance to #FF0000 is minimal.
        // Index 3: Green
        const palette = [null, '#000000', '#FF0010', '#00FF00'];
        
        const layers = extractPixels(redPng, palette);
        
        // Expect 1 layer to be created for the matched color index
        expect(layers.length).toBe(1);
        
        // Expected to match Index 2 since it's the closest Euclidean distance to #FF0000
        expect(layers[0].colorIndex).toBe(2);
        expect(layers[0].name).toBe('color_2');
        
        // Ensure pixel coordinates are [0, 0]
        expect(layers[0].pixels).toEqual([[0, 0]]);
    });
});
