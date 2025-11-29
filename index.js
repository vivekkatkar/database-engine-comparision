import {Database as DB} from "./db.js"

async function simulateInnoDB() {
    console.log("Simulating behaviour of innodb");
    const table = "students_2";

    const client1 = new DB();
    const client2 = new DB();

    await client1.connect();
    await client2.connect();

    await client1.startTransaction();
    await client1.seed(table, 5);

    console.info("Fetching Table data from client 1 : Before Commit");
    await client1.fetchTable(table);

    console.info("Fetching Table data from client 2 : Before Commit");
    await client2.fetchTable(table);

    await client1.commitTransaction();
    
    console.info("Fetching Table data from client 1 : After Commit");
    await client1.fetchTable(table);

    console.info("Fetching Table data from client 2 : After Commit");
    await client2.fetchTable(table);
}

async function simulateMyISAM() {
    console.log("Simulating behaviour of myisam");
    const table = "students_1";

    const client1 = new DB();
    const client2 = new DB();

    await client1.connect();
    await client2.connect();

    await client1.startTransaction();
    await client1.seed(table, 5);

    console.info("Fetching Table data from client 1 : Before Commit");
    await client1.fetchTable(table);

    console.info("Fetching Table data from client 2 : Before Commit");
    await client2.fetchTable(table);

    await client1.commitTransaction();
    
    console.info("Fetching Table data from client 1 : After Commit");
    await client1.fetchTable(table);

    console.info("Fetching Table data from client 2 : After Commit");
    await client2.fetchTable(table);
}

// await simulateInnoDB();
// await simulateMyISAM();

async function test(client, table){
    const start = performance.now();
    await client.seed(table, 5000);
    const end = performance.now();

    console.log(`[PERF] Query took ${(end - start).toFixed(3)} ms`);
}

async function performanceTest(){
    const client1 = new DB();
    const client2 = new DB();

    await client1.connect();
    await client2.connect();

    console.log("Testing InnoDB Write Performance : ");
    await test(client1, "students_2");

    console.log("Testing MyISAM Write Performance : ");
    await test(client2, "students_1");
}

performanceTest();
