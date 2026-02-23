"use client";
import { Box, Pagination, PaginationItem } from "@mui/material";
import Link from "next/link";
interface PaginationPanelProps {
  count: number;
  defaultPage: number;
}
const PaginationPanel = (props: PaginationPanelProps) => {
  return (
    <Box
      sx={{
        height: "42px",
        width: "100%",
        position: "fixed",
        bottom: "0",
        zIndex: 100,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "primary.light",
      }}
    >
      <Pagination
        count={props.count}
        page={props.defaultPage}
        variant="outlined"
        shape="rounded"
        sx={{
          "& .MuiPaginationItem-root": {
            color: "primary.contrastText",
            borderColor: "primary.contrastText",
          },
        }}
        renderItem={(item) => (
          <PaginationItem
            component={Link}
            href={`/stripes/${item.page}`}
            {...item}
          />
        )}
      />
    </Box>
  );
};

export default PaginationPanel;
