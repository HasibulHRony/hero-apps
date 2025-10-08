import { useEffect, useState } from "react"

const useDataload = (url) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(() => {
        if (!url) return
        setLoading(true)
        setError(null)
        setData([])

        fetch(url)
            .then((res) => res.json())
            .then((data) => {
                setData(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message || "Something went wrong!");
                setLoading(false);
            })
    }, [url])
    return { data, loading, error }
}

export default useDataload;