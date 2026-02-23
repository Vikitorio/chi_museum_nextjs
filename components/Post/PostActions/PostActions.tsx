"use client";

import { Badge, Box, CardActions, Divider, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SpeakerNotesIcon from "@mui/icons-material/SpeakerNotes";
import { useState } from "react";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal/DeleteConfirmationModal";
import CommentStripe from "@/components/CommentStripe/CommentStripe";
import { useRequest } from "ahooks";
import exhibitsApi from "@/api/ExhibitsApi";
import { RootState } from "@/redux-store/store";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
const PostActions = ({
  postId,
  user,
  commentCount,
}: {
  postId: number;
  user: { id: number };
  commentCount: number;
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState<boolean>(false);
  const [currentCommentCount, setCurrentCommentCount] =
    useState<number>(commentCount);
  const userId = useSelector((state: RootState) => state.authorization.userId);
  const router = useRouter();
  const { run: runDelete, loading: deleteLoading } = useRequest(
    () => exhibitsApi.deleteExhibit(postId),
    {
      manual: true,
      onSuccess: () => {
        setDeleteDialogOpen(false);
        router.refresh();
      },
    },
  );

  const toggleCommentSection = () => {
    setIsCommentsOpen(!isCommentsOpen);
  };

  const changeCommentCounter = (number: number) => {
    setCurrentCommentCount((prev) => prev + number);
  };
  return (
    <>
      <CardActions>
        <Box sx={{ marginLeft: "auto" }}>
          <IconButton
            onClick={() => {
              toggleCommentSection();
            }}
          >
            <Badge badgeContent={currentCommentCount} color="primary">
              <SpeakerNotesIcon />
            </Badge>
          </IconButton>
          {user.id === userId && (
            <IconButton onClick={() => setDeleteDialogOpen(true)}>
              <DeleteIcon color="error" />
            </IconButton>
          )}
        </Box>
      </CardActions>
      <CommentStripe
        postId={postId}
        myId={userId}
        commentCount={currentCommentCount}
        isOpen={isCommentsOpen}
        changeCommentCounter={changeCommentCounter}
      />

      <DeleteConfirmationModal
        deleteDialogOpen={deleteDialogOpen}
        loading={deleteLoading}
        onConfirm={runDelete}
        setDeleteDialogOpen={setDeleteDialogOpen}
        title="Delete Post?"
      />
    </>
  );
};

export default PostActions;
