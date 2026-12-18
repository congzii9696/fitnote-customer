import Link from 'next/link';
import {Button} from '@/components/ui/button';
export default function NotFound(){return <div className="py-10"><h1 className="page-title">페이지를 찾지 못했어요.</h1><Button asChild><Link href="/">처음으로</Link></Button></div>;}
