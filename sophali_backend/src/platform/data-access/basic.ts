
class DataAccess {
    private dbmodel: any;
    constructor(dbmodel: any) {
        this.dbmodel = dbmodel;
    }

    async create(data: any) {
        const newData = await this.dbmodel(data);
        const result = await newData.save();
        return result;
    }

    async findAll(filter: any = {}) {
        const result = await this.dbmodel.find(filter);
        return result;
    }

    async findAllCombos(filter: any = {}) {
        const pipeline = [];
        
        // Add match stage only if filter exists and is not empty
        if (filter && typeof filter === 'object' && Object.keys(filter).length > 0) {
            pipeline.push({ $match: filter });
        }
        
        pipeline.push(
            {
                $lookup: {
                    from: "mainitems",
                    localField: "mainItem",
                    foreignField: "id",
                    as: "mainItem"
                }
            },
            {
                $lookup: {
                    from: "sides",
                    localField: "side",
                    foreignField: "id",
                    as: "side"
                }
            },
            {
                $lookup: {
                    from: "drinks",
                    localField: "drink",
                    foreignField: "id",
                    as: "drink"
                }
            },
            {
                $addFields: {
                    mainItem: { $arrayElemAt: ["$mainItem", 0] },
                    side: { $arrayElemAt: ["$side", 0] },
                    drink: { $arrayElemAt: ["$drink", 0] }
                }
            }
        );
        
        const result = await this.dbmodel.aggregate(pipeline);
        return result;
    }

    async findOne(filter: any = {}) {
        const result = await this.dbmodel.findOne(filter);
        return result;
    }

    async findOneCombo(filter: any = {}) {
        console.log("findOneCombo filter:", filter);
        const pipeline = [];
        
        // Add match stage only if filter exists and is not empty
        if (filter && typeof filter === 'object' && Object.keys(filter).length > 0) {
            pipeline.push({ $match: filter });
        }
        
        pipeline.push(
            {
                $lookup: {
                    from: "mainitems",
                    localField: "mainItem",
                    foreignField: "id",
                    as: "mainItem"
                }
            },
            {
                $lookup: {
                    from: "sides",
                    localField: "side",
                    foreignField: "id",
                    as: "side"
                }
            },
            {
                $lookup: {
                    from: "drinks",
                    localField: "drink",
                    foreignField: "id",
                    as: "drink"
                }
            },
            {
                $addFields: {
                    mainItem: { $arrayElemAt: ["$mainItem", 0] },
                    side: { $arrayElemAt: ["$side", 0] },
                    drink: { $arrayElemAt: ["$drink", 0] }
                }
            },
            { $limit: 1 }
        );
        
        const result = await this.dbmodel.aggregate(pipeline);
        return result[0] || null;
    }

    async updateOne(filter: any = {}, data: any = {}) {
        const result = await this.dbmodel.updateOne(filter, data);
        return result;
    }

    async updateMany(filter: any = {}, data: any = {}) {
        const result = await this.dbmodel.updateMany(filter, data);
        return result;
    }

    async deleteOne(filter: any = {}) {
        const result = await this.dbmodel.deleteOne(filter);
        return result;
    }

    async deleteMany(filter: any = {}) {
        const result = await this.dbmodel.deleteMany(filter);
        return result;
    }
}

export default DataAccess;



