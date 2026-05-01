const supabase = require('./supabaseClient');
require('dotenv').config();

console.log('Testing Supabase Connection...');
console.log('URL:', process.env.SUPABASE_URL ? 'FOUND' : 'MISSING');
console.log('KEY:', process.env.SUPABASE_KEY ? 'FOUND' : 'MISSING');

async function test() {
    try {
        const { data, error } = await supabase.from('notes').select('*').limit(1);
        if (error) {
            console.error('CONENCTION ERROR:', error);
        } else {
            console.log('SUCCESS: Data fetched:', data);
        }
    } catch (e) {
        console.error('CRASH:', e);
    }
}

test();
