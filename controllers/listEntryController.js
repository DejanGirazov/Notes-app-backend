import List from "../MongoDB/models/listModel.js";
import ListEntry from "../MongoDB/models/listEntryModel.js";

export const getListEntry = async (req, res) => {
  try {
    const listId = req.params.listId;
    const entryId = req.params.id;
    const userId = req.user._id;
    const list = await List.findOne({ _id: listId, user: userId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    const entry = await ListEntry.findOne({ _id: entryId, list: listId });
    if (!entry) {
      return res.status(404).json({ error: "Entry not found" });
    }
    return res.status(200).json(entry);
  } catch (err) {
    console.error("Error fetching list entry:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const getListEntries = async (req, res) => {
  try {
    const listId = req.params.listId;
    const userId = req.user._id;
    const list = await List.findOne({ _id: listId, user: userId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    const entries = await ListEntry.find({ list: listId }).sort({
      position: 1,
    });
    return res.status(200).json(entries);
  } catch (err) {
    console.error("Error fetching list entries:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const createListEntry = async (req, res) => {
  try {
    const { title, content, position } = req.body;
    const listId = req.params.listId;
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
    const list = await List.findOne({ _id: listId, user: userId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    const newListEntry = new ListEntry({
      list: listId,
      title: trimmedTitle,
      content: content ?? "",
      position: position ?? 0,
    });
    await newListEntry.save();
    return res.status(201).json(newListEntry);
  } catch (err) {
    console.error("Error creating list entry:", err);
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: "Invalid input" });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const updateListEntry = async (req, res) => {
  try {
    const { title, content, position, isCompleted } = req.body;
    const listId = req.params.listId;
    const entryId = req.params.id;
    const userId = req.user._id;
    const list = await List.findOne({ _id: listId, user: userId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    const entry = await ListEntry.findOne({ _id: entryId, list: listId });
    if (!entry) {
      return res.status(404).json({ error: "Entry not found" });
    }
    if (title !== undefined) {
      const trimmedTitle = title?.trim();
      if (!trimmedTitle) {
        return res.status(400).json({ error: "Title is required" });
      }
      if (trimmedTitle.length > 250) {
        return res
          .status(400)
          .json({ error: "Title cannot exceed 250 characters" });
      }
      entry.title = trimmedTitle;
    }
    if (content !== undefined) {
      entry.content = content;
    }
    if (position !== undefined) {
      entry.position = position;
    }
    if (isCompleted !== undefined) {
      entry.isCompleted = isCompleted;
    }
    await entry.save();
    return res.status(200).json(entry);
  } catch (err) {
    console.error("Error updating list entry:", err);
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: "Invalid input" });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const deleteListEntry = async (req, res) => {
  try {
    const listId = req.params.listId;
    const entryId = req.params.id;
    const userId = req.user._id;
    const list = await List.findOne({ _id: listId, user: userId });
    if (!list) {
      return res.status(404).json({ error: "List not found" });
    }
    const entry = await ListEntry.findOneAndDelete({
      _id: entryId,
      list: listId,
    });
    if (!entry) {
      return res.status(404).json({ error: "Entry not found" });
    }
    return res.status(200).json({ message: "Entry deleted successfully" });
  } catch (err) {
    console.error("Error deleting list entry:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
