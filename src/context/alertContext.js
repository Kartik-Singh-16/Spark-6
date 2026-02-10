import { createContext, useState } from "react";

export const AlertContext = createContext()


export const AlertProvider = ({ children }) => {
    const [alertProps, setAlertProps] = useState({});

    return <AlertContext.Provider value={{ alertProps, setAlertProps }} >
        {children}
    </AlertContext.Provider>
}