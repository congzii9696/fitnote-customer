import {proxyFreeResult} from '../../../../lib/catalog-proxy.js';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(request){return proxyFreeResult(request);}
