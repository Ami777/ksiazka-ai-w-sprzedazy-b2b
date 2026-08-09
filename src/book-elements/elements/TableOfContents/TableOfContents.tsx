import TableOfContentsPage from "@/components/table-of-contents-page.tsx";
import {FullscreenColor} from "@/book-elements/layout/FullscreenColor/FullscreenColor.tsx";

type Section = {
    title: string
    type?: "tweet" | "prompt" | "list" | "quote" | "profile"
    ref?: string
}

export type Chapter = {
    number: string
    title: string
    sections: Section[]
}

export interface TableOfContentsPageProps {
    backgroundColor?: string
    accentColor?: string
    title: string;
}

export const TableOfContents = (props: TableOfContentsPageProps) => (
    <FullscreenColor color="#faf5ff">
        <TableOfContentsPage {...props}/>
    </FullscreenColor>
)