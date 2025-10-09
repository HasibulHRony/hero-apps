import React from 'react';
import InstalledAppsInfo from '../../Components/InstalledAppsInfo/InstalledAppsInfo';

const Installation = () => {

    // const [apps, setApps] = useState([])
    
    const getAppList = () => {
        const allAppLs = []
        for (let i = 0; i <= localStorage.length; i++) {
            const key = localStorage.key(i)
            const value = JSON.parse(localStorage.getItem(key))
            allAppLs.push({ key, value })
        }
        return allAppLs
    }
    
    const lsApps = getAppList()
    lsApps.pop()
    
    // setApps(lsApps)


    // const removedFromLs = (id) =>{
    //     console.log(id)
    //     const remainingApp = apps.filter((lsAppp)=>lsAppp.value[0].id !== id)
    //     const newRemainingApp = [...remainingApp]
    //     setApps(newRemainingApp)
    // }

    return (
        <div>
            {lsApps.map((lsApp, index) => (
                <InstalledAppsInfo key={index} lsApp={lsApp}></InstalledAppsInfo>
            ))}
        </div>
    );
};

export default Installation;