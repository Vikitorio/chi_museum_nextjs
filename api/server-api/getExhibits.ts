const apiBaseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;
const getExhibits = async (page:number) => {
    if (!apiBaseUrl) {
        throw new Error("API base URL is not defined");
    }
    const response = await fetch(`${apiBaseUrl}api/exhibits/?page=${page}&limit=10`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`Error fetching exhibits: ${response.status}`);
    }

    const data = await response.json();
    return data;
}

export default getExhibits;