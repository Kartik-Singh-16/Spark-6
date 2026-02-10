import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useState } from "react"


const CodeViewer = ({ javaCode, dataProperty, idx, latest }) => {
    const [pageOpened, setPageOpened] = useState(0)

    return (
        <div className="relative border-[1px] border-slate-600 rounded">
            <div className="flex flex-row justify-between py-2 px-2 bg-slate-900">
                <div className="flex gap-x-8 items-end">
                    <div className="flex gap-x-1 text-sm">
                        <div className={`px-2 border-2 ${pageOpened == 0 ? "bg-cyan-600 border-cyan-600" : "border-slate-800"} py-1 rounded cursor-pointer`}
                            onClick={() => {
                                setPageOpened(0)
                            }}
                        >script{idx + 1}.java</div>
                        <div className={`px-2 border-2 ${pageOpened == 1 ? "bg-cyan-600 border-cyan-600" : "border-slate-800"} py-1 rounded cursor-pointer`}
                            onClick={() => {
                                setPageOpened(1)
                            }}>data</div>
                    </div>

                    {
                        latest && (
                            <span className="text-xs bg-rose-950 px-2 py-1 rounded flex items-center">Latest</span>
                        )
                    }
                </div>
                <div className="flex gap-x-2">

                    {/* <div className="h-8 cursor-pointer flex gap-x-2 px-2 justify-center items-center border-[1px] border-slate-50/60 rounded"
                        onClick={() => {
                        }}
                    >
                        <i className="fa fa-thumbs-up"></i>
                    </div> */}
                    <div className="h-8 cursor-pointer flex gap-x-2 px-2 justify-center items-center border-[1px] border-slate-50/60 rounded"
                        onClick={() => {
                            if (dataProperty == '') {
                                alert('Data Properties file is empty')
                            } else {
                                navigator.clipboard.writeText(dataProperty)
                            }
                        }}
                    >
                        <span>
                            Data Properties
                        </span>
                        <i className="fa fa-copy"></i>
                    </div>
                    <div className="h-8 cursor-pointer flex gap-x-2 px-2 justify-center items-center border-[1px] border-slate-50/60 rounded"
                        onClick={() => {
                            navigator.clipboard.writeText(javaCode)
                        }}
                    >
                        <span>
                            Code
                        </span>
                        <i className="fa fa-copy"></i>
                    </div>
                    <div className="h-8 cursor-pointer flex gap-x-2 px-2 justify-center items-center border-[1px] border-slate-50/60 rounded"
                        onClick={() => {

                        }}
                    >
                        <span>
                            Download
                        </span>
                        <i className="fa fa-download"></i>
                    </div>
                </div>
            </div>
            <SyntaxHighlighter language="java" style={{ ...a11yDark }}
                customStyle={{ margin: 0, borderRadius: 0, backgroundColor: "rgba(15, 23, 42, 0.5)" }}
                showLineNumbers={true}
                className="px-2 font-[monospace] text-sm">
                {
                    pageOpened == 0 ?
                        javaCode :
                        dataProperty
                }
            </SyntaxHighlighter>
        </div>
    );
}

export default CodeViewer;