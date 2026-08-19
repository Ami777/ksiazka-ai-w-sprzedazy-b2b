import {ReactNode} from "react";
import {useChapterColorSchema} from "@/contexts/chapter-color-schema.context.ts";

export type TableColumn = {
    header: string
    accessor: string
    pb?: boolean
}

export type TableData = {
    [key: string]: string | number | boolean | ReactNode
}

export function Table({
                          columns,
                          data,
                          avoidBreak = false,
                      }: {
    columns: TableColumn[]
    data: TableData[]
    avoidBreak?: boolean
}) {
    const {accent, accentTextOverride} = useChapterColorSchema();

    return (
        <table className={`bg-white-by-medium text-sm rounded-lg border border-gray-200 shadow-sm max-w-full mb-5 ${avoidBreak ? 'break-inside-avoid-page' : ''}`}>
            <thead>
            <tr style={{backgroundColor: `'#efefef`}}>
                {columns.map((column, index) => (
                    <th
                        key={index}
                        className="border-b border-gray-200 p-4 font-medium"
                        style={{
                            color: accentTextOverride || accent,
                        }}
                    >
                        {column.header}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {data.map((row, rowIndex) => (
                <tr key={rowIndex}
                    className={`${rowIndex % 2 === 0 ? "bg-white-by-medium" : "bg-gray-50"} ${row.pb ? "break-after-page" : ""}`}>
                    {columns.map((column, colIndex) => (
                        <td
                            key={colIndex}
                            className="border-b border-gray-200 p-2"
                        >
                            {row[column.accessor]}
                        </td>
                    ))}
                </tr>
            ))}
            </tbody>
        </table>
    )
}
