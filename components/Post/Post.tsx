import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Divider,
  Typography,
} from "@mui/material";

import dateFormatter from "@/utils/dateFormatter";
import PostActions from "./PostActions/PostActions";

interface PostProps {
  id: number;
  imageUrl: string;
  description: string;
  user: {
    id: number;
    username: string;
  };
  commentCount: number;
  createdAt: string;
  myId?: number | null;
  onDeleted?: (id: number) => void;
}

const Post = (props: PostProps) => {
  const [date, time] = dateFormatter(props.createdAt);

  return (
    <>
      <Card sx={{ width: "500px" }}>
        <CardHeader
          avatar={<Avatar>{props.user.username.slice(0, 1)}</Avatar>}
          title={props.user.username}
          subheader={date + ", " + time}
        />
        <CardContent>
          <CardMedia
            component="img"
            image={props.imageUrl}
            sx={{
              height: "auto",
              width: "100%",
              objectFit: "cover",
              minHeight: "350px",
            }}
          />
          <Typography variant="body1">{props.description}</Typography>
          <Divider />
          <PostActions
            postId={props.id}
            user={props.user}
            commentCount={props.commentCount}
          />
        </CardContent>
      </Card>
    </>
  );
};

export default Post;
