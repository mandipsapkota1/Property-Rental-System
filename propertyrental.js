
use propertyrentalmanagement_db





// Connect to MongoDB
// Example connection string (modify as needed)
// mongodb://localhost:27017/car_rental_system





// Step 1: Drop existing collections if they exist
db.Properties.drop();
db.Tenants.drop();
db.Rentals.drop();










// Step 2: Insert sample data into Properties collection
db.Properties.insertMany([
    { address: "123 Chitwan St", property_type: { id: 1, type_name: "Apartment" }, price_per_month: 1200 },
    { address: "456 Butwal St", property_type: { id: 2, type_name: "House" }, price_per_month: 1800 },
    { address: "789 Pokhara St", property_type: { id: 1, type_name: "Condo" }, price_per_month: 1500 },
    { address: "135 Mustang Rd", property_type: { id: 2, type_name: "House" }, price_per_month: 2000 },
    { address: "246 Kathmandu St", property_type: { id: 1, type_name: "Apartment" }, price_per_month: 950 },
    { address: "357 Hetauda Ln", property_type: { id: 2, type_name: "Townhouse" }, price_per_month: 1600 },
    { address: "468 Birgung Blvd", property_type: { id: 1, type_name: "Apartment" }, price_per_month: 1100 },
    { address: "579 Gosaikunda Ct", property_type: { id: 2, type_name: "Villa" }, price_per_month: 2500 }
]);

// Step 3: Insert sample data into Tenants collection
db.Tenants.insertMany([
    { name: "Aashirwad Acharya", email: "aashirwad@gmail.com", phone: "555-1234" },
    { name: "Abhinab Sapkota", email: "abhinab@gmail.com", phone: "555-5678" },
    { name: "Mandip Sapkota", email: "mandip@gmail.com", phone: "555-8765" },
    { name: "Surya Chettri", email: "surya@gmail.com", phone: "555-4321" },
    { name: "Rojan Shrestha", email: "rojan@gmail.com", phone: "555-1357" },
    { name: "Dinesh Kandel", email: "dinesh@gmail.com", phone: "555-2468" },
    { name: "Sanjog Soti", email: "sanjog@gmail.com", phone: "555-3579" },
    { name: "Kasis Thapa", email: "kasis@gmail.com", phone: "555-9876" }
]);

// Step 4: Insert sample data into Rentals collection
db.Rentals.insertMany([
    { property_id: db.Properties.findOne({ address: "123 Chitwan St" })._id, tenant_id: db.Tenants.findOne({ name: "Aashirwad Acharya" })._id, rental_start: ISODate("2024-01-01T00:00:00Z"), rental_end: ISODate("2024-12-31T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "456 Butwal St" })._id, tenant_id: db.Tenants.findOne({ name: "Abhinab Sapkota" })._id, rental_start: ISODate("2024-02-01T00:00:00Z"), rental_end: ISODate("2025-01-31T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "789 Pokhara St" })._id, tenant_id: db.Tenants.findOne({ name: "Mandip Sapkota" })._id, rental_start: ISODate("2024-03-01T00:00:00Z"), rental_end: ISODate("2025-02-28T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "135 Mustang Rd" })._id, tenant_id: db.Tenants.findOne({ name: "Surya Chettri" })._id, rental_start: ISODate("2024-04-01T00:00:00Z"), rental_end: ISODate("2025-03-31T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "246 Kathmandu St" })._id, tenant_id: db.Tenants.findOne({ name: "Rojan Shrestha" })._id, rental_start: ISODate("2024-05-01T00:00:00Z"), rental_end: ISODate("2025-04-30T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "357 Hetauda Ln" })._id, tenant_id: db.Tenants.findOne({ name: "Dinesh Kandel" })._id, rental_start: ISODate("2024-06-01T00:00:00Z"), rental_end: ISODate("2025-05-31T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "468 Birgung Blvd" })._id, tenant_id: db.Tenants.findOne({ name: "Sanjog Soti" })._id, rental_start: ISODate("2024-07-01T00:00:00Z"), rental_end: ISODate("2025-06-30T00:00:00Z"), status: { id: 1, status_name: "Active" } },
    { property_id: db.Properties.findOne({ address: "579 Gosaikunda Ct" })._id, tenant_id: db.Tenants.findOne({ name: "Kasis Thapa" })._id, rental_start: ISODate("2024-08-01T00:00:00Z"), rental_end: ISODate("2025-07-31T00:00:00Z"), status: { id: 1, status_name: "Active" } }
]);

// Queries Section

// Query A: Join of Three or More Tables (In MongoDB this can be done using $lookup)
db.Rentals.aggregate([
    {
        $lookup: {
            from: "Tenants",
            localField: "tenant_id",
            foreignField: "_id",
            as: "tenant_info"
        }
    },
    { $unwind: "$tenant_info" },
    {
        $lookup: {
            from: "Properties",
            localField: "property_id",
            foreignField: "_id",
            as: "property_info"
        }
    },
    { $unwind: "$property_info" },
    {
        $match: {
            "status.status_name": "Active"
        }
    },
    {
        $project: {
            tenant_name: "$tenant_info.name",
            property_address: "$property_info.address",
            rental_start: 1,
            rental_end: 1,
            status: "$status.status_name"
        }
    }
]);

// Query B: UNION Operator equivalent (UNION is not directly supported in MongoDB, but we can simulate it using $unionWith)
db.Properties.aggregate([
    { $project: { name: "$address" } },
    { $unionWith: { coll: "Tenants", pipeline: [ { $project: { name: 1 } } ] } }
]);

// Query C: Nested Table (Using a function in MongoDB can be done by writing a JS function in the app layer)
db.Properties.aggregate([
    {
        $match: {
            "property_type.type_name": "Apartment"  // Filter by the type
        }
    },
    {
        $project: {
            _id: 0,          // Exclude the _id field from results
            address: 1       // Only include the address field
        }
    }
])


// Query D: Temporal Features
db.Rentals.find({
    $expr: {
        $gt: [ { $subtract: [ { $month: "$rental_end" }, { $month: "$rental_start" } ] }, 1 ]
    }
});

// Query E: ROLLUP equivalent (This can be done using $group and $group again if needed)
db.Rentals.aggregate([
    {
        $lookup: {
            from: "Properties",
            localField: "property_id",
            foreignField: "_id",
            as: "property_info"
        }
    },
    { $unwind: "$property_info" },
    {
        $group: {
            _id: "$property_info.property_type.type_name",
            rental_count: { $sum: 1 }
        }
    },
    { $sort: { rental_count: -1 } }
]);
