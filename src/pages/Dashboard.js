import CodeViewer from "../components/CodeViewer";
import TestCaseSingle from "../components/TestCaseSingle";
import { useContext, useEffect, useState } from "react";
import { TestCases } from "../context/testCaseContext";
import AddTestCase from "../components/AddTestCase";
import { fetchCode, refineTestCase } from "../apiCalls";
import SweetAlert2 from "react-sweetalert2";
import { AlertContext } from "../context/alertContext";

const DashboardPage = () => {
    const _textCase = (useContext(TestCases));
    const _alert = (useContext(AlertContext));
    const [results, setResults] = useState([]);

    const [loading, setLoading] = useState(false)


    const submitTestCase = async () => {
        setLoading(true)
        try {

            let { generatedCode, dataProperty } = await fetchCode(_textCase.testCaseSteps)
            if (generatedCode) {
                setResults([...results, { generatedCode, dataProperty }])
            }
        }
        catch (e) {
            _alert.setAlertProps({
                show: true,
                title: "Server unreachable",
                icon: "error",
                showCloseButton: true,
                focusConfirm: false,
                confirmButtonText: `
                  <i class="fa fa-thumbs-up"></i> Got It!
                `,
                confirmButtonAriaLabel: "Got It!",
            })
            console.log(e)
        }
        finally {
            setLoading(false)
        }
    }

    const refineTestCaseSteps = async () => {
        // setLoading(true)

        try {
            const { newTestCase } = await refineTestCase(_textCase.testCaseSteps)
            // _textCase.setTestCaseSteps(newTestCase)
        }
        finally {
            setLoading(false)
        }

    }

    return (
        <div className="relative w-full h-full flex">
            {
                loading && (
                    <div className="absolute w-screen h-screen left-0 right-0 bg-slate-900/70 z-30 cursor-wait">
                        <div className="flex w-full h-full justify-center items-center">
                            <div className="flex flex-col gap-y-4 top-[300px] bg-slate-900 p-5 rounded">
                                <div className="flex justify-center">
                                    <i className="fa fa-spinner fa-spin"></i>
                                </div>
                                <span className="font-bold">
                                    Querying LLM
                                </span>
                            </div>
                        </div>
                    </div>
                )
            }
            <div className={`h-full w-1/3 py-3 flex flex-col items-center justify-between`}>
                <div className="w-full px-4 overflow-y-auto">
                    <div className="pb-4 px-2 flex flex-row justify-between bg-slate-900 sticky top-0">
                        <span className="font-[500] text-cyan-500">
                            o9 SAF AutoPilot
                        </span>
                        <div>
                            <button>
                                <i className="fa fa-cog"></i>
                            </button>
                        </div>
                    </div>

                    <AddTestCase autoHide={false} index={-1} />

                    {
                        _textCase.testCaseSteps.map((testcase, idx) => {
                            return (
                                <>
                                    <TestCaseSingle key={Math.random()} index={idx} />
                                    <AddTestCase key={Math.random()} autoHide={idx != _textCase.testCaseSteps.length - 1} index={idx + 1} />
                                </>
                            )
                        })
                    }

                </div>

                <div className="w-full px-3 flex flex-row gap-x-4 justify-center">

                    <button className="w-full bg-slate-700 px-4 py-2 mt-3 rounded"
                        onClick={() => {
                            refineTestCaseSteps()
                        }}
                    >Refine</button>
                    <button className="w-full bg-cyan-700 px-4 py-2 mt-3 rounded"
                        onClick={() => {
                            submitTestCase()
                        }}
                    >Generate</button>
                </div>

            </div>
            <div className={`h-full w-2/3 px-8 py-4 flex flex-col gap-y-7 bg-slate-900 overflow-y-auto`}>
                {
                    results.map((result, idx) => {
                        return <CodeViewer javaCode={result.generatedCode} dataProperty={result.dataProperty} idx={idx} latest={idx == results.length - 1} />
                    })
                }

                {results.length == 0 && (
                    <div className="flex flex-col text-slate-500 gap-y-6 items-center justify-center w-full h-full">
                        <i className="fa fa-home text-[40px]"></i>
                        <span className="">
                            Enter Test Cases and Click <span className="text-cyan-500 font-[500] underline">
                                Generate
                            </span>
                        </span>
                    </div>
                )}

            </div>
            <SweetAlert2 {..._alert.alertProps} didClose={() => {
                _alert.setAlertProps({})
            }} />
        </div>
    );
}

export default DashboardPage;