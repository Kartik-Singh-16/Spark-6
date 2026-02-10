import { useContext } from "react";
import { TestCases } from "../context/testCaseContext";

const TestCaseSingle = ({ index }) => {
    const _textCase = (useContext(TestCases));

    return (
        <div className="w-full text-sm flex flex-col border-[1px] border-slate-500 rounded gap-y-2 py-2 px-2">
            <div className="w-full flex justify-between">
                <div className="">
                    Step #{index + 1}
                </div>
                <div className="size-8 cursor-pointer flex justify-center items-center border-[1px] border-slate-50/60 rounded"
                    onClick={() => {
                        _textCase.setTestCaseSteps([
                            ..._textCase.testCaseSteps.slice(0, index),
                            ..._textCase.testCaseSteps.slice(index + 1)
                        ])
                    }}
                >
                    <i className="fa fa-close"></i>
                </div>
            </div>
            <div className="w-full flex flex-col gap-y-2">
                <span>Description:</span>
                <textarea className="bg-transparent text-sm outline-none border-[1px] rounded p-1 h-20"
                    onChange={(e) => {
                        let _textCaseTemp = _textCase.testCaseSteps;
                        _textCaseTemp[index].description = e.target.value
                        _textCase.setTestCaseSteps(_textCaseTemp)
                    }}
                    defaultValue={_textCase.testCaseSteps[index].description}
                />
            </div>
            {/* <div className="w-full flex flex-col gap-y-2">
                <span>Expected Behaviour:</span>
                <textarea className="bg-transparent text-sm outline-none border-[1px] rounded p-1"
                    onChange={(e) => {
                        let _textCaseTemp = _textCase.testCaseSteps;
                        _textCaseTemp[index].behaviour = e.target.value
                        _textCase.setTestCaseSteps(_textCaseTemp)
                    }}
                    defaultValue={_textCase.testCaseSteps[index]?.behaviour}
                />
            </div> */}
        </div>
    );
}

export default TestCaseSingle;