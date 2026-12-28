// 1. Download MongoDB Community Server from the official website: https://www.mongodb.com/try/download/community
// 2. Install MongoDB using the MSI installer.
// 3. Select Complete Installation and enable Install MongoDB as a Service.
// 4. Install MongoDB Shell (mongosh) separately.
// 5. Open Command Prompt and connect to MongoDB using:
//    mongosh
// 6. Create and switch to the database:
//    use studentdb
// 7. Create a collection named students:
//    db.createCollection("students")
// 8. Insert a sample student record:
//    db.students.insertOne({
//        name: "Akshansh",
//        rollNo: 101,
//        branch: "CSE Data Science"
//    })
// 9. Display all student records:
//    db.students.find()
// 10. Verify the database and collection:
// show dbs
// show collections