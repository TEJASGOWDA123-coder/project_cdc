interface HeaderProps {
    title: string
}

export function Header({ title }: HeaderProps) {
    return (
        <header className="h-16 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">{title}</h1>
            <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                    <span className="text-xs font-bold text-slate-600">JD</span>
                </div>
            </div>
        </header>
    )
}
