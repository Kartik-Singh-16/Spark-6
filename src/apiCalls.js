import axios from "axios"

const endPoint = "http://localhost:3001"

export const fetchCode = async (testCase) => {
    try {
        const resp = await axios.post(endPoint, {
            testCase: testCase
        })
        console.log(resp.data)
        let generatedCode = resp.data.data;
        let dataProperty = resp.data.dataProperty;
        return { generatedCode, dataProperty }
    }
    catch (error) {
        console.log('something went wrong', error)
    }
}

export const refineTestCase = async (testCase) => {
    try {
        const resp = await axios.post(endPoint + '/scriptGen', {
            testCase: testCase
        })
        console.log(resp.data)

        let newTestCase = resp.data.data
        return { newTestCase }
    }
    catch (error) {
        console.log('Error while refining, ', error)
    }
}