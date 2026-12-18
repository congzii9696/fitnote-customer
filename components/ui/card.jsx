import {cn} from '@/lib/utils';
function Card({className,...props}){return <div data-slot="card" className={cn('rounded-2xl border border-border bg-card text-card-foreground shadow-sm',className)} {...props}/>;}
function CardHeader({className,...props}){return <div data-slot="card-header" className={cn('space-y-2 px-6 pt-6',className)} {...props}/>;}
function CardTitle({className,...props}){return <h2 data-slot="card-title" className={cn('text-xl font-semibold tracking-tight',className)} {...props}/>;}
function CardDescription({className,...props}){return <p data-slot="card-description" className={cn('text-sm leading-7 text-muted-foreground',className)} {...props}/>;}
function CardContent({className,...props}){return <div data-slot="card-content" className={cn('p-6',className)} {...props}/>;}
function CardFooter({className,...props}){return <div data-slot="card-footer" className={cn('flex flex-wrap gap-3 px-6 pb-6',className)} {...props}/>;}
export {Card,CardHeader,CardTitle,CardDescription,CardContent,CardFooter};
