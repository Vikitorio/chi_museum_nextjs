import { Stack } from "@mui/material";
import Post from "@/components/Post/Post";
import PaginationPanel from "@/components/Pagination/PaginationPanel";
import type ExibitPage from "@/types/ExibitsPage";
interface StripeProps {
    page: number;
    data: ExibitPage;
}

const StripePage = async ({ page, data }: StripeProps) => {
    return (
        <>
            <Stack spacing={3} sx={{ paddingBottom: "64px", alignItems: "center" }}>
                {data?.data &&
                    data.data.map((post) => {
                        return <Post key={post.id} onDeleted={() => { }} {...post} />;
                    })}
            </Stack>
            {data && (
                <PaginationPanel defaultPage={Number(page)} count={data.lastPage} />
            )}
        </>
    );
};

export default StripePage;
