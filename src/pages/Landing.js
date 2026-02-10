const LandingPage = ({ setIsSubmitted }) => {
    const onSubmit = () => {
        setIsSubmitted(true);
    }

    const onGenerate = () => {

    }
    return (
        <div className="flex-1 flex flex-col">
            <div className="flex w-full justify-between p-2">
                <span className="text-cyan-700 font-bold">o9 SAF AutoPilot</span>
            </div>
            <div className="flex-1 flex justify-center items-center">
                <div className="min-w-[600px] flex flex-col rounded bg-slate-600/30">
                    <div className="">
                        <textarea className="w-full h-72 rounded px-3 py-3 bg-transparent border-2 border-slate-400 focus:border-slate-300 duration-300  outline-none" placeholder="Paste your Test Case here"></textarea>
                    </div>
                    <div className="py-6 px-3 flex flex-col gap-y-6 items-center">
                        <div className="border-[1px] border-slate-700 border-dotted w-full"></div>
                        <div className="flex flex-row w-full justify-evenly">
                            <button className="w-full max-w-64 bg-slate-500 text-slate-950 font-semibold px-4 py-2 rounded" onClick={onSubmit}>Manually
                            </button>
                            <button className="w-full max-w-64 bg-cyan-600 text-slate-950 font-semibold px-4 py-2 rounded" onClick={onGenerate}>Generate
                                <i className="fa fa-arrow-right px-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LandingPage;