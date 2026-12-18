import {Slot} from '@radix-ui/react-slot';
import {cva} from 'class-variance-authority';
import {cn} from '@/lib/utils';
// shadcn/ui Button pattern, adapted to the FITNOTE theme. See docs/ui-sources.md.
const buttonVariants=cva('inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',{
 variants:{variant:{default:'bg-primary text-primary-foreground hover:bg-primary/90',outline:'border border-input bg-background text-foreground hover:bg-accent',ghost:'text-muted-foreground hover:bg-accent hover:text-foreground'},size:{default:'',sm:'min-h-11 px-3 py-2',lg:'min-h-12 px-7 text-base'}},defaultVariants:{variant:'default',size:'default'}
});
function Button({className,variant,size,asChild=false,type='button',...props}){
 const Comp=asChild?Slot:'button';
 return <Comp data-slot="button" className={cn(buttonVariants({variant,size,className}))} {...(!asChild?{type}:{})} {...props}/>;
}
export {Button,buttonVariants};
