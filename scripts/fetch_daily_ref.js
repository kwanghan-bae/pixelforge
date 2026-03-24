
import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일이 위치한 디렉토리 경로 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
/** 수집된 참조 데이터가 저장될 JSON 파일 경로 */
const REF_PATH = path.join(__dirname, '..', 'src', 'data', 'references.json');

/** 자산 제작에 영감을 줄 수 있는 한국 전통 예술 관련 주제 목록 */
const TOPICS = [
    "Goguryeo Tomb Murals (Patterns)",
    "Baekje Gold Bronze Incense Burner (Shapes)",
    "Silla Golden Crown (Ornaments)",
    "Goryeo Celadon (Color Palette)",
    "Joseon White Porcelain (Textures)",
    "Traditional Knotting (Maedeup Colors)",
    "Dancheong Patterns (Geometric Rules)"
];

/** 사용자 입력을 받기 위한 readline 인터페이스 인스턴스 */
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== 🌅 Daily Asset Inspiration Collector 🌅 ===");
/** 오늘 연구할 주제를 목록에서 무작위로 선정합니다. */
const todayTopic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
console.log(`\n📅 Today's Research Topic: [ ${todayTopic} ]`);
console.log(`👉 Please search for this topic and find a distinct Color HEX or Ratio.`);

/** 
 * 사용자로부터 자산 타입, 이름, 값을 순차적으로 입력받아 references.json 파일에 저장합니다.
 */
rl.question('\nEnter Type (color/ratio): ', (type) => {
    rl.question('Enter Name (e.g., celadon_green): ', (name) => {
        rl.question('Enter Value (e.g., #123456 or 1.618): ', (val) => {

            const refs = JSON.parse(fs.readFileSync(REF_PATH, 'utf8'));

            if (!refs.daily_collection) refs.daily_collection = [];

            const entry = {
                date: new Date().toISOString().split('T')[0],
                topic: todayTopic,
                type: type,
                name: name,
                value: val
            };

            refs.daily_collection.push(entry);

            fs.writeFileSync(REF_PATH, JSON.stringify(refs, null, 4));
            console.log(`\n✅ Saved to references.json! Don't forget to update generators to use this.`);
            rl.close();
        });
    });
});
