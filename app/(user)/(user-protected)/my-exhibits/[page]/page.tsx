"use client";

import { use, useEffect, useState } from "react";
import exhibitsApi from "@/api/ExhibitsApi";
import StripePage from "@/pages/StripePage/StripePage";
import type ExibitPage from "@/types/ExibitsPage";

export default function Page({ params }: { params: Promise<{ page: string }> }) {

    const { page } = use(params);
    console.log(page);
    const [data, setData] = useState<ExibitPage | null>(null);

    useEffect(() => {
        exhibitsApi.getMyExhibits(Number(page)).then(setData);
    }, [page]);

    if (!data) return null;

    return <StripePage page={Number(page)} data={data} />;
}