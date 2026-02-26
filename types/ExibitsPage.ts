import ExibitItem from "./ExibitsItem";

export default interface ExibitsPage {
    total: number;
    page: string;
    lastPage: number;
    data: ExibitItem[];
}