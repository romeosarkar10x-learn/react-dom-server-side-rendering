import React from "react";

import Table from "./Table";
import Footer from "./Footer";

export default function App(data: string[][]) {
    return (
        <>
            <h2>Hello from react!</h2>
            <p>This is a paragraph.</p>
            <Table
                table={data}
            >
            </Table>
            <Footer></Footer>
        </>
    );
}
