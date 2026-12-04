import { IData, Query } from "../models/data.model";
import PostModel from '../schemas/data.schema';


class DataService {
   public async createPost(postParams: IData) {
       try {
           const dataModel = new PostModel(postParams);
           await dataModel.save();
       } catch (error) {
          throw error;
       }
   }

   public async query(query: Query<number | string | boolean>) {
       try {
        const result = await PostModel.find(query, { __v: 0 });
        return result;
    } catch (error) {
        throw new Error(`Query failed: ${error}`);
      }
    }

    public async deleteById(id: string): Promise<number> {
        try {
            const { deletedCount } = await PostModel.deleteOne({ _id: id });
            return deletedCount;
        } catch (error) {
            console.error('Wystąpił błąd podczas usuwania posta:', error);
            throw error;
        }
    }


    public async deleteData(query: Query<number | string | boolean>) {
        try {
            await PostModel.deleteMany(query);
        } catch (error) {
            console.error('Wystąpił błąd podczas usuwania danych:', error);
            throw new Error('Wystąpił błąd podczas usuwania danych');
        }
    }

    public async getNPosts(num: number) {
        try {
            return await PostModel.find({}, { __v: 0 }).limit(num);
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
    
  public async updateById(id: string, postParams: Partial<IData>) {
    try {
      return await PostModel.findByIdAndUpdate(id, postParams, {
        new: true,
        runValidators: true
      }).select('__v');
    } catch (error) {
      console.error("Wystąpił błąd podczas aktualizacji danych.", error);
      throw new Error("Wystąpił błąd podczas aktualizacji danych.");
    }
  }

  public async getPaginated(page: number, limit: number, sortField: string, sortOrder: 1 | -1) {
    try {
      const [items, total] = await Promise.all([
        PostModel.find({}, {__v: 0})
          .sort({ [sortField]: sortOrder })
          .skip(( page - 1 ) * limit)
          .limit(limit),
        PostModel.countDocuments()
      ]);

      return { items, page, limit, total, totalPages: Math.ceil(total / limit) };

    } catch (error) {
        throw new Error(`Query failed: ${error}`);
    }
  }

  public async search(phrase: string) {
    try {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');

      return await PostModel.find(
        { $or: [{ title: regex }, { text: regex }] },
        { __v: 0 }
      ).sort({ createdAt: -1 });
    } catch (error) {
        throw new Error(`Query failed ${error}`);
    }
  }

  public getStats() {
    try {

      return PostModel.aggregate([
        { $group: {
          _id: null,
          count: { $sum: 1 },
          oldest: { $min: '$createdAt' },
          newest: { $max: '$createdAt' }
          }}
        ]);

    } catch (error) {
        throw new Error(`Query failed: ${error}`);
    }
  }
}

export default DataService;
