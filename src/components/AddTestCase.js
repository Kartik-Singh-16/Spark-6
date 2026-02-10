import { useContext } from "react";
import { TestCases } from "../context/testCaseContext";

const AddTestCase = ({ index, autoHide }) => {
    const _textCase = useContext(TestCases);

    return (
        <div className={`w-full flex justify-center items-center ${autoHide == true ? "h-4 hover:h-10 text-slate-900" : "h-10 bg-slate-600"} text-xs cursor-pointer my-2 rounded hover:bg-slate-600 hover:text-slate-100 duration-300`}
            onClick={() => {
                // alert(_textCase.testCaseSteps.length)
                if (index == -1) {
                    _textCase.setTestCaseSteps([{
                        description: "",
                        behaviour: ""
                    }, ..._textCase.testCaseSteps
                    ])
                }
                else {
                    _textCase.setTestCaseSteps([
                        ..._textCase.testCaseSteps.slice(0, index), {
                            description: "",
                            behaviour: ""
                        }, ..._textCase.testCaseSteps.slice(index)
                    ])
                }
            }}
        >
            <i className="fa fa-plus px-2"></i>
            <span>New Step</span>
        </div>
    )
}

export default AddTestCase;