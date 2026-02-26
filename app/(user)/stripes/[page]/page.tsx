import getExhibits from "@/api/server-api/getExhibits";
import StripePage from "@/pages/StripePage/StripePage";

export default async function Page({ params }: { params: { page: string } }) {
  const { page } = await params;
  const data = await getExhibits(Number(page));

  return <StripePage page={Number(page)} data={data} />;
}