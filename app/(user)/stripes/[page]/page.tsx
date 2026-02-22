import { Stack } from "@mui/material";
import Post from "../../../../components/Post/Post";
import PaginationPanel from "../../../../components/Pagination/PaginationPanel";
//import { useRequest } from "ahooks";
import exhibitsApi from "../../../../api/ExhibitsApi";
//import { useNavigate, useParams } from "react-router";
//import PostSkeleton from "../../../components/PostSkeleton/PostSkeleton";
//import { useSelector } from "react-redux";
//import type { RootState } from "../../redux-store/store";
//import { NotificationContext } from "../../providers/NotificationProvider/NotificationProvider";
interface StripeProps {
  myPosts?: boolean;
}

const StripePage = async ({ params }: { params: { page: string } }) => {
  const { page } = await params;
  //const userId = useSelector((state: RootState) => state.authorization.userId);
  //const { addListener } = useContext(NotificationContext)!;
  const data = await exhibitsApi.getExhibits(Number(page));

  return (
    <>
      <Stack spacing={3} sx={{ paddingBottom: "64px", alignItems: "center" }}>
        {data?.data &&
          data.data.map((post) => {
            return (
              <Post
                key={post.id}
                onDeleted={() => { }}
                {...post}
              />
            );
          })
        }
      </Stack>
      {data && (
        <PaginationPanel
          defaultPage={Number(page)}
          count={data.lastPage}
        />
      )}
    </>
  );
};

export default StripePage;
