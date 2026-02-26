export default interface CommentItem {
  id: number;
  text: string;
  createdAt: string;
  user: {
    id: number;
    username: string;
  };
}
