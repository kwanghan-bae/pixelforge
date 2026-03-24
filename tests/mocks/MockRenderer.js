export class MockRenderer {
    constructor(width = 32, height = 32) {
        this.width = width;
        this.height = height;
        this.data = new Uint8ClampedArray(width * height * 4);
    }

    setSize(w, h) {
        this.width = w;
        this.height = h;
        this.data = new Uint8ClampedArray(w * h * 4);
    }

    clear() {
        this.data.fill(0);
    }

    drawPixel(x, y, color) {
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
        const idx = (Math.floor(y) * this.width + Math.floor(x)) * 4;

        let r = 0, g = 0, b = 0;

        if (color.startsWith('#')) {
            r = parseInt(color.slice(1, 3), 16);
            g = parseInt(color.slice(3, 5), 16);
            b = parseInt(color.slice(5, 7), 16);
        } else if (color.startsWith('rgb')) {
            const values = color.match(/\d+/g);
            if (values) {
                r = parseInt(values[0]);
                g = parseInt(values[1]);
                b = parseInt(values[2]);
            }
        }

        this.data[idx] = r;
        this.data[idx + 1] = g;
        this.data[idx + 2] = b;
        this.data[idx + 3] = 255;
    }

    putImageData(imgData) {
        if (imgData && imgData.data) {
            this.data.set(imgData.data);
        }
    }

    get canvas() {
        return {
            getContext: (type) => {
                if (type === '2d') {
                    return {
                        canvas: { width: this.width, height: this.height },
                        getImageData: (x, y, w, h) => ({ data: this.data, width: w, height: h }),
                        putImageData: (imgData) => this.putImageData(imgData),
                        clearRect: () => {},
                        fillRect: () => {},
                        save: () => {},
                        restore: () => {},
                        beginPath: () => {},
                        moveTo: () => {},
                        lineTo: () => {},
                        closePath: () => {},
                        fill: () => {},
                        stroke: () => {},
                        clip: () => {},
                        translate: () => {},
                        scale: () => {},
                        setTransform: () => {},
                        resetTransform: () => {}
                    };
                }
                return null;
            }
        };
    }

    get ctx() {
        return this.canvas.getContext('2d');
    }
}
