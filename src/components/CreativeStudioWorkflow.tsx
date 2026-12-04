const arrowTip =
    'absolute size-1.5 border-r border-b border-solid border-violet'

function DownArrow() {
    return (
        <div
            className="relative mx-auto h-5.5 w-0 border-s border-solid border-violet"
            aria-hidden="true"
        >
            <span
                className={`${arrowTip} bottom-0.75 -translate-x-1/2 rotate-45`}
            />
        </div>
    )
}

function WorkflowStep({ title, detail }: { title: string; detail: string }) {
    return (
        <div className="grid min-h-(--step-height) place-content-center gap-0.5 rounded-[0.5625rem] border border-solid border-rule bg-[#242226] p-2.5 text-center">
            <strong className="text-sm">{title}</strong>
            <span className="text-xs text-muted">{detail}</span>
        </div>
    )
}

export default function CreativeStudioWorkflow() {
    return (
        <div className="mx-auto mt-6 max-w-2xl py-4">
            <figure
                aria-label="Tool-assisted generation"
                aria-describedby="creative-studio-workflow-caption"
                className="m-0 rounded-xl border border-solid border-rule bg-(--workflow-surface) p-[clamp(0.75rem,3vw,1.5rem)] [--step-height:4.375rem] [--workflow-surface:#121212]"
            >
                <div className="relative ps-(--return-width) [--branch-center:calc((100%_-_var(--branch-gap))_/_4)] [--branch-gap:clamp(0.625rem,3vw,1.5rem)] [--return-width:clamp(1.5rem,6vw,2.75rem)]">
                    <div
                        className="pointer-events-none absolute inset-y-[calc(var(--step-height)/2)] left-0 w-(--return-width) rounded-l-lg border-y border-l border-solid border-violet"
                        aria-hidden="true"
                    >
                        <span
                            className={`${arrowTip} -top-1 right-0.75 -rotate-45`}
                        />
                        <span className="absolute top-1/2 left-0 -translate-1/2 rotate-180 bg-(--workflow-surface) py-0.75 text-xs/[normal] text-muted [writing-mode:vertical-rl]">
                            Updates
                        </span>
                    </div>
                    <WorkflowStep
                        title="User interface"
                        detail="Submit an edit and see updates"
                    />
                    <DownArrow />
                    <WorkflowStep
                        title="Application layer"
                        detail="Accept the request and coordinate the work"
                    />
                    <div
                        className="mx-auto h-2.75 w-0 border-s border-solid border-violet"
                        aria-hidden="true"
                    />
                    <div
                        className="relative h-3.25"
                        aria-hidden="true"
                    >
                        <span className="absolute inset-x-(--branch-center) inset-y-0 rounded-t-[5px] border-x border-t border-solid border-violet" />
                        <span
                            className={`${arrowTip} bottom-0.75 left-(--branch-center) -translate-x-1/2 rotate-45`}
                        />
                        <span
                            className={`${arrowTip} bottom-0.75 left-[calc(100%-var(--branch-center))] -translate-x-1/2 rotate-45`}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-(--branch-gap)">
                        <WorkflowStep
                            title="API requests"
                            detail="Wait for a response"
                        />
                        <WorkflowStep
                            title="Tracked work"
                            detail="Follow status over time"
                        />
                    </div>
                    <div
                        className="mx-(--branch-center) h-3.25 rounded-b-[5px] border-x border-b border-solid border-violet"
                        aria-hidden="true"
                    />
                    <DownArrow />
                    <WorkflowStep
                        title="Tool calls"
                        detail="Generate or revise creative"
                    />
                    <DownArrow />
                    <WorkflowStep
                        title="Progress and results"
                        detail="Keep updates available for the interface"
                    />
                </div>
                <figcaption
                    id="creative-studio-workflow-caption"
                    className="mt-4 text-sm leading-snug text-muted"
                >
                    Illustrative AI workflow. Either path can call tools, and
                    the application returns progress and results to the
                    interface.
                </figcaption>
            </figure>
        </div>
    )
}
