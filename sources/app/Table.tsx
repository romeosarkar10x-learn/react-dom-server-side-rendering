import React from "react";

export default function Table({ table }: { table: string[][] }) {
    const keys = ["ProductID", "ProductName", "Category", "Price"] as const;

    return (
        <table>
            <thead>
                <tr>
                    {keys.map((cell, i) => <th key={i}>{cell}</th>)}
                </tr>
            </thead>
            <tbody>
                {table.map((row) => (
                    <tr>
                        {row.map((cell, i) => <td key={i}>{cell}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
