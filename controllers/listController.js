import List from "../MongoDB/models/listModel.js";
import ListEntry from "../MongoDB/models/listEntryModel.js";


export const getLists = async (req, res) => {
  try {
    const userId = req.user._id;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));

    const skip = (page - 1) * limit;

    const lists = await List.find({ user: userId })
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);

    const totalLists = await List.countDocuments({ user: userId });

    return res.status(200).json({
      lists,
      currentPage: page,
      totalPages: Math.ceil(totalLists / limit),
      totalLists,
    });
  } catch (err) {
    console.error("Error fetching lists:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getList = async (req, res) => {
  try {
    const userId = req.user._id;
    const listId = req.params.id;
    const list = await List.findOne({ user: userId, _id: listId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    return res.status(200).json(list);
  } catch (err) {
    console.error("Error fetching list:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const createList = async (req, res) => {
  try {
    const { title, expirationDate } = req.body;
    const userId = req.user._id;
    const trimmedTitle = title?.trim();
    if (!trimmedTitle) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (trimmedTitle.length > 250) {
      return res
        .status(400)
        .json({ error: "Title cannot exceed 250 characters" });
    }
    const newList = new List({
      user: userId,
      title: trimmedTitle,
      expirationDate: expirationDate ?? null,
    });
    await newList.save();
    res.status(201).json(newList);
  } catch (err) {
    console.error("Error creating list:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const updateList = async (req, res) => {
  try {
    const { title, expirationDate , pinned} = req.body;
    const userId = req.user._id;
    const list = await List.findOne({ user: userId, _id: req.params.id });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    if (title !== undefined) {
      const trimmedTitle = title.trim();
      if (!trimmedTitle) {
        return res.status(400).json({ error: "Title is required" });
      }
      if (trimmedTitle.length > 250) {
        return res
          .status(400)
          .json({ error: "Title cannot exceed 250 characters" });
      }
      list.title = trimmedTitle;
    }
    if (expirationDate !== undefined) {
      list.expirationDate = expirationDate;
    }
    if (pinned !== undefined) {
        list.pinned = pinned;
    }
    await list.save();
    res.status(200).json(list);
  } catch (err) {
    console.error("Error updating list:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const deleteList = async (req, res) => {
  try {
    const userId = req.user._id;
    const listId = req.params.id;
    const list = await List.findOne({ _id: listId, user: userId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    await ListEntry.deleteMany({ list: listId });
    await list.deleteOne();
    
    res.status(200).json({ message: "List deleted successfully" });
  } catch (err) {
    console.error("Error deleting list:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const searchLists = async (req, res) => {
  try{
    const userId = req.user._id;
    const { query } = req.query;
    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "Search query is required" });
    }
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 20;
    const skip = (page - 1) * limit;
    const filter = {
        user: userId,
        title: { $regex: query.trim(), $options: "i" },
      }
      const lists = await List.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);
    const totalLists = await List.countDocuments(filter);
    return res.status(200).json({
      lists,
      currentPage: page,
      totalPages: Math.ceil(totalLists / limit),
      totalLists,
    }); 
  }
  catch(err){
    console.error("Error searching lists:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
