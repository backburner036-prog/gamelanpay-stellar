const H='https://horizon-testnet.stellar.org';
const l=await(await fetch(H+'/ledgers?order=desc&limit=1')).json();
const seq=l._embedded.records[0].sequence; console.log('ledger',seq);
const f=await(await fetch(H+'/fee_stats')).json(); console.log('base_fee',f.last_ledger_base_fee);
import {readFileSync} from 'fs'; const html=readFileSync('index.html','utf8');
for(const s of ['GamelanPay','friendbot.stellar.org','Operation.payment','Networks.TESTNET','Makassar']) if(!html.includes(s)) throw new Error('missing '+s);
console.log('static checks PASS'); if(!(seq>0)) process.exit(1);
